import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projeler = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projeler' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Web', 'Mobil', 'Masaüstü', 'Tasarım']),
    status: z.enum(['live', 'wip', 'done']),
    summary: z.string(),
    stack: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    coverAlt: z.string(),
    demo: z.string().url().optional(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })),
    features: z.array(z.string()),
    tech: z.array(z.object({ name: z.string(), role: z.string() })),
    screens: z.array(z.object({ caption: z.string(), src: z.string().optional() })),
    resultNote: z.string(),
    results: z.array(z.object({ value: z.string(), label: z.string() })),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    // Listedeki yeri (küçük olan önce) ve yazının sonundaki düğme
    sira: z.number().optional(),
    dugme: z.object({ yazi: z.string(), adres: z.string() }).optional(),
    // Taslaklar yalnızca `npm run dev` sırasında görünür, yayına çıkmaz.
    draft: z.boolean().default(false),
  }),
});

export const collections = { projeler, blog };
