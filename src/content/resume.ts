import { RESUME } from './resume-link';

// What the choice a résumé link opens says (src/components/ResumeChoice.tsx). He keeps two résumés, one for
// design, front end, VR and video games and one for full stack, back end and forward deployed positions, and
// every résumé link of the site offers both, the design one first (his asks of Dec 7 and Dec 8).
//
// The words are his own, as he sent them on Dec 9: the title, the lead, and each kind's name and what it is for.
// So is the spelling: resume, with no accent, wherever a visitor reads or hears the word (scripts/check-resume.mjs
// holds the site to it). Close is a stand in. The two files are his to send: until they arrive, both kinds hand
// the one résumé the site has (./resume-link.ts). A kind's file is an address under public/downloads.
//
// bytes is how large a kind's file is, which its plate prints beside the file's type: scripts/check-resume.mjs
// holds it true to the file.
// picture is what the window of a kind's plate shows: a picture of its kind, and not the résumé's own page. It
// is the name of one picture under public/media/resume, twice as wide as it is tall as a project card's picture
// is, kept there at the widths below and in two forms (pictureOf). A window covers itself with it, held a little
// under its middle: nearly all of it on a wide screen, a band across it on a phone. The pictures are made from
// their masters by scripts/resume-pictures.mjs, and a picture is changed there, with no change here.
export const resume = {
  // The small label over the title.
  kicker: 'Resume',
  title: 'Two resumes',
  lead: 'I work across design and engineering, so I keep one for each.',
  // What the foot of each kind says, before its arrow.
  get: 'Download PDF',
  close: 'Close',
  // On the band of each plate: this word after the plate's number, and the file's type before its size.
  label: 'Resume',
  type: 'PDF',
  kinds: [
    // Its picture: a headset, a controller, and a tablet with its stylus.
    { name: 'The creative side', about: 'Full stack and AI, leaning toward design, 3D, VR and games.', file: RESUME, bytes: 252683, picture: 'design' },
    // Its picture: a stack of servers, copper cables and a keyboard.
    { name: 'The engineering side', about: 'Full stack and AI, leaning toward back end and forward deployed work.', file: RESUME, bytes: 252683, picture: 'engineering' },
  ],
} as const;

// The widths a picture is kept at, in pixels. A window is 236 to 680 CSS px wide, on screens of one to three
// pixels to one, and a browser takes the narrowest that fills its own: the first serves a screen of one pixel to
// one, the second a laptop of two, the third a phone of three and a large screen of two.
export const WIDTHS = [640, 880, 1152] as const;

// How wide a window's picture is drawn, for a browser to choose a width by before it has laid the choice out:
// one plate over the other in a narrow window, where a plate is as wide as the window less its margins; side by
// side from there, at one width up to a window 1440 px wide; and growing with the window past that, as the
// site's type does.
export const SIZES = '(max-width: 640px) calc(100vw - 84px), (max-width: 1440px) 390px, calc(210px + 12.3vw)';

// Where a kind's picture is: public/media/resume/<its name>-<a width>.avif, and the same as .webp beside it for
// a browser that does not read the first. Each form is said as a list of its widths, for the browser to choose
// one from.
export const pictureOf = (name: string): { avif: string; webp: string } => ({
  avif: WIDTHS.map((wide) => `/media/resume/${name}-${wide}.avif ${wide}w`).join(', '),
  webp: WIDTHS.map((wide) => `/media/resume/${name}-${wide}.webp ${wide}w`).join(', '),
});
