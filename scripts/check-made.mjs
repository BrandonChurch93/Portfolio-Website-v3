// A project's own page about how it was made (public/how-its-made/<slug>/, shown at /work/<slug>/how-its-made),
// held to the site's rules. Each page came from its project's own build with a design of its own, so nothing the
// rest of the site is built from looks after it, and this does:
//
//   every How it’s made link in work.ts has its page, and every page has its link;
//   the page says where it lives (its canonical address) and has a way back to its project;
//   every file a page asks for is there, in its own folder or in the site's;
//   a page reaches no address but his own sites and the few named below;
//   no page names the tool it was made with, and no file carries that name or a signed note inside it;
//   no film is marked to load whole as its page opens (a page may still start its own film, as its design has it);
//   no file is too large for the repository;
//   a frame's size among a page's figures stays whole on a narrow phone, on the pages mended for it.
//
//   node scripts/check-made.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { address, destinations } from '../public/share-page.mjs';

// work.ts and site.ts are TypeScript, and not every Node the site builds on runs TypeScript as it stands, so the
// repository's own TypeScript first writes them out as plain scripts, as scripts/check-way-on.mjs does.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-made-'));
let madePages, catalog, ALL_WORK, SITE_URL, sharedMakingOf, compactMakingOf, projectOf, pictureAt, SHARE;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--types', 'node', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/content/projects.ts'), path.join(root, 'src/config/share-made.ts'), path.join(root, 'src/config/compact-made.ts')], { stdio: 'inherit' });
  symlinkSync(path.join(root, 'node_modules'), path.join(plain, 'node_modules'), 'junction');
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const load = createRequire(path.join(plain, 'check.cjs'));
  const at = (name) => [`./${name}.js`, `./content/${name}.js`, `./config/${name}.js`].find((file) => existsSync(path.join(plain, file)));
  ({ madePages, catalog, ALL_WORK } = load(at('work')));
  ({ SITE_URL } = load(at('site')));
  ({ sharedMakingOf } = load(at('share-made')));
  ({ compactMakingOf } = load(at('compact-made')));
  ({ pictureAt, SHARE } = load(at('share')));
  ({ projectOf } = load(at('projects')));
} finally {
  rmSync(plain, { recursive: true, force: true });
}

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const few = (list, n = 6) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;

const PUBLIC = path.join(root, 'public'), HOME = path.join(PUBLIC, 'how-its-made');
const linked = madePages().map((href) => href.slice(ALL_WORK.length + 1, -'/how-its-made'.length)).sort();
const kept = existsSync(HOME) ? readdirSync(HOME).filter((name) => statSync(path.join(HOME, name)).isDirectory()).sort() : [];
const slugs = new Set(catalog.flatMap((c) => c.items).map((i) => i.slug));

check('the default share image has a description in both cards',
  SHARE.twitter.images[0].alt && SHARE.twitter.images[0].alt === SHARE.openGraph.images[0].alt &&
  SHARE.twitter.images[0].url === SHARE.openGraph.images[0].url, 'default images differ or the alt is missing');
check('the chooser is available to all the pages', existsSync(path.join(PUBLIC, 'share-page.mjs')), 'no share-page.mjs');
// Exercise all choices without sending anything or opening a network connection.
const title = 'A & B: how it’s made', pathToPage = '/work/kestrel/how-its-made';
const clean = SITE_URL + pathToPage, shot = '/media/share/kestrel.jpg';
const current = 'https://current.example', preview = 'https://preview.example';
for (const [origin, served, expected, warn] of [
  [preview, current, preview, true],
  [current, current, current, false],
  [SITE_URL, current, SITE_URL, false],
  [current, SITE_URL, SITE_URL, false],
  [preview, SITE_URL, SITE_URL, false],
]) {
  const result = address(new URL(clean + '?view=review#skip'), new URL(served + shot + '?v=1'), origin);
  check('Share: clean page and picture from ' + origin + ' with artwork on ' + served,
    result.url === expected + pathToPage && result.picture === expected + shot && result.preview === warn,
    JSON.stringify(result));
}
const fields = { Email: 'body', WhatsApp: 'text', LinkedIn: 'url', Facebook: 'u', X: 'url', Bluesky: 'text', Threads: 'url', Pinterest: 'url', Telegram: 'url', Reddit: 'url' };
const choices = new Map(destinations(title, clean, SITE_URL + shot));
for (const [label, key] of Object.entries(fields)) {
  const link = new URL(choices.get(label));
  check('Share: ' + label + ' carries the page address', link.searchParams.get(key)?.endsWith(clean) &&
    (label !== 'Pinterest' || link.searchParams.get('media') === SITE_URL + shot) &&
    (label !== 'Email' || link.searchParams.get('subject') === title), link.href);
}

