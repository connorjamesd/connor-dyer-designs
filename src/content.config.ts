// Content collections — 'work' holds the case studies as .md/.mdx files
// in src/content/work/. The schema below defines what each file's
// frontmatter must contain.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // big heading, e.g. "The View From The Shard"
      subtitle: z.string(), // caption under the homepage card
      year: z.number(), // teal "2024" label above the title
      client: z.string(),
      agency: z.string().optional(),
      disciplines: z.array(z.string()), // meta table rows
      tools: z.array(z.string()),
      cover: image(), // homepage card + next-project card (flat export)
      coverAlt: z.string(),
      hero: image().optional(), // full-bleed collage under the title block
      heroAlt: z.string().optional(),
      order: z.number(), // homepage order + resolves "next project"
      // Which named slot this card takes in the homepage's 12-col grid
      span: z.enum([
        'left-lg',
        'right-sm',
        'center-lg',
        'center-sm',
        'left-sm',
        'right-lg',
      ]),
      // 'top' = above the about section, 'bottom' = below it
      group: z.enum(['top', 'bottom']),
      draft: z.boolean().default(false),
    }),
});

export const collections = { work };
