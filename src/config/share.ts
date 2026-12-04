import { hero } from '../content/hero';
import { LAUNCHED, SITE_NAME, SITE_URL } from './site';
import { STILLS } from './stills';

// What a shared link shows: his own first paragraph and a picture of the hero's first screen. The words are his to
// approve. A page that says anything of its own about a shared link starts from these and changes what differs:
// Next replaces a page's whole block with the page's own, so a page that named only its address lost the picture,
// the site's name and the kind (the home page and All work did, until Nov 20).

// Where a shared link's picture is fetched from. The service a link is sent through draws the preview, and asks for
// the picture by its whole address: the address this build is served at. Vercel names that itself while it builds
// (the project's own address: his domain once it points here, Vercel's address for the project until then), so it
// is written nowhere. Built anywhere else, his domain. Until Nov 28 it was always his domain, which still served
// the portfolio this one replaces: a link sent before the launch showed no picture.
// Once the site is launched it is his domain, said once in ./site: Vercel names the shortest of a project's
// addresses, which is his domain's bare form, and that one only passes a visitor on.
const SERVED = !LAUNCHED && process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : SITE_URL;
export const pictureAt = (file: string): string => `${SERVED}${file}`;
const SHOT = { ...STILLS.share, file: pictureAt(STILLS.share.file) };
const PICTURE = { url: SHOT.file, width: SHOT.keep.w, height: SHOT.keep.h, alt: `${hero.name}, ${hero.role}` };
// The home page's title, in a search result, a browser's tab, a bookmark and a shared link: his name, then the line
// above it in the hero. It says what he does, as the title of the portfolio this one replaces did, and it follows
// that line when the line changes. His name alone is a name other people share.
export const TITLE = `${SITE_NAME} · ${hero.role}`;

export const SHARE = {
  openGraph: { type: 'website' as const, siteName: SITE_NAME, title: TITLE, description: hero.lead, locale: 'en_US', images: [PICTURE] },
  twitter: { card: 'summary_large_image' as const, title: TITLE, description: hero.lead, images: [SHOT.file] },
};
