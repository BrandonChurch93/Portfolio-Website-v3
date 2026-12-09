// The rock at Work's sides (src/config/walls.ts, src/components/Walls.tsx), held to where it may stand, to when
// it is there, to what it may cost and to when it is lit. Behind Work's two columns the page was one flat dark.
// Now each Sun stone stands in a place of its own: a pier of worked stone with a carved ring round the stone, a
// block and two courses under it, and rough rock round all of it, cut from one painted picture into a deep wall
// that is part of the page's ground and a near pile that goes by a little faster than the page. All of it is dark
// while the stream is away, and takes the picture's own light for as long as the stream stands on the stones.
// Nothing in the page turns red when a wall comes to stand where the stream runs, when it is left lit, or when
// its pictures are sent with the first screen. This turns red then:
//
//   the deep wall comes in past its stone to where a card, the title or the bar could be before it, or comes down
//   as far as the rail; or the near pile comes in to its stone;
//   anything of a wall but the pier comes to within the stream's widest shard and 3 units of where the stream
//   runs, in a window 1100, 1440, 1728, 2560 or 3840 px wide: the deep wall and its lit copy by their pictures'
//   own pixels as the page lays them, row by row, in every cut and as AVIF and as WebP, against the route the
//   stream's own code plans there, and the near pile by its box, through all of its pass. The pier's head, its
//   shaft and its ring stand round the stone, where the stream comes to it, and are held to the pier's own side;
//   a picture is anything but clear under the stone's own disc, or the ring does not begin under the stone's
//   rim; or the near pile's rock comes nearer its stone's middle than the ring and 2 units more at any point of
//   its pass, or covers more than 5 units of the pier's lit face where a narrow window sets it further in;
//   anything of it shows in a window under 1100 px wide, or on a page with no 3D;
//   a picture of it is asked for before the visitor has scrolled an uncovered page and Work is near, or a window
//   is sent more than 200,000 bytes for it in any cut;
//   anything of it is shown before every picture of it is read into memory, or it comes in other than as one,
//   eased once over 240 to 400 ms;
//   reduced motion leaves it moving, watched for or fading: there it is lit from its first paint and never
//   changes;
//   the light is anything but away, arriving, held or lifted by a strike: it rises once as the stream comes to
//   the stones, settles and stays, is lifted by a strike no more than three times a second and falls back to the
//   hold, and goes out when the stream leaves; or a light ends on a straight line at an end of its picture;
//   a picture of it leans to green as it is packed: a block of 16 by 16 solid pixels has green past 9 tenths of
//   its red, or more blue than green, or a dark picture's green is 0.68 of its red or more over all of them;
//   a wall has a filter at rest, or keeps one after a fade;
//   the walls are told more of the stream than where its leading end is and how far along it a place is, or are
//   handed anything that can change it; or they look more than once a frame, look while no wall is in the window,
//   or run a loop of their own;
//   the listener for a strike reads the layout, or anything here takes the pointer;
//   more of it is kept by the browser as pictures of their own than the near pile alone, in a box that is cut to
//   where the pile can be, and the deep wall's lit copy for as long as it fades.
//
// It opens no browser: how the walls look, what they weigh on the wire and how many pictures the browser keeps
// are measured on a built site. The pictures' pixels are read with sharp, which comes with Next (package.json
// does not name it; scripts/check-resume.mjs reads its pictures the same way).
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
import sharp from 'sharp';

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
const { STONE, WALL, DEEP, LIT, NEAR, PACE, REACH, SPARE, HOLDS, NEAREST, BOARD, WHOLE, DIR, CUTS, LIGHT, PILE, STRIKE, AHEAD, ARRIVE, pixels, fileOf } = W;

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
// A stretch of the component as it is written, whatever its line breaks and indents.
const flat = (text) => text.replace(/\s+/g, ' ').trim();
const flatPart = flat(part);
const says = (code) => flatPart.includes(flat(code));
// A rule of the sheet as it is written: these selectors, `indent` in from the margin, with these lines and no
// others.
const esc = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ruled = (selectors, lines, indent = '') => new RegExp(`\\n${indent}${[].concat(selectors).map(esc).join(',\\s*')} \\{\\s*${lines.map(esc).join('\\s*')}\\s*\\}`).test(rules);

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
// outer and inner edges are, how wide it is, and where the cards begin. `unit` is a wall's own. `reach` is where
// the walls' boxes are measured from and `deep` where the deep wall comes in to. `shift` is how far in the near
// pile is set where the window leaves it less than its room, in units, and `pile` where its inner edge stands.
const laid = (wide) => {
  const rem = lengthAt(said(tokens, '--root'), wide, 16, () => NaN);
  const of = (name) => lengthAt(said(section, name), wide, rem, of);
  const stone = of('--stone'), cards = (wide - of('--grid')) / 2, inner = cards - of('--swing'), outer = inner - stone, unit = stone / STONE;
  const shift = Math.min(NEAR.most, Math.max(0, NEAR.room - (outer + stone / 2) / unit));
  return { rem, stone, cards, inner, outer, unit, shift, reach: outer + WALL.reach * unit, deep: outer + (WALL.reach + DEEP.past) * unit, pile: outer - (NEAR.out - shift) * unit };
};
// Work's places on the home page in a window 1728 and one 2560 px wide, as the stream itself read them there on
// Dec 7 (its own list of what stands in its way): the title's letters, the bar, the four cards, the two stones,
// the rail's box and the button. And in a window 1100, 1440 and 3840 px wide, from the boxes the page laid out
// there on Dec 8, to a tenth of a px, made into the same list by the stream's own sums. The route is made from
// them the way the page makes it: at all five the route so made lay within a px of the one the page itself told
// of there.
const box = (l, t, r, b) => ({ l, t, r, b });
const PLACES = {
  1100: { title: box(401.07, 1999.15, 701.76, 2053.64), bar: box(264.1, 2136.3, 835.8, 2192.3), cards: [box(196.56, 2283.26, 531.64, 2733.04), box(568.36, 2283.26, 903.44, 2733.04), box(196.56, 2804.96, 531.64, 3254.84), box(568.36, 2804.96, 903.44, 3254.84)], posts: [{ x: 80.9, y: 2723.75, r: 32.9 }, { x: 1019.1, y: 2723.75, r: 32.9 }], rail: box(105.8, 3352.3, 994.2, 3398.5), button: box(456.7, 3291.8, 643.3, 3347.4), from: 1631.7 },
  1440: { title: box(525.16, 2469.65, 918.53, 2541.78), bar: box(364, 2643.9, 1076, 2699.9), cards: [box(250.53, 2809.43, 696.07, 3304.97), box(743.93, 2809.43, 1189.47, 3304.97), box(250.53, 3396.03, 696.07, 3891.47), box(743.93, 3396.03, 1189.47, 3891.47)], posts: [{ x: 89.4, y: 3295.5, r: 41.4 }, { x: 1350.6, y: 3295.5, r: 41.4 }], rail: box(122.8, 4007.4, 1317.2, 4065), button: box(626.7, 3952.6, 813.3, 4008.2), from: 1988.8 },
  1728: { title: box(635.15, 3000.63, 1098.15, 3084.63), bar: box(471.6, 3197.41, 1256.4, 3258.45), cards: [box(345.04, 3377.8, 837.55, 3921.31), box(890.04, 3377.8, 1382.55, 3921.31), box(345.04, 4020.26, 837.55, 4563.77), box(890.04, 4020.26, 1382.55, 4563.77)], posts: [{ x: 169.234, y: 3910.719, r: 45.125 }, { x: 1558.758, y: 3910.719, r: 45.125 }], rail: box(205.64, 4689.87, 1522.36, 4752.65), button: box(762.33, 4630.53, 965.67, 4690.74), from: 2423.5 },
  2560: { title: box(997.05, 4053.66, 1567.05, 4159.66), bar: box(794, 4298.53, 1766, 4374.13), cards: [box(637.265, 4521.94, 1247.735, 5183.41), box(1312.265, 4521.94, 1922.735, 5183.41), box(637.265, 5306.39, 1247.735, 5967.86), box(1312.265, 5306.39, 1922.735, 5967.86)], posts: [{ x: 419.523, y: 5170.727, r: 55.883 }, { x: 2140.477, y: 5170.727, r: 55.883 }], rail: box(464.59, 6124.45, 2095.39, 6202.2), button: box(1154.06, 6051.19, 1405.91, 6125.53), from: 3254.6 },
  3840: { title: box(1553.52, 4777.33, 2293.53, 4912.7), bar: box(1290, 5094, 2550, 5192), cards: [box(1086.98, 5383.78, 1878.02, 6227.32), box(1961.98, 5383.78, 2753.02, 6227.32), box(1086.98, 6386.88, 1878.02, 7230.32), box(1961.98, 6386.88, 2753.02, 7230.32)], posts: [{ x: 804.55, y: 6210.85, r: 72.45 }, { x: 3035.45, y: 6210.85, r: 72.45 }], rail: box(863, 7433.3, 2977, 7534.1), button: box(1756.8, 7337.9, 2083.2, 7434.7), from: 3974.6 },
};
const FIVE = Object.keys(PLACES).join(', ');
const WIDTHS = [1100, 1280, 1440, 1600, 1728, 1920, 2048, 2560, 3840];
const px = (v) => v.toFixed(1);

