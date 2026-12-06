import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    description: z.string(),
    author: z.string(),
        image: z.object({
      url: z.string(),
      alt: z.string(),
    }).optional(),
    chart: z.object({
      title: z.string(),
      unit: z.string().default(''),
      data: z.array(z.object({
        label: z.string(),
        value: z.number(),
      })),
    }).optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };