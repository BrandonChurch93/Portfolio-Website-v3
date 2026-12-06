// The words of the plain pages: a page that does not exist, a page that broke, and a page not built yet. Stand ins:
// his to rewrite.
export const pages = {
  missing: { label: '404', title: 'This page is not here.', note: 'The address may be mistyped, or the page may have moved.', home: 'Back to the start' },
  broken: { label: 'Error', title: 'Something on this page broke.', note: 'It is not you. Try it again, or go back to the start.', again: 'Try again', home: 'Back to the start' },
} as const;

// The navigation: his name, which is the hero's own, and one link. On the page of all his work the link goes home.
// Its link to Contact says what the foot's does (foot.contact, below), and on the page Contact has to itself that
// link turns to the same Home.
export const nav = { label: 'Site', work: 'Work', home: 'Home', skip: 'Skip to content' } as const;

// The foot of every page: the names of its two groups of links and its way back up. Stand ins, his to rewrite.
export const foot = { site: 'Site', elsewhere: 'Elsewhere', contact: 'Contact', top: 'Back to top' } as const;

// The page Contact has to itself (number 175 of the review of Nov 28). The bar's link and the foot's lead here. Its
// name in the tab is Contact's own title (src/content/contact.ts), a stand in as that is.
export const CONTACT_PAGE = '/contact';

// The page of all his work. It is called Work (his word, Dec 3 and Dec 4), here, in the foot of every page and on a
// project's way back to it. The lead is his live site's own line. The rest are stand ins, his to rewrite.
export const allWork = {
  title: 'Work',
  lead: 'The full catalog. Everything here is real and running, and the list grows as I build.',
  project: 'project',
  projects: 'projects',
  standIn: 'stand in',
  standIns: 'stand ins',
  all: 'All',
  subs: 'sub categories',
  close: { line: 'Have something in mind?', button: 'Get in touch' },
} as const;

// The page his photography has to itself. Photography left the category bar (his thought of Dec 2, in the proposal
// he said yes to on Dec 3), and a small link near the foot of the page of all his work leads here: "a hidden
// bonus", in his words. The link's words are his own ("hey I also do photography"). The pictures are his alone to
// supply, so until he does the page says they are coming, in words that are stand ins and his to rewrite. It is in
// no sitemap and is kept from search engines until it has pictures (src/app/photography/page.tsx).
export const PHOTOGRAPHY_PAGE = '/photography';
// Whether the page of all his work draws the link to it. Until his pictures are in, the page says it is not ready,
// and a visitor who follows the link lands on that (the launch read of Dec 5). So the link waits with the
// pictures: when they are in, this turns true and nothing else changes.
export const PHOTOGRAPHY_LINKED: boolean = false;
export const photography = {
  link: 'I also do photography',
  label: 'Photography',
  title: 'The photographs are coming.',
  note: 'This page is not ready yet. The rest of my work is one step back.',
  back: 'Back to Work',
} as const;

// A project's own page: the names of its parts and its ways out. Stand ins, his to rewrite.
export const projectPage = {
  parts: { why: 'Why I built this', what: 'What this is', how: 'How it works', built: 'Built with', note: 'About it' },
  standIn: 'Stand in',
  why: 'Not written yet. This is where the reason goes: what was missing, who it was for, and what his part in it was.',
  note: 'Not written yet. This is where his words go: what this was, what he was after, and the one thing in it worth a closer look.',
  more: (n: number) => `Show all ${n}`,
  fewer: 'Show fewer',
  prev: 'Previous',
  next: 'Next',
  all: 'Work',
  open: 'Open large',
  play: 'Play the film',
  close: 'Close',
  video: 'Video',
  picture: 'Picture',
} as const;
