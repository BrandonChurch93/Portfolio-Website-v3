'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ComponentType } from 'react';
import { RESUME } from '../content/resume-link';

// What the choice is given: the link that opened it, whether the keyboard pressed that link, and what to call
// once it has closed.
export interface ChoiceProps {
  by: HTMLAnchorElement;
  keyed: boolean;
  onClose: () => void;
}

// A résumé link of the site, wherever it stands: the link the press or the pointer is on, or nothing. It is known
// by the one address every résumé link carries (src/content/resume-link.ts), so a link added later is one too.
// The two links inside the choice hand their files and are not among them.
const link = (at: EventTarget | null): HTMLAnchorElement | null => {
  const a = at instanceof Element ? at.closest('a[href]') : null;
  return a instanceof HTMLAnchorElement && a.getAttribute('href') === RESUME && !a.closest('dialog') ? a : null;
};

// The choice is fetched once, when a visitor first reaches for a résumé link. A fetch that failed is tried again
// at the next reach.
let coming: Promise<ComponentType<ChoiceProps>> | null = null;
const fetched = () => (coming ??= import('./ResumeChoice').then((m) => m.ResumeChoice, (e) => { coming = null; throw e; }));

// Where the choice cannot be fetched (the connection dropped, say), the press does what it did before there was a
// choice: it hands the file. The press this makes is the door's own and is let through.
let handing = false;
const hand = () => {
  const a = document.createElement('a');
  a.href = RESUME;
  a.download = '';
  a.hidden = true;
  document.body.append(a);
  handing = true;
  try { a.click(); } finally { handing = false; a.remove(); }
};

// The door every résumé link opens (his ask of Dec 7): a press on one opens the choice between his two résumés
// (./ResumeChoice.tsx) where it used to hand the one file. It stands in the layout, so it is on every page, and it
// listens at the document, so the hero's button and the foot's link are the plain links they were: with scripts
// off, or before the page's scripts have come, a press still hands the file. The choice and its rules are no part
// of any page: they are fetched when the pointer comes onto a résumé link, when the keyboard does, or at the press
// itself, and nobody who never reaches for one fetches them.
// A press that asks for something else stays the browser's: one with a key held (a new tab, a new window, a save)
// and one that is not the main button.
export function ResumeDoor() {
  const [asked, setAsked] = useState<(Omit<ChoiceProps, 'onClose'> & { n: number; View: ComponentType<ChoiceProps> }) | null>(null);
  // One choice at a time. Until the one a press asked for has closed, a second press on a résumé link (a double
  // click's, come before the choice is up) is taken and does nothing: it opens no second choice and hands no file.
  const busy = useRef(false);
  useEffect(() => {
    let n = 0, here = true;
    const near = (e: Event) => { if (link(e.target)) fetched().catch(() => {}); };
    const press = (e: MouseEvent) => {
      const by = link(e.target);
      if (!by || handing || e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      // A press the keyboard makes has no count of clicks.
      const keyed = e.detail === 0;
      fetched().then(
        (View) => { if (here) setAsked({ by, keyed, n: n += 1, View }); },
        () => { busy.current = false; hand(); },
      );
    };
    document.addEventListener('pointerover', near, { passive: true });
    document.addEventListener('pointerdown', near, { passive: true });
    document.addEventListener('focusin', near);
    document.addEventListener('click', press);
    return () => {
      here = false;
      document.removeEventListener('pointerover', near);
      document.removeEventListener('pointerdown', near);
      document.removeEventListener('focusin', near);
      document.removeEventListener('click', press);
    };
  }, []);
  // A page that is left takes its choice with it: the Back button works while it is open.
  const path = usePathname();
  useEffect(() => () => { busy.current = false; setAsked(null); }, [path]);
  if (!asked) return null;
  const { View, n, by, keyed } = asked;
  const onClose = () => {
    busy.current = false;
    setAsked((now) => (now?.n === n ? null : now));
  };
  return <View key={n} by={by} keyed={keyed} onClose={onClose} />;
}
