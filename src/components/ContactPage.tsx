'use client';

import { ContactFrame } from './ContactFrame';
import { SiteFoot } from './SiteFoot';
import { MAIN, SiteNav } from './SiteNav';

// The page Contact has to itself (the review of Nov 28, number 175), as he asked for it on Dec 4: the form in the
// middle of the screen, and a place of its own behind it. Under the site's bar, the frame (./ContactFrame.tsx: the
// word, the one form every page stands, and the slot for what is behind them), and under that the site's foot, as
// on every page but the home page. The home page's Contact keeps its tower, its pad and its rocket
// (./lab/ContactLab.tsx): none of that is on this page, and no stream.
// What stands behind is the frame's to be given (scene). With none given it is the wall the page of all his work
// stands on, until he has picked the place.
export function ContactPage() {
  return (
    <>
      <SiteNav here="contact" />
      <main id={MAIN}>
        <ContactFrame />
      </main>
      <SiteFoot here="contact" />
    </>
  );
}
