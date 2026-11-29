import { contact } from '../content/contact';
import { hero } from '../content/hero';
import type { ProjectPage } from '../content/projects';
import type { WorkItem } from '../content/work';
import { SITE_NAME, SITE_URL } from './site';

// What the site says of itself to a search engine in the vocabulary search engines share (schema.org, written as
// JSON-LD): that this is his site, who he is, and what each project is. Every word is read from what the pages
// already say, so none of it can drift from them. The portfolio this one replaces said the first two as well.
const HOME_PAGE = `${SITE_URL}/`, SITE = `${HOME_PAGE}#site`, PERSON = `${HOME_PAGE}#person`;
const abs = (path: string): string => `${SITE_URL}${path}`;

// The home page: the site, which is what gives a search result its site name. The page, as his profile. And him:
// his name, the line above it as what he does, his paragraph, his portrait, and the profiles the footer links to.
export const homeSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': SITE, url: HOME_PAGE, name: SITE_NAME, inLanguage: 'en', publisher: { '@id': PERSON } },
    { '@type': 'ProfilePage', '@id': `${HOME_PAGE}#profile`, url: HOME_PAGE, name: SITE_NAME, inLanguage: 'en', isPartOf: { '@id': SITE }, mainEntity: { '@id': PERSON } },
    {
      '@type': 'Person',
      '@id': PERSON,
      name: hero.name,
      url: HOME_PAGE,
      jobTitle: hero.role.split(' · '),
      description: hero.lead,
      image: abs('/media/portrait-1600.webp'),
      sameAs: contact.foot.links.map((link) => link.href).filter((href) => href.startsWith('https://')),
    },
  ],
});

// A project's page: the work, and that he made it. Its picture is the card's, unless that is a stand in.
export const projectSchema = (item: WorkItem, page: ProjectPage) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  '@id': `${abs(item.page)}#work`,
  url: abs(item.page),
  name: item.name,
  description: page.sub,
  abstract: item.line,
  genre: item.kind,
  dateCreated: item.year,
  keywords: item.tags.join(', '),
  ...(item.picture.src.includes('/stand-in-') ? {} : { image: abs(item.picture.src) }),
  inLanguage: 'en',
  creator: { '@type': 'Person', '@id': PERSON, name: SITE_NAME, url: HOME_PAGE },
});
