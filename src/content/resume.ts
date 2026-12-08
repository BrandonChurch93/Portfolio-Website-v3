import { RESUME } from './resume-link';

// What the choice a résumé link opens says (src/components/ResumeChoice.tsx). He keeps two résumés, one for
// design, 3D and VR and one for full stack development and AI, and every résumé link of the site offers both (his
// ask of Dec 7).
//
// The words are stand ins and his to write. The two files are his to send: until they arrive, both kinds hand the
// one résumé the site has (./resume-link.ts). A kind's file is an address under public/downloads.
//
// bytes is how large a kind's file is, which its plate prints beside the file's type. When a file is changed or
// another is added, scripts/resume-page.mjs writes the figure again and makes the picture of the file's first
// page, and scripts/check-resume.mjs holds both true.
export const resume = {
  // The small label over the title.
  kicker: 'Résumé',
  title: 'Two résumés',
  lead: 'I keep two. Pick the one closer to the role you have in mind.',
  // What the foot of each kind says, before its arrow.
  get: 'Download PDF',
  close: 'Close',
  // On the band of each plate: this word after the plate's number, and the file's type before its size.
  label: 'Résumé',
  type: 'PDF',
  kinds: [
    { name: 'Design, 3D and VR', about: 'For roles like the work on this site: design, 3D and VR experiences.', file: RESUME, bytes: 252683 },
    { name: 'Full stack and AI', about: 'For engineering roles: full stack development, with a heavy focus on AI.', file: RESUME, bytes: 252683 },
  ],
} as const;

// The picture of a file's first page, which the window of its plate shows: public/media/resume/<the file's own
// name>.webp, made by scripts/resume-page.mjs.
export const pageOf = (file: string): string => file.replace(/^\/downloads\/(.+)\.pdf$/, '/media/resume/$1.webp');
