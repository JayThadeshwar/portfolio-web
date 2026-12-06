import { getCollection, type CollectionEntry } from 'astro:content';
import type { Stream } from '@/content.config';

export type CaseStudy = CollectionEntry<'work'> | CollectionEntry<'projects'>;
export type Post = CollectionEntry<'posts'>;

const isPublished = <T extends { data: { draft?: boolean } }>(entry: T) =>
  import.meta.env.DEV || !entry.data.draft;

const byOrder = (a: CaseStudy, b: CaseStudy) => a.data.order - b.data.order;

export async function getWork(): Promise<CollectionEntry<'work'>[]> {
  return (await getCollection('work', isPublished)).sort(byOrder);
}

export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  return (await getCollection('projects', isPublished)).sort(byOrder);
}

export async function getPosts(): Promise<Post[]> {
  // Drafts are always excluded from posts, even in dev, except on their own URL (see writing/[slug]).
  return (await getCollection('posts', (p) => !p.data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export const caseStudyHref = (entry: CaseStudy) =>
  entry.collection === 'work' ? `/work/${entry.id}/` : `/projects/${entry.id}/`;

export const postHref = (post: Post) => `/writing/${post.id}/`;

export const streamLabels: Record<Stream, string> = {
  'data-engineering': 'Data engineering',
  'ml-ai': 'ML / AI',
  'cs-systems': 'CS & systems',
  career: 'Career',
};

/** Reading time from raw Markdown, ~230 words per minute, minimum one minute. */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const formatMonth = (date: Date) =>
  date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }).toUpperCase();
