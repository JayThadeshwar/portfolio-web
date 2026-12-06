/** Components injected into every MDX case study and post (no imports needed in content). */
import BeforeAfter from './BeforeAfter.astro';
import Callout from './Callout.astro';
import Decision from './Decision.astro';
import Figure from './Figure.astro';
import Metric from './Metric.astro';
import Sidenote from './Sidenote.astro';
import SidenoteRef from './SidenoteRef.astro';
import Table from './Table.astro';

export const mdxComponents = {
  BeforeAfter,
  Callout,
  Decision,
  Figure,
  Metric,
  Sidenote,
  SidenoteRef,
  table: Table,
};
