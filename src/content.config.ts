import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const investigacion = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/investigacion' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { investigacion };