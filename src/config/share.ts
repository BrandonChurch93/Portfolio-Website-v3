import { hero } from '../content/hero';
import { SITE_NAME } from './site';
import { STILLS } from './stills';

// What a shared link shows: his own first paragraph and a picture of the hero's first screen. The words are his to
// approve. A page that says anything of its own about a shared link starts from these and changes what differs:
// Next replaces a page's whole block with the page's own, so a page that named only its address lost the picture,
// the site's name and the kind (the home page and All work did, until Nov 20).
const SHOT = STILLS.share;
const PICTURE = { url: SHOT.file, width: SHOT.keep.w, height: SHOT.keep.h, alt: `${hero.name}, ${hero.role}` };
// The home page's title, in a search result, a browser's tab, a bookmark and a shared link: his name, then the line
// above it in the hero. It says what he does, as the title of the portfolio this one replaces did, and it follows
// that line when the line changes. His name alone is a name other people share.
export const TITLE = `${SITE_NAME} · ${hero.role}`;

export const SHARE = {
  openGraph: { type: 'website' as const, siteName: SITE_NAME, title: TITLE, description: hero.lead, locale: 'en_US', images: [PICTURE] },
  twitter: { card: 'summary_large_image' as const, title: TITLE, description: hero.lead, images: [SHOT.file] },
};
