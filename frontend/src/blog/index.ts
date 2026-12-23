// The blog exists in the languages below. To add one: write its file with every slug, add it to BLOG_LANGS and POSTS.
import type { Lang } from '../i18n/config';
import { en } from './en';
import { fr } from './fr';
import { BLOG_DATES } from './dates';
import type { PostText } from './types';

export type { PostText, Section } from './types';
export type Slug = keyof typeof BLOG_DATES;
export type BlogLang = 'en' | 'fr';

export const BLOG_LANGS: readonly BlogLang[] = ['en', 'fr'];
export const hasBlog = (lang: Lang): lang is BlogLang => (BLOG_LANGS as readonly string[]).includes(lang);

export const SLUGS = Object.keys(BLOG_DATES) as Slug[];
export const POSTS: Record<BlogLang, Record<Slug, PostText>> = { en, fr };

export const BLOG_UI: Record<BlogLang, {
  name: string; title: string; description: string; h1: string; lead: string;
  by: string; updated: string; short: string; faq: string; more: string; about: string; minutes: (n: number) => string;
}> = {
  en: {
    name: 'Blog',
    title: 'Telegram to MT5 Copy Trading Guides | Pipkite Blog',
    description: 'Practical guides to copying Telegram trading signals to MetaTrader 5: choosing a copier, gold signals, running 24/7 on a VPS and fixing common problems.',
    h1: 'Guides to copying Telegram signals to MT5',
    lead: 'Practical answers from the people who build Pipkite, the free Telegram to MetaTrader 5 signal copier.',
    by: 'By',
    updated: 'Updated',
    short: 'Short answer',
    faq: 'Frequently asked questions',
    more: 'Keep reading',
    about: 'Pipkite is a free and open-source app that copies Telegram signals to MetaTrader 5.',
    minutes: (n) => `${n} min read`,
  },
  fr: {
    name: 'Blog',
    title: 'Copier les signaux Telegram vers MT5 : guides | Blog Pipkite',
    description: 'Guides pratiques pour copier des signaux Telegram vers MetaTrader 5 : choisir un copieur, signaux or, copie 24 h/24 sur VPS et solutions aux problèmes courants.',
    h1: 'Guides pour copier les signaux Telegram vers MT5',
    lead: 'Des réponses pratiques par ceux qui développent Pipkite, le copieur gratuit de signaux Telegram vers MetaTrader 5.',
    by: 'Par',
    updated: 'Mis à jour le',
    short: 'Réponse courte',
    faq: 'Questions fréquentes',
    more: 'À lire ensuite',
    about: 'Pipkite est une application gratuite et open source qui copie les signaux Telegram vers MetaTrader 5.',
    minutes: (n) => `${n} min de lecture`,
  },
};

export const readMinutes = (p: PostText) => {
  const text = [p.lead, p.short, ...p.sections.map((s) => `${s.title} ${s.html}`)].join(' ').replace(/<[^>]+>/g, ' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
};
