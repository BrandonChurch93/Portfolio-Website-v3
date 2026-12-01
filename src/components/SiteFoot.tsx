'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';
import { HOME } from '../config/site';
import { contact } from '../content/contact';
import { hero } from '../content/hero';
import { foot as words, nav } from '../content/site-pages';
import { ALL_WORK } from '../content/work';
import { FootLight } from './FootLight';
import styles from './SiteFoot.module.css';

// The id the Contact section carries (src/components/lab/ContactLab.tsx).
const CONTACT = 'contact';

// Hands the keyboard to a place in the page, as a browser does when it follows a link to that place: nothing there
// is ringed, and the next Tab starts from it. The place can take the keyboard only for as long as it has it, so a
// press of the pointer on it still gives it nothing and Tab does not stop on it.
function land(place: HTMLElement | null) {
  if (!place || document.activeElement === place) return;
  const own = place.hasAttribute('tabindex'), ring = place.style.outline;
  const leave = () => {
    if (!own) place.removeAttribute('tabindex');
    place.style.outline = ring;
    if (!place.getAttribute('style')) place.removeAttribute('style');
  };
  if (!own) place.tabIndex = -1;
  place.style.outline = 'none';
  place.addEventListener('blur', leave, { once: true });
  place.focus({ preventScroll: true });
  if (document.activeElement === place) return;
  place.removeEventListener('blur', leave);
  leave();
}

// The foot of every page (BRIEF.md, Open 35): who he is at the left, where the site goes and where else he can be
// found at the right, and under a hairline the line that says who made it and a way back to the top. The same on
// every page. On the home page it is sized on the page's own board, so it grows with the screen as everything
// over it does.
export function SiteFoot({ here = 'page' }: { here?: 'home' | 'work' | 'page' }) {
  const router = useRouter();
  const out = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});
  // The page goes up and the keyboard goes up with it, to the start of the page's main block, where the page's own
  // "Skip to content" puts it: the next Tab is the first control of the page's content, and Shift and Tab the last
  // of the navigation. Left at the foot, the next Tab left the page, and Shift and Tab threw the page back down.
  // Not to the navigation itself: it stays on the screen for as long as it holds the keyboard.
  // The address goes up with the page. A place it still names (as /#contact after a press on Contact) comes off
  // it as a new entry, before the page moves, so the Back button returns to that place and a reload shows the top.
  const up = () => {
    if (location.hash) history.pushState(null, '', location.pathname + location.search);
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    land(document.querySelector<HTMLElement>('main'));
  };
  // The router does not take a link to the address the page is already at: Home did nothing on the home page, All
  // work did nothing on the page of all his work, and Contact worked once, since its first press leaves the address
  // naming it. Nor does it move the page when a press changes more of the address than the place it names: with a
  // query in the address Contact did nothing at all. There the foot does the going. A link to the page it stands
  // on goes up, as the name in the navigation does on the home page. Contact is the router's from the page's plain
  // address, so the address and the Back button are as they were. From any other address of the home page it is
  // the foot's, by the call the router itself makes, and the address stays as it is. A press that asks for a new
  // tab or window stays the browser's. The keyboard goes where the page goes: to the Contact section, on the
  // router's press as on the foot's.
  const aside = (e: MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
  const top = (e: MouseEvent) => {
    if (aside(e)) return;
    e.preventDefault();
    up();
  };
  const toContact = (e: MouseEvent) => {
    if (aside(e)) return;
    const place = document.getElementById(CONTACT);
    land(place);
    if (!(location.hash || location.search)) return;
    e.preventDefault();
    place?.scrollIntoView();
  };
  // A link of the foot that leads to another page. The keyboard's arrival on it glides the page down to it
  // (src/styles/global.css), and a press before that glide had ended opened the new page off its place: Chrome's
  // engine adds the step the glide has just made to the place the router puts the page at, so Contact stood past its
  // place, and Home and All work below their top. The page is told to stand where it is, and the foot does the going
  // one frame of the page later: told to stand and put with no frame between, the page still lands a step off. A
  // page that is not being drawn makes no frame, so there the link goes as it always has.
  const away = (href: string) => (e: MouseEvent) => {
    if (aside(e) || document.hidden) return;
    e.preventDefault();
    scrollTo({ top: scrollY, left: scrollX, behavior: 'instant' });
    requestAnimationFrame(() => router.push(href));
  };
  const site = [
    { label: nav.home, href: HOME, now: here === 'home' },
    { label: nav.work, href: ALL_WORK, now: here === 'work' },
    { label: words.contact, href: `${HOME}#${CONTACT}`, now: false, press: here === 'home' ? toContact : undefined },
  ];
  return (
    <footer className={styles.foot} data-here={here}>
      <FootLight />
      <div className={styles.who}>
        <p className={styles.name}>{hero.name}</p>
        <p className={styles.role}>{hero.role}</p>
        <p className={styles.based}>{contact.based}</p>
      </div>
      <div className={styles.group}>
        <p className={styles.label} id="foot-site">{words.site}</p>
        <ul aria-labelledby="foot-site">
          {site.map((l) => <li key={l.label}><Link href={l.href} aria-current={l.now ? 'page' : undefined} onClick={l.now ? top : l.press ?? away(l.href)}>{l.label}</Link></li>)}
        </ul>
      </div>
      <div className={styles.group}>
        <p className={styles.label} id="foot-elsewhere">{words.elsewhere}</p>
        <ul aria-labelledby="foot-elsewhere">
          {contact.foot.links.filter((l) => !('held' in l)).map((l) => <li key={l.label}><a href={l.href} {...out(l.href)} download={l.href.endsWith('.pdf') || undefined}>{l.label}</a></li>)}
        </ul>
      </div>
      <div className={styles.base}>
        <p suppressHydrationWarning>{contact.foot.line} · © {new Date().getFullYear()}</p>
        <button type="button" className={styles.top} onClick={up}>{words.top} <span aria-hidden="true">↑</span></button>
      </div>
    </footer>
  );
}
