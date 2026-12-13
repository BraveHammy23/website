import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const artworks = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/artworks' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		caption: z.string(),
		image: z.string(),
		alt: z.string(),
	}),
});

export const collections = { artworks };
