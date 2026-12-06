import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content collections.
 *
 * Rule for every entry: facts come from Jay's knowledge base or from Jay.
 * Never add metrics, dates or outcomes that are not documented there.
 */

const metric = z.object({
  /** Display value, e.g. "35.3M → 1.6M" or "up to 63%". */
  value: z.string().min(1),
  /** Short label under the value, e.g. "rows loaded per run". */
  label: z.string().min(1),
  /** Measured = recorded result; estimated = Jay's estimate. Omit for counts and design facts. */
  status: z.enum(['measured', 'estimated']).optional(),
});

/** Project colours (design: Direction A "Night Market"). Each case study owns one. */
export const projectColors = ['blue', 'lime', 'coral', 'amber', 'violet', 'teal'] as const;

const link = z.object({
  label: z.string().min(1),
  href: z.url(),
});

const caseStudy = ({ image }: SchemaContext) =>
  z.object({
    title: z.string().min(1),
    /** Shorter title for <title> and social cards (keep under ~50 characters). Falls back to `title`. */
    seoTitle: z.string().max(55).optional(),
    /** Index code shown on cards: W1, W2 … for work, P1, P2 … for projects. */
    code: z.string().regex(/^[WP]\d+$/),
    /** One or two sentences: the problem and the result. */
    summary: z.string().min(1).max(320),
    /** Uppercase-friendly context label, e.g. "AlphaGrep · 2024–25". */
    contextLabel: z.string().min(1),
    /** Organisation, course, hackathon or client. */
    context: z.string().min(1),
    period: z.string().min(1),
    role: z.string().min(1),
    team: z.string().min(1),
    stack: z.array(z.string()).min(1),
    /** Up to three headline numbers, shown on the case-study cover. */
    metrics: z.array(metric).max(3).default([]),
    /** The big line on the project card, e.g. { value: "up to 63% faster" } or { value: "Winner" }. */
    highlight: z.object({ value: z.string().min(1), label: z.string().optional() }).optional(),
    /** Card and cover colour. */
    color: z.enum(projectColors).default('blue'),
    /** Short award or distinction line, e.g. "Winner, Smart India Hackathon 2022". */
    award: z.string().optional(),
    links: z.array(link).default([]),
    /** Screenshot for cards (16:10). Optional; layouts work without it. */
    thumbnail: image().optional(),
    thumbnailAlt: z.string().optional(),
    featured: z.boolean().default(false),
    /** Lower numbers sort first. */
    order: z.number().int(),
    /** True for employer work: shows the disclosure note. */
    disclosure: z.boolean().default(false),
    /** True when the work was a team programme Jay contributed to. */
    teamProgramme: z.boolean().default(false),
    draft: z.boolean().default(false),
  });

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: caseStudy,
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: caseStudy,
});

export const streams = ['data-engineering', 'ml-ai', 'cs-systems', 'career'] as const;
export type Stream = (typeof streams)[number];

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1).max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    stream: z.enum(streams),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, projects, posts };
