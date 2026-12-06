/**
 * "Solutions across industries": titles and descriptions are Jay's own words (2026-12-06).
 * Domain labels replace the emoji of the original list.
 */

export interface RangeItem {
  domain: string;
  title: string;
  description: string;
  years: string;
  href?: string;
}

export const rangeItems: RangeItem[] = [
  {
    domain: 'Field sales',
    title: 'CRM System',
    description: 'Empowering field agents through smart tracking and reporting tools',
    years: '2019–20',
    href: '/projects/ivcrm/',
  },
  {
    domain: 'Customer support',
    title: 'Smart Ticketing System',
    description: 'Saving hours for support teams through automation',
    years: '2019',
  },
  {
    domain: 'Civic tech',
    title: 'ComePost',
    description: 'An innovative IT solution for efficient urban waste management',
    years: '2020',
    href: 'https://github.com/JayThadeshwar/ComePost',
  },
  {
    domain: 'Health',
    title: 'Health & Fitness Apps',
    description: 'Helped companies promote well-being',
    years: '2021–22',
  },
  {
    domain: 'Education',
    title: 'Vernacular Learning Tool',
    description: 'Helping students from regional language backgrounds navigate the digital world',
    years: '2021–22',
    href: '/projects/mesa/',
  },
  {
    domain: 'Science education',
    title: 'Virtual Chemistry Lab',
    description: 'Making science accessible for students without physical lab access',
    years: '2021',
    href: '/projects/cdac-virtual-lab/',
  },
  {
    domain: 'AI / ML',
    title: 'Exploring AI/ML',
    description:
      'An image captioning model, a chess engine, an NLP tool to identify difficult words, and price prediction models',
    years: '2021–23',
    href: '/projects/',
  },
];
