'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { HOME, PAGE_TOP } from '../config/site';
import { hero } from '../content/hero';
import { CONTACT_PAGE, foot, nav as words } from '../content/site-pages';
import { ALL_WORK } from '../content/work';
import { lamp } from '../lamp/lamp';
import { useCarry } from './ending';
import styles from './SiteNav.module.css';

// The navigation (BRIEF.md, Open 34 and 36): the head of the page, flush with the top of the screen, with his name
// at its left, which goes home, and one link at its right, to the page of all his work, or home from that page.
// Before that link stands Contact (the review of Nov 28, number 175 of its list): Contact starts almost eight
// screens down the home page, and the only link to it was in the foot. It leads to a page of Contact's own and
// never down the home page: he does not want a visitor moved about a page (his words of Nov 28).
// Nothing else, and no box: a rule of copper under it, as the foot has over it. It stands at the top of a page,
// leaves as the page is scrolled down so nothing lies over the stream or the work, and comes back the moment the
// page is scrolled up or something in it takes the keyboard's focus.
const NAV = { top: PAGE_TOP, slack: 6 };

// The id a page's main block carries, for the link that skips to it.
export const MAIN = 'main';

// board: the page under it is drawn on the board that grows with the screen, as the home page is, and the head
// grows with it.
export function SiteNav({ here, board }: { here: 'home' | 'work' | 'project' | 'contact'; board?: boolean }) {
  const [state, setState] = useState<'top' | 'shown' | 'away'>('top');
  const bar = useRef<HTMLElement>(null);
  // A page opened with the address's ending keeps it on its links (./ending.tsx).
  const keep = useCarry();

  // The cursor's light as CSS variables, for the rule to catch. On the navigation itself, which is all that reads
  // them: written on the page's root, every element of the page was styled again in every frame the light moved,
  // about 7 ms a frame in Safari on a page with the hero's world as pictures.
  useEffect(() => lamp.subscribe((s) => {
    const style = bar.current?.style;
    if (!style) return;
    style.setProperty('--lamp-x', `${s.px.toFixed(0)}px`);
    style.setProperty('--lamp-y', `${s.py.toFixed(0)}px`);
  }), []);

  useEffect(() => {
    let last = scrollY;
    const read = () => {
      const y = scrollY;
      if (y < NAV.top) setState('top');
      else if (y > last + NAV.slack) setState('away');
      else if (y < last - NAV.slack) setState('shown');
      else return;
      last = y;
    };
    if (scrollY >= NAV.top) setState('shown');
    addEventListener('scroll', read, { passive: true });
    return () => removeEventListener('scroll', read);
  }, []);

  // The arrow says which way the link goes: on to the page of all his work, or back to where a visitor came from.
  const to = here === 'work' ? { href: HOME, label: words.home, way: 'back' } : { href: ALL_WORK, label: words.work, way: here === 'project' ? 'back' : 'on' };
  const arrow = <span className={styles.arrow} aria-hidden="true">{to.way === 'back' ? '\u2190' : '\u2192'}</span>;
  // On the home page his name takes the page to its top, and the address goes up with it: a place it still names
  // (as /#contact) comes off it as a new entry, before the page moves, as in the foot (SiteFoot.tsx). A press that
  // asks for a new tab or window stays the browser's. On the page Contact has to itself the bar's Contact does the
  // same: the router does not take a link to the address the page is already at, so left to it the press did
  // nothing, and the foot's link to the page it stands on goes up too.
  const up = (own: boolean) => (e: MouseEvent) => {
    if (!own || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (location.hash) history.pushState(null, '', location.pathname + location.search);
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <nav ref={bar} className={styles.nav} aria-label={words.label} data-state={state} data-here={here} data-board={board ? '' : undefined}>
      <a href={`#${MAIN}`} className={styles.skip}>{words.skip}</a>
      <span className={styles.ground} aria-hidden="true" />
      <span className={styles.rule} aria-hidden="true" />
      <div className={styles.bar}>
        <Link href={keep(HOME)} className={styles.name} aria-current={here === 'home' ? 'page' : undefined} onClick={up(here === 'home')}>{hero.name}</Link>
        {/* It has no arrow: the arrow is the one link's way on or back. On its own page it is marked as the page a
            visitor is on, as the foot marks its links. */}
        <Link href={keep(CONTACT_PAGE)} className={`${styles.link} ${styles.contact}`} aria-current={here === 'contact' ? 'page' : undefined} onClick={up(here === 'contact')}>{foot.contact}</Link>
        <Link href={keep(to.href)} className={styles.link} data-way={to.way}>{to.way === 'back' && arrow}{to.label}{to.way === 'on' && arrow}</Link>
      </div>
    </nav>
  );
}