check('work.ts links pages about how a project was made', linked.length > 0, 'found none');
const astray = catalog.flatMap((c) => c.items).flatMap((i) => i.links.filter((l) => l.label === 'How it’s made' && l.href !== `${ALL_WORK}/${i.slug}/how-its-made`).map((l) => `${i.slug} links ${l.href}`));
check('every How it’s made link is the address of its own project', astray.length === 0, few(astray));
check('every How it’s made link has its page', linked.every((slug) => existsSync(path.join(HOME, slug, 'index.html'))), few(linked.filter((slug) => !existsSync(path.join(HOME, slug, 'index.html')))));
check('every page has its link', kept.every((slug) => linked.includes(slug)), few(kept.filter((slug) => !linked.includes(slug))));
// A link that is the last of its project's, after the ones that play it or run it.
const last = catalog.flatMap((c) => c.items).filter((i) => i.links.some((l) => l.label === 'How it’s made')).filter((i) => i.links.findIndex((l) => l.label === 'How it’s made') !== i.links.length - 1).map((i) => i.slug);
check('How it’s made is the last link of its project', last.length === 0, few(last));

// The addresses a page may name. His own domain and the sites of his own projects, which work.ts lists; the two
// hosts Galactic War's page takes its type from, as its own build made it; and the licence its typefaces name.
const mine = new Set([new URL(SITE_URL).host, ...catalog.flatMap((c) => c.items).flatMap((i) => i.links).filter((l) => /^https?:/.test(l.href)).map((l) => new URL(l.href).host)]);
// And the public record of the test network Crypto DEX App runs on, where its page links each swap it shows.
const others = new Set(['api.fontshare.com', 'cdn.fontshare.com', 'openfontlicense.org', 'base-sepolia.blockscout.com']);
// A typeface's own licence, kept beside it as its makers ask, names its makers' addresses. Nothing opens them.
const inLicence = new Set(['github.com', 'scripts.sil.org', 'openfontlicense.org', 'www.apache.org', 'fonts.google.com', 'www.fontshare.com', 'www.w3.org']);
// Names a document's own grammar uses, which are not addresses a page reaches.
const grammar = new Set(['www.w3.org']);

