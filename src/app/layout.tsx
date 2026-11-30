import type { Metadata, Viewport } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { preload } from 'react-dom';
import '@fontsource-variable/sora';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
// The three files of type a first screen is set in, each by the address the build gives it: the one the three
// style sheets above name it by. TypeScript has no types for a file of type, and each of the three lines says so.
// @ts-expect-error
import soraLatin from '@fontsource-variable/sora/files/sora-latin-wght-normal.woff2';
// @ts-expect-error
import interLatin from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2';
// @ts-expect-error
import monoLatin from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2';
import '../styles/tokens.css';
import '../styles/global.css';
import { paletteVars } from '../config/palette';
import { COLORS, LAUNCHED, SITE_NAME, SITE_URL } from '../config/site';
import { SHARE, TITLE } from '../config/share';
import { hero } from '../content/hero';
import { BarMark } from '../components/BarMark';
import { Runtime } from '../components/Runtime';

// What a shared link shows is in src/config/share.ts. Nothing is indexed until he says the site is launched
// (LAUNCHED in src/config/site.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s · ${SITE_NAME}` },
  description: hero.lead,
  openGraph: SHARE.openGraph,
  twitter: SHARE.twitter,
  robots: LAUNCHED ? undefined : { index: false },
};

export const viewport: Viewport = {
  themeColor: COLORS.bg,
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

// PROOF ONLY, and never merged: this build is the one address he asked for where everything built so far is seen
// together (Nov 30). His home page opens in the new look here with no switch typed: an address of the home page that
// names no look is given ?look=d&sky=deep before anything reads it, on a load and on every move between pages. An
// address that names a look is left alone, so /?look=0 still opens the first screen as visitors have it today.
// Nothing else in the site is changed for it: every piece reads the address as it always has.
const PROOF_LOOK =
  `(function(){try{var H=history,P=H.pushState,R=H.replaceState,add=function(u){if(u==null)return u;try{var x=new URL(String(u),location.href);if(x.origin!==location.origin||x.pathname!=='/'||x.searchParams.has('look'))return u;x.searchParams.set('look','d');if(!x.searchParams.has('sky'))x.searchParams.set('sky','deep');return x.pathname+x.search+x.hash}catch(e){return u}};H.pushState=function(s,t,u){return P.call(H,s,t,add(u))};H.replaceState=function(s,t,u){return R.call(H,s,t,add(u))};var n=add(location.href);if(n!==location.href)R.call(H,H.state,'',n)}catch(e){}})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  // They are asked for with the page, and not after its styles have been read. Until its type is in, a page's words
  // stand in the machine's own face, which is set to other measures, and they move when the type comes.
  for (const file of [soraLatin, interLatin, monoLatin]) preload(file, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="en" style={paletteVars as CSSProperties} suppressHydrationWarning>
      <body>
        <span hidden dangerouslySetInnerHTML={{ __html: `<script>${PROOF_LOOK}</script>` }} />
        <BarMark />
        {children}
        <Runtime />
      </body>
    </html>
  );
}
