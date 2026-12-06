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
} as const;

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jay-thadeshwar' },
  { label: 'GitHub', href: 'https://github.com/JayThadeshwar' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com/u/11591725' },
] as const;

export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'About', href: '/about/' },
  { label: 'Resume', href: '/resume/' },
] as const;

export const hero = {
  hello: 'hi, I’m Jay 👋',
  /** Headline segments; `mark` adds a highlighter stroke behind the words. */
  segments: [
    { text: 'From building systems that handle ' },
    { text: 'terabytes of data', mark: 'blue' },
    { text: ' to creating apps that ' },
    { text: 'improve everyday lives', mark: 'coral' },
    { text: ', I thrive where data, software and social impact meet.' },
  ] as Array<{ text: string; mark?: 'blue' | 'coral' }>,
  sub: 'I’m a data engineer at AlphaGrep in Mumbai, where I architect the Prefect workflows that put real-time market data in traders’ hands. Before finance, I built CRMs, learning tools, a virtual chemistry lab and even a chess engine.',
} as const;

export const intro = [
  'But my journey didn’t begin in finance. It began with a simple urge to solve problems for whoever was in front of me, and over the years that took me into very different worlds, each with a story of its own:',
] as const;
