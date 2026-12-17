'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { GATES } from '../../config/gates';
import { BOARD } from '../../hero/board';
import { createHub, type Whole } from '../../whole/hub';
import { Crucible } from '../Crucible';
import { Hung } from '../Hung';
import { Places } from '../Places';
import { SiteFoot } from '../SiteFoot';
import { MAIN, SiteNav } from '../SiteNav';
import { Walls } from '../Walls';
import { ContactLab } from './ContactLab';
import { HeroLab } from './HeroLab';
import { SkillsLab } from './SkillsLab';
import { WorkLab } from './WorkLab';
import styles from './WholeLab.module.css';

// The whole page so far (BRIEF.md, Settled, "The whole page so far"): Work, Skills and About, and Contact with its
// plain footer, in that order, each as it is on its own page, with one stream from the top of Work to the stone.
// Each section lays itself out and runs its own stage, and the hub mounts the one stream (src/whole/hub.ts).
// The hero is on top of it, with the stream running from the city's main fall into Work, and the navigation over
// all of it (BRIEF.md, Open 34). The site's foot stands under it. The opening is missing on purpose. ?ui=0 hides the
// navigation, for a still of the page alone.
export function WholeLab() {
  const page = useRef<HTMLElement>(null);
  // Made with the page and not after it, so the sections are in the page's own HTML: made in an effect, the page
  // was sent with no words in it at all.
  const [hub] = useState<Whole>(() => createHub(() => page.current, () => ({ hero: matchMedia(`(min-width: ${BOARD.least}px)`).matches })));
  const [ui, setUi] = useState(true);
  const at = useCallback(() => page.current, []);
  // Whether this is a screen of the gates (src/config/gates.ts). The Crucible asks once whether it may be built:
  // it is made anew when a screen is turned into the gates or out of them, and asks again.
  const [gates, setGates] = useState(false);
  useEffect(() => {
    const narrow = matchMedia(GATES), is = () => setGates(narrow.matches);
    is();
    narrow.addEventListener('change', is);
    return () => narrow.removeEventListener('change', is);
  }, []);

  useEffect(() => {
    setUi(new URLSearchParams(location.search).get('ui') !== '0');
    hub.wake();
    return () => hub.dispose();
  }, [hub]);

  // The lighter band behind WORK (number 361). Chrome on a Mac may hand a strip of the page that holds nothing but
  // the ground's one colour to the system as a plain colour and the strips beside it as painted pictures, and a
  // screen may show the two a shade apart. The home page marks html, and src/styles/global.css has the two ways
  // (it says what each does). With no word in the address: own. ?ground=one tries the other way, and ?ground=none
  // is the page with neither.
  useEffect(() => {
    const asked = new URLSearchParams(location.search).getAll('ground');
    const way = asked.length === 0 ? 'own' : asked.length === 1 && (asked[0] === 'one' || asked[0] === 'own') ? asked[0] : '';
    if (!way) return;
    const root = document.documentElement;
    root.dataset.ground = way;
    return () => { delete root.dataset.ground; };
  }, []);

  return (
    <>
    {ui && <SiteNav here="home" />}
    <main ref={page} id={MAIN} className={styles.page}>
      {/* The planet's pieces down the page, at four depths (src/components/Hung.tsx): here the two behind the page's own. */}
      <Hung page={at} part="back" />
      {/* The painted places behind the page on a screen of the gates (src/components/Places.tsx): under everything the page says. */}
      <Places page={at} hub={hub} />
      {/* The quarry at Work's sides (src/components/Walls.tsx): it lies over the page, where the hung pieces lie. */}
      <Walls page={at} told={hub.told()} />
      <HeroLab hub={hub} />
      <WorkLab hub={hub} under />
      <SkillsLab hub={hub} />
      <ContactLab hub={hub} />
      {/* The Crucible at Work's foot (src/components/Crucible.tsx): over the page and under the two nearer depths of the hung pieces. */}
      <Crucible key={gates ? 'gates' : 'wide'} page={at} hub={hub} />
      <Hung page={at} part="front" />
    </main>
    <SiteFoot here="home" />
    </>
  );
}
