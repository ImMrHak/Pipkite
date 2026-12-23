import type { ShotName } from '../components/ThemedShot.astro';

export interface Section {
  id: string;
  title: string;
  figure?: { name: ShotName; alt: string; caption: string };
  html: string;
}

export interface PostText {
  title: string; // <title>, about 60 characters
  description: string; // meta description, about 155 characters
  h1: string;
  lead: string;
  short: string; // the answer in one paragraph
  sections: Section[];
  faq: { q: string; a: string }[]; // questions people search for, shown at the end and as FAQPage data
}
