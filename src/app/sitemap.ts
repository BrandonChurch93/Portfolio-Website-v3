import type { MetadataRoute } from 'next';
import { SITE_URL } from '../config/site';
import { projects, standsIn } from '../content/projects';
import { CONTACT_PAGE } from '../content/site-pages';
import { ALL_WORK, madePages } from '../content/work';

// Every page a visitor is meant to find: the home page, the page of all his work, Contact's own page, each real
// project's own and each project's page about how it was made. A stand in's page is left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const real = projects.filter((p) => !standsIn(p.slug));
  return ['/', ALL_WORK, CONTACT_PAGE, ...real.map((p) => `${ALL_WORK}/${p.slug}`), ...madePages()].map((path) => ({ url: `${SITE_URL}${path === '/' ? '' : path}` }));
}
