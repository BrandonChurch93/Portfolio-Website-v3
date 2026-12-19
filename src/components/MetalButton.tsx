'use client';

import Link from 'next/link';
import { useState, type CSSProperties, type FocusEvent, type PointerEvent } from 'react';
import { useCarry } from './ending';
import { Plate } from './Plate';
import { useAway } from './useAway';
import styles from './MetalButton.module.css';

interface Props {
  label: string;
  // primary: polished copper under a clear coat, with the words cut in. accent: dark bronze with the words in copper.
  variant?: 'primary' | 'accent';
  href?: string;
  // Its link opens in a tab of its own, as one that leaves this site does: an arrow up and to the right is cut in
  // after its words.
  out?: boolean;
  download?: boolean;
  onClick?: () => void;
  // It sends the form it stands in.
  submit?: boolean;
  disabled?: boolean;
  className?: string;
}

// The room the arrow takes in a button's width, in letters.
const OUT_CHARS = 1.6;

// A button as a small plate of lit metal. The words are in the metal, and also in the DOM for readers and search.
// Under the pointer, or with keyboard focus, its cut border, edges and words catch the light where the pointer is near,
// and it grows a little.
export function MetalButton({ label, variant = 'primary', href, out, download, onClick, submit, disabled, className }: Props) {
  const [hover, setHover] = useState({ on: false, x: 0, y: 0 });
  const away = useAway();
  const keep = useCarry();
  const on = {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      setHover({ on: true, x: e.clientX - r.left, y: e.clientY - r.top });
    },
    onPointerLeave: () => setHover((h) => ({ ...h, on: false })),
    onFocus: (e: FocusEvent<HTMLElement>) => {
      if (!e.currentTarget.matches(':focus-visible')) return;
      const r = e.currentTarget.getBoundingClientRect();
      setHover({ on: true, x: r.width / 2, y: r.height / 2 });
    },
    onBlur: () => setHover((h) => ({ ...h, on: false })),
  };
  const shared = { className: `${styles.button} ${className ?? ''}`, style: { '--chars': label.length + (out ? OUT_CHARS : 0) } as CSSProperties, 'data-variant': variant, ...on };
  const face = (
    <Plate finish={variant === 'primary' ? 'coated' : 'bronze'} kind="control" label={label} out={out} className={styles.plate} hover={hover}>
      {out ? <span>{label}<span aria-hidden="true"> ↗</span></span> : label}
    </Plate>
  );
  // Busy, it says so and does nothing, and keeps the focus: disabled, a button drops the keyboard's focus to the page.
  if (!href) return <button type={submit ? 'submit' : 'button'} aria-disabled={disabled || undefined} onClick={disabled ? (e) => e.preventDefault() : onClick} {...shared}>{face}</button>;
  // Another site, or a project's own How it’s made page: a plain page of this site with a design of its own, outside
  // the pages Next draws, so it is opened whole and beside this one, as the page it replaced was.
  if (/^https?:/.test(href) || href.endsWith('/how-its-made') || href.startsWith('/try/')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...shared}>
        {face}
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    );
  }
  if (download || /^mailto:/.test(href)) return <a href={href} download={download || undefined} {...shared}>{face}</a>;
  // A link to another page of this site, pressed as a link of the foot is (./useAway.ts): it opens in its place.
  // A page opened with the address's ending keeps it on the link and on the going (./ending.tsx).
  return <Link href={keep(href)} onClick={away(keep(href))} {...shared}>{face}</Link>;
}
