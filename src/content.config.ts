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
		artist: z.string().optional(),
		artistUrl: z.string().url().optional(),
		location: z.string().optional(),
		typology: z.string().optional(),
		sourceLabel: z.string().optional(),
		sourceUrl: z.string().url().optional(),
	}),
});

const references = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/references' }),
	schema: z.object({
		title: z.string(),
		architect: z.string(),
		location: z.string(),
		typology: z.string(),
		caption: z.string(),
		sourceLabel: z.string().default('Abduzeedo'),
		sourceUrl: z.string().url(),
		diagram: z.string(),
		alt: z.string(),
		order: z.number().default(99),
	}),
});

export const collections = { artworks, references };