const TEXT = new Set(['.html', '.css', '.js', '.mjs', '.json', '.svg', '.txt', '.md', '.vtt', '.xml', '.webmanifest', '.map']);
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const plainText = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
const asked = (file, text) => {
  const ext = path.extname(file).toLowerCase(), out = new Set();
  const add = (u) => { if (u) out.add(plainText(u.trim())); };
  if (ext === '.html') {
    for (const m of text.matchAll(/(?:src|href|poster|data-src|data-full|data-poster)\s*=\s*["']([^"']+)["']/g)) add(m[1]);
    for (const m of text.matchAll(/srcset\s*=\s*["']([^"']+)["']/g)) for (const part of m[1].split(',')) add(part.trim().split(/\s+/)[0]);
  }
  if (ext === '.html' || ext === '.css') for (const m of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) add(m[1]);
  if (ext === '.js' || ext === '.mjs') for (const m of text.matchAll(/["'`]([A-Za-z0-9_./-]+\.(?:png|jpe?g|webp|avif|svg|mp4|webm|woff2?|json|css|js|glb|ktx2|bin|wasm|mp3|wav|ogg|vtt))["'`]/g)) add(m[1]);
  return [...out];
};

// A film keeps its pictures and sound in a box named mdat, and a signed note is never written there: it has a box
// of its own beside it. Among the millions of bytes of a film's pictures, four can spell a mark by chance, as one
// draft film of Crypto DEX App's does. So a film is read for the marks in everything but that box. A file whose
// boxes cannot be followed to its last byte is read whole.
const FILM = new Set(['.mp4', '.m4v', '.mov']);
const besideMedia = (bytes) => {
  const parts = [];
  let at = 0;
  while (at + 8 <= bytes.length) {
    let size = bytes.readUInt32BE(at), head = 8;
    if (size === 1) {
      if (at + 16 > bytes.length) return bytes;
      size = Number(bytes.readBigUInt64BE(at + 8));
      head = 16;
    } else if (size === 0) size = bytes.length - at;
    if (size < head || at + size > bytes.length) return bytes;
    parts.push(bytes.toString('latin1', at + 4, at + 8) === 'mdat' ? bytes.subarray(at, at + head) : bytes.subarray(at, at + size));
    at += size;
  }
  return at === bytes.length ? Buffer.concat(parts) : bytes;
};

// A frame's size among a page's figures, held whole on a narrow phone. Each page came from its project's own
// build, and a copy brought over from there again would lose the mend: the size written with no-break spaces,
// and the page's own rule that brings its figures down together as the screen narrows. Each was measured at
// every width from 280 to 440 px. Halation v2 draws its size as letters on one line, so it keeps the rule alone.
const NARROW = {
  'cyberpunk-car-showcase': { size: '1920&nbsp;x&nbsp;1080', sheet: 'review/review.css', rule: ['@media (max-width: 374.98px)', 'calc(7.5vw - 8.2px)'] },
  'desktop-pc-builder': { size: '1920&nbsp;×&nbsp;1080', sheet: 'review.css', rule: ['@media (max-width: 420px)', 'min(1.1rem, 6.8vw - 7.4px)'] },
  'galactic-war': { size: '3840&nbsp;×&nbsp;2160', sheet: 'index.html', rule: ['@media (max-width: 349.98px)', 'calc(8.2vw - 8.7px)'] },
  halation: { size: '1920&nbsp;x&nbsp;1080', sheet: 'review.css', rule: ['@media (max-width: 349.98px)', 'calc(9vw - 11.5px)'] },
  'halation-v2': { sheet: 'review.css', rule: ['@media (max-width: 343.98px)', 'calc(5.23vw - 3.88px)'] },
  kestrel: { size: '1920&nbsp;x&nbsp;1080', sheet: 'review.css', rule: ['@media (max-width: 338.98px)', 'calc(11.3vw - 11.3px)'] },
};

for (const slug of kept) {
  const dir = path.join(HOME, slug), files = walk(dir), rel = (file) => path.relative(dir, file);
  const index = path.join(dir, 'index.html'), page = existsSync(index) ? readFileSync(index, 'utf8') : '';
  const address = `${SITE_URL}${ALL_WORK}/${slug}/how-its-made`;
  const project = projectOf(slug);
  const packed = page ? await compactMakingOf(page, dir) : '';
  const built = project && packed ? sharedMakingOf(packed, project.item, project.page.sub) : '';
  // A returning visitor can still have the old title cached. Both players must ask for the
  // same cut by its own stamp, even when a later edit keeps the film's name.
  if (slug === 'fantasy-weapon-pack-2') {
    const file = `/media/work/${slug}-video.mp4`;
    const hash = createHash('sha256');
    for await (const bytes of createReadStream(path.join(PUBLIC, file))) hash.update(bytes);
    const cut = `${file}?v=${hash.digest('hex').slice(0, 12)}`;
    const films = project?.page.shots.filter((shot) => shot.video) ?? [];
    const sources = [...built.matchAll(/<source\b[^>]*\bsrc="([^"]+)"/g)];
    check(`${slug}: both pages ask for the current film by its stamp`,
      films.length === 1 && films[0].video === cut && sources.length === 1 && sources[0][1] === cut,
      `expected ${cut} on both pages`);
  }
  // Check the paths as the browser now reads them: relative to the page, not the original sheet.
  const paths = [...packed.matchAll(/<style>([^]*?)<\/style>/g)].flatMap(
    ([, style]) => [...style.matchAll(/url\((['"]?)([.\w/-]+)\1\)/g)].map((match) => match[2]));
  const lostPaths = paths.filter((file) => !existsSync(path.join(file.startsWith('/') ? PUBLIC : dir, file)));
  check(`${slug}: all local assets in the page's inline styles resolve`, lostPaths.length === 0, few(lostPaths));
  const head = built.split('</head>')[0];
  const tag = (name) => {
    const found = [...head.matchAll(new RegExp('<meta (?:name|property)="' + name + '" content="([^"]+)"', 'g'))];
    return found.length === 1 ? found[0][1] : '';
  };
  check(`${slug}: a crawler sees the project's own image and the same complete fields on both cards`,
    tag('og:image') === pictureAt('/media/share/' + slug + '.jpg') && tag('og:url') === address &&
    ['title', 'description', 'image', 'image:alt'].every((field) => tag('og:' + field) && tag('twitter:' + field) === tag('og:' + field)) &&
    tag('twitter:card') === 'summary_large_image' && tag('twitter:description').length <= 200,
    'missing, mismatched or repeated share fields');
  check(`${slug}: one Share button beside Back, without changing the film`,
    (built.match(/<button data-share-page /g) || []).length === 1 && built.includes('/share-page.mjs') &&
    (built.match(/<video\b/g) || []).length === (page.match(/<video\b/g) || []).length,
    'the shared page lost its controls');

  check(`${slug}: the page names its own address`, new RegExp(`<link rel="canonical" href="${address.replace(/[.]/g, '\\.')}"`).test(page) && page.includes(`<meta property="og:url" content="${address}"`), 'its canonical address or og:url is another');
  check(`${slug}: the page has a way back to its project`, new RegExp(`<a [^>]*href="${ALL_WORK}/${slug}"[^>]*>(?:\\s*<[^>]+>)*\\s*Back to the portfolio`).test(page), 'no link "Back to the portfolio" to its project');
  check(`${slug}: the page's title is his`, /<title>[^<]+: how it’s made · Brandon Church<\/title>/.test(page), (page.match(/<title>[^<]*<\/title>/) ?? ['no title'])[0]);
  const narrow = NARROW[slug];
  if (narrow) {
    const sheet = path.join(dir, narrow.sheet), rules = existsSync(sheet) ? readFileSync(sheet, 'utf8') : '';
    const lost = [...(narrow.size && !page.includes(narrow.size) ? [`the size is not written ${narrow.size}`] : []), ...narrow.rule.filter((part) => !rules.includes(part)).map((part) => `${narrow.sheet} has no ${part}`)];
    check(`${slug}: a frame's size is held whole on a narrow phone`, lost.length === 0, few(lost));
  }

  // The employment line is not a tool credit. Require it once, in the same words as
  // the card, on these two pages only. Scan everything else, including the media.
  const ride = slug === 'neon-night-drive' || slug === 'autumn-forest-ride';
  const credit = 'I built this at Perplexity for NVIDIA.';
  const line = '<p class="credit">' + credit + '</p>';
  const match = ride && project?.item.credit === credit && page.split(line).length === 2;
  if (ride) check(`${slug}: the employment line matches the card exactly once`, match, 'missing, changed or repeated credit');
  const missing = [], abroad = [], named = [], signed = [], early = [], heavy = [];
  for (const file of files) {
    const ext = path.extname(file).toLowerCase(), size = statSync(file).size, bytes = readFileSync(file);
    if (size > 95 * 1024 * 1024) heavy.push(`${rel(file)} is ${(size / 1048576).toFixed(1)} MB`);
    // The name of the tool, in any file's bytes: a picture's or a film's own notes are bytes too.
    const raw = bytes.toString('latin1');
    const low = (file === index && match ? raw.replace(line, '') : raw).toLowerCase();
    if (low.includes('perplexity')) named.push(rel(file));
    // A signed note of where a picture or a film came from (C2PA), by the names its boxes carry in each kind of file.
    const read = FILM.has(ext) ? besideMedia(bytes) : bytes;
    if (['c2pa', 'C2PA', 'jumb', 'caBX'].some((mark) => read.includes(mark))) signed.push(rel(file));
    if (!TEXT.has(ext)) continue;
    const text = bytes.toString('utf8'), licence = ext === '.txt' || ext === '.md';
    if (/pplx/i.test(text) && !named.includes(rel(file))) named.push(rel(file));
    if (text.includes('\u2014')) named.push(`${rel(file)} (an em dash)`);
    // Printed licence text in the tree's notices, not links. Only plain text, never nested elements.
    const notices = slug === 'christmas-tree-builder' && ext === '.html'
      ? [...text.matchAll(/<details><summary>The (?:fonts|icons)<\/summary><pre>[^<]+<\/pre><\/details>/g)] : [];
    for (const m of text.matchAll(/https?:\/\/([A-Za-z0-9.-]+)/g)) {
      const host = m[1].toLowerCase();
      if (['github.com', 'www.fontshare.com', 'lucide.dev', 'tabler.io'].includes(host) &&
          notices.some((n) => n.index <= m.index && m.index < n.index + n[0].length)) continue;
      if (mine.has(host) || others.has(host) || grammar.has(host) || (licence && inLicence.has(host))) continue;
      abroad.push(`${rel(file)} names ${host}`);
    }
    for (const m of text.matchAll(/["'(=\s](\/\/[A-Za-z0-9.-]+\.[a-z]{2,})/g)) abroad.push(`${rel(file)} names ${m[1]}`);
    for (const u of asked(file, text)) {
      if (/^(https?:)?\/\/|^data:|^#|^mailto:|^tel:|^blob:|^about:/.test(u)) continue;
      const clean = u.replace(/[?#].*$/, '');
      if (!clean) continue;
      // An address of the site's own: a file in public/, or a page.
      if (clean.startsWith('/')) {
        const isPage = clean === '/' || clean === ALL_WORK || (clean.startsWith(`${ALL_WORK}/`) && slugs.has(clean.slice(ALL_WORK.length + 1)));
        if (!isPage && !existsSync(path.join(PUBLIC, clean))) missing.push(`${rel(file)} asks for ${u}`);
        continue;
      }
      // A file beside the page. A page's script names its files from the page, a stylesheet from itself.
      const from = ext === '.js' || ext === '.mjs' ? [dir, path.dirname(file)] : [path.dirname(file)];
      if (!/\.[A-Za-z0-9]{2,5}$/.test(clean)) continue;
      if (!from.some((base) => { const to = path.resolve(base, clean); return to.startsWith(dir + path.sep) && existsSync(to); })) missing.push(`${rel(file)} asks for ${u}`);
    }
    if (ext === '.html') {
      for (const m of text.matchAll(/<video\b[^>]*>/g)) if (/\bautoplay\b/.test(m[0]) || /preload\s*=\s*["']?auto/.test(m[0]) || !/preload\s*=/.test(m[0])) early.push(`${rel(file)}: ${m[0].replace(/\s+/g, ' ').slice(0, 80)}`);
      for (const m of text.matchAll(/<link\b[^>]*rel=["']?(?:preload|prefetch)[^>]*>/g)) if (/\.(?:mp4|webm|m3u8)\b/.test(m[0])) early.push(`${rel(file)}: ${m[0].slice(0, 80)}`);
      if (/<iframe\b|<object\b|<embed\b/.test(text)) abroad.push(`${rel(file)} holds a frame`);
    }
  }
  check(`${slug}: every file the page asks for is there`, missing.length === 0, few(missing));
  check(`${slug}: the page reaches no address but his own and the few named`, abroad.length === 0, few([...new Set(abroad)]));
  check(`${slug}: nothing names the tool it was made with, and no em dash`, named.length === 0, few(named));
  check(`${slug}: no file carries a signed note`, signed.length === 0, few(signed));
  check(`${slug}: no film is marked to load whole as the page opens`, early.length === 0, few(early));
  check(`${slug}: no file is too large for the repository`, heavy.length === 0, few(heavy));
}

if (failed) {
  console.error(`\n${failed} of the checks on the pages about how a project was made failed.`);
  process.exit(1);
}
console.log('\nEvery page about how a project was made is linked, whole and his own.');
