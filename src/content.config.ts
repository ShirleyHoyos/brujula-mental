import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { siteConfig } from './data/site';

const professionals = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/professionals' }),
  schema: z.object({
    name: z.string(),
    displayName: z.string().optional(),
    role: z.string(),
    colegiatura: z.string(),
    headline: z.string(),
    shortBio: z.string(),
    approach: z.string(),
    education: z.array(z.string()),
    specialties: z.array(z.string()),
    modalities: z.array(z.enum(['Virtual', 'Presencial'])),
    languages: z.array(z.string()).default(['Español']),
    experienceYears: z.string(),
    photo: z.string(),
    featured: z.boolean().default(true),
    active: z.boolean().default(true),
    order: z.number().default(1),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    audience: z.string(),
    durationMinutes: z.number().default(siteConfig.sessionDurationDefault),
    priceVirtual: z.string().default(siteConfig.sessionRates.virtual),
    priceInPerson: z.string().default(siteConfig.sessionRates.inPerson),
    modality: z.enum(['Virtual y Presencial', 'Virtual', 'Presencial']).default('Virtual y Presencial'),
    highlights: z.array(z.string()),
    professionalSlugs: z.array(z.string()),
    icon: z.enum(['heart', 'sparkles', 'compass', 'shield']).default('heart'),
    order: z.number().default(1),
    active: z.boolean().default(true),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    authorSlug: z.string(),
    reviewedBySlug: z.string().optional(),
    tags: z.array(z.string()),
    readingTime: z.string(),
    coverImage: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  professionals,
  services,
  articles,
};
