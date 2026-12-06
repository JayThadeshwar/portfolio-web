/** Components injected into every MDX case study and post (no imports needed in content). */
import BeforeAfter from './BeforeAfter.astro';
import Callout from './Callout.astro';
import Figure from './Figure.astro';
import Metric from './Metric.astro';
import PullQuote from './PullQuote.astro';
import Table from './Table.astro';
import Why from './Why.astro';

export const mdxComponents = {
  BeforeAfter,
  Callout,
  Figure,
  Metric,
  PullQuote,
  Why,
  table: Table,
};
