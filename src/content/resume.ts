import { RESUME } from './resume-link';

// What the choice a résumé link opens says (src/components/ResumeChoice.tsx). He keeps two résumés, one for
// design, 3D and VR and one for full stack development and AI, and every résumé link of the site offers both (his
// ask of Dec 7).
//
// The words are stand ins and his to write. The two files are his to send: until they arrive, both kinds hand the
// one résumé the site has (./resume-link.ts). A kind's file is an address under public/downloads.
export const resume = {
  title: 'Two résumés',
  lead: 'I keep two. Pick the one closer to the role you have in mind.',
  // What the foot of each kind says, before its arrow.
  get: 'Download PDF',
  close: 'Close',
  kinds: [
    { name: 'Design, 3D and VR', about: 'For roles like the work on this site: design, 3D and VR experiences.', file: RESUME },
    { name: 'Full stack and AI', about: 'For engineering roles: full stack development, with a heavy focus on AI.', file: RESUME },
  ],
} as const;
