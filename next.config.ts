import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { NextConfig } from 'next';

// A name for each of the world's files, made from the file's own bytes, which it is asked for by
// (src/pieces/world/stamp.ts). A file keeps its name from build to build until the file itself changes, so the
// browser may keep it for good and a visitor who comes back after a new build downloads only what did change. The
// folders are the ones the hero reads: the live world's files and its two sets of pictures.
const STAMPS: Record<string, string> = {};
for (const dir of ['world', 'media/world', 'media/world-d']) {
  const at = join(process.cwd(), 'public', dir);
  if (!existsSync(at)) continue;
  for (const f of readdirSync(at, { withFileTypes: true })) if (f.isFile()) STAMPS[`/${dir}/${f.name}`] = createHash('sha256').update(readFileSync(join(at, f.name))).digest('hex').slice(0, 12);
}
// A name for this build, which a file with no name of its own is asked for by: a file asked for by a build's name
// can be kept by the browser for good too, since the next build asks for it by another.
const BUILD = (process.env.VERCEL_GIT_COMMIT_SHA ?? String(Date.now())).slice(0, 12);
const live = process.env.NODE_ENV === 'production';
// The eight project pages in the older portfolio's sitemap (read on Nov 28). Each has a page here under /work.
// Everything the site runs is its own. The form posts to FormSubmit, pictures may be made in the page, and Next
// writes small scripts and styles into the page itself.
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self' data:; connect-src 'self' https://formsubmit.co; worker-src 'self' blob:; frame-ancestors 'self'; base-uri 'self'; form-action 'self' https://formsubmit.co";
// Two pages about a project's making set their words in Satoshi, which each takes from Fontshare as its own build
// made it: Galactic War's and Cultist Leader's. Each of the two may fetch that one stylesheet and its type, and
// nothing else from anywhere.
const SATOSHI_MADE = ['galactic-war', 'cultist-leader'];
// Only the exchange document can reach the public test network. No general change to the site policy.
const DEX = '/try/crypto-dex-app';
const DEX_PAGE = `${DEX}/index.html`;
const CSP_DEX = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://api.fontshare.com; font-src 'self' https://cdn.fontshare.com; img-src 'self' data: blob:; connect-src 'self' https://sepolia.base.org https://base-sepolia-rpc.publicnode.com https://base-sepolia.blockscout.com; frame-ancestors 'self'; base-uri 'none'; form-action 'none'";
const CSP_SATOSHI_MADE = CSP.replace("style-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline' https://api.fontshare.com").replace("font-src 'self' data:", "font-src 'self' data: https://cdn.fontshare.com");
const OLD_PROJECTS = ['proactive-ui-for-ai-glasses', 'ask-the-claude-docs', 'design-system-extractor', 'generative-ui-github', 'modern-softworks', 'hero-animation-builder', 'meridian', 'micro-interactions-library'];

