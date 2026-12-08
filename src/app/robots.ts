import type { MetadataRoute } from 'next';
import { LAUNCHED, SITE_URL } from '../config/site';

// Every page may be read, before the launch as after it, and the studies by no reader. Until Dec 8 this file shut
// every reader out of every page until the launch, to keep the site out of the search engines. It did not need to:
// each page says of itself that it is not to be listed (src/app/layout.tsx), every address of the host's own carries
// the header that says so (next.config.ts), and a search engine obeys those two only where this file lets it read
// the page. What the file did do was turn away a page reader he sent to the site himself (his word, Dec 8: "Can you
// maybe change the setting so that they can view it"). The sitemap is named once the site is on his domain.
export default function robots(): MetadataRoute.Robots {
  const rules = { userAgent: '*', allow: '/', disallow: '/lab/' };
  return LAUNCHED ? { rules, sitemap: `${SITE_URL}/sitemap.xml` } : { rules };
}
