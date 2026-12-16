'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { HOME, PAGE_TOP } from '../config/site';
import { hero } from '../content/hero';
import { CONTACT_PAGE, foot, nav as words } from '../content/site-pages';
import { ALL_WORK } from '../content/work-links';
import { lamp } from '../lamp/lamp';
import { useCarry } from './ending';
import { land } from './SiteFoot';
import styles from './SiteNav.module.css';

// The navigation (BRIEF.md, Open 34 and 36): the head of the page, flush with the top of the screen, with his name
// at its left, which goes home, and one link at its right, to the page of all his work, or home from that page.
// Before that link stands Contact (the review of Nov 28, number 175 of its list): Contact starts almost eight
// screens down the home page, and the only link to it was in the foot. It leads to a page of Contact's own and
// never down the home page: he does not want a visitor moved about a page (his words of Nov 28). On that page
// Contact turns to Home where it stands, as the one link does on the page of all his work (his words of Dec 6).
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
  const rule = useRef<HTMLSpanElement>(null);
  // A page opened with the address's ending keeps it on its links (./ending.tsx).
  const keep = useCarry();

  // The cursor's light as CSS variables, for the rule to catch. On the rule itself, which is all that reads them:
  // written on the page's root, every element of the page was styled again in every frame the light moved, about
  // 7 ms a frame in Safari on a page with the hero's world as pictures. Written on the navigation, it and all in it
  // were: with the pointer at rest the light drifts by itself, so that was every frame of a scroll.
  useEffect(() => lamp.subscribe((s) => {
    const style = rule.current?.style;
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

  // The arrow says which way a link goes: on to the page of all his work, or back to where a visitor came from.
  const arrow = (way: string) => <span className={styles.arrow} aria-hidden="true">{way === 'back' ? '\u2190' : '\u2192'}</span>;
  // The two links at the bar's right, by the page it stands on: Contact, which has no arrow, and the way on to the
  // page of all his work, or back to it from a project's page. The word that names the page a visitor is on turns
  // to Home where it stands: Work on the page of all his work, and Contact on the page Contact has to itself (his
  // words of Dec 6). Home is written once and drawn as every link is, so it is the same word, the same arrow and
  // the same going on both. No link of the bar leads to the page it stands on, but his name on the home page.
  const contact = { href: CONTACT_PAGE, label: foot.contact, way: '' };
  const home = { href: HOME, label: words.home, way: 'back' };
  const work = { href: ALL_WORK, label: words.work, way: here === 'project' ? 'back' : 'on' };
  const links = here === 'work' ? [contact, home] : here === 'contact' ? [home, work] : [contact, work];
  // On the home page his name takes the page to its top, and the address goes up with it: a place it still names
  // (as /#contact) comes off it as a new entry, before the page moves, as in the foot (SiteFoot.tsx). A press that
  // asks for a new tab or window stays the browser's. It is the bar's one link to the page it stands on: the router
  // does not take a link to the address the page is already at, so left to it the press did nothing. On the page
  // Contact has to itself the bar has no such link, and the foot's link to that page still goes up (SiteFoot.tsx).
  const up = (own: boolean) => (e: MouseEvent) => {
    if (!own || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (location.hash) history.pushState(null, '', location.pathname + location.search);
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  // "Skip to content". Left to the browser, a press made an entry in its history that the router had not marked as
  // its own. The router does not answer Back or Forward to such an entry that holds nothing: after the press and a
  // link to another page, Back showed that other page under this page's address. And it loads the whole page again
  // for one that holds anything, so neither bar could keep its category there (./chosen.ts, ./lab/kept.ts).
  // So the entry is made here, as the name's is above: the router marks an entry made by history.pushState as it
  // is made. It is handed what the entry before it held, so a category picked before the press goes with it, and
  // all of that but the mark: given the mark, the router takes the entry for a write of its own and is not told the
  // address. Then the page does what the browser did. It goes to the block, in one jump for everyone, and the
  // block takes the keyboard as it does for the foot's way up (./SiteFoot.tsx): nothing is ringed, the next Tab is
  // the first control of the content, and Shift and Tab the last of the navigation.
  // An address that already names the block gets no second entry. Where the browser refuses the entry the page
  // goes all the same. A press that asks for a new tab or window stays the browser's, and with no script the link
  // is the plain link it was.
  const skip = (e: MouseEvent) => {
    const main = document.getElementById(MAIN);
    if (!main || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (location.hash !== `#${MAIN}`) {
      const own = { ...history.state };
      delete own.__NA;
      try {
        history.pushState(own, '', `#${MAIN}`);
      } catch { /* no entry is made */ }
    }
    main.scrollIntoView({ behavior: 'instant' });
    land(main);
  };
  // The net under that. The router marks the entry it wakes on and each one it makes or is told of, and never one
  // the browser left by itself: the entry a page was opened on, where "Skip to content" was pressed before the
  // page's script was awake (that press is still the browser's), or one made for a name put onto the address by
  // hand. The router does not answer Back or Forward to an entry that holds nothing, so whatever page it showed
  // stayed under that entry's address. Here it is answered, and only there: an entry that holds anything is left to
  // the router, which shows its own and loads the page again for any other. Under this page's own address, the one
  // the bar woke under, the router is told the address, as it is for the name's entry above, and marks the entry:
  // the page is not moved and the keyboard stays where it is. Under another page's address the page is loaded
  // again, as the router itself does for an entry that holds something without its mark.
  useEffect(() => {
    const path = location.pathname;
    const come = (e: PopStateEvent) => {
      if (e.state || history.state) return;
      if (location.pathname === path) history.replaceState(null, '', location.href);
      else location.reload();
    };
    addEventListener('popstate', come);
    return () => removeEventListener('popstate', come);
  }, []);
  return (
    <nav className={styles.nav} aria-label={words.label} data-state={state} data-here={here} data-board={board ? '' : undefined}>
      <a href={`#${MAIN}`} className={styles.skip} onClick={skip}>{words.skip}</a>
      <span className={styles.ground} aria-hidden="true" />
      <span ref={rule} className={styles.rule} aria-hidden="true" />
      <div className={styles.bar}>
        <Link href={keep(HOME)} className={styles.name} aria-current={here === 'home' ? 'page' : undefined} onClick={up(here === 'home')}>{hero.name}</Link>
        {/* The first of the two is set as Contact is (the sheet's .contact), whichever it is: the same room before
            the link after it, and on a screen that keeps the one link it is not drawn. */}
        {links.map((l, i) => <Link key={l.href} href={keep(l.href)} className={i ? styles.link : `${styles.link} ${styles.contact}`} data-way={l.way || undefined}>{l.way === 'back' && arrow(l.way)}{l.label}{l.way === 'on' && arrow(l.way)}</Link>)}
      </div>
    </nav>
  );
}
