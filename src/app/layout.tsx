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
// The sheets of the pages a link leads to, asked for here so that every page has them (the file says why).
import '../styles/every-page';
import { paletteVars } from '../config/palette';
import { COLORS, LAUNCHED, SITE_NAME, SITE_URL } from '../config/site';
import { SHARE, TITLE } from '../config/share';
import { hero } from '../content/hero';
import { BarMark } from '../components/BarMark';
import { ResumeDoor } from '../components/ResumeDoor';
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

export default function RootLayout({ children }: { children: ReactNode }) {
  // They are asked for with the page, and not after its styles have been read. Until its type is in, a page's words
  // stand in the machine's own face, which is set to other measures, and they move when the type comes.
  for (const file of [soraLatin, interLatin, monoLatin]) preload(file, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="en" style={paletteVars as CSSProperties} suppressHydrationWarning>
      <body>
        <BarMark />
        {children}
        <Runtime />
        <ResumeDoor />
      </body>
    </html>
  );
}
