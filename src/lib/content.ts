import { getCollection, type CollectionEntry } from 'astro:content';

export type ProfessionalEntry = CollectionEntry<'professionals'>;
export type ServiceEntry = CollectionEntry<'services'>;
export type ArticleEntry = CollectionEntry<'articles'>;

export async function getActiveProfessionals(): Promise<ProfessionalEntry[]> {
  const entries = await getCollection('professionals', ({ data }) => data.active);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getActiveServices(): Promise<ServiceEntry[]> {
  const entries = await getCollection('services', ({ data }) => data.active);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getPublishedArticles(): Promise<ArticleEntry[]> {
  const entries = await getCollection('articles', ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function formatSpanishDate(date: Date): string {
  return new Intl.DateTimeFormat('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