check(`the stones stand where the sheet's sums put them: a stone hangs a swing out from the grid, and in a window ${FIVE} px wide it is where the page laid it out`,
  /\n\.stone \{[^}]*width: var\(--stone\);/.test(work) && /\n\.stone\[data-side='left'\] \{\s*right: calc\(100% \+ var\(--swing\)\);/.test(work) && /\n\.stone\[data-side='right'\] \{\s*left: calc\(100% \+ var\(--swing\)\);/.test(work)
    && FIVE === '1100, 1440, 1728, 2560, 3840' && Object.entries(PLACES).every(([wide, P]) => { const L = laid(+wide), post = P.posts[0]; return Math.abs(L.outer - (post.x - post.r)) < 0.2 && Math.abs(L.stone - post.r * 2) < 0.2 && Math.abs(P.posts[1].x + post.x - +wide) < 0.2 && P.posts[1].y === post.y && P.posts[1].r === post.r; }),
  Object.keys(PLACES).map((wide) => { const L = laid(+wide); return `at ${wide} the sums give a stone ${px(L.stone)} wide from ${px(L.outer)}, and the page laid out one ${px(PLACES[wide].posts[0].r * 2)} wide from ${px(PLACES[wide].posts[0].x - PLACES[wide].posts[0].r)}`; }).join('; '));
check('a wall is measured in its stone: one unit is 1 px in a window 1728 px wide, and the stone is its 90.25', Math.abs(laid(1728).stone - STONE) < 0.01 && /unit = a\.width \/ STONE/.test(part), `the stone is ${laid(1728).stone.toFixed(2)} px wide at 1728 and STONE is ${STONE}`);
// The pier as the picture has it, in a wall's units. Its head's upper end is `top` from the stone's middle, above
// it, and its shaft ends on the block at `foot`, below it: between the two stand its head, its shaft and its
// ring. side: nothing of it stands further in than this from the stone's outer edge (the rock's own inner side
// is about 109 in; a packed picture's edge spreads a little past it, where a few pixels of a lit copy lay one to
// three levels of 255). face: its lit face begins this far out from the stone's outer edge at the most, and its
// dark side face lies out from that. ring: the carved ring ends this far from the stone's middle.
const PIER = { top: -105, foot: 257.5, side: 114, face: 27.5, ring: 61.6 };
// The near pile stands beside its stone, out from it. A window that leaves less than NEAR.room units from the
// screen's edge to the stone's middle would show little of it: there it is set further in by what is missing.
const amiss = WIDTHS.filter((wide) => { const L = laid(wide); return L.pile < 1 || L.pile > L.outer - (NEAR.out - NEAR.most) * L.unit + 0.01 || L.shift < 0 || L.shift > NEAR.most; });
check(`the near pile stands out from its stone: its inner edge ${NEAR.out} units out from the stone's outer edge, and where a window leaves it less than its room it is set further in by what is missing, ${NEAR.most} units at the most, so never nearer the stone's outer edge than ${NEAR.out - NEAR.most} units: beside its stone, on the screen and never before a card, in a window 1100 to 3840 px wide`,
  !amiss.length && NEAR.most >= 0 && NEAR.out - NEAR.most > 0 && laid(1728).shift === 0
    && says('const out = (NEAR.out - Math.min(NEAR.most, Math.max(0, NEAR.room - (a.left + a.width / 2 - box.left) / unit))) * unit;')
    && says("put('--near-left', snap(a.left - box.left - out));") && says("put('--near-right', snap(box.right - b.right - out));") && says("put('--near-top', snap(middle - NEAR.up * unit));")
    && says('const pile = snap(NEAR.tall * unit);') && says("put('--near-tall', pile);")
    && ruled(".side[data-side='left']", ['left: max(0px, calc(var(--near-left) - var(--near-wide)));', 'width: calc(var(--near-left) - max(0px, calc(var(--near-left) - var(--near-wide))));'])
    && ruled(".side[data-side='right']", ['right: max(0px, calc(var(--near-right) - var(--near-wide)));', 'width: calc(var(--near-right) - max(0px, calc(var(--near-right) - var(--near-wide))));'])
    && ruled('.rock', ['position: absolute;', 'top: 0;', 'right: 0;', 'width: var(--near-wide);', 'height: 100%;']) && !/--near-[a-z]+:/.test(rules),
  amiss.map((wide) => { const L = laid(wide); return `at ${wide} the pile's inner edge stands ${px(L.pile)} px from the screen's edge, set in by ${L.shift.toFixed(1)} units, and its stone begins at ${px(L.outer)}`; }).join('; ') || 'the pile is placed by another sum, or is set in at 1728');
// The deep wall's box is measured from the reach and comes in past it, round its stone: by DEEP.past at the
// most. That is short of the cards in every window, and of whatever else of Work stands level with a wall.
const behind = WIDTHS.filter((wide) => { const L = laid(wide); return L.deep > L.cards - 0.01; });
const beside = Object.entries(PLACES).filter(([wide, P]) => laid(+wide).deep > Math.min(P.title.l, P.bar.l, P.button.l, ...P.cards.map((c) => c.l)) - 0.01).map(([wide]) => wide);
check(`the deep wall's box is measured from ${WALL.reach} units in from the stone's outer edge and comes in past that, round its stone, by ${DEEP.past} units and no further: ${WALL.reach + DEEP.past} units from the stone's outer edge, which is short of the cards in a window 1100 to 3840 px wide, and of the title, the bar and the button where the page laid them out`,
  DEEP.past > 0 && WALL.reach > 0 && !behind.length && !beside.length && PIER.side <= WALL.reach + DEEP.past
    && says('const whole = matchMedia(WHOLE).matches, given = whole ? WALL.full : WALL.slim;') && says('const tall = snap(WALL.tall * unit), wideBy = snap(given * unit), past = snap(DEEP.past * unit);')
    && says('const middle = a.top + a.height / 2 - box.top;') && says("put('--tall', tall);") && says("put('--wide', wideBy);") && says("put('--past', past);") && says("put('--top', snap(middle - tall / 2));")
    && says("put('--in-left', snap(a.left - box.left + WALL.reach * unit));") && says("put('--in-right', snap(box.right - b.right + WALL.reach * unit));")
    && ruled('.deep', ['z-index: 0;', 'top: var(--top);', 'width: calc(var(--wide) + var(--past));', 'height: var(--tall);']) && ruled(".deep[data-side='left']", ['left: calc(var(--in-left) - var(--wide));'])
    && !/--(top|tall|wide|past|in-left|in-right):/.test(rules),
  `${behind.map((wide) => { const L = laid(wide); return `at ${wide} the deep wall comes in to ${px(L.deep)} and the cards begin at ${px(L.cards)}`; }).join('; ') || 'short of the cards'}; level with the title, the bar or the button at: ${beside.join(', ') || 'none'}; or the box is placed by another sum`);
// The stream's way through Work, from the stream's own code, in a wall's own units: every point of both sides'
// routes, and of the straight lines between them a quarter of a unit apart, by how far in it is from its side's
// stone's outer edge and how far down from the stones' middle. The two sides are laid over each other, so one
// wall's picture is held to both. And what the stream draws at the foot of Work (the rail and the finial beyond
// each high end).
// THE LIMIT: how far in anything of a wall may come at a height. ROOM units and the stream's widest shard are kept
// clear of the route all round, so at each height the limit is the furthest in that is that far from every point
// of the route, coming from the screen's edge. It is worked out every quarter of a unit down a wall and as far
// under it as the near pile's foot is ever seen, each height by itself, and a picture's row is held to the least
// of the heights it covers.
const ROOM = 3, STEP = 0.25;
const ways = Object.entries(PLACES).map(([wide, P]) => {
  const L = laid(+wide), unit = stream.unitFor(+wide, L.rem), [a, b] = P.posts, u = (a.r * 2) / STONE;
  const R = routes.routeThroughWork({ ...P, width: +wide, bottom: P.rail.b + 400, unit });
  const shard = (stream.STREAM.sizes.facets[1] * unit) / u, far = shard + ROOM, half = WALL.tall / 2;
  const first = -half - STEP, limit = new Float64Array(Math.round((2 * half + SPARE) / STEP) + 3).fill(Infinity);
  R.branches.forEach((br) => {
    for (let k = 0; k + 1 < br.n; k++) {
      const n = Math.max(1, Math.ceil(Math.hypot(br.x[k + 1] - br.x[k], br.y[k + 1] - br.y[k]) / u / STEP));
      for (let s = 0; s <= n; s++) {
        const x = br.x[k] + ((br.x[k + 1] - br.x[k]) * s) / n, y = (br.y[k] + ((br.y[k + 1] - br.y[k]) * s) / n - a.y) / u;
        const into = Math.min(x - (a.x - a.r), b.x + b.r - x) / u;
        for (let i = Math.max(0, Math.ceil((y - far - first) / STEP)), end = Math.min(limit.length - 1, Math.floor((y + far - first) / STEP)); i <= end; i++) {
          const off = first + i * STEP - y, most = into - Math.sqrt(Math.max(0, far * far - off * off));
          if (most < limit[i]) limit[i] = most;
        }
      }
    }
  });
  // The limit over the heights from `top` to `bottom`, in units down from the stones' middle.
  const within = (top, bottom) => {
    let least = Infinity;
    for (let i = Math.max(0, Math.floor((top - first) / STEP)), end = Math.min(limit.length - 1, Math.ceil((bottom - first) / STEP)); i <= end; i++) least = Math.min(least, limit[i]);
    return least;
  };
  const foot = [...R.rails, ...R.fins];
  // How far out the rail and its finials come: the outermost point of any of them, in from its side's stone's
  // outer edge.
  const inward = (x) => Math.min(x - (a.x - a.r), b.x + b.r - x);
  const out = foot.length ? Math.min(...foot.map((r) => Math.min(inward(r.ax), inward(r.bx)) - r.half)) / u : -Infinity;
  return { wide: +wide, L, u, posts: R.posts.length, within, out, bottom: a.y + half * u, rail: foot.length ? Math.min(...foot.map((r) => Math.min(r.ay, r.by) - r.half)) : -Infinity };
});
// Where the stream's leading end lands on the left stone, against the point of its route that is nearest the
// stone's middle, which is the place the walls ask for (told.nearest): how far short of it the landing is, along
// the route, in units. And the stretch of the route above the stone on which the leading end never comes to rest
// (route.ts gives every point of it one height on the page): how far before the place it begins, and how far
// before the place it ends, which is at the landing or past it.
const lands = Object.entries(PLACES).map(([wide, P]) => {
  const L = laid(+wide), [a] = P.posts, u = (a.r * 2) / STONE;
  const R = routes.routeThroughWork({ ...P, width: +wide, bottom: P.rail.b + 400, unit: stream.unitFor(+wide, L.rem) });
  const br = R.branches[0], post = R.landings.find((l) => l.side === 0 && l.kind === 'post');
  let best = Infinity, s = 0;
  for (let i = 0; i < br.n; i++) { const d = Math.hypot(br.x[i] - a.x, br.y[i] - a.y); if (d < best) { best = d; s = i * br.step; } }
  const end = post ? Math.min(br.n - 1, Math.ceil(post.s / br.step) + 1) : 0;
  let from = end;
  while (from > 0 && br.floor[from - 1] === br.floor[end]) from--;
  return { wide: +wide, short: post ? (s - post.s) / u : NaN, before: post ? (s - from * br.step) / u : NaN, until: post ? (s - end * br.step) / u : NaN };
});
// The near pile's rock is all within its box, whose inner edge stands out from the stone's outer edge, where no
// route of the stream ever is. Through its pass the pile is shifted up or down the page and never across it.
const TOP = -WALL.tall / 2, END = WALL.tall / 2;
check(`the near pile stands clear of the stream's way in a window ${FIVE} px wide, through all of its pass: at every height of a wall the furthest in that anything may come, which is the route the stream plans there less its widest shard and ${ROOM} units, is further in than the pile's inner edge ever stands`,
  ways.length === 5 && ways.every((w) => w.posts === 2 && w.within(TOP, END) >= -(NEAR.out - NEAR.most)),
  ways.map((w) => `at ${w.wide} the least room at any height is ${w.within(TOP, END).toFixed(1)} units in from the stone's outer edge, and the pile's inner edge is ${(NEAR.out - laid(w.wide).shift).toFixed(1)} units out from it`).join('; '));
// The near pile is passed (Walls.module.css): it stands where the picture has it when the picture's upper end is
// at the top of the window, and is lower against the pier by PACE - 1 of however far lower its stone is on the
// screen than that. A pixel of it that rests `rest` units below the stone's middle is in a window `tall` units
// high while the stone is neither so high that the pixel is above the window nor so low that it is below it: so
// against the stone it is seen from (rest - (PACE - 1) LIT.up) / PACE down to
// (rest + (PACE - 1) (tall - LIT.up)) / PACE. Its foot is so seen under the deep wall's foot in a tall window: by
// SPARE at the most, in the tallest window in which it moves. Level with it there are the rail's finials, which
// the stream draws: they stand in from the stone's outer edge and the pile out from it, so the pile is held to
// their side, and the limit is worked out as far down as the pile's foot can be.
const FOOT = NEAR.tall - NEAR.up, lowest = (tall) => (FOOT + (PACE - 1) * (tall - LIT.up)) / PACE;
check(`a wall ends above the rail and its finials in a window ${FIVE} px wide: the deep wall's foot is above them. The near pile's foot is seen lower in a tall window, ${SPARE} units under the deep wall's at the most, and there the pile stands out to the side of them and of the stream: the rail and its finials come no further out than ${Math.min(...ways.map((w) => w.out)).toFixed(1)} units in from the stone's outer edge, the pile's inner edge is never nearer the stone than ${NEAR.out - NEAR.most} units out from it, and at those heights the route the stream plans, less its widest shard and ${ROOM} units, is further in than that`,
  ways.length === 5 && ways.every((w) => w.bottom <= w.rail && w.out - ROOM >= -(NEAR.out - NEAR.most) && w.within(END, END + SPARE) >= -(NEAR.out - NEAR.most)),
  ways.map((w) => `at ${w.wide} the deep wall ends at ${px(w.bottom)} and the rail's finial begins at ${px(w.rail)}; the rail and its finials come out to ${w.out.toFixed(1)} units in from the stone's outer edge, and under the deep wall's foot the least room is ${w.within(END, END + SPARE).toFixed(1)} units in from it`).join('; '));
const SCREENS = [[1728, 1117], [2560, 1440], [3840, 2160]];
const short = SCREENS.filter(([wide, tall]) => tall > HOLDS * laid(wide).unit);
check(`the near pile's foot is never seen more than ${SPARE} units under the deep wall's own: in a window up to ${HOLDS} units tall its lowest is ${lowest(HOLDS).toFixed(1)} units below the stone's middle and the deep wall's foot is ${END}; in a taller window the pile is not moved and stands where the picture has it; his three screens are not too tall`,
  lowest(HOLDS) <= END + SPARE && lowest(HOLDS + 1) > END + SPARE && HOLDS > 0 && FOOT <= END && SPARE >= 0 && !short.length && says('setHeld(innerHeight > HOLDS * unit);')
    && ruled('.walls[data-still] .moved', ['animation: none;', 'translate: none;', 'will-change: auto;', 'visibility: visible;']) && says('up && !calm && !held && root.current ? follow(')
    && says("data-still={held ? '' : undefined}"),
  `HOLDS is ${HOLDS} units and the pile's lowest there ${lowest(HOLDS).toFixed(1)}; too tall: ${short.map((s) => s.join(' by ')).join(', ') || 'none'}; or a tall window's pile is not held`);
const bare = WIDTHS.filter((wide) => { const L = laid(wide); return wide <= 1728 && (L.reach > WALL.slim * L.unit + 0.01 || L.pile > NEAR.slim * L.unit + 0.01); });
check('a window up to 1728 px wide is shown no more of a wall than its slim cut holds: of the deep wall and of the near pile', !bare.length && WHOLE === '(min-width: 1729px)'
    && says('const whole = matchMedia(WHOLE).matches, given = whole ? WALL.full : WALL.slim;') && says("put('--near-wide', snap((whole ? NEAR.wide : NEAR.slim) * unit));"),
  bare.map((wide) => { const L = laid(wide); return `at ${wide} ${px(L.reach)} px of the deep wall and ${px(L.pile)} of the pile are on the screen, and the cut holds ${px(WALL.slim * L.unit)} and ${px(NEAR.slim * L.unit)}`; }).join('; ') || 'the cut is not chosen by WHOLE');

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
    && count(part, 'setNear(true)') === 1 && AHEAD > 0 && AHEAD <= 1 && count(built, 'dangerouslySetInnerHTML={PICTURES.') === 4 && count(built, '{up && SIDES.map(') === 3
    && count(built, 'SIDES.map(') === 3 && built.indexOf('{up && SIDES.map(') < built.indexOf('dangerouslySetInnerHTML') && !/<img|<picture|<source/.test(built),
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
// The four parts of a wall. The lit copy has no cut of its own for a narrow window: there it is the sharp cut's
// (fileOf, src/config/walls.ts).
const PARTS = ['deep', 'deep-lit', 'near', 'near-lit'], KINDS = ['avif', 'webp'];
const file = (p, c, kind) => path.join(root, 'public', DIR, `${p}-${fileOf(c, p)}.${kind}`);
const wanted = [...new Set(CUTS.flatMap((c) => PARTS.flatMap((p) => KINDS.map((kind) => `${p}-${fileOf(c, p)}.${kind}`))))];
const there = existsSync(path.join(root, 'public', DIR)) ? readdirSync(path.join(root, 'public', DIR)) : [];
const all = wanted.every((name) => there.includes(name));
check('every cut of every part is in public as an AVIF with a WebP beside it, and nothing else is there', all && there.length === wanted.length && CUTS.length === 3 && wanted.length === 22,
  `missing: ${wanted.filter((name) => !there.includes(name)).join(' ') || 'none'}; not named: ${there.filter((name) => !wanted.includes(name)).join(' ') || 'none'}`);
const sized = !all ? ['a picture is missing'] : CUTS.flatMap((c) => PARTS.flatMap((p) => KINDS.flatMap((kind) => {
  const [w, h] = sizeOf(file(p, c, kind)), [cw, ch] = pixels(c, p);
  return w === cw && h === ch ? [] : [`${p}-${fileOf(c, p)}.${kind} is ${w} by ${h} and the ${c.name} cut says ${cw} by ${ch}`];
})));
check("each picture has its cut's own pixels", !sized.length, sized.join(', '));
// What a window is sent: the deep wall, its lit copy, the near pile and its lit picture, in one cut. 200,000
// bytes is the most, for any cut and either kind. With reduced motion the near pile's dark picture is not built
// and not asked for.
const CAP = 200000;
const weight = (c, kind, parts = PARTS) => parts.reduce((sum, p) => sum + statSync(file(p, c, kind)).size, 0);
const heavy = !all ? ['a picture is missing'] : CUTS.flatMap((c) => KINDS.flatMap((kind) => (weight(c, kind) <= CAP ? [] : [`${c.name} ${kind} ${weight(c, kind)} B`])));
const sent = !all ? 'a picture is missing' : [...CUTS].reverse().map((c) => `${c.name} ${KINDS.map((kind) => `${weight(c, kind)} B as ${kind.toUpperCase()}`).join(' and ')}`).join('; ');
check(`a window is sent no more than ${CAP.toLocaleString('en-US')} bytes for them, in any cut and as either kind: all four parts, which serve both sides (${sent})`, !heavy.length && PARTS.length === 4, heavy.join(', '));
// Which cut a window takes: the first whose rule holds, as the browser reads the <source> lines.
const holds = (when, wide, dense) => !when || when.split(',').some((either) => either.split(' and ').every((q) => {
  const [, key, n] = q.match(/\((min-width|min-resolution): ([\d.]+)(?:px|dppx)\)/) ?? [];
  return key === 'min-width' ? wide >= +n : key === 'min-resolution' ? dense >= +n : false;
}));
const taken = (wide, dense) => CUTS.find((c) => holds(c.when, wide, dense));
const across = (wide) => (holds(WHOLE, wide, 1) ? WALL.full : WALL.slim);
const pileAcross = (wide) => (holds(WHOLE, wide, 1) ? NEAR.wide : NEAR.slim);
const HIS = [[1728, 2, 'slim'], [2560, 1, 'wide'], [2560, 1.5, 'sharp'], [3840, 1, 'sharp']];
const soft = HIS.filter(([wide, dense, name]) => { const c = taken(wide, dense); return !c || c.name !== name || laid(wide).unit * dense > (c.deep[0] / (across(wide) + DEEP.past)) * 1.02; });
// The windows a cut is looked at in: each width with each scale.
const SEEN = [1100, 1440, 1728, 1729, 2560, 3840].flatMap((wide) => [1, 1.5, 2].map((dense) => [wide, dense]));
// A cut's pictures have the shapes of the boxes the page lays them in: the deep wall's, its lit copy's and the
// near pile's. And a unit has the same pixels in all three, within a hundredth.
const shaped = (c, wide) => {
  const room = across(wide) + DEEP.past, [dw, dh] = c.deep, [lw, lh] = c.lit, [nw, nh] = c.near, dense = dw / room;
  return Math.abs(dw / dh - room / WALL.tall) <= 0.002 && Math.abs(lw / lh - LIT.wide / LIT.tall) <= 0.002 && Math.abs(nw / nh - pileAcross(wide) / NEAR.tall) <= 0.002
    && Math.abs(lw / LIT.wide / dense - 1) <= 0.01 && Math.abs(nw / pileAcross(wide) / dense - 1) <= 0.01;
};
const fits = SEEN.filter(([wide, dense]) => { const c = taken(wide, dense); return !c || !shaped(c, wide); });
check("on each of his screens a wall is drawn from a cut with the pixels for it, and the cut a window takes is the shape of the boxes it is given: the deep wall's, its lit copy's and the near pile's, each with the same pixels to a unit",
  !soft.length && !fits.length && says("const file = (cut: (typeof CUTS)[number], kind: string) => `${DIR}/${part}-${fileOf(cut, part)}.${kind}`;")
    && says("const sources = CUTS.flatMap((c) => ['avif', 'webp'].map((kind) => `<source${c.when ? ` media=\"${c.when}\"` : ''} type=\"image/${kind}\" srcset=\"${file(c, kind)}\">`));")
    && says('const last = CUTS[CUTS.length - 1], [across, down] = pixels(last, part);') && says('width="${across}" height="${down}"')
    && says("const PICTURES = { deep: picture('deep'), lit: picture('deep-lit'), pile: picture('near', true), pileLit: picture('near-lit', true) };"),
  `too few pixels: ${soft.map((s) => s.join(' at ')).join(', ') || 'none'}; another shape: ${fits.map((s) => s.join(' at ')).join(', ') || 'none'}; or the pictures are written another way`);

// ---- the pictures' own pixels, as the page lays them
// A picture fills its box, so each of its pixels is a small square of the page: its place is worked out here in a
// wall's units, across from the stone's outer edge inward and down from the stone's middle, and is the same in
// every window. (Walls.tsx puts the boxes on whole pixels of the screen, which moves one by under a pixel.)
// The box a cut is laid in: as much of a wall's width as the windows that take that cut are given.
const given = (c) => { const rooms = [...new Set(SEEN.filter(([wide, dense]) => taken(wide, dense) === c).map(([wide]) => across(wide)))]; return rooms.length === 1 ? rooms[0] : NaN; };
// The deep wall's box, its lit copy's, which is the picture's own and lies on the deep wall's inner side and
// lower end, and the near pile's where it rests and is not set in.
const boxOf = (c, p) => {
  const room = given(c), pile = room === WALL.full ? NEAR.wide : NEAR.slim;
  return p === 'deep' ? { x: WALL.reach - room, y: TOP, w: room + DEEP.past, h: WALL.tall }
    : p === 'deep-lit' ? { x: WALL.reach + DEEP.past - LIT.wide, y: END - LIT.tall, w: LIT.wide, h: LIT.tall }
    : { x: -NEAR.out - pile, y: -NEAR.up, w: pile, h: NEAR.tall };
};
// A picture's pixels as numbers: red, green, blue and how solid it is, each 0 to 255. Every part in every cut, as
// each kind: a narrow window's lit copy is the sharp cut's file, read as that window lays it.
const pics = {}, unread = [];
if (all) for (const c of CUTS) for (const p of PARTS) for (const kind of KINDS) {
  const name = `${p}-${c.name}.${kind}`;
  try {
    const { data, info } = await sharp(file(p, c, kind)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    pics[name] = { data, w: info.width, h: info.height, box: boxOf(c, p) };
  } catch {
    unread.push(name);
  }
}
// The rules below hold the pictures by their pixels: all of them, or the rules are red.
const seen = all && !unread.length;
check('every picture can be read: the deep wall, its lit copy, the near pile and its lit picture, in every cut, as AVIF and as WebP', seen && Object.keys(pics).length === 24, unread.join(', ') || 'a picture is missing');
const each = (p) => CUTS.flatMap((c) => KINDS.map((kind) => `${p}-${c.name}.${kind}`));
// How much a pixel lays on the page at a strength, in levels of 255, counted at the most: all of its lightest
// color, or of the page's ground's where it is darker than the ground (--bg, #070403).
const GROUND = 7;
const lays = (d, i, strength) => (strength * d[i + 3] * Math.max(d[i], d[i + 1], d[i + 2], GROUND)) / 255;
const lights = (d, i) => lays(d, i, LIGHT.peak) >= 1;
const rocks = (d, i) => lays(d, i, 1) >= 1;
const firm = (d, i) => d[i + 3] >= 128;
const MID = STONE / 2;
// How near the stone's middle a picture's pixels of a kind come, by the nearest point of the nearest one's
// square, and the most any pixel lays that has a part of itself within `ring` of the middle. Only pixels within
// `look` of the middle are looked at.
const nearest = (name, counts, look, ring = 0, strength = 1) => {
  const { data, w, h, box } = pics[name], kx = box.w / w, ky = box.h / h;
  let least = Infinity, most = 0;
  for (let j = Math.max(0, Math.floor((-look - box.y) / ky)), end = Math.min(h - 1, Math.floor((look - box.y) / ky)); j <= end; j++) {
    const top = box.y + j * ky, dy = Math.max(0, top, -(top + ky));
    for (let i = Math.max(0, Math.floor((MID - look - box.x) / kx)), last = Math.min(w - 1, Math.floor((MID + look - box.x) / kx)); i <= last; i++) {
      const left = box.x + i * kx, far = Math.hypot(Math.max(0, left - MID, MID - (left + kx)), dy), at = (j * w + i) * 4;
      if (far < ring) most = Math.max(most, lays(data, at, strength));
      if (far < least && counts(data, at)) least = far;
    }
  }
  return { least, most };
};
// How solid a picture is at the stone's rim: the least of the pixels whose squares the rim runs through, all
// round the stone.
const rim = (name) => {
  const { data, w, h, box } = pics[name], kx = box.w / w, ky = box.h / h;
  let least = 255;
  for (let j = Math.max(0, Math.floor((-MID - 1 - box.y) / ky)), end = Math.min(h - 1, Math.floor((MID + 1 - box.y) / ky)); j <= end; j++) {
    const top = box.y + j * ky, near = Math.max(0, top, -(top + ky)), far = Math.max(Math.abs(top), Math.abs(top + ky));
    for (let i = Math.max(0, Math.floor((-1 - box.x) / kx)), last = Math.min(w - 1, Math.floor((STONE + 1 - box.x) / kx)); i <= last; i++) {
      const left = box.x + i * kx;
      if (Math.hypot(Math.max(0, left - MID, MID - (left + kx)), near) < MID && Math.hypot(Math.max(Math.abs(left - MID), Math.abs(left + kx - MID)), far) > MID) least = Math.min(least, data[(j * w + i) * 4 + 3]);
    }
  }
  return least;
};
const units = (v) => (Number.isFinite(v) ? v.toFixed(2) : 'none');
// 2. THE RING. The stone stands in a carved ring, which is the deep wall's own. Under the stone's own disc the
// deep wall and its lit copy are clear, as far out as DEEP.clear from the stone's middle: a pixel that has any
// part of itself so near lays less than a level of 255 on the page, at the light's peak too. (A packed picture is
// never quite clear: there such a pixel is black as well.) And the ring begins under the stone's rim, a unit or
// more inside it, and is half solid or more where the rim runs, all round: so none of the page's ground shows
// between the stone and its ring.
const holes = !seen ? [] : ['deep', 'deep-lit'].flatMap((p) => each(p).map((name) => ({ name, p, ...nearest(name, firm, DEEP.clear + 8, DEEP.clear, p === 'deep' ? 1 : LIGHT.peak), rim: p === 'deep' ? rim(name) : 255 })));
const holed = (f) => f.most < 1 && f.least >= DEEP.clear && (f.p !== 'deep' || (f.least <= MID - 1 && f.rim >= 128));
const ringed = holes.filter((f) => f.p === 'deep');
check(`under the stone's own disc the deep wall and its lit copy are clear: in every cut, as AVIF and as WebP, no pixel that has any part of itself within ${DEEP.clear} units of the stone's middle lays as much as a level of 255 on the page, the lit copy at its strongest, ${LIGHT.peak} (the most laid is ${Math.max(0, ...holes.map((f) => f.most)).toFixed(2)} of a level); and the deep wall's ring begins under the stone's rim, which is ${MID} units out: its nearest pixel that is half solid stands ${units(Math.min(...ringed.map((f) => f.least)))} to ${units(Math.max(...ringed.map((f) => f.least)))} units out, and where the rim runs the wall is ${Math.min(255, ...ringed.map((f) => f.rim))} of 255 solid at the least`,
  holes.length === 12 && DEEP.clear < MID && DEEP.clear >= MID - 2 && holes.every(holed),
  holes.filter((f) => !holed(f)).map((f) => `${f.name} lays ${f.most.toFixed(2)} of a level within ${DEEP.clear} units, its nearest half solid pixel is ${units(f.least)} units out${f.p === 'deep' ? ` and it is ${f.rim} of 255 solid at the rim` : ''}`).join('; ') || `a picture is missing, or the clear round is not within 2 units under the stone's rim`);
// THE LIMIT, by the pictures' own rows. The furthest in that a row has a pixel of a kind, against the limit over
// that row's heights, in every window of the five and every cut a window so wide can take. The pier's head, its
// shaft and its ring stand round the stone, where the stream comes to it: a row with any part of itself in the
// pier's heights is held to the pier's own inner side and not to the limit. Every other row is held to the limit.
const SCALES = [1, 1.5, 2, 3];
const room = (p, counts) => !seen ? [] : ways.flatMap((w) => CUTS.filter((c) => SCALES.some((dense) => taken(w.wide, dense) === c)).flatMap((c) => KINDS.map((kind) => {
  const name = `${p}-${c.name}.${kind}`, { data, w: wide, h: down, box } = pics[name], kx = box.w / wide, ky = box.h / down;
  let least = Infinity, at = 0, pier = -Infinity;
  for (let j = 0; j < down; j++) for (let i = wide - 1; i >= 0; i--) if (counts(data, (j * wide + i) * 4)) {
    const top = box.y + j * ky, inner = box.x + (i + 1) * kx;
    if (top + ky > PIER.top && top < PIER.foot) pier = Math.max(pier, inner);
    else { const left = w.within(top, top + ky) - inner; if (left < least) { least = left; at = top + ky / 2; } }
    break;
  }
  return { name, wide: w.wide, least, at, pier };
})));
const tight = (rows) => rows.reduce((a, b) => (b.least < a.least ? b : a), { least: Infinity, at: 0, wide: 0, name: 'no picture' });
const where = (r) => `${units(r.least)} units, in a window ${r.wide} px wide, ${Math.abs(r.at).toFixed(0)} units ${r.at < 0 ? 'above' : 'below'} the stone's middle in ${r.name}`;
const kept = (r) => Number.isFinite(r.least) && r.least >= 0 && r.pier <= PIER.side;
const over = (rows) => rows.filter((r) => !kept(r)).map((r) => (r.least >= 0 ? `at ${r.wide} ${r.name} comes in to ${units(r.pier)} units in the pier's heights` : `at ${r.wide} ${r.name} comes ${units(-r.least)} units too far in, ${Math.abs(r.at).toFixed(0)} units ${r.at < 0 ? 'above' : 'below'} the stone's middle`)).join('; ') || 'a picture is missing, or no cut is taken at a width';
const walled = room('deep', rocks), lit = room('deep-lit', lights);
check(`nothing of the deep wall but its pier stands where the stream runs: in a window ${FIVE} px wide every row of its picture above the pier's head and below its shaft, in every cut a window so wide takes, as AVIF and as WebP, ends its widest shard and ${ROOM} units, or more, short of the route the stream plans there (the least to spare: ${where(tight(walled))}); the pier's head, its shaft and its ring, from ${-PIER.top} units above the stone's middle to ${PIER.foot} below it, stand round the stone and come in no further than ${PIER.side} units from its outer edge (the furthest: ${units(Math.max(...walled.map((r) => r.pier)))})`,
  walled.length === 12 && walled.every(kept) && PIER.top < -MID && PIER.foot > MID, over(walled));
check(`nor does the lit copy light where the stream runs, but on the pier: every row of its picture that lays a level of 255 at its strongest ends as far short of the route, in the same windows, cuts and kinds (the least to spare: ${where(tight(lit))}), and in the pier's heights comes in no further than the pier (the furthest: ${units(Math.max(...lit.map((r) => r.pier)))})`,
  lit.length === 12 && lit.every(kept), over(lit));
// The lit copy is laid on the deep wall's picture: its box is the picture's own, worked out on the deep wall's
// picture as it lies on the page, from that picture's inner side and its lower end, so the two stay on each
// other's pixels. Every end of its light thins away inside the rock: at its box's upper end, its lower end and
// its outer side it lays less than a level at its strongest, so no light ends on a straight line there.
const ends = !seen ? [] : each('deep-lit').map((name) => {
  const { data, w, h } = pics[name];
  let most = 0;
  for (let i = 0; i < w; i++) most = Math.max(most, lays(data, i * 4, LIGHT.peak), lays(data, ((h - 1) * w + i) * 4, LIGHT.peak));
  for (let j = 0; j < h; j++) most = Math.max(most, lays(data, j * w * 4, LIGHT.peak));
  return { name, most };
});
const housed = CUTS.every((c) => { const deep = boxOf(c, 'deep'), copy = boxOf(c, 'deep-lit'); return copy.x >= deep.x && copy.x + copy.w <= deep.x + deep.w + 1e-9 && copy.y >= deep.y && copy.y + copy.h <= deep.y + deep.h + 1e-9; });
check(`the lit copy lies on the deep wall's picture, in the picture's own box, ${LIT.wide} by ${LIT.tall} units from the deep wall's inner side and its lower end, and its light ends on no straight line at the box's upper end, its lower end or its outer side: there it lays less than a level of 255 at its strongest, in every cut and kind (the most: ${Math.max(0, ...ends.map((f) => f.most)).toFixed(2)} of a level)`,
  housed && ends.length === 6 && ends.every((f) => f.most < 1) && LIT.up === LIT.tall - END && LIT.up > MID && LIT.wide <= WALL.slim + DEEP.past
    && says("put('--lit-wide', snap((LIT.wide * (wideBy + past)) / (given + DEEP.past)));") && says("put('--lit-tall', snap((LIT.tall * tall) / WALL.tall));") && !/--lit-[a-z]+:/.test(rules)
    && ruled('.lit', ['z-index: 1;', 'top: calc(var(--top) + var(--tall) - var(--lit-tall));', 'width: var(--lit-wide);', 'height: var(--lit-tall);', 'opacity: 0;'])
    && ruled(".lit[data-side='left']", ['left: calc(var(--in-left) + var(--past) - var(--lit-wide));']),
  `${ends.filter((f) => !(f.most < 1)).map((f) => `${f.name} lays ${f.most.toFixed(2)} of a level at an end of its box`).join(', ') || 'the light thins away'}; ${housed ? "the box lies inside the deep wall's" : "the box does not lie inside the deep wall's"}; or the box is not worked out on the deep wall's picture`);
// The walls are one warm, the page's own stone's: copper and bronze, never green. A picture is packed with its
// color at every pixel (at every second one the dark rock leaned to olive), and is held by its pixels as it is
// read back: over every block of 16 by 16 pixels that are all solid and together as light as the page's ground,
// or lighter, green is under WARM.green of red and blue is not over green; and over all such blocks of a dark
// picture, the deep wall's or the near pile's, green is under WARM.dark of red.
const WARM = { block: 16, solid: 250, green: 0.9, dark: 0.68 };
const hues = !seen ? [] : Object.keys(pics).map((name) => {
  const { data, w, h } = pics[name], n = WARM.block;
  let green = 0, blue = 0, blocks = 0, reds = 0, greens = 0;
  for (let j = 0; j + n <= h; j += n) for (let i = 0; i + n <= w; i += n) {
    let r = 0, g = 0, b = 0, solid = true;
    for (let y = j; y < j + n && solid; y++) for (let x = i; x < i + n; x++) {
      const at = (y * w + x) * 4;
      if (data[at + 3] < WARM.solid) { solid = false; break; }
      r += data[at]; g += data[at + 1]; b += data[at + 2];
    }
    if (!solid || r < GROUND * n * n) continue;
    blocks++; reds += r; greens += g; green = Math.max(green, g / r); blue = Math.max(blue, b / Math.max(g, 1));
  }
  return { name, blocks, green, blue, mean: blocks ? greens / reds : 1, dark: !name.includes('-lit-') };
});
const warm = (f) => f.blocks > 0 && f.green < WARM.green && f.blue <= 1 && (!f.dark || f.mean < WARM.dark);
const greenest = hues.reduce((a, b) => (b.green > a.green ? b : a), { green: 0, name: 'no picture' });
check(`no picture of theirs leans to green as it is packed: in every cut, as AVIF and as WebP, every block of ${WARM.block} by ${WARM.block} solid pixels that is as light as the page's ground or lighter has less green than ${WARM.green} of its red and no more blue than green (the most green: ${greenest.green.toFixed(2)} of the red, in ${greenest.name}), and over all such blocks a dark picture's green is under ${WARM.dark} of its red (the most: ${Math.max(0, ...hues.filter((f) => f.dark).map((f) => f.mean)).toFixed(3)})`,
  hues.length === 24 && hues.every(warm),
  hues.filter((f) => !warm(f)).map((f) => (f.blocks ? `${f.name}: green ${f.green.toFixed(2)} of the red in a block, blue ${f.blue.toFixed(2)} of the green, green ${f.mean.toFixed(3)} of the red over all` : `${f.name} has no solid block to read`)).join('; ') || 'a picture is missing');
// The right side is the left's mirrored: the pier, the ring and the pile stand to their stone on the right as
// they do on the left, and one picture serves both.
check("the right side is the left's mirrored, all of it and no more: the deep wall, its lit copy and the near pile, each by one mirror and no turn",
  ruled(".deep[data-side='right']", ['right: calc(var(--in-right) - var(--wide));', 'scale: -1 1;']) && ruled(".lit[data-side='right']", ['right: calc(var(--in-right) + var(--past) - var(--lit-wide));', 'scale: -1 1;'])
    && ruled(".side[data-side='right'] .moved", ['scale: -1 1;']) && count(rules, 'scale:') === 3 && !/rotate|transform:/.test(rules),
  'a wall at the right is turned, or mirrored another way');
// The near pile goes by and its stone does not (the sum is above, at the pile's foot). Against the stone a pixel
// of it is seen within the heights that sum gives, in the tallest window in which the pile moves; in a taller
// one, or with reduced motion, it stands where it rests, which is within them. A narrow window sets the pile
// further in, by `set` at the most.
const lag = PACE - 1;
const goes = (name, set) => {
  const { data, w, h, box } = pics[name], kx = box.w / w, ky = box.h / h, look = NEAREST + 12;
  let least = Infinity;
  for (let j = 0; j < h; j++) {
    const top = box.y + j * ky, off = Math.max(0, (top - lag * LIT.up) / PACE, -(top + ky + lag * (HOLDS - LIT.up)) / PACE);
    if (off > look) continue;
    for (let i = Math.max(0, Math.floor((MID - look - set - box.x) / kx)); i < w; i++) {
      const left = box.x + i * kx, far = Math.hypot(Math.max(0, left - MID, MID - (left + kx + set)), off);
      if (far < least && rocks(data, (j * w + i) * 4)) least = far;
    }
  }
  return least;
};
// Only a window that takes the slim cut is ever narrow enough to set the pile in.
const setIn = (c) => (c.name === 'slim' ? NEAR.most : 0);
const narrow = WIDTHS.filter((wide) => laid(wide).shift > 0 && SCALES.some((dense) => taken(wide, dense)?.name !== 'slim'));
const PILES = ['near', 'near-lit'];
const passes = !seen ? [] : PILES.flatMap((p) => CUTS.flatMap((c) => KINDS.map((kind) => { const name = `${p}-${c.name}.${kind}`; return { name, least: goes(name, setIn(c)) }; })));
check(`through all of its pass the near pile's rock goes by beside the ring and never over it or the stone: in every cut, dark and lit, as AVIF and as WebP, no pixel of it that lays a level of 255 comes nearer the stone's middle than ${NEAREST} units while it is on a screen, set in as far as a narrow window sets it (the nearest comes to ${units(Math.min(...passes.map((f) => f.least)))}); the ring ends ${PIER.ring} units out`,
  passes.length === 12 && !narrow.length && NEAREST >= PIER.ring + 2 && passes.every((f) => f.least >= NEAREST), passes.filter((f) => !(f.least >= NEAREST)).map((f) => `${f.name} comes to ${units(f.least)} units`).join(', ') || `a picture is missing, NEAREST is under the ring and 2 units, or a window that takes another cut than the slim one sets the pile in: ${narrow.join(', ')}`);
// Set in, the pile comes over the pier's dark side face and a little of its lit face. How far in its rock comes,
// by the furthest in of its pixels that lays a level, in the slim cut, which is the one a narrow window takes.
const inmost = (name) => {
  const { data, w, h, box } = pics[name], kx = box.w / w;
  let most = -Infinity;
  for (let j = 0; j < h; j++) for (let i = w - 1; i >= 0; i--) if (rocks(data, (j * w + i) * 4)) { most = Math.max(most, box.x + (i + 1) * kx); break; }
  return most;
};
const COVER = 5;
const covers = !seen ? [] : PILES.flatMap((p) => KINDS.map((kind) => { const name = `${p}-slim.${kind}`; return { name, cover: inmost(name) + NEAR.most + PIER.face }; }));
check(`where a narrow window sets the near pile further in, its rock covers no more than ${COVER} units of the pier's lit face, which begins ${PIER.face} units out from the stone's outer edge at the most: dark and lit, as AVIF and as WebP (the most: ${units(Math.max(...covers.map((f) => f.cover)))} units)`,
  covers.length === 4 && covers.every((f) => f.cover <= COVER), covers.filter((f) => !(f.cover <= COVER)).map((f) => `${f.name} covers ${units(f.cover)} units`).join(', ') || 'a picture is missing');

// ---- how they arrive. Four pictures come for a wall, each when it comes. Measured on Dec 7 on a slowed line, of
// the walls as they then were: the deep wall was seen first, then the near, a second and more apart, each all at
// once. So nothing of them is shown until every picture is read into memory, the lit ones among them, and then
// all of it comes in as one.
check('nothing of a wall is shown until every picture of the walls is read into memory, on both sides, the lit ones among them: the walls are clear and not drawn until the block is marked, and it is marked by that alone',
  ruled(['.walls:not([data-arrived]) .deep', '.walls:not([data-arrived]) .side'], ['opacity: 0;'])
    && ruled(['.walls:not([data-arrived]) .deep', '.walls:not([data-arrived]) .lit', '.walls:not([data-arrived]) .rest > .moved'], ['visibility: hidden;']) && count(rules, 'data-arrived') === 6
    && says("const FIRST = 'picture > img';")
    && /const read = \(img: HTMLImageElement\): Promise<void> => \{\s*const ask = \(more: number\): Promise<void> => img\.decode\(\)\.catch\(\(why: unknown\) => \{ if \(more < 1\) throw why; return ask\(more - 1\); \}\);\s*return ask\(2\);\s*\};/.test(part) && count(part, '.decode()') === 1
    && /const \[arrived, setArrived\] = useState\(false\);/.test(part) && [...part.matchAll(/setArrived\(([^)]*)\)/g)].map((m) => m[1]).join() === 'true,false'
    && /if \(!up \|\| !el\) return;\s*let live = true;\s*void Promise\.all\(\[\.\.\.el\.querySelectorAll<HTMLImageElement>\(FIRST\)\]\.map\(read\)\)\.then\(\(\) => \{\s*if \(!live\) return;\s*for \(const wall of el\.children\) void getComputedStyle\(wall\)\.opacity;\s*setArrived\(true\);\s*\}, \(\) => undefined\);\s*return \(\) => \{ live = false; setArrived\(false\); \};\s*\}, \[up\]\);/.test(part)
    && count(part, 'data-arrived') === 1 && /data-arrived=\{arrived \? '' : undefined\}/.test(built),
  'a wall is not clear before the mark, or the mark does not wait for every picture');
