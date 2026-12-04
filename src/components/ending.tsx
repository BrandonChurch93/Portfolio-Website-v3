'use client';

import Link from 'next/link';
import { useSyncExternalStore, type ComponentProps } from 'react';

// The address's ending, kept from page to page (number 345 of the list; his words of Dec 1: "I meant like an actual
// link where I could see the new version of my portfolio with everything in place"). The new look stands behind the
// ending of the address, ?look=d&sky=deep: isDrawn in src/pieces/world/layout.ts and isDeep in src/hero/sky/deep.ts
// read it there, from the address alone. Every link inside the site led to a bare address, so a press on his name
// from the Contact page, or on Home from the page of all his work, opened the home page in today's look. A page
// opened with the ending now keeps it on every link that leads to a page of this site, and on every going the code
// does itself (./useAway.ts). A visitor who comes without it is given every link as it always was, to the letter.
//
// This is the one place that knows what is kept. It falls away the day he says "New look for every visitor: yes":
// take its commit back, or leave ENDING empty, and every link reads as it did before.

// What is kept: each of these on its own, where the address says exactly this, and nothing else of the address.
// Since Dec 4 the new look needs no ending: a bare address has it. What is carried now is a look asked for by name,
// above all ?look=was, the site as it stood before, so that it holds from page to page as well.
const ENDING: readonly (readonly [name: string, value: string])[] = [['look', 'was'], ['look', 'd'], ['sky', 'deep']];

// What an address's ending holds of them, as a link is to carry it: look=d&sky=deep, one of the two, or nothing.
export const endingOf = (search: string): string => {
  const asked = new URLSearchParams(search);
  return ENDING.filter(([name, value]) => asked.get(name) === value).map(([name, value]) => `${name}=${value}`).join('&');
};

// A link's address with the ending on it. Only a link to a page of this site, which starts at the site's root: a
// link that leaves the site (https:, mailto:) and a place in the page it is on (#main) are handed back as they
// are, and so is every link when there is nothing to carry. A file handed for download is never brought here. A
// place the link names (/#contact) stays at its end, and whatever the link asks for itself stays with it.
export function carry(href: string, ending: string): string {
  if (!ending || !href.startsWith('/') || href.startsWith('//')) return href;
  const [, path = href, asks = '', place = ''] = /^([^?#]*)(\?[^#]*)?(#.*)?$/.exec(href) ?? [];
  const asked = new URLSearchParams(asks);
  new URLSearchParams(ending).forEach((value, name) => asked.set(name, value));
  return `${path}?${asked}${place}`;
}

// The ending of the address the page is at. The server cannot know it, so a page is served with its links bare, as
// it always was, and is not made to wait for the browser: once the page is the browser's own its links take the
// ending, where there is one. Nothing is listened for: the ending is the same on every page a link of this site
// leads to, and it is read again each time a page is drawn.
const never = () => () => {};
const here = () => endingOf(location.search);
const bare = () => '';

// Gives a link's address as this page is to write it: with the ending the page was opened with, or as it is.
export function useCarry(): (href: string) => string {
  const ending = useSyncExternalStore(never, here, bare);
  return (href) => carry(href, ending);
}

// A link to a page of this site that keeps the ending, for a page with no code of its own in the browser (the page
// that is not found, the page that broke).
export function Carried({ href, ...rest }: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const keep = useCarry();
  return <Link href={keep(href)} {...rest} />;
}
