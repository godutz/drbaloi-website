import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const seo = z
  .object({ title: z.string().optional(), description: z.string().optional() })
  .optional();

const tratamente = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tratamente' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(99),
    tagline: z.string(),
    intro: z.string(),
    highlights: z.array(z.string()).default([]),
    cover: z.string().optional(),
    hero: z.string().optional(),
    icon: z.string().default('tooth'),
    featured: z.boolean().default(false),
    doctor: z.string().optional(),
    doctorPhoto: z.string().optional(),
    photoBrief: z.string().optional(),
    seo,
  }),
});

const tehnologii = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tehnologii' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(99),
    excerpt: z.string(),
    cover: z.string().optional(),
    seo,
  }),
});

const echipa = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/echipa' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    specialties: z.array(z.string()).default([]),
    photo: z.string().optional(),
    order: z.number().default(99),
  }),
});

const cazuri = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cazuri' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(99),
    treatment: z.string().optional(),
    before: z.array(z.string()).default([]),
    after: z.array(z.string()).default([]),
    seo,
  }),
});

const articole = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articole' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    excerpt: z.string(),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
    seo,
  }),
});

const pagini = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pagini' }),
  schema: z.object({ title: z.string(), updated: z.string().optional(), seo }),
});

export const collections = { tratamente, tehnologii, echipa, cazuri, articole, pagini };