// A change of how clear a box is, eased: it comes when the mark comes and cannot come again while the walls
// stand, whatever the visitor asks of motion meanwhile (a fade that the sheet plays is played again when its rule
// is taken away and put back). A browser eases a change only from what it last knew of a box, so Walls.tsx reads
// how clear each wall is before it marks the block: without that a wall built and marked in one go is there at
// once (tried on Dec 7).
check(`they come in as one, once: how clear they are is eased from clear over ${ARRIVE} ms on the site's own curve, and each wall is known as clear before the mark`,
  ARRIVE >= 240 && ARRIVE <= 400 && /'--arrive': `\$\{ARRIVE\}ms`/.test(part) && /--ease-settle: cubic-bezier\(/.test(tokens)
    && ruled('.side', ['transition: opacity var(--arrive) var(--ease-settle);']) && ruled('.deep', ['transition: opacity var(--arrive) var(--ease-settle), z-index 0s linear var(--arrive);'])
    && count(rules, '--arrive') === 3
    && [...rules.matchAll(/transition[^;]*;/g)].map((m) => m[0]).join(' | ') === 'transition: opacity var(--arrive) var(--ease-settle); | transition: opacity var(--arrive) var(--ease-settle), z-index 0s linear var(--arrive); | transition: none;'
    && /for \(const wall of el\.children\) void getComputedStyle\(wall\)\.opacity;\s*setArrived\(true\);/.test(part),
  `it lasts ${ARRIVE} ms, or it is eased another way, or a wall is not known as clear before the mark`);
// The lit copy stands with the page and is not in a wall's box, so the arrival does not ease it. It is not drawn
// before the mark. Where the stream already stands on the stones as the walls come in, it comes in with them: by
// how clear it is, over the same time and on the same curve, and by nothing the sheet plays.
check('the light is watched for only once the walls have arrived, so no light is asked of a picture that is not read; and where the stream already stands on the stones as the walls come in, the lit copy comes in with them, over the same time',
  says('if (!arrived || !host || !work) return;') && says("const born = performance.now(), ease = getComputedStyle(el).getPropertyValue('--ease-settle').trim() || 'ease-out';")
    && says('if (on && performance.now() - born < ARRIVE) side.runs = [side.lit.animate([{ opacity: 0 }, { opacity: LIGHT.hold }], { duration: ARRIVE, easing: ease })];')
    && /\.walls:not\(\[data-arrived\]\) \.lit,/.test(rules) && !/\.lit[^{]*\{[^}]*visibility: visible/.test(rules) && says('}, [page, told, up, calm, arrived]);'),
  'the light is watched for before the walls have arrived, or the lit copy does not come in with them');

// ---- what they cost. A wall that moves is a picture the browser keeps by itself.
// The block has no level and the deep wall's is the ground's own (0), so it is painted with the page's ground and is
// no picture of its own: with a higher one it lies over the pictures the browser keeps for the page, and is kept as
// one itself. Measured on Dec 7, at 1728 by 1117 at scale 2, of the walls as they then were: two pictures more, of
// 340 and 344 by 2960, at every stop in Work.
const level = /z-index|isolation|opacity|transform|translate|rotate|scale|filter|contain|will-change|perspective|clip-path|position: (fixed|sticky)/;
const levels = [...rules.matchAll(/\n([^\n{}]+) \{[^}]*?z-index: ([^;]+);/g)].map((m) => `${m[1]} ${m[2]}`).join(' | ');
check("the block has no level and no height of its own, and the deep wall's level at rest is the ground's own: so it is painted with the page's own ground; the near pile's box lies where the hung pieces lie, over the page and under the stream's drawing",
  /\n\.walls \{[^}]*inset: 0 0 auto;\s*height: 0;/.test(rules) && !level.test(rule('.walls')) && /\n\.deep \{\s*z-index: 0;/.test(rules) && /\n\.side \{\s*z-index: 2;/.test(rules)
    && levels === '.deep 0 | .lit 1 | .walls:not([data-arrived]) .deep 1 | .side 2' && count(rules, 'z-index') === 5 && !/zIndex/.test(part),
  `the block has a height or a level, or a wall has another level than 0 for the deep (1 until it has arrived), 1 for its lit copy and 2 for the near pile: ${levels}`);
// For as long as it fades the lit copy is a picture the browser keeps by itself, and whatever of the page is drawn
// over such a picture is kept by itself too. Under the page's sections that would be the sections (measured on
// Dec 7 for the deep wall as it came in: one picture as tall as the page). So it lies over them and under the
// near pile, and it is one of the block's own boxes: not in the pile's box, which moves, and never moved itself.
check("the lit copy lies over the page's sections and under the near pile, so nothing of the page is kept as a picture for it while it fades; it stands with the page, is never moved, and nothing asks the browser to keep it",
  /\n\.lit \{\s*z-index: 1;/.test(rules) && !/\.lit[^{]*\{[^}]*(animation|translate|will-change|transform|rotate)/.test(rules)
    && built.indexOf('className={styles.deep}') < built.indexOf('className={styles.lit}') && built.indexOf('className={styles.lit}') < built.indexOf('className={styles.side}') && count(built, 'className={styles.lit}') === 1
    && says('{up && SIDES.map((side) => <span key={`lit-${side}`} className={styles.lit} data-side={side} data-lit="" dangerouslySetInnerHTML={PICTURES.lit} />)}')
    && says('{up && SIDES.map((side) => <span key={`deep-${side}`} className={styles.deep} data-side={side} data-deep="" dangerouslySetInnerHTML={PICTURES.deep} />)}'),
  `the lit copy has another level than 1, or it is moved, or it is built inside the pile's box: ${levels}`);
// As it arrives the deep wall is a picture the browser keeps by itself, and whatever of the page is drawn over such
// a picture is kept by itself too. Measured on Dec 7 in a window 1100 px wide, with the deep wall under the page's
// sections as it came in: three pictures more than at rest, the two deep walls (125 by 1078 px each) and the
// sections as one, 1100 by 6145 px. With the deep wall over the sections until it has come in: the two deep walls
// and no other, and the same picture on the screen, to the pixel. So it has a level until it has arrived, and
// gives it up then and no sooner: by a change that takes no time and waits out the arrival (a level that is eased
// drops half way through).
check("as it comes in the deep wall lies over the page's sections and under the near pile, so nothing of the page is kept as a picture for it; it gives that level up when it has come in, and no sooner",
  ruled('.walls:not([data-arrived]) .deep', ['z-index: 1;']) && /\n\.deep \{\s*z-index: 0;/.test(rules)
    && ruled('.deep', ['transition: opacity var(--arrive) var(--ease-settle), z-index 0s linear var(--arrive);'])
    && [...rules.matchAll(/z-index ([^,;]*)[,;]/g)].map((m) => m[1]).join() === '0s linear var(--arrive)',
  `the deep wall has no level as it comes in, or keeps it, or gives it up before the arrival is over: ${levels}`);
// All of the deep wall that ever changes is how clear it is, as it arrives, and its level, once it has (above):
// for that long the browser keeps it as a picture by itself, and no longer.
check('the deep wall is never moved: it is part of the page, and no picture of its own once it has arrived',
  !/animation|translate|will-change|transform|opacity/.test(rule('.deep') + rule(".deep[data-side='left']") + rule(".deep[data-side='right']")) && rule('.deep').length > 0 && !/\.deep[^{]*\{[^}]*(animation|translate|will-change|transform)/.test(rules),
  'a rule moves the deep wall');
// Nothing is left on a wall that has arrived. The sheet makes a thing clear, or part clear, in three places and no
// more: the lit copy while the stream is away, the lit copy at the hold, which is a still level and no fade, and
// both walls before the mark. It asks the browser to keep a picture in one (the listener's way of moving the near
// pile; the other will-change takes it off again).
check('no wall is kept as a picture of its own for its arrival once it is over: nothing is left clear or part clear but the lit copy, clear while the stream is away and at a still level while it stands on the stones, and nothing asks the browser to keep it',
  [...rules.matchAll(/opacity: ([^;]+);/g)].map((m) => m[1]).join() === '0,var(--hold),0' && count(rules, 'opacity') === 5 && [...rules.matchAll(/will-change: ([^;]+);/g)].map((m) => m[1]).join() === 'translate,auto' && count(rules, 'will-change') === 2
    && !/opacity|willChange|zIndex/.test(built),
  'a wall is left clear or part clear, or will-change keeps it');
const pct = Math.round(REACH * 100), vh = Math.round((0.5 + REACH) * 100);
check(`the near pile's pass has the near hung pieces' pace and their reach: ${PACE} of the page, view(block -${pct}%), and half its height and ${vh}vh either way; all of the pass is put lower, so the pile stands where the picture has it when the picture's upper end is at the top of the window`,
  PACE === hung.LAYERS.near.pace && REACH === hung.REACH && /'--lag': Math\.round\(\(PACE - 1\) \* 1000\) \/ 1000/.test(part) && rules.includes(`animation-timeline: view(block -${pct}%)`)
    && rules.includes(`translate: 0 calc(var(--lag) * (50% + ${vh}vh) + var(--reg))`) && rules.includes(`translate: 0 calc(var(--lag) * (-50% - ${vh}vh) + var(--reg))`) && says('follow(root.current, { reach: REACH, mark: true })')
    && says("el.style.setProperty('--gain', `${Math.round((1 + pile / (2 * (0.5 + REACH) * innerHeight)) * 1000) / 1000}`);") && rules.includes('translate: 0 calc(var(--pass, 0px) * var(--gain, 1) + var(--reg))')
    && says('const lag = PACE - 1, reg = snap(lag * (innerHeight / 2 - (NEAR.tall / 2 - NEAR.up + LIT.up) * unit));') && says("put('--reg', reg);") && count(rules, 'var(--reg)') === 3 && !/--(reg|gain|lag):/.test(rules),
  `PACE ${PACE} against ${hung.LAYERS.near.pace}, REACH ${REACH} against ${hung.REACH}, or the sheet has another sum`);
check("the near pile's box is cut to where the pile can be, its place at rest and the pass's two ends on whole pixels, so the browser keeps nothing else for it",
  /\n\.side \{[^}]*top: calc\(var\(--near-top\) - var\(--sweep\)\);\s*height: calc\(var\(--near-tall\) \+ 2 \* var\(--sweep\)\);\s*overflow: clip;/.test(rules) && /\n\.rest \{[^}]*inset: var\(--sweep\) 0;/.test(rules) && !/--sweep:/.test(rules)
    && says("put('--sweep', Math.ceil((lag * (pile / 2 + (0.5 + REACH) * innerHeight) + Math.abs(reg)) * dense) / dense);") && count(part, "'--sweep'") === 1,
  'the box is not cut, or its room is not the pass');
check('no box of the near pile is shown itself, and the pile is hidden, and not moved, until it is marked as near',
  /\n\.side \{[^}]*visibility: hidden;/.test(rules) && /\n\.moved \{[^}]*visibility: hidden;/.test(rules) && /\n\.rest\[data-near\] > \.moved \{\s*visibility: visible;\s*\}/.test(rules)
    && /\.rest\[data-near\] > \.moved \{\s*animation: wall-pass linear both;/.test(rules) && count(rules, 'animation: wall-pass') === 1 && !/\n\s*\.moved \{[^}]*animation: wall/.test(rules),
  'the pile is shown or moved without the mark');
check('where a listener moves it, only a marked pile is kept as a picture of its own', /\n\.walls\[data-passing\] \.rest\[data-near\] > \.moved \{[^}]*will-change: translate;[^}]*\}/.test(rules) && count(rules, 'will-change: translate') === 1 && /\n\.walls\[data-passing\] \.moved \{\s*animation: none;/.test(rules), 'will-change is on a pile that is not marked');
// The pile's two pictures are in the one box that moves, which the browser keeps as one picture: one is shown and
// the other hidden, by the block's mark and by nothing else.
check('the near pile has two pictures in its one moving box and shows one: its dark one while the stream is away and its lit one while the block is marked as lit, so the light costs the pile no picture of its own',
  ruled(['.walls:not([data-light]) .rock[data-lit]', '.walls[data-light] .rock:not([data-lit])'], ['visibility: hidden;']) && count(rules, 'data-light') === 3
    && says('<div className={styles.moved} data-pile="">') && says('{!calm && <span className={styles.rock} dangerouslySetInnerHTML={PICTURES.pile} />}')
    && says('<span className={styles.rock} data-lit="" dangerouslySetInnerHTML={PICTURES.pileLit} />') && count(built, 'className={styles.rock}') === 2 && count(built, 'data-lit=""') === 2,
  'the pile has another picture, or shows one by another mark');
check('nothing is laid over a wall or worked out for it at rest, and no rule asks the page what it holds: the sheet has no filter, no shadow, no blend, no mask and no :has(), and the one filter Walls.tsx writes is in a fade', !/filter|box-shadow|mix-blend|mask|:has\(/.test(rules)
    && count(part, 'filter') === 1 && says('side.pile.animate(frames((level) => ({ filter: tint(level) })), timing)') && !/style=\{\{|\.style\.(?!setProperty\()/.test(part),
  'the sheet has a filter, a shadow, a blend, a mask or :has(), or Walls.tsx writes a filter outside a fade');
check('no wall takes the pointer or follows it', /\n\.walls \{[^}]*pointer-events: none;/.test(rules) && !/pointer|mouse|touch|hover/i.test(part) && !/:hover|cursor/.test(rules), 'a wall takes or follows the pointer');
check('a browser keeps the page to no wall when the layout changes (Firefox)', /\n\.walls \{[^}]*overflow-anchor: none;/.test(rules), 'overflow-anchor is not none');

// ---- what the walls are told of the stream
// The stream is the page's own and nothing here may change it. The home page's hub hands the walls two answers of
// the stream's handle and no way to the handle itself: how far along its route the leading end is, and how far
// along it a place on the page is. Both only read.
const hub = read('src/whole/hub.ts'), streamOwn = read('src/stream/stream.ts'), wholeLab = read('src/components/lab/WholeLab.tsx');
const handed = hub.match(/export interface Told \{([^}]*)\}/)?.[1].split('\n').map((line) => line.trim()).filter(Boolean).join(' | ') ?? '';
check('the walls are told where the stream is and nothing else: what the hub hands them has two answers, how far along its route the leading end is and how far along it a place is, each only read from the stream; it is one object that cannot be added to, with no way to the stream\'s handle',
  handed === 'head(): number; | nearest(x: number, y: number, from?: number): number;'
    && hub.includes('const told: Told = Object.freeze({ head: () => handle.head(), nearest: (x: number, y: number, from?: number) => handle.nearest(x, y, from) });')
    && /export interface Whole extends Hub \{\s*told\(\): Told;\s*\}/.test(hub) && hub.includes('    told: () => told,\n') && count(hub, 'Object.freeze(') === 1
    && streamOwn.includes('    head() { return sim && !still ? sim.head[0] : route?.branches[0].len ?? 0; },\n')
    && /\n    nearest\(x, y, from = 0\) \{\s*const br = route\?\.branches\[0\];\s*if \(!br\) return 0;\s*let best = Infinity, s = from;\s*for \(let i = Math\.round\(from \/ br\.step\); i < br\.n; i\+\+\) \{ const d = Math\.hypot\(br\.x\[i\] - x, br\.y\[i\] - y\); if \(d < best\) \{ best = d; s = i \* br\.step; \} \}\s*return s;\s*\},/.test(streamOwn)
    && says("import type { Told } from '../whole/hub';") && !/from '[^']*stream/.test(part) && !/from '[^']*whole\/(?!hub')/.test(part) && count(part, 'told.') === 2
    && says('export function Walls({ page, told }: { page: () => HTMLElement | null; told: Told }) {') && wholeLab.includes('<Walls page={at} told={hub.told()} />') && count(wholeLab, 'hub.told()') === 1,
  `the walls are handed: ${handed || 'nothing'}; or the answers do more than read, or the walls reach the stream another way`);
// Once a plan the walls ask how far along the route their stone is, and once a frame whether the leading end has
// come that far: one comparison, on the site's own clock, after the stream's own listener of the frame, and only
// while a deep wall is in the window. Nothing here runs a loop of its own or follows the scroll.
check('the walls look once a frame and no more: one comparison, on the site\'s own clock, only while a deep wall is in the window, with no loop of their own; they ask where their stone is along the route once a plan; and the one scroll listener is the gate that waits for the first scroll, and it is let go',
  says(`const look = () => {
      const s = stone.current;
      if (stale || s.n !== placing) { at = told.nearest(s.x, s.y); placing = s.n; stale = !(at > 0); first = true; }
      const on = runs && at > 0 && told.head() >= at - LIGHT.lead * s.unit;
      if (on !== lit) light(on, first);
      first = false;
    };`)
    && says(`const seen = new IntersectionObserver((all) => {
      for (const e of all) { if (e.isIntersecting) inside.add(e.target); else inside.delete(e.target); }
      if (inside.size && !off) { first = true; off = clock.onFrame(look, true); }
      else if (!inside.size && off) { off(); off = null; }
    });
    for (const wall of el.querySelectorAll('[data-deep]')) seen.observe(wall);`)
    && says(`let at = 0, placing = -1, stale = true, runs = host.dataset.stream === 'on';
    const planned = new MutationObserver(() => { runs = host.dataset.stream === 'on'; stale = true; });
    planned.observe(host, { attributes: true, attributeFilter: ['data-stream'] });`)
    && says("import { clock } from '../world/clock';") && count(part, 'onFrame(') === 1 && count(part, 'clock.') === 1 && !/requestAnimationFrame|setInterval|setTimeout|while \(/.test(part)
    && count(part, "addEventListener('scroll'") === 1 && /addEventListener\('scroll', moved, \{ passive: true \}\);\s*return \(\) => \{ heard\(\); removeEventListener\('scroll', moved\); \};/.test(part),
  'the walls look more than once a frame, or while no wall is in the window, or run a loop, or listen to the scroll for more than their gate');
// The light comes on when the leading end has come to the stone. The place the walls ask for is the point of the
// route nearest the stone's middle, and the stream's end lands on the stone a little short of it: so the light
// counts the stream as there from LIGHT.lead units short of the place. That is more than the landing is short of
// it in every window, so a stream that stands on the stone is counted. And it is on the stretch of the route
// above the stone where the stream's own leading end never comes to rest (the stream's snap: route.ts gives every
// point of that stretch one height on the page, so the end goes on and strikes): so a stream at rest is counted
// when it has struck the stone, and only then.
check(`the light counts the stream as on the stone from ${LIGHT.lead} units short of the place the walls ask for: in a window ${FIVE} px wide the stream's end lands ${lands.map((l) => l.short.toFixed(1)).join(', ')} units short of that place, which is less by 2 units or more, so a stream that stands on the stone is counted; and the stream's leading end never comes to rest from ${lands.map((l) => l.before.toFixed(1)).join(', ')} units before the place to its landing, which is more by 2 units or more, so a stream that rests short of the stone is not`,
  lands.length === 5 && lands.every((l) => Number.isFinite(l.short) && l.short >= 0 && l.short + 2 <= LIGHT.lead && LIGHT.lead + 2 <= l.before && l.until <= l.short) && LIGHT.lead > 0,
  lands.map((l) => `at ${l.wide} the landing is ${l.short.toFixed(1)} units short of the place, and the leading end never rests from ${l.before.toFixed(1)} units before the place to ${l.until.toFixed(1)} before it`).join('; '));

// ---- the light
// Three states and two passings. AWAY: the block has no mark, the lit copy is clear, the pile shows its dark
// picture, and nothing has a filter. HOLD: the block is marked 'on', the lit copy is part clear and still, and the
// pile shows its lit picture, which is cut with the hold's light, with no filter. The arrival and a strike are one
// fade a picture, of how clear the lit copy is and of a filter on the pile that ends at none: they end at the
// hold. As the stream leaves the block is marked 'out' and one fade takes the light down; when it is over the
// mark is taken off and the fade let go.
const tintOf = (lvl) => {
  const down = Math.min(1, Math.max(0, 1 - lvl / LIGHT.hold)), over = Math.max(0, (lvl - LIGHT.hold) / (LIGHT.peak - LIGHT.hold));
  const at = (to, from) => Math.round((from + (to - from) * down) * 1000) / 1000;
  return [at(PILE.dark.contrast, 1), Math.round((at(PILE.dark.brightness, 1) + (PILE.peak - 1) * over) * 1000) / 1000, at(PILE.dark.sepia, 0), at(PILE.dark.saturate, 1), at(PILE.dark.hue, 0)];
};
check(`the light has three states, by one mark on the block: away, with the lit copy clear and the pile dark; the hold, with the lit copy ${LIGHT.hold} solid and still, and the pile's lit picture as it was cut; and going out. No state has a filter: the pile's is none at the hold, and no fade is left on a wall once it is over`,
  LIGHT.hold > 0 && LIGHT.hold < LIGHT.peak && LIGHT.peak <= 1 && ruled(".walls[data-light='on'] .lit", ['opacity: var(--hold);']) && /'--hold': LIGHT\.hold/.test(part) && !/--hold:/.test(rules)
    && tintOf(LIGHT.hold).join() === '1,1,0,1,0' && tintOf(0).join() === [PILE.dark.contrast, PILE.dark.brightness, PILE.dark.sepia, PILE.dark.saturate, PILE.dark.hue].join() && PILE.dark.brightness < 1 && PILE.peak >= 1 && PILE.peak <= 1.3
    && says(`const tint = (level: number): string => {
  const down = Math.min(1, Math.max(0, 1 - level / LIGHT.hold)), over = Math.max(0, (level - LIGHT.hold) / (LIGHT.peak - LIGHT.hold));
  const at = (to: number, from: number) => Math.round((from + (to - from) * down) * 1000) / 1000;
  const bright = Math.round((at(PILE.dark.brightness, 1) + (PILE.peak - 1) * over) * 1000) / 1000;
  return \`contrast(\${at(PILE.dark.contrast, 1)}) brightness(\${bright}) sepia(\${at(PILE.dark.sepia, 0)}) saturate(\${at(PILE.dark.saturate, 1)}) hue-rotate(\${at(PILE.dark.hue, 0)}deg)\`;
};`)
    && says(`const fade = (side: Side, steps: Step[], timing: KeyframeAnimationOptions): void => {
  for (const run of side.runs) run.cancel();
  const frames = (of: (level: number) => Keyframe): Keyframe[] => steps.map(({ level, offset, easing }) => ({ ...of(level), ...(offset === undefined ? {} : { offset }), ...(easing ? { easing } : {}) }));
  side.runs = [side.lit.animate(frames((level) => ({ opacity: level })), timing), side.pile.animate(frames((level) => ({ filter: tint(level) })), timing)];
};
const still = (side: Side): void => { for (const run of side.runs) run.cancel(); side.runs = []; };`)
    && count(part, '.animate(') === 3 && count(part, "fill: 'forwards'") === 1 && !/iterations|infinite|playbackRate|\.reverse\(\)|\.pause\(\)|\.persist\(\)|new Animation\(/.test(part) && !/infinite|forwards|animation-fill|animation-iteration/.test(rules)
    && says(`const found = SIDES.map((side) => ({ lit: el.querySelector<HTMLElement>(\`[data-lit][data-side="\${side}"]\`), pile: el.querySelector<HTMLElement>(\`[data-wall="\${side}"] [data-pile]\`) }));`)
    && says('const sides: Side[] = found.flatMap(({ lit, pile }) => (lit && pile ? [{ lit, pile, runs: [], at: -STRIKE.every }] : []));') && says('if (sides.length !== SIDES.length) return;'),
  `the hold is ${LIGHT.hold} and the peak ${LIGHT.peak}; the pile's filter at the hold is ${tintOf(LIGHT.hold).join(' ')}; or a state is marked another way, or a fade is left on`);
check(`the light comes up once as the stream comes to the stones, to its peak, ${LIGHT.peak}, in ${Math.round(LIGHT.up * LIGHT.arrive)} ms, and settles to the hold over the rest of ${LIGHT.arrive} ms; it goes out when the stream leaves, over ${LIGHT.leave} ms, and the mark is taken off when it is out; both sides as one, and each from the light it has`,
  LIGHT.arrive >= 500 && LIGHT.arrive <= 1200 && LIGHT.up > 0 && LIGHT.up < 0.5 && LIGHT.leave >= 500 && LIGHT.leave <= 900
    && says(`const light = (on: boolean, plain: boolean) => {
      lit = on;
      const now = plain ? [] : sides.map((side) => parseFloat(getComputedStyle(side.lit).opacity) || 0);
      if (on) el.dataset.light = 'on';
      else if (plain) delete el.dataset.light;
      else el.dataset.light = 'out';
      sides.forEach((side, i) => {
        if (plain) {
          still(side);
          if (on && performance.now() - born < ARRIVE) side.runs = [side.lit.animate([{ opacity: 0 }, { opacity: LIGHT.hold }], { duration: ARRIVE, easing: ease })];
        } else if (on) {
          side.at = performance.now();
          fade(side, [{ level: now[i], easing: 'ease-out' }, { level: LIGHT.peak, offset: LIGHT.up, easing: STRIKE.ease }, { level: LIGHT.hold }], { duration: LIGHT.arrive });
        } else {
          fade(side, [{ level: now[i] }, { level: 0 }], { duration: LIGHT.leave, easing: 'ease-out', fill: 'forwards' });
        }
      });
      if (!on && !plain) sides[0].runs[0].onfinish = out;
    };`)
    && says("const out = () => { if (el.dataset.light !== 'out') return; delete el.dataset.light; sides.forEach(still); };") && says('let lit = false, first = true;')
    && says(`return () => {
      off?.();
      seen.disconnect();
      planned.disconnect();
      work.removeEventListener('streamstrike', struck);
      sides.forEach(still);
      delete el.dataset.light;
    };`),
  `the arrival lasts ${LIGHT.arrive} ms and the going out ${LIGHT.leave}; or the light is set another way`);

// ---- the strike
const struck = part.slice(part.indexOf('const struck = (e: Event) => {'), part.indexOf("work.addEventListener('streamstrike', struck);"));
const marks = [...part.matchAll(/(\w+)\.dataset\.(\w+) = /g)].map((m) => `${m[1]}.${m[2]}`);
check("a strike is heard from the event Work's section sends for it, and from nothing else: one listener, taken off again; nothing here writes to the stream or sends it anything, and all that is written on the page is the walls' own block's mark",
  /const WORK = 'work';/.test(part) && /work = document\.getElementById\(WORK\)/.test(part) && count(part, "work.addEventListener('streamstrike', struck)") === 1 && count(part, "work.removeEventListener('streamstrike', struck)") === 1
    && count(part, 'addEventListener(') === 5 && !/dispatchEvent|setAttribute|toggleAttribute|CustomEvent\(/.test(part) && marks.length === 3 && marks.every((m) => m === 'el.light') && count(part, 'delete el.dataset.light') === 4 && count(part, 'delete ') === 4,
  `the listener is not the one on Work's section, or Walls.tsx writes to the page: ${marks.join(' ')}`);
check(`a strike on a side while the stream stands on the stones lifts that side's light from the hold toward the peak by its strength, in three steps and no more, at once, and it falls back to the hold over ${STRIKE.ms} ms, never under it; a side is lifted no more than three times a second, its arrival counted, and a strike while the stream is away lights nothing`,
  STRIKE.ms > 0 && STRIKE.ms <= 450 && STRIKE.lifts.length === 3 && STRIKE.hard.length === 2 && STRIKE.lifts.every((p, i) => p > 0 && p <= 1 && (i === 0 || p > STRIKE.lifts[i - 1])) && STRIKE.hard[0] < STRIKE.hard[1] && STRIKE.hard[1] <= 1
    && STRIKE.every >= 1000 / 3 && STRIKE.every <= LIGHT.arrive
    && says(`const struck = (e: Event) => {
      const said = (e as CustomEvent<Strike>).detail, side = said ? sides[said.side === 1 ? 1 : 0] : null;
      if (!said || !side || !lit || e.timeStamp - side.at < STRIKE.every) return;
      side.at = e.timeStamp;
      const lift = STRIKE.lifts[said.hard >= STRIKE.hard[1] ? 2 : said.hard >= STRIKE.hard[0] ? 1 : 0];
      fade(side, [{ level: LIGHT.hold + (LIGHT.peak - LIGHT.hold) * lift }, { level: LIGHT.hold }], { duration: STRIKE.ms, easing: STRIKE.ease });
    };`) && count(part, 'side.at = ') === 2,
  `lifts ${STRIKE.lifts.join(' ')}, from ${STRIKE.hard.join(' and ')}, every ${STRIKE.every} ms, a fall of ${STRIKE.ms} ms`);
check('the listener reads nothing of the layout and looks for nothing in the page', struck.length > 0 && !/getBoundingClientRect|offset(Top|Left|Width|Height|Parent)|client(Top|Left|Width|Height)|getComputedStyle|scroll(X|Y|Top|Left|Height|Width)|inner(Width|Height)|querySelector|getElementById|matchMedia/.test(struck),
  'the listener measures or searches the page');

// ---- reduced motion
check('with reduced motion nothing slides, nothing is watched for and nothing fades: the walls are there at once when their pictures are read, lit from their first paint and never changing, the pile where the picture has it, and the pile\'s dark picture is not built or asked for',
  /@media \(prefers-reduced-motion: reduce\) \{\s*\.walls \.rest > \.moved \{\s*animation: none;\s*visibility: visible;\s*\}\s*\.deep,\s*\.side \{\s*transition: none;\s*\}\s*\}/.test(rules)
    && /const CALM = '\(prefers-reduced-motion: reduce\)';/.test(part) && /less = matchMedia\(CALM\)/.test(part) && /setCalm\(less\.matches\)/.test(part) && /less\.addEventListener\('change', is\)/.test(part)
    && says('up && !calm && !held && root.current ? follow(') && count(part, 'follow(') === 1
    && says(`if (!up || !el) return;
    if (calm) { el.dataset.light = 'on'; return () => { delete el.dataset.light; }; }
    if (!arrived || !host || !work) return;`)
    && says('{!calm && <span className={styles.rock} dangerouslySetInnerHTML={PICTURES.pile} />}') && count(built, '!calm && ') === 1,
  'reduced motion is not held');

// ---- how they are joined to the page
const every = read('src/styles/every-page.ts');
check('the home page builds them straight after the back half of the hung pieces, before its sections, and the block carries the mark Hung.tsx counts the sections past',
  /<Hung page=\{at\} part="back" \/>\n(\s*\{\/\*[^\n]*\*\/\}\n)?\s*<Walls page=\{at\} told=\{hub\.told\(\)\} \/>\n\s*<HeroLab hub=\{hub\} \/>/.test(wholeLab) && count(wholeLab, '<Walls ') === 1 && /className=\{styles\.walls\} data-hung="walls"/.test(part) && /aria-hidden="true"/.test(built) && /alt=""/.test(part),
  'WholeLab.tsx builds them elsewhere, or the block has lost its mark');
check("every page has their sheet: its line stands straight after the hung pieces' in src/styles/every-page.ts", every.includes("import '../components/Hung.module.css';\nimport '../components/Walls.module.css';\n"), 'the line is missing or stands elsewhere');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
