// What the hero says. The line, his name and the paragraph are his own, as he sent them: the line and the paragraph
// on Dec 8, to see in place before he locks them. The buttons' words and the preloader's word are stand ins,
// but for the spelling of the second button's, which is his (Dec 9): resume, with no accent, wherever a visitor
// reads or hears the word (scripts/check-resume.mjs holds the site to it).
import { RESUME } from './resume-link';

export const hero = {
  role: 'Inventor · Designer · Engineer',
  name: 'Brandon Church',
  lead: 'I conceive an idea, design the experience and engineer the product. It might be software, AI, a game, 3D art, virtual reality, or a physical product. I build each one to look and feel a generation ahead.',
  // No button here moves a visitor down this page (his ruling, Nov 16). One goes to the page of all his work, the
  // other is his résumé: pressed, it opens the choice between his two (./resume-link.ts, Dec 7).
  work: { label: 'View all work', href: '/work' },
  resume: { label: 'Download resume', href: RESUME },
  // What the preloader says while the first screen is made ready. A stand in: his to rewrite.
  loading: 'Loading',
} as const;
