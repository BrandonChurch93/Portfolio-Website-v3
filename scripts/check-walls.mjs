// The rock at Work's sides (src/config/walls.ts, src/components/Walls.tsx), held to where it may stand, to when
// it is there, to what it may cost and to how long it is lit. Behind Work's two columns the page was one flat
// dark, and on Dec 7 a wall of broken rock was stood at each side of the section, at two depths, which takes the
// stream's light for a moment when the stream strikes beside it. Nothing in the page turns red when a wall comes
// to stand where the stream runs, when it is left lit, or when its pictures are sent with the first screen. This
// turns red then:
//
//   a wall comes in past its stone, where a card could be before it, or to within a shard's width of where the
//   stream runs: worked out from the sheet's own sums and, at 1728 and 2560 px wide, from the route the stream's
//   own code plans there; or it comes down as far as the rail;
//   anything of it shows in a window under 1100 px wide, or on a page with no 3D;
//   a picture of it is asked for before the visitor has scrolled an uncovered page and Work is near, or a window
//   at 1728 px wide is sent more than 150,000 bytes for it;
//   anything of it is shown before its deep and its near picture are both read into memory, it comes in other
//   than as one, eased once over 240 to 400 ms, or a side is lit before its lit copy is read;
//   reduced motion leaves it moving, watched for, lighting or fading in;
//   the lit copy has no end: it lasts more than 450 ms, fills, runs more than once, ends other than clear, or is
//   seen at rest;
//   the listener for a strike reads the layout, or anything here writes to the stream or takes the pointer;
//   more of it is kept by the browser as pictures of their own than the near wall alone, in a box that is cut to
//   where the wall can be, once it has arrived.
//
// It opens no browser: how the walls look, what they weigh on the wire and how many pictures the browser keeps
// are measured on a built site.
//
//   node scripts/check-walls.mjs
//
// Prints PASS or FAIL for each rule and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// walls.ts and the stream's route are TypeScript, and not every Node the site builds on runs TypeScript as it
// stands. So the repository's own TypeScript first writes them out as plain scripts, into a folder of the
// machine's own that is taken away again, and the check reads those (as scripts/check-hung.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-walls-'));
let W, hung, routes, stream;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['src/config/walls.ts', 'src/config/hung.ts', 'src/stream/route.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  W = need('./config/walls.js');
  hung = need('./config/hung.js');
  routes = need('./stream/route.js');
  stream = need('./stream/config.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { STONE, WALL, PACE, REACH, HOLDS, BOARD, WHOLE, DIR, CUTS, STRIKE, AHEAD, ARRIVE } = W;

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const under = (dir) => readdirSync(path.join(root, dir)).flatMap((name) => {
  const file = `${dir}/${name}`;
  return statSync(path.join(root, file)).isDirectory() ? under(file) : /\.(ts|tsx|css)$/.test(name) ? [file] : [];
});
const count = (text, what) => text.split(what).length - 1;
const SHEET = 'src/components/Walls.module.css', PART = 'src/components/Walls.tsx', WORK = 'src/components/lab/WorkLab.module.css';
// The stylesheet and the component with what they say in words taken out, so a word in a comment is not read as
// a rule.
const rules = read(SHEET).replace(/\/\*[\s\S]*?\*\//g, '');
const part = read(PART).replace(/^\s*\/\/.*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
// One rule's own lines, by its selector as written.
const rule = (selector) => { const at = rules.indexOf(`\n${selector} {`); return at < 0 ? '' : rules.slice(at, rules.indexOf('}', at)); };

// ---- where they stand
// A length as a stylesheet writes it, worked out for a window `wide` px across: rem, vw and px, the four sums,
// min, max, clamp and calc, and another length by its name.
const lengthAt = (text, wide, rem, named) => {
  const t = text.match(/var\(--[\w-]+\)|[a-z]+\(|\d*\.?\d+(?:rem|vw|px)?|[-+*/(),]/g) ?? [];
  let i = 0;
  const sum = () => { let v = product(); while (t[i] === '+' || t[i] === '-') { const op = t[i++], w = product(); v = op === '+' ? v + w : v - w; } return v; };
  const product = () => { let v = atom(); while (t[i] === '*' || t[i] === '/') { const op = t[i++], w = atom(); v = op === '*' ? v * w : v / w; } return v; };
  const atom = () => {
    const tok = t[i++] ?? '';
    if (tok === '-') return -atom();
    if (tok === '(') { const v = sum(); i += 1; return v; }
    if (tok.startsWith('var(')) return named(tok.slice(4, -1));
    if (tok.endsWith('(')) {
      const all = [sum()];
      while (t[i] === ',') { i += 1; all.push(sum()); }
      i += 1;
      return tok === 'min(' ? Math.min(...all) : tok === 'max(' ? Math.max(...all) : tok === 'clamp(' ? Math.max(all[0], Math.min(all[1], all[2])) : all[0];
    }
    const n = parseFloat(tok);
    return tok.endsWith('rem') ? n * rem : tok.endsWith('vw') ? (n * wide) / 100 : n;
  };
  return sum();
};
const work = read(WORK).replace(/\/\*[\s\S]*?\*\//g, ''), tokens = read('src/styles/tokens.css');
const section = work.slice(work.indexOf('\n.section {'), work.indexOf('}', work.indexOf('\n.section {')));
const said = (text, name) => text.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1] ?? '';
// Work as the sheet lays it out in a window `wide` px across, from the screen's edge inward: where a stone's
// outer and inner edges are, how wide it is, and where the cards begin. `unit` is a wall's own.
const laid = (wide) => {
  const rem = lengthAt(said(tokens, '--root'), wide, 16, () => NaN);
  const of = (name) => lengthAt(said(section, name), wide, rem, of);
  const stone = of('--stone'), cards = (wide - of('--grid')) / 2, inner = cards - of('--swing');
  return { rem, stone, cards, inner, outer: inner - stone, unit: stone / STONE, reach: inner - stone + (WALL.reach * stone) / STONE };
};
// Work's places on the home page in a window 1728 and one 2560 px wide, as the stream itself read them there on
// Dec 7 (its own list of what stands in its way): the title's letters, the bar, the four cards, the two stones,
// the rail's box and the button. The route is made from them the way the page makes it.
const box = (l, t, r, b) => ({ l, t, r, b });
const PLACES = {
  1728: { title: box(635.15, 3000.63, 1098.15, 3084.63), bar: box(471.6, 3197.41, 1256.4, 3258.45), cards: [box(345.04, 3377.8, 837.55, 3921.31), box(890.04, 3377.8, 1382.55, 3921.31), box(345.04, 4020.26, 837.55, 4563.77), box(890.04, 4020.26, 1382.55, 4563.77)], posts: [{ x: 169.234, y: 3910.719, r: 45.125 }, { x: 1558.758, y: 3910.719, r: 45.125 }], rail: box(205.64, 4689.87, 1522.36, 4752.65), button: box(762.33, 4630.53, 965.67, 4690.74), from: 2423.5 },
  2560: { title: box(997.05, 4053.66, 1567.05, 4159.66), bar: box(794, 4298.53, 1766, 4374.13), cards: [box(637.265, 4521.94, 1247.735, 5183.41), box(1312.265, 4521.94, 1922.735, 5183.41), box(637.265, 5306.39, 1247.735, 5967.86), box(1312.265, 5306.39, 1922.735, 5967.86)], posts: [{ x: 419.523, y: 5170.727, r: 55.883 }, { x: 2140.477, y: 5170.727, r: 55.883 }], rail: box(464.59, 6124.45, 2095.39, 6202.2), button: box(1154.06, 6051.19, 1405.91, 6125.53), from: 3254.6 },
};
const WIDTHS = [1100, 1280, 1440, 1600, 1728, 1920, 2048, 2560, 3840];
const px = (v) => v.toFixed(1);

check("the stones stand where the sheet's sums put them: a stone hangs a swing out from the grid, and at 1728 and 2560 px wide it is where the stream read it",
  /\n\.stone \{[^}]*width: var\(--stone\);/.test(work) && /\n\.stone\[data-side='left'\] \{\s*right: calc\(100% \+ var\(--swing\)\);/.test(work) && /\n\.stone\[data-side='right'\] \{\s*left: calc\(100% \+ var\(--swing\)\);/.test(work)
    && Object.entries(PLACES).every(([wide, P]) => { const L = laid(+wide), post = P.posts[0]; return Math.abs(L.outer - (post.x - post.r)) < 0.2 && Math.abs(L.stone - post.r * 2) < 0.2 && Math.abs(P.posts[1].x + post.x - +wide) < 0.2; }),
  Object.keys(PLACES).map((wide) => { const L = laid(+wide); return `at ${wide} the sums give a stone ${px(L.stone)} wide from ${px(L.outer)}, and the stream read one ${px(PLACES[wide].posts[0].r * 2)} wide from ${px(PLACES[wide].posts[0].x - PLACES[wide].posts[0].r)}`; }).join('; '));
check('a wall is measured in its stone: one unit is 1 px in a window 1728 px wide, and the stone is its 90.25', Math.abs(laid(1728).stone - STONE) < 0.01 && /unit = a\.width \/ STONE/.test(part), `the stone is ${laid(1728).stone.toFixed(2)} px wide at 1728 and STONE is ${STONE}`);
const past = WIDTHS.filter((wide) => { const L = laid(wide); return L.reach > L.inner + 0.01; });
check('no wall comes in past its stone in a window 1100 to 3840 px wide, and the cards begin a swing further in again: a wall is never behind a card',
  !past.length && WALL.reach > 0, past.map((wide) => { const L = laid(wide); return `at ${wide} a wall comes in to ${px(L.reach)}, its stone ends at ${px(L.inner)} and the cards begin at ${px(L.cards)}`; }).join('; '));
// The stream's way through Work, from the stream's own code: every point of both sides' routes that is level
// with a wall, and what the stream draws at the foot of Work (the rail and the finial beyond each high end).
const ways = Object.entries(PLACES).map(([wide, P]) => {
  const L = laid(+wide), unit = stream.unitFor(+wide, L.rem);
  const R = routes.routeThroughWork({ ...P, width: +wide, bottom: P.rail.b + 400, unit });
  const top = P.posts[0].y - (WALL.tall / 2) * L.unit, bottom = P.posts[0].y + (WALL.tall / 2) * L.unit;
  let left = Infinity, right = -Infinity;
  R.branches.forEach((b) => { for (let k = 0; k < b.n; k++) if (b.y[k] >= top && b.y[k] <= bottom) { left = Math.min(left, b.x[k]); right = Math.max(right, b.x[k]); } });
  const foot = [...R.rails, ...R.fins];
  return { wide: +wide, L, posts: R.posts.length, clear: Math.min(left - L.reach, +wide - L.reach - right), shard: stream.STREAM.sizes.facets[1] * unit, bottom, rail: foot.length ? Math.min(...foot.map((r) => Math.min(r.ay, r.by) - r.half)) : -Infinity };
});
check("no wall stands behind the stream's way at 1728 or at 2560: the route the stream plans there comes no nearer a wall than its widest shard is wide",
  ways.every((w) => w.posts === 2 && w.clear >= w.shard), ways.map((w) => `at ${w.wide} the stream runs ${px(w.clear)} px from where a wall comes in to, and its widest shard is ${px(w.shard)}`).join('; '));
check('a wall ends above the rail and its finials at 1728 and at 2560', ways.every((w) => w.bottom <= w.rail), ways.map((w) => `at ${w.wide} a wall ends at ${px(w.bottom)} and the rail's finial begins at ${px(w.rail)}`).join('; '));
// The near wall's notch goes by with the wall while the stone stays with the page. While any of the stone is on a
// screen `tall` units high the two have parted by (PACE - 1) / 2 of that height and of the stone's.
const parted = (tall) => ((PACE - 1) / 2) * (tall + STONE);
const SCREENS = [[1728, 1117], [2560, 1440], [3840, 2160]];
const short = SCREENS.filter(([wide, tall]) => tall > HOLDS * laid(wide).unit);
check("the near wall's notch covers its stone through all of the pass, and a window too tall for that has a wall that stands still: his three screens are not too tall",
  parted(HOLDS) + STONE / 2 <= WALL.notch && HOLDS > 0 && !short.length && /setStill\(innerHeight > HOLDS \* unit\)/.test(part)
    && /\n\.walls\[data-still\] \.moved \{\s*animation: none;\s*translate: none;/.test(rules) && /up && !calm && !still && root\.current \? follow\(/.test(part),
  `HOLDS is ${HOLDS} units and the notch ${WALL.notch}; too tall: ${short.map((s) => s.join(' by ')).join(', ') || 'none'}`);
const bare = WIDTHS.filter((wide) => wide <= 1728 && laid(wide).reach > WALL.slim * laid(wide).unit + 0.01);
check('a window up to 1728 px wide is shown no more of a wall than its slim cut holds', !bare.length && WHOLE === '(min-width: 1729px)' && /matchMedia\(WHOLE\)\.matches \? WALL\.full : WALL\.slim/.test(part),
  bare.map((wide) => `at ${wide} ${px(laid(wide).reach)} px of a wall are on the screen and the cut holds ${px(WALL.slim * laid(wide).unit)}`).join('; ') || 'the cut is not chosen by WHOLE');

// ---- when they are there
check('a window under 1100 px wide has none: the block is not laid out there, and nothing is built for it',
  BOARD === '(min-width: 1100px)' && /\n\.walls \{[^}]*display: none;/.test(rules) && /@media \(min-width: 1100px\) \{\s*\.walls \{\s*display: block;\s*\}\s*\}/.test(rules)
    && [...rules.matchAll(/\.walls \{[^}]*display: (\w+);/g)].map((m) => m[1]).join() === 'none,block,none' && [...rules.matchAll(/min-width: (\d+)px/g)].every((m) => +m[1] >= 1100)
    && /const board = matchMedia\(BOARD\)/.test(part) && /setWide\(board\.matches\)/.test(part) && /const up = placed && shown && wide && near;/.test(part),
  'the sheet lays the block out under 1100 px, or Walls.tsx builds it there');
check('a page with no 3D is given none and asks for none of their pictures', /if \(shown \|\| !webgl\(\)\) return;/.test(part) && /html\[data-plain\]\) \.walls \{\s*display: none;/.test(rules), 'Walls.tsx builds them without WebGL, or the sheet shows them on a plain page');
const built = part.slice(part.indexOf('return (\n    <div ref={root}'));
check('nothing of them is built, and no picture asked for, before the visitor has scrolled a page that is not covered and Work is near',
  /const \[wide, setWide\] = useState\(false\), \[calm, setCalm\] = useState\(true\), \[shown, setShown\] = useState\(false\);/.test(part) && /const \[near, setNear\] = useState\(false\), \[placed, setPlaced\] = useState\(false\)/.test(part)
    && /let scrolled = scrollY > 0;\s*const look = \(\) => \{ if \(scrolled && !loading\.covered\(\)\) setShown\(true\); \};/.test(part) && count(part, 'setShown(true)') === 1
    && /if \(!shown \|\| !wide \|\| near\) return;\s*const work = document\.getElementById\(WORK\);/.test(part) && /new IntersectionObserver\(\(all\) => \{ if \(all\.some\(\(e\) => e\.isIntersecting\)\) setNear\(true\); \}, \{ rootMargin: `\$\{AHEAD \* 100\}% 0px` \}\)/.test(part)
    && count(part, 'setNear(true)') === 1 && AHEAD > 0 && AHEAD <= 1 && count(built, 'dangerouslySetInnerHTML={PICTURES.') === 3 && count(built, '{up && SIDES.map(') === 2
    && built.indexOf('{up && SIDES.map(') < built.indexOf('dangerouslySetInnerHTML') && !/<img|<picture|<source/.test(built),
  'a gate is open from the start, or a picture stands outside the gates');
const named = under('src').filter((file) => /media\/walls|from '[^']*config\/walls'/.test(read(file)) && file !== 'src/config/walls.ts');
check('their pictures are named in one place and built by one part: nothing else can ask for one, no sheet draws one, and none is fetched ahead',
  named.join() === PART && DIR === '/media/walls' && !/url\(/.test(rules) && !/preload|fetchpriority|loading="eager"/i.test(part), named.join(', ') || 'no part builds them');
// The pictures themselves. A picture's own width and height are in its head: an AVIF's in its first `ispe`, a
// WebP's in its VP8X.
const sizeOf = (file) => {
  const b = readFileSync(file), avif = file.endsWith('.avif'), at = b.indexOf(avif ? 'ispe' : 'VP8X');
  return at < 0 ? [0, 0] : avif ? [b.readUInt32BE(at + 8), b.readUInt32BE(at + 12)] : [1 + b.readUIntLE(at + 12, 3), 1 + b.readUIntLE(at + 15, 3)];
};
const PARTS = ['near', 'lit', 'deep'], KINDS = ['avif', 'webp'];
const file = (p, cut, kind) => path.join(root, 'public', DIR, `${p}-${cut}.${kind}`);
const wanted = CUTS.flatMap((c) => PARTS.flatMap((p) => KINDS.map((kind) => `${p}-${c.name}.${kind}`)));
const there = existsSync(path.join(root, 'public', DIR)) ? readdirSync(path.join(root, 'public', DIR)) : [];
const all = wanted.every((name) => there.includes(name));
check('every cut of every wall is in public as an AVIF with a WebP beside it, and nothing else is there', all && there.length === wanted.length && CUTS.length === 3,
  `missing: ${wanted.filter((name) => !there.includes(name)).join(' ') || 'none'}; not named: ${there.filter((name) => !wanted.includes(name)).join(' ') || 'none'}`);
const sized = !all ? ['a picture is missing'] : CUTS.flatMap((c) => PARTS.flatMap((p) => KINDS.flatMap((kind) => {
  const [w, h] = sizeOf(file(p, c.name, kind)), half = p === 'lit' && kind === 'webp';
  return (w === c.w && h === c.h) || (half && Math.abs(w - c.w / 2) <= 0.5 && Math.abs(h - c.h / 2) <= 0.5) ? [] : [`${p}-${c.name}.${kind} is ${w} by ${h}`];
})));
check("each picture has its cut's own pixels (a lit copy's WebP may have half each way)", !sized.length, sized.join(', '));
const weight = (cut, kind) => PARTS.reduce((sum, p) => sum + statSync(file(p, cut, kind)).size, 0);
// What a window is sent: the near wall, its lit copy and the deep wall, in one cut. About 150 KB was the budget for
// a window 1728 px wide at scale 2, and one 2560 wide at scale 1 is held to the same; the sharp cut is for wide
// dense screens alone.
const BUDGET = { slim: 150000, wide: 150000, sharp: 205000 };
const heavy = !all ? ['a picture is missing'] : CUTS.flatMap((c) => KINDS.flatMap((kind) => (weight(c.name, kind) <= BUDGET[c.name] ? [] : [`${c.name} ${kind} ${weight(c.name, kind)} B`])));
check('a window is sent no more than 150,000 bytes for them at 1728 px wide and at 2560 at scale 1, and 205,000 on a wide dense screen', !heavy.length && Object.keys(BUDGET).join() === [...CUTS.map((c) => c.name)].reverse().join(), heavy.join(', ') || 'the cuts have other names');
// Which cut a window takes: the first whose rule holds, as the browser reads the <source> lines.
const holds = (when, wide, dense) => !when || when.split(',').some((either) => either.split(' and ').every((q) => {
  const [, key, n] = q.match(/\((min-width|min-resolution): ([\d.]+)(?:px|dppx)\)/) ?? [];
  return key === 'min-width' ? wide >= +n : key === 'min-resolution' ? dense >= +n : false;
}));
const taken = (wide, dense) => CUTS.find((c) => holds(c.when, wide, dense));
const across = (wide) => (holds(WHOLE, wide, 1) ? WALL.full : WALL.slim);
const HIS = [[1728, 2, 'slim'], [2560, 1, 'wide'], [2560, 1.5, 'sharp'], [3840, 1, 'sharp']];
const soft = HIS.filter(([wide, dense, name]) => { const c = taken(wide, dense); return !c || c.name !== name || laid(wide).unit * dense > (c.w / across(wide)) * 1.02; });
const fits = [1100, 1728, 1729, 2560, 3840].flatMap((wide) => [1, 1.5, 2].map((dense) => [wide, dense])).filter(([wide, dense]) => { const c = taken(wide, dense); return !c || Math.abs(c.w / c.h - across(wide) / WALL.tall) > 0.002; });
check('on each of his screens a wall is drawn from a cut with the pixels for it, and the cut a window takes is the shape of the box it is given',
  !soft.length && !fits.length && /CUTS\.flatMap\(\(c\) => \['avif', 'webp'\]\.map\(\(kind\) => `<source\$\{c\.when \? ` media="\$\{c\.when\}"` : ''\} type="image\/\$\{kind\}" srcset="\$\{file\(c\.name, kind\)\}">`\)\)/.test(part),
  `too few pixels: ${soft.map((s) => s.join(' at ')).join(', ') || 'none'}; another shape: ${fits.map((s) => s.join(' at ')).join(', ') || 'none'}`);

// ---- how they arrive. Three pictures come for a wall, each when it comes. Measured on Dec 7 on a slowed line: the
// deep wall was seen first, then the near, a second and more apart, each all at once. So nothing of them is shown
// until the deep and the near are both read into memory, and then all of it comes in as one.
check('nothing of a wall is shown until the deep and the near picture are both read into memory, on both sides: both walls are clear and not drawn until the block is marked, and it is marked by that alone',
  /\n\.walls:not\(\[data-arrived\]\) \.deep,\s*\.walls:not\(\[data-arrived\]\) \.side \{\s*opacity: 0;\s*\}/.test(rules)
    && /\n\.walls:not\(\[data-arrived\]\) \.deep,\s*\.walls:not\(\[data-arrived\]\) \.rest > \.moved \{\s*visibility: hidden;\s*\}/.test(rules) && count(rules, 'data-arrived') === 5
    && /const FIRST = ':not\(\[data-lit\]\) > picture > img';/.test(part)
    && /const read = \(img: HTMLImageElement\): Promise<void> => \{\s*const ask = \(more: number\): Promise<void> => img\.decode\(\)\.catch\(\(why: unknown\) => \{ if \(more < 1\) throw why; return ask\(more - 1\); \}\);\s*return ask\(2\);\s*\};/.test(part) && count(part, '.decode()') === 1
    && /const \[arrived, setArrived\] = useState\(false\);/.test(part) && [...part.matchAll(/setArrived\(([^)]*)\)/g)].map((m) => m[1]).join() === 'true,false'
    && /if \(!up \|\| !el\) return;\s*let live = true;\s*void Promise\.all\(\[\.\.\.el\.querySelectorAll<HTMLImageElement>\(FIRST\)\]\.map\(read\)\)\.then\(\(\) => \{\s*if \(!live\) return;\s*for \(const wall of el\.children\) void getComputedStyle\(wall\)\.opacity;\s*setArrived\(true\);\s*\}, \(\) => undefined\);\s*return \(\) => \{ live = false; setArrived\(false\); \};\s*\}, \[up\]\);/.test(part)
    && count(part, 'data-arrived') === 1 && /data-arrived=\{arrived \? '' : undefined\}/.test(built) && count(built, 'data-lit') === 1,
  'a wall is not clear before the mark, or the mark does not wait for both pictures');
// A change of how clear a box is, eased: it comes when the mark comes and cannot come again while the walls
// stand, whatever the visitor asks of motion meanwhile (a fade that the sheet plays is played again when its rule
// is taken away and put back). A browser eases a change only from what it last knew of a box, so Walls.tsx reads
// how clear each wall is before it marks the block: without that a wall built and marked in one go is there at
// once (tried on Dec 7).
check(`they come in as one, once: how clear they are is eased from clear over ${ARRIVE} ms on the site's own curve, and each wall is known as clear before the mark`,
  ARRIVE >= 240 && ARRIVE <= 400 && /'--arrive': `\$\{ARRIVE\}ms`/.test(part) && /--ease-settle: cubic-bezier\(/.test(tokens)
    && /\n\.side \{\s*transition: opacity var\(--arrive\) var\(--ease-settle\);\s*\}/.test(rules) && /\n\.deep \{\s*transition: opacity var\(--arrive\) var\(--ease-settle\), z-index 0s linear var\(--arrive\);\s*\}/.test(rules)
    && count(rules, '--arrive') === 3
    && [...rules.matchAll(/transition[^;]*;/g)].map((m) => m[0]).join(' | ') === 'transition: opacity var(--arrive) var(--ease-settle); | transition: opacity var(--arrive) var(--ease-settle), z-index 0s linear var(--arrive); | transition: none;'
    && /for \(const wall of el\.children\) void getComputedStyle\(wall\)\.opacity;\s*setArrived\(true\);/.test(part) && count(part, 'getComputedStyle') === 1,
  `it lasts ${ARRIVE} ms, or it is eased another way, or a wall is not known as clear before the mark`);
check('the lit copy comes when it comes: until its picture is read into memory a strike on its side lights nothing',
  /at: -STRIKE\.every, ready: false \};/.test(part) && /void read\(img\)\.then\(\(\) => \{ made\.ready = true; \}, \(\) => undefined\);/.test(part) && count(part, 'ready') === 3
    && /if \(!told \|\| !side \|\| !side\.ready \|\| e\.timeStamp - side\.at < STRIKE\.every\) return;/.test(part),
  'a side can be lit before its lit copy is read');

// ---- what they cost. A wall that moves is a picture the browser keeps by itself.
// The block has no level and the deep wall's is the ground's own (0), so it is painted with the page's ground and is
// no picture of its own: with a higher one it lies over the pictures the browser keeps for the page, and is kept as
// one itself. Measured on Dec 7, at 1728 by 1117 at scale 2: two pictures more, of 340 and 344 by 2960, at every
// stop in Work.
const level = /z-index|isolation|opacity|transform|translate|rotate|scale|filter|contain|will-change|perspective|clip-path|position: (fixed|sticky)/;
const levels = [...rules.matchAll(/\n([^\n{}]+) \{[^}]*?z-index: ([^;]+);/g)].map((m) => `${m[1]} ${m[2]}`).join(' | ');
check("the block has no level and no height of its own, and the deep wall's level at rest is the ground's own: so it is painted with the page's own ground; the near wall's box lies where the hung pieces lie, over the page and under the stream's drawing",
  /\n\.walls \{[^}]*inset: 0 0 auto;\s*height: 0;/.test(rules) && !level.test(rule('.walls')) && /\n\.deep \{\s*z-index: 0;\s*width: var\(--wide\);\s*\}/.test(rules) && /\n\.side \{\s*z-index: 2;/.test(rules)
    && levels === '.deep 0 | .walls:not([data-arrived]) .deep 1 | .side 2' && count(rules, 'z-index') === 4 && !/zIndex/.test(part),
  `the block has a height or a level, or a wall has another level than 0 for the deep (1 until it has arrived) and 2 for the near: ${levels}`);
// As it arrives the deep wall is a picture the browser keeps by itself, and whatever of the page is drawn over such
// a picture is kept by itself too. Measured on Dec 7 in a window 1100 px wide, with the deep wall under the page's
// sections as it came in: three pictures more than at rest, the two deep walls (125 by 1078 px each) and the
// sections as one, 1100 by 6145 px. With the deep wall over the sections until it has come in: the two deep walls
// and no other, and the same picture on the screen, to the pixel. So it has a level until it has arrived, and
// gives it up then and no sooner: by a change that takes no time and waits out the arrival (a level that is eased
// drops half way through).
check('as it comes in the deep wall lies over the page\'s sections and under the near wall, so nothing of the page is kept as a picture for it; it gives that level up when it has come in, and no sooner',
  /\n\.walls:not\(\[data-arrived\]\) \.deep \{\s*z-index: 1;\s*\}/.test(rules) && /\n\.deep \{\s*z-index: 0;/.test(rules)
    && /\n\.deep \{\s*transition: opacity var\(--arrive\) var\(--ease-settle\), z-index 0s linear var\(--arrive\);\s*\}/.test(rules)
    && [...rules.matchAll(/z-index ([^,;]*)[,;]/g)].map((m) => m[1]).join() === '0s linear var(--arrive)',
  `the deep wall has no level as it comes in, or keeps it, or gives it up before the arrival is over: ${levels}`);
// All of the deep wall that ever changes is how clear it is, as it arrives, and its level, once it has (above):
// for that long the browser keeps it as a picture by itself, and no longer.
check('the deep wall is never moved: it is part of the page, and no picture of its own once it has arrived',
  !/animation|translate|will-change|transform|opacity/.test(rule('.deep') + rule('.deep[data-side=\'left\']') + rule('.deep[data-side=\'right\']')) && rule('.deep').length > 0 && !/\.deep[^{]*\{[^}]*(animation|translate|will-change|transform)/.test(rules),
  'a rule moves the deep wall');
// Nothing is left on a wall that has arrived: the sheet makes a thing clear in two places and no more (both
// walls before the mark, the lit copy at rest), and asks the browser to keep a picture in one (the listener's way
// of moving the near wall; the other will-change takes it off again).
check('no wall is kept as a picture of its own for its arrival once it is over: nothing is left clear, or part clear, and nothing asks the browser to keep it',
  [...rules.matchAll(/opacity: ([^;]+);/g)].map((m) => m[1]).join() === '0,0' && count(rules, 'opacity') === 4 && [...rules.matchAll(/will-change: ([^;]+);/g)].map((m) => m[1]).join() === 'translate,auto' && count(rules, 'will-change') === 2
    && !/opacity|willChange|zIndex/.test(built),
  'a wall is left clear or part clear, or will-change keeps it');
const pct = Math.round(REACH * 100), half = Math.round((0.5 + REACH) * 100);
check(`the near wall's pass has the hung pieces' pace and reach: ${PACE} of the page, view(block -${pct}%), and half its height and ${half}vh either way`,
  PACE === hung.LAYERS.near.pace && REACH === hung.REACH && /'--lag': Math\.round\(\(PACE - 1\) \* 1000\) \/ 1000/.test(part) && rules.includes(`animation-timeline: view(block -${pct}%)`)
    && rules.includes(`translate: 0 calc(var(--lag) * (50% + ${half}vh))`) && rules.includes(`translate: 0 calc(var(--lag) * (-50% - ${half}vh))`) && /follow\(root\.current, \{ reach: REACH, mark: true \}\)/.test(part)
    && /'--gain', `\$\{Math\.round\(\(1 \+ tall \/ \(2 \* \(0\.5 \+ REACH\) \* innerHeight\)\) \* 1000\) \/ 1000\}`/.test(part) && rules.includes('translate: 0 calc(var(--pass, 0px) * var(--gain, 1))'),
  `PACE ${PACE} against ${hung.LAYERS.near.pace}, REACH ${REACH} against ${hung.REACH}, or the sheet has another sum`);
check("the near wall's box is cut to where the wall can be, its place at rest and the pass's two ends on whole pixels, so the browser keeps nothing else for it",
  /\n\.side \{[^}]*top: calc\(var\(--top\) - var\(--sweep\)\);\s*height: calc\(var\(--tall\) \+ 2 \* var\(--sweep\)\);\s*overflow: clip;/.test(rules) && /\n\.rest \{[^}]*inset: var\(--sweep\) 0;/.test(rules) && !/--sweep:/.test(rules)
    && part.includes("put('--sweep', Math.ceil((PACE - 1) * (tall / 2 + (0.5 + REACH) * innerHeight) * dense) / dense);") && count(part, "'--sweep'") === 1,
  'the box is not cut, or its room is not the pass');
check('no box of the near wall is shown itself, and the wall is hidden, and not moved, until it is marked as near',
  /\n\.side \{[^}]*visibility: hidden;/.test(rules) && /\n\.moved \{[^}]*visibility: hidden;/.test(rules) && /\n\.rest\[data-near\] > \.moved \{\s*visibility: visible;\s*\}/.test(rules)
    && /\.rest\[data-near\] > \.moved \{\s*animation: wall-pass linear both;/.test(rules) && count(rules, 'animation: wall-pass') === 1 && !/\n\s*\.moved \{[^}]*animation: wall/.test(rules),
  'the wall is shown or moved without the mark');
check('where a listener moves it, only a marked wall is kept as a picture of its own', /\n\.walls\[data-passing\] \.rest\[data-near\] > \.moved \{[^}]*will-change: translate;[^}]*\}/.test(rules) && count(rules, 'will-change: translate') === 1 && /\n\.walls\[data-passing\] \.moved \{\s*animation: none;/.test(rules), 'will-change is on a wall that is not marked');
check('nothing is laid over a wall or worked out for it as it moves, and no rule asks the page what it holds: no filter, no shadow, no blend, no mask, no :has()', !/filter|box-shadow|mix-blend|mask|:has\(/.test(rules), 'the sheet has a filter, a shadow, a blend, a mask or :has()');
check('nothing here runs each frame or follows the scroll: the one scroll listener is the gate that waits for the first scroll, and it is let go',
  count(part, "addEventListener('scroll'") === 1 && /addEventListener\('scroll', moved, \{ passive: true \}\);\s*return \(\) => \{ heard\(\); removeEventListener\('scroll', moved\); \};/.test(part) && !/requestAnimationFrame|setInterval|setTimeout/.test(part),
  'Walls.tsx listens to the scroll for more than its gate, or runs a frame');
check('no wall takes the pointer or follows it', /\n\.walls \{[^}]*pointer-events: none;/.test(rules) && !/pointer|mouse|touch|hover/i.test(part) && !/:hover|cursor/.test(rules), 'a wall takes or follows the pointer');
check('a browser keeps the page to no wall when the layout changes (Firefox)', /\n\.walls \{[^}]*overflow-anchor: none;/.test(rules), 'overflow-anchor is not none');

// ---- the strike
const struck = part.slice(part.indexOf('const struck = (e: Event) => {'), part.indexOf("work.addEventListener('streamstrike', struck);"));
check('a side is lit by the event Work\'s section sends for a strike, and by nothing else: one listener, taken off again, and nothing here writes to the stream',
  /const WORK = 'work';/.test(part) && /work = document\.getElementById\(WORK\);/.test(part) && count(part, "work.addEventListener('streamstrike', struck)") === 1 && count(part, "work.removeEventListener('streamstrike', struck)") === 1
    && count(part, 'addEventListener(') === 5 && !/from '[^']*stream/.test(part) && !/dispatchEvent|\.dataset\.\w+ = |setAttribute|toggleAttribute/.test(part),
  'the listener is not the one on Work\'s section, or Walls.tsx writes to the page');
check('the lit copy has an end: one fade a side, 450 ms or less, which fills nothing, runs once and ends clear, and the copy is clear at rest',
  STRIKE.ms > 0 && STRIKE.ms <= 450 && count(part, 'new Animation(') === 1 && /new Animation\(new KeyframeEffect\(lit, \[\{ opacity: 0 \}, \{ opacity: 0 \}\], \{ duration: STRIKE\.ms, easing: STRIKE\.ease, fill: 'none', iterations: 1 \}\), document\.timeline\)/.test(part)
    && count(part, 'setKeyframes(') === 1 && /setKeyframes\(\[\{ opacity: peak \}, \{ opacity: 0 \}\]\);\s*side\.fade\.currentTime = 0;\s*side\.fade\.play\(\);/.test(part) && count(part, '.play()') === 1 && !/\.animate\(|playbackRate|\.reverse\(\)|\.pause\(\)|\.persist\(\)/.test(part)
    && /\n\.lit \{\s*opacity: 0;\s*\}/.test(rules) && [...rules.matchAll(/\.lit[^{]*\{[^}]*opacity/g)].length === 1 && !/\.lit[^{]*\{[^}]*animation/.test(rules) && !/infinite|forwards/.test(rules) && /f\?\.fade\.cancel\(\)/.test(part),
  `the fade lasts ${STRIKE.ms} ms, or it fills, repeats, or ends lit`);
check('its strength follows how hard the strike is in three steps and no more, none stronger than the lit copy itself, and a side is lit no more than three times a second',
  STRIKE.peaks.length === 3 && STRIKE.hard.length === 2 && STRIKE.peaks.every((p, i) => p > 0 && p <= 1 && (i === 0 || p > STRIKE.peaks[i - 1])) && STRIKE.hard[0] < STRIKE.hard[1] && STRIKE.hard[1] <= 1
    && /const peak = STRIKE\.peaks\[told\.hard >= STRIKE\.hard\[1\] \? 2 : told\.hard >= STRIKE\.hard\[0\] \? 1 : 0\];/.test(part) && STRIKE.every >= 1000 / 3 && /e\.timeStamp - side\.at < STRIKE\.every\) return;/.test(part),
  `peaks ${STRIKE.peaks.join(' ')}, from ${STRIKE.hard.join(' and ')}, every ${STRIKE.every} ms`);
check('the listener reads nothing of the layout and looks for nothing in the page', struck.length > 0 && !/getBoundingClientRect|offset(Top|Left|Width|Height|Parent)|client(Top|Left|Width|Height)|getComputedStyle|scroll(X|Y|Top|Left|Height|Width)|inner(Width|Height)|querySelector|getElementById|matchMedia/.test(struck),
  'the listener measures or searches the page');

// ---- reduced motion
check('with reduced motion nothing slides, nothing is watched for, nothing lights and nothing fades in: both walls are there at once when their pictures are read, where they rest, and no lit copy is built',
  /@media \(prefers-reduced-motion: reduce\) \{\s*\.walls \.rest > \.moved \{\s*animation: none;\s*visibility: visible;\s*\}\s*\.deep,\s*\.side \{\s*transition: none;\s*\}\s*\.lit \{\s*display: none;\s*\}\s*\}/.test(rules)
    && /const CALM = '\(prefers-reduced-motion: reduce\)';/.test(part) && /less = matchMedia\(CALM\)/.test(part) && /setCalm\(less\.matches\)/.test(part) && /less\.addEventListener\('change', is\)/.test(part)
    && /up && !calm && !still && root\.current \? follow\(/.test(part) && /if \(!up \|\| calm \|\| !el \|\| !work\) return;/.test(part) && /\{!calm && <span className=\{styles\.lit\} data-lit=""/.test(part) && count(part, 'follow(') === 1,
  'reduced motion is not held');

// ---- how they are joined to the page
const whole = read('src/components/lab/WholeLab.tsx'), every = read('src/styles/every-page.ts');
check('the home page builds them straight after the back half of the hung pieces, before its sections, and the block carries the mark Hung.tsx counts the sections past',
  /<Hung page=\{at\} part="back" \/>\n(\s*\{\/\*[^\n]*\*\/\}\n)?\s*<Walls page=\{at\} \/>\n\s*<HeroLab hub=\{hub\} \/>/.test(whole) && count(whole, '<Walls ') === 1 && /className=\{styles\.walls\} data-hung="walls"/.test(part) && /aria-hidden="true"/.test(built) && /alt=""/.test(part),
  'WholeLab.tsx builds them elsewhere, or the block has lost its mark');
check('every page has their sheet: its line stands straight after the hung pieces\' in src/styles/every-page.ts', every.includes("import '../components/Hung.module.css';\nimport '../components/Walls.module.css';\n"), 'the line is missing or stands elsewhere');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
