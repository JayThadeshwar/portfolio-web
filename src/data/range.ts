/**
 * "Solutions across industries": Jay's own list (2026-12-06), lightly edited for flow.
 * Each row gets a project colour; emoji from the original list became domain labels.
 */
import type { projectColors } from '@/content.config';

export interface RangeItem {
  domain: string;
  title: string;
  description: string;
  years: string;
  color: (typeof projectColors)[number];
  href?: string;
}

export const rangeItems: RangeItem[] = [
  {
    domain: 'Field sales',
    title: 'CRM System',
    description: 'Smart tracking and reporting tools that empower field agents',
    years: '2019–20',
    color: 'blue',
    href: '/projects/ivcrm/',
  },
  {
    domain: 'Customer support',
    title: 'Smart Ticketing System',
    description: 'Automation that saves support teams hours',
    years: '2019',
    color: 'violet',
  },
  {
    domain: 'Civic tech',
    title: 'ComePost',
    description: 'An IT solution for managing urban food waste efficiently',
    years: '2020',
    color: 'teal',
    href: 'https://github.com/JayThadeshwar/ComePost',
  },
  {
    domain: 'Health',
    title: 'Health & Fitness Apps',
    description: 'Apps that helped companies promote well-being',
    years: '2021–22',
    color: 'coral',
  },
  {
    domain: 'Education',
    title: 'Vernacular Learning Tool',
    description: 'Helping students from regional language backgrounds navigate the digital world',
    years: '2021–22',
    color: 'lime',
    href: '/projects/mesa/',
  },
  {
    domain: 'Science education',
    title: 'Virtual Chemistry Lab',
    description: 'Making science accessible to students without a physical lab',
    years: '2021',
    color: 'amber',
    href: '/projects/cdac-virtual-lab/',
  },
  {
    domain: 'AI / ML',
    title: 'Exploring AI/ML',
    description: 'An image captioning model, a chess engine, an NLP tool that spots difficult words, and price prediction models',
    years: '2021–23',
    color: 'blue',
    href: '/projects/',
  },
];
