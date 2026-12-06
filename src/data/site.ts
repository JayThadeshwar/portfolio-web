/**
 * Site-wide identity and copy.
 * Hero and intro copy are Jay's own words (approved in the design review, 2026-12-06).
 */

export const site = {
  name: 'Jay Thadeshwar',
  url: 'https://jay-thadeshwar.tech',
  locale: 'en',
  role: 'Data Engineer',
  location: 'Mumbai, India',
  description:
    'Jay Thadeshwar is a data engineer in Mumbai who builds data systems and software across finance, education, civic tech and health, with a growing focus on AI and ML.',
  email: 'jaythadeshwar007@gmail.com',
  /** Set to a path in /public (e.g. "/jay-thadeshwar-resume.pdf") once the website resume PDF exists. */
  resumePdf: null as string | null,
  /** Set to an image import path once the portrait is supplied; null shows the monogram placeholder. */
  hasPortrait: false,
} as const;

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jay-thadeshwar' },
  { label: 'GitHub', href: 'https://github.com/JayThadeshwar' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com/u/11591725' },
] as const;

export const nav = [
  { label: 'Work', href: '/work' },
  { label: 'Projects', href: '/projects' },
  { label: 'Writing', href: '/writing' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
] as const;

export interface HeroPhrase {
  /** Text before the annotated phrase. */
  before?: string;
  /** Annotated phrase (gets the superscript marker). */
  phrase: string;
  note: string;
}

export const hero = {
  label: 'Data Engineer · Software · AI/ML',
  /** The statement is assembled from segments so annotations stay in the copy, not in markup. */
  segments: [
    { text: 'From building systems that handle ' },
    { text: 'terabytes of data', note: 1 },
    { text: ' to delivering user-centric apps that ' },
    { text: 'improve everyday lives', note: 2 },
    { text: ', I thrive at the intersection of data, software, and social impact.' },
  ] as Array<{ text: string; note?: number }>,
  notes: [
    {
      n: 1,
      text: 'At AlphaGrep, I architect Prefect workflows to deliver real-time market data into the hands of traders and manage reference data across 40+ global exchanges.',
    },
    {
      n: 2,
      text: 'My vernacular learning tool, MESA, built with my team, won Smart India Hackathon 2022.',
    },
  ],
} as const;

export const intro = [
  'I’ve been navigating the dynamic world of data and tech, crafting solutions that make an impact. As a Data Engineer at AlphaGrep, I architect Prefect workflows to deliver real-time market data into the hands of traders and manage reference data across 40+ global exchanges.',
  'But my journey didn’t begin in finance. It began with a desire to solve. Over time, I’ve built solutions across industries, each with a story of its own:',
] as const;