const nextConfig: NextConfig = {
  serverExternalPackages: ['esbuild'],
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  devIndicators: false,
  env: { NEXT_PUBLIC_BUILD: BUILD, NEXT_PUBLIC_STAMPS: JSON.stringify(STAMPS) },
  // On his own domain the studies are not for visitors: they go to the home page. On the vercel.app address, where
  // he reviews the work, they stay open.
  async redirects() {
    const lab = ['brandonchurchportfolio.com', 'www.brandonchurchportfolio.com'].map((value) => ({ source: '/lab/:path*', has: [{ type: 'host' as const, value }], destination: '/', permanent: false }));
    // The portfolio this one replaces kept each project at /projects/<slug>, and those addresses are in search
    // results and in links he has sent. Each goes for good to the same project here, which kept its slug. Any other
    // address under /projects goes to the page of all his work, as the older site sent its retired ones.
    const moved = OLD_PROJECTS.map((slug) => ({ source: `/projects/${slug}`, destination: `/work/${slug}`, permanent: true }));
    const rest = [{ source: '/projects', destination: '/work', permanent: true }, { source: '/projects/:path*', destination: '/work', permanent: true }];
    // The folder a page about a project's making is kept in is not an address of its own: it goes to the page.
    const made = ['/how-its-made/:slug', '/how-its-made/:slug/index.html', '/work/:slug/index.html']
      .map((source) => ({ source, destination: '/work/:slug/how-its-made', permanent: false }));
    // The older portfolio named one link picture and one icon on every page, at these two addresses (read on Dec 4).
    // A link he sent before the move keeps the preview that was drawn then, and the service that drew it may ask
    // for the picture again: it gets this site's link picture and its icon, and not a page that is not here.
    const kept = [{ source: '/opengraph-image', destination: '/media/share.jpg', permanent: false }, { source: '/favicon.svg', destination: '/icon.svg', permanent: false }];
    // The second pack kept the shorter name. Bookmarks, embedded media and previously shared pictures keep
    // working, including the relative files under both old addresses of the making-of page.
    const former = 'fantasy-rpg-weapon-pack-2';
    const pack = 'fantasy-weapon-pack-2';
    const packMoves = [
      { source: `/work/${former}/:file*`, destination: `/work/${pack}/:file*`, permanent: true },
      { source: `/how-its-made/${former}`, destination: `/work/${pack}/how-its-made`, permanent: true },
      { source: `/how-its-made/${former}/index.html`, destination: `/work/${pack}/how-its-made`, permanent: true },
      { source: `/how-its-made/${former}/:file+`, destination: `/how-its-made/${pack}/:file+`, permanent: true },
      { source: `/media/share/${former}.jpg`, destination: `/media/share/${pack}.jpg`, permanent: true },
      { source: `/media/work/${former}-:asset`, destination: `/media/work/${pack}-:asset`, permanent: true },
    ];
    // The framework strips trailing slashes. Land on the file itself so the exchange's relative paths,
    // including ./api/fee, always stay inside its directory. An unconfigured build uses the app's own
    // clearly marked Practice mode instead of offering network transactions that a guest cannot fund.
    const practice = !process.env.CDX_FEE_KEY?.trim();
    const dex = { source: DEX, destination: practice ? `${DEX_PAGE}?practice=1` : DEX_PAGE, permanent: false };
    const unfunded = practice ? [{
      source: DEX_PAGE, missing: [{ type: 'query' as const, key: 'practice' }],
      destination: `${DEX_PAGE}?practice=1`, permanent: false,
    }] : [];
    return [...lab, ...packMoves, ...moved, ...rest, ...made, ...kept, dex, ...unfunded];
  },
  // Each making-of page is built as plain HTML at its own address. Its relative files are served from the
  // project's folder as before, tried last so that the rule cannot take another page's address.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [
        { source: '/work/:slug/:file+', destination: '/how-its-made/:slug/:file+' },
      ],
    };
  },
  async headers() {
    // Only on a built site: the dev server serves files that change under it.
    if (!live) return [];
    return [
      {
        // What costs nothing and breaks nothing: no sniffing of types, no framing by another site, a short referrer,
        // and none of the device's sensors.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
          { key: 'Content-Security-Policy', value: CSP },
        ],
      },
      {
        // Any address of Vercel's own that serves the site: never for a search engine, before the launch or after
        // it, when the same pages are also on his domain. The pages open there as they did.
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        // A page about a project's making has one address, /work/<slug>/how-its-made. The folder its files are kept
        // in answers too, and that address is never for a search engine.
        source: '/how-its-made/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      ...SATOSHI_MADE.map((slug) => ({
        source: `/work/${slug}/how-its-made`,
        headers: [{ key: 'Content-Security-Policy', value: CSP_SATOSHI_MADE }],
      })),
      {
        source: DEX_PAGE,
        headers: [{ key: 'Content-Security-Policy', value: CSP_DEX }],
      },
      {
        source: `${DEX}/:path*`,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: `${DEX}/assets/:path*`,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: `${DEX}/coins/:path*`,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
      },
      {
        // The world's files, when asked for by a name: their own, or this build's.
        source: '/world/:file*',
        has: [{ type: 'query', key: 'v' }],
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        // Pictures and portraits: kept for an hour without asking, then shown at once while a fresh copy is fetched
        // behind. Served with no keeping at all, a visitor who came back asked again for every one before the page
        // could draw. Not longer than an hour: the narrow screens' pictures of the 3D pieces are taken again often.
        source: '/media/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=604800' }],
      },
    ];
  },
};

export default nextConfig;
