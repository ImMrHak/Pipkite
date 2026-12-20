#!/usr/bin/env python3
"""Check the Windows app's translations (Pipkite.WinForms/Lang/*.h).

    python tools/check-ui-translations.py            # report; exit 1 if a language misses a text
    python tools/check-ui-translations.py --list     # print every English key (UI, then engine)

UI keys are the English texts in Tr("...") and I18n::F("...") calls. Engine keys are the messages the engine and
the planner send to the window (reasons, errors, notifications); values inside them become {0}, {1}, ... so
the window can match the finished message. Every language must have every key with the same {n} placeholders
and, for file filters, the same "|*.ext" parts.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
UI_DIR = ROOT / "Pipkite.WinForms"
LANG_DIR = UI_DIR / "Lang"
LANGS = {"fr": "Fr", "es": "Es", "de": "De", "ru": "Ru"}

# engine files whose text reaches the window, and the calls that carry it there
ENGINE_FILES = [
    "Pipkite.Engine/Engine.cpp", "Pipkite.Engine/EngineUi.cpp", "Pipkite.Engine/Updater.cpp",
    "Pipkite.Engine/TelegramClient.cpp", "Pipkite.Engine/TerminalLauncher.cpp", "Pipkite.Engine/PluginManager.cpp",
    "Pipkite.Core/Planner.cpp", "Pipkite.Core/Policy.cpp",
    "Pipkite.WinForms/EngineClient.h",  # the window's own connection messages, shown like the engine's
]
# not shown to users: logs, internal codes, SQL, file names
SKIP_LINE = re.compile(r"diag::write|printf|std::cerr|DiagLog|sqlite|SELECT |INSERT |UPDATE |CREATE |PRAGMA|RegGetValue|HKEY_")
IGNORE = {"Pipkite telegram api", "Windows PC", "Pipkite engine client", "SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion"}
# single words the engine sends as states, verdicts and stages: Engine.cpp/Models.cpp toString and the timeline
WORD_FILES = ["Pipkite.Core/Models.cpp", "Pipkite.Core/Interfaces.cpp", "Pipkite.Core/AiContract.cpp", "Pipkite.Core/Planner.cpp"]
WORD = re.compile(r'return "([A-Z][A-Za-z]+)";')
STAGE = re.compile(r'mark\("([a-z]+)"|\{"stage", "([a-z]+)"\}')

# ---------------------------------------------------------------- C++ tokens

TOKEN = re.compile(r'''
    (?P<ws>\s+) |
    (?P<comment>//[^\n]*|/\*.*?\*/) |
    (?P<str>(?:u8|L)?"(?:[^"\\\n]|\\.)*") |
    (?P<chr>'(?:[^'\\\n]|\\.)*') |
    (?P<op>\+=|<<|>>|==|!=|<=|>=|&&|\|\||->|::|[-+*/%<>=!?:;,(){}\[\]&|^~.]) |
    (?P<word>[A-Za-z_0-9.]+)
''', re.S | re.X)

ESC = {"n": "\n", "t": "\t", "r": "\r", '"': '"', "\\": "\\", "'": "'", "0": "\0"}


def unescape(lit):
    body = lit[lit.index('"') + 1:-1]
    return re.sub(r"\\(.)", lambda m: ESC.get(m.group(1), m.group(1)), body)


def tokens(src):
    out = []
    for m in TOKEN.finditer(src):
        kind = m.lastgroup
        if kind in ("ws", "comment"):
            continue
        out.append((kind, m.group(), m.start()))
    return out


def join_adjacent(toks):
    """ "a" "b" is one literal in C++ """
    out = []
    for t in toks:
        if t[0] == "str" and out and out[-1][0] == "str":
            out[-1] = ("str", '"' + (unescape(out[-1][1]) + unescape(t[1])).replace("\\", "\\\\").replace('"', '\\"') + '"', out[-1][2])
        else:
            out.append(t)
    return out


# ---------------------------------------------------------------- UI keys

def ui_keys():
    keys = {}
    for p in sorted(UI_DIR.glob("*.h")) + [UI_DIR / "Main.cpp"]:
        if p.name in ("I18n.h",):
            continue
        toks = join_adjacent(tokens(p.read_text(encoding="utf-8")))
        for i, t in enumerate(toks):
            if t[0] != "word" or t[1] not in ("Tr", "F", "T"):
                continue
            if t[1] in ("F", "T") and not (i >= 2 and toks[i - 1][1] == "::" and toks[i - 2][1] == "I18n"):
                continue
            if i + 2 < len(toks) and toks[i + 1][1] == "(" and toks[i + 2][0] == "str":
                keys.setdefault(unescape(toks[i + 2][1]), p.name)
    return keys


# ---------------------------------------------------------------- engine templates

STOP = {",", ";", ")", "?", ":", "]", "}", "{", "==", "!=", "&&", "||", "<<", "<", ">", "<=", ">="}
START = {"(", "=", "+=", ",", "?", ":", "{", "return", "<<"}


def operand(toks, i):
    """one operand of a + chain starting at i: returns (end index, literal text or None)"""
    depth = 0
    j = i
    while j < len(toks):
        v = toks[j][1]
        if depth == 0 and (v in STOP or v == "+" or v == "+="):
            break
        if v in ("(", "["):
            depth += 1
        elif v in (")", "]"):
            if depth == 0:
                break
            depth -= 1
        j += 1
    part = toks[i:j]
    lits = [t for t in part if t[0] == "str"]
    # "x" or std::string("x") is literal text; anything else is a value
    if len(part) == 1 and part[0][0] == "str":
        return j, unescape(part[0][1])
    if len(lits) == 1 and [t[1] for t in part[:4]] == ["std", "::", "string", "("] and len(part) == 6:
        return j, unescape(lits[0][1])
    return j, None


def chains(toks):
    i = 0
    n = len(toks)
    while i < n:
        if toks[i][1] in START or toks[i][0] == "word" and toks[i][1] == "return":
            j = i + 1
            parts = []
            while j < n:
                end, lit = operand(toks, j)
                if end == j:
                    break
                parts.append(lit)
                j = end
                if j < n and toks[j][1] == "+":
                    j += 1
                    continue
                break
            if any(p is not None for p in parts):
                yield parts, toks[i][2]
        i += 1


def prose(text):
    return len(text) >= 6 and re.search(r"[A-Za-z]{2,} [A-Za-z]", text) and not re.search(r"https?://|\.dll\b|\{\}|%[sd]", text)


def engine_keys():
    keys = {}
    for rel in WORD_FILES:
        p = ROOT / rel
        if p.exists():
            for w in WORD.findall(p.read_text(encoding="utf-8")):
                if not w.isupper():  # MARKET, LIMIT, STOP stay as MetaTrader writes them
                    keys.setdefault(w, rel)
    for m in STAGE.finditer((ROOT / "Pipkite.Engine/Engine.cpp").read_text(encoding="utf-8")):
        keys.setdefault(m.group(1) or m.group(2), "Pipkite.Engine/Engine.cpp")
    for rel in ENGINE_FILES:
        p = ROOT / rel
        if not p.exists():
            continue
        src = p.read_text(encoding="utf-8")
        lines = src.split("\n")
        starts = [0]
        for line in lines:
            starts.append(starts[-1] + len(line) + 1)
        toks = join_adjacent(tokens(src))
        found = []
        for parts, pos in chains(toks):
            line_no = next(k for k in range(len(starts)) if starts[k + 1] > pos)
            if SKIP_LINE.search(lines[line_no]):
                continue
            # merge neighbouring literals, number the values
            text, k, last_value = "", 0, False
            for part in parts:
                if part is None:
                    if not last_value:
                        text += "{%d}" % k
                        k += 1
                    last_value = True
                else:
                    text += part
                    last_value = False
            if not prose(text.replace("{", "").replace("}", "")):
                continue
            if text.strip("{}0123456789 ") == "" or text in IGNORE:
                continue
            found.append((text, line_no + 1))
        # a chain inside a longer one on the same line ("Update check failed: " in "Update check failed: {0}")
        bare = lambda t: re.sub(r"\{\d+\}", "", t)
        for text, line in found:
            if any(o != text and line == ol and bare(text) in bare(o) and (len(bare(text)) < len(bare(o)) or o.count("{") > text.count("{"))
                   for o, ol in found):
                continue
            keys.setdefault(text, "%s:%d" % (rel, line))
    return keys


# ---------------------------------------------------------------- language tables

PAIR = re.compile(r'\{\s*L"((?:[^"\\]|\\.)*)"\s*,\s*L"((?:[^"\\]|\\.)*)"\s*\}', re.S)


def table(src, name):
    m = re.search(r"\b%s\[\]\[2\]\s*=\s*\{(.*?)\n\};" % name, src, re.S)
    if not m:
        return None
    out = {}
    for a, b in PAIR.findall(m.group(1)):
        out[unescape('"' + a + '"')] = unescape('"' + b + '"')
    return out


def holes(text):
    return sorted(re.findall(r"\{\d+\}", text))


def pipes(text):
    return [part for i, part in enumerate(text.split("|")) if i % 2 == 1]


def main():
    ui = ui_keys()
    engine = engine_keys()
    if "--list" in sys.argv:
        for k in ui:
            print("UI     ", repr(k))
        for k, where in engine.items():
            print("ENGINE ", where, repr(k))
        return 0
    bad = 0
    for code, suffix in LANGS.items():
        path = LANG_DIR / ("%s.h" % code)
        if not path.exists():
            print("%s: missing %s" % (code, path.relative_to(ROOT)))
            bad += 1
            continue
        src = path.read_text(encoding="utf-8")
        t_ui = table(src, "k" + suffix) or {}
        t_engine = table(src, "k" + suffix + "Engine") or {}
        missing = [k for k in ui if k not in t_ui]
        missing_engine = [k for k in engine if k not in t_engine]
        unused = [k for k in t_ui if k not in ui]
        for k in missing:
            print("%s: no translation for UI text %r (%s)" % (code, k, ui[k]))
        for k in missing_engine:
            print("%s: no translation for engine text %r (%s)" % (code, k, engine[k]))
        for k in unused:
            print("%s: unused UI entry %r" % (code, k))
        for k, v in list(t_ui.items()) + list(t_engine.items()):
            if holes(k) != holes(v):
                print("%s: placeholders differ in %r -> %r" % (code, k, v))
                bad += 1
            if "|*." in k and [p for p in pipes(k)] != [p for p in pipes(v)]:
                print("%s: file filter differs in %r -> %r" % (code, k, v))
                bad += 1
        bad += len(missing) + len(missing_engine) + len(unused)
        print("%s: %d/%d UI texts, %d/%d engine texts" % (code, len(ui) - len(missing), len(ui), len(engine) - len(missing_engine), len(engine)))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
