// The quarry at Work's sides (src/config/walls.ts, src/components/Walls.tsx), held to where it may stand, to when
// it is there, to what it may cost and to when it is lit. At each side of Work stand the ruins of a quarry town in
// cut stone, with its small torches, and a pier under the Sun stone: all of it cut from three painted plates of
// one stone, so the stone by Work is one piece and nothing stands there that is not that stone. It is there, dim,
// from the moment Work's word comes into the window, and the stream's light comes onto it as the stream's end comes down
// to the Sun stones.
// Nothing in the page turns red when the quarry comes to lie over a card, when its stone ends on a straight line,
// when a torch outshines the stream, or when its pictures are sent with the first screen. This turns red then:
//
//   THE RULE: in a window 1100, 1280, 1366, 1440, 1512, 1728, 1920, 2560 or 3840 px wide, with motion or with
//   reduced motion, from the word down to the cards' foot, the quarry's stone ends on a straight line that is
//   not the page's edge, an eased end, the stone's own outline, the bar's rim or a card's rim; or, in a gap
//   between two rows of cards, its last 60 units are not eased into the ground; or any stone stands under the
//   cards' foot, where no card stands before it;
//   the quarry is seen anywhere but in its four boxes a side, which stand only where the page is empty, a pixel
//   short of the bar and of the cards; or anything of it lies over the stream's drawing, or takes the pointer;
//   the inner side of a quarry's picture is not clear, its first rows are not clear, or a box that is said to
//   have nothing to show over a row has stone over it;
//   a level of any picture of it, as it is read back from its file, is over 200 of 255: the torches, the lit
//   stone and the lit pier are all dimmer than the stream;
//   a picture of it is anything but warm: a block of 16 by 16 solid pixels has green or blue past 9 tenths of
//   its red;
//   the lit copy lights the outer fifth of the quarry, where the stream never is, or the stone under the
//   stream's end (the lower 38 hundredths of the quarry's picture);
//   the pier ends on a line: its last rows are not clear, or how solid it is changes by more than a twelfth
//   from one row to the next down its foot;
//   anything of it shows in a window under 1100 px wide, or on a page with no 3D;
//   a picture of it is asked for before the visitor has scrolled an uncovered page and Work is near; or a window
//   is sent more than 200,000 bytes for the cut a window under 1440 px wide at scale 1 takes, or more than
//   300,000 for the larger cut; or a window from 1440 to 2304 px wide at scale 1 draws a picture larger than its
//   pixels, or a wider one draws the quarry at more than 1.2 of them (1.12 at 2560), or a narrower one
//   draws the slim cut at more than 1.11 of them;
//   in a window over 1728 px wide, with motion, the quarry holds less of the window's width than it holds at
//   1728, where the cut's pixels allow it that; or it is laid by anything but the page's unit in a window up to
//   1728 px wide, or with reduced motion;
//   the window's height tells in the quarry's unit: a window of another height holds another share of its
//   width; or the frame's foot is not at the window's foot where the page rests; or, in a window lower than the
//   frame, the frame's first row is not over the window's top by the frame's height less the window's, so that
//   the towers do not run out of the window's top; or, in a taller one, it is over the window's top;
//   the piece over the bar is still kept by the browser when the bar has come to the window's top, in a window
//   that is at least half as tall as it is wide;
//   anything of it is shown before every picture of it is read into memory, or it comes in other than as one,
//   eased once over 240 to 400 ms;
//   anything of it is seen higher than 100 units over the top of Work's word, in any window: in the fall under
//   the first screen, where the planet's debris and the hung pieces are; or its thinned end does not end on the
//   word's top, so that stone is whole before the word or thinned under it; or that end is higher under Work's
//   top than scripts/check-hung.mjs has it, which holds the hung pieces' pass over it;
//   anything stands at Work's sides that is not the quarry's stone: a loose block, or a hung piece that rests
//   under the quarry's upper end;
//   the quarry goes by as fast as any hung piece, or a piece is moved or kept by the browser while it is not
//   near the window, or a box keeps more of the quarry's picture than it can ever show;
//   reduced motion leaves it moving, watched for or fading;
//   the light is anything but none, a part of it or all of it by where the stream's leading end is: none at 400
//   units short of the stone and all of it within 160; or it is lifted by a strike more than three times a
//   second, or a strike lights a quarry the stream is away from;
//   a picture is kept by the browser for a light that has stopped changing;
//   the quarry has a filter, a shadow or a blend, or anything is laid over its upper end, or the browser works
//   anything out for it but that end, or works that out while the end is not near the window (where a listener
//   moves the pieces: while a box of the quarry is in the window and the end is not near it), or still works it
//   out with the bar's top at the window's top, in a window up to 0.8 of its width tall;
//   the quarry is told more of the stream than where its leading end is and how far along it a place is, or is
//   handed anything that can change it; or it looks more than once a frame, looks while no box of it is in the
//   window, or runs a loop of its own;
//   the listener for a strike reads the layout.
//
// It opens no browser: how the quarry looks, what it weighs on the wire and how many pictures the browser keeps
// are measured on a built site. The rule is held on Work's own sheet as it lays the page out at each width, and
// on the quarry's own sums; the heights of the bar and of the cards are their content's, and stand in the check
// at several sizes. The pictures' pixels are read with sharp, which comes with Next (package.json does not name
// it; scripts/check-resume.mjs reads its pictures the same way).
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

// walls.ts and hung.ts are TypeScript, and not every Node the site builds on runs TypeScript as it stands. So the
// repository's own TypeScript first writes them out as plain scripts, into a folder of the machine's own that is
// taken away again, and the check reads those (as scripts/check-hung.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-walls-'));
let W, hung;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['src/config/walls.ts', 'src/config/hung.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  W = need('./walls.js');
  hung = need('./hung.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { STONE, PICTURE, WORD, QUARRY, OWN, INNER, PACE, REACH, SIGHT, CLOSE, PIER, ENDS, seenIn, BOARD, DIR, CUTS, LIGHT, STRIKE, AHEAD, ARRIVE } = W;
const { LAYERS, WIDE } = hung;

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
const SHEET = 'src/components/Walls.module.css', PART = 'src/components/Walls.tsx', PLAN = 'src/config/walls.ts', WORK = 'src/components/lab/WorkLab.module.css';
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
const built = part.slice(part.indexOf('return (\n    <div ref={root}'));

// ---- where it stands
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
const said = (text, name) => text.match(new RegExp(`(?:^|[\\s;{])${name}:\\s*([^;]+);`))?.[1] ?? '';
// The lines of the first rule of Work's sheet that has this selector alone, as written.
const laidBy = (selector) => work.match(new RegExp(`\\n\\s*${esc(selector)} \\{([^}]*)\\}`))?.[1] ?? '';
// Work as its sheet lays it out in a window `wide` px across: the Sun stone's width and the quarry's unit there;
// the grid's width and the bar's; and down the page the word's height, how far under the word the bar begins, how
// far under the bar the cards, the gap between the two rows, how far under the cards Work's last block begins,
// and how far over the word Work's own top is on the home page.
const lay = (wide) => {
  const rem = lengthAt(said(tokens, '--root'), wide, 16, () => NaN);
  const of = (name) => lengthAt(said(section, name), wide, rem, of);
  const len = (selector, name) => lengthAt(said(laidBy(selector), name), wide, rem, of);
  const stone = of('--stone');
  return {
    rem, stone, unit: stone / STONE, grid: of('--grid'), gap: of('--gap'), bar: len('.bar', 'width'), word: len('.title', 'font-size'),
    toBar: len('.bar', 'margin-top'), barLeast: len('.bar', 'min-height'), toCards: len('.grid', 'margin-top'), rows: len('.grid', 'gap'), toFoot: len('.foot', 'margin-top'),
    over: len(".page[data-embed='under'] .section", 'padding-top'),
  };
};
// Read once for a width.
const laidAt = new Map();
const laid = (wide) => { if (!laidAt.has(wide)) laidAt.set(wide, lay(wide)); return laidAt.get(wide); };
const WIDTHS = [1100, 1280, 1366, 1440, 1512, 1728, 1920, 2560, 3840];
// A window's height stands in the check as a share of its width: from NARROW to TALL, and at the shapes of a
// screen 16 by 9 and of one 1728 by 1117.
const NARROW = 0.4, TALL = 2, SHAPES = [NARROW, 0.5625, 0.65, 1, TALL];
// The quarry's own unit in a window `wide` px across, by Walls.tsx's own sum (held as written below). The
// window's height is not in it.
const ownAt = (unit, wide, calm) => (calm ? unit : Math.max(unit, Math.min(wide / OWN.wide, OWN.most)));

check('the quarry is measured in the Sun stone: one unit is the stone\'s width over 90.25, which is 1 px in a window 1728 px wide', STONE === 90.25 && Math.abs(laid(1728).stone - STONE) < 0.01
    && says('const unit = (stones[0]?.width ?? 0) / STONE;') && says('if (!unit || parts.some((p) => !p)) { keep(null); return; }'),
  `the stone is ${laid(1728).stone.toFixed(2)} px wide at 1728 and STONE is ${STONE}`);
// The picture of Work at rest is the measure: every place in the plan is in its pixels, and it is laid by the
// middle of the word's letters, so the quarry stands to the word as the picture has it.
check('every piece is laid by the word: the picture of Work at rest is laid at 5/8 of a unit a pixel by the middle of the word\'s letters; the quarry\'s cut is laid at 3/4 of a unit of its own a pixel, 1.2 times larger than the picture\'s pixels have it, its first row at the picture\'s own first and its outer side at the picture\'s edge or within it, and it runs on under the picture\'s own last row',
  PICTURE.unit === 0.625 && QUARRY.unit === 0.75 && PICTURE.mid === PICTURE.wide / 2 && PICTURE.word > QUARRY.top && PICTURE.word < PICTURE.foot && WORD > 0 && WORD < 1
    && QUARRY.top === 0 && QUARRY.top * PICTURE.unit + QUARRY.tall * QUARRY.unit > PICTURE.foot * PICTURE.unit && QUARRY.wide * QUARRY.unit + QUARRY.in * PICTURE.unit <= PICTURE.mid * PICTURE.unit
    && says('const k = PICTURE.unit * unit, letters = word.top + WORD * word.tall, row = (r: number) => letters + (r - PICTURE.word) * k;')
    && says('const kq = QUARRY.unit * own, kf = PICTURE.unit * own, rise = (PICTURE.foot - QUARRY.top) * (kf - k);')
    && says('const page0 = box.top + scrollY, rest = Math.round(row(PICTURE.foot) + page0 - screen);')
    && says('const parts = [title, title?.nextElementSibling, work?.querySelector(CARDS), work?.lastElementChild];')
    && says('const [word, bar, cards, foot] = parts.map((p) => { const b = (p as Element).getBoundingClientRect(); return { top: b.top - box.top, left: b.left - box.left, right: box.right - b.right, tall: b.height }; });'),
  'the picture, the word or the quarry\'s box have changed, or the pieces are laid by something else');
// The quarry is seen only where the page is empty: in four boxes a side that go with the page and cut it to
// themselves. Nothing of the page is ever drawn over it, and it is never over the bar or a card.
const SIDES = ['left', 'right'];
const trial = seenIn(510, [100, 900, 1000, 1100, 2400], 471, 339), none = seenIn(300, [100, 900, 1000, 1100, 2400], 700, 600);
const apart = (list) => list.every((p, i) => list.every((q, j) => j <= i || Math.min(p.to, q.to) <= Math.max(p.from, q.from) || Math.min(p.far, q.far) <= Math.max(p.near, q.near)));
check('the quarry is seen only where the page is empty: in four boxes a side, at the page\'s edge from the quarry\'s upper end to its lower, over the bar between that box and the quarry\'s inner side, beside the bar and under the bar\'s foot, a pixel short of the bar and of the cards; no two of them share any room, a part with no room in a window has no size, and each box cuts what is in it to itself',
  says('const lines = [snap(word.top - ENDS.over * unit), snap(bar.top), snap(bar.top + bar.tall), snap(cards.top), snap(calm ? Math.min(foot.top - ENDS.short * unit, q0 + tall) : foot.top - ENDS.short * unit)];')
    && says('const boxes = (side: SideName): Box[] => seenIn(inner, lines, under(bar[side] - 1), under(cards[side] - 1)).map(({ id, from, to, near, far }) => {')
    && says('const size = snap(QUARRY.wide * kq), inner = snap(Math.min(box.width / 2 - QUARRY.in * kf, QUARRY.wide * kq));')
    && says('return { id, top: from, tall: to - from, wide: far - near, near, at: at - from, rows, first, off, from: share(seen), till: share(gone), up, down, until, ...moved, reg: Math.round((moved.reg + off) * 1000) / 1000 };')
    && says("<div key={`${side}-${b.id}`} className={styles.box} data-side={side} data-box={b.id} data-thin={b.up === null ? undefined : ''} style={{ top: b.top, height: b.tall, width: b.wide, '--in': `${b.near}px`, ...(b.up === null ? {} : { '--thin': thin(b.up, plan.over), '--thin-till': `${b.until}%` }) } as CSSProperties}>")
    && ruled('.box', ['overflow: clip;']) && ruled(".box[data-side='left']", ['left: var(--in);']) && ruled(".box[data-side='right']", ['right: var(--in);'])
    && count(built, 'className={styles.box}') === 1 && count(built, 'className={styles.piece}') === 1 && built.indexOf('className={styles.piece}') > built.indexOf('className={styles.box}')
    && trial.map((p) => p.id).join() === 'a,b,c,d' && apart(trial) && apart(none)
    && JSON.stringify(trial.map((p) => [p.from, p.to, p.near, p.far])) === '[[100,900,339,510],[900,1100,339,471],[100,2400,0,339],[1000,1100,471,510]]'
    && JSON.stringify(none.map((p) => [p.from, p.to, p.near, p.far])) === '[[100,900,300,300],[900,1100,300,300],[100,2400,0,300],[1000,1100,300,300]]'
    && ENDS.over > 0 && ENDS.short >= 0,
  `the boxes are measured another way, or a box does not cut its picture: ${JSON.stringify(trial.map((p) => [p.id, p.from, p.to, p.near, p.far]))}`);
check('the four boxes of a side show one quarry: each holds the one picture at the same place, its outer edge at the page\'s edge or out past it, and its inner side where the picture has it from the page\'s middle',
  ruled('.piece img', ['top: var(--first);', 'width: var(--wide);', 'height: var(--tall);']) && ruled(".box[data-side='left'] img", ['left: calc(var(--out) - var(--in));']) && ruled(".box[data-side='right'] img", ['right: calc(var(--out) - var(--in));'])
    && says("keep({ wide: size, tall, out: inner - size, over, under: low0, boxes: { left: boxes('left'), right: boxes('right') }, piers });")
    && says("const all = plan && up ? ({ '--arrive': `${ARRIVE}ms`, '--hold': LIGHT.hold, '--wide': `${plan.wide}px`, '--tall': `${plan.tall}px`, '--out': `${plan.out}px` } as CSSProperties) : undefined;")
    && says("style={{ top: b.at, height: b.rows, '--first': `${-b.first}px`, '--off': `${b.off}px`, '--from': `${b.from}%`, '--till': `${b.till}%`, ...vars(b) } as CSSProperties}"),
  'a box holds the picture at another place than its neighbour');
const levels = [...rules.matchAll(/\n([^\n{}]+) \{[^}]*?z-index: ([^;]+);/g)].map((m) => `${m[1]} ${m[2]}`).join(' | ');
check('all of it lies where the hung pieces lie, over the page and under the stream\'s drawing: the block has no level and no height of its own, and its boxes and its piers are at 2',
  ruled('.walls', ['position: absolute;', 'inset: 0 0 auto;', 'height: 0;', 'display: none;', 'pointer-events: none;', 'overflow-anchor: none;'])
    && ruled(['.box', '.pier'], ['position: absolute;', 'z-index: 2;', 'transition: opacity var(--arrive) var(--ease-settle);']) && count(rules, 'z-index') === 1 && !/zIndex/.test(part),
  `the block has a height or a level, or a piece has another level than 2: ${levels}`);
// The quarry's two ends, so neither is a line and a later piece can join its foot. They lie across all of the
// quarry's width: every box holds its part of each. Over the lower end lies the ground's own colour. At the upper
// end the page shows the planet's debris behind the quarry, and a colour laid there dims it and cuts it on the
// band's straight sides: so nothing is laid there, and the stone itself thins to nothing by the same steps.
const thinned = "const thin = (from: number, over: number) => `linear-gradient(to bottom, ${ENDS.ease.map((much, i) => `rgb(0 0 0 / ${Number((1 - much).toFixed(3))}) ${Number((from + (i * over) / (ENDS.ease.length - 1)).toFixed(2))}px`).join(', ')})`;";
check(`the quarry's upper end and its lower are no lines: at the upper the stone itself thins to nothing and nothing is laid over what the page shows behind it; over the lower lies the ground's own colour, whole at the end and clear toward the quarry; each by ${ENDS.ease.length} eased steps, over ${ENDS.top} and ${ENDS.foot} units, across every box that reaches it`,
  ENDS.top > 0 && ENDS.foot > 0 && ENDS.ease.length >= 5 && ENDS.ease[0] === 1 && ENDS.ease[ENDS.ease.length - 1] === 0 && ENDS.ease.every((much, i) => i === 0 || much < ENDS.ease[i - 1])
    && says("const ground = (much: number) => (much >= 1 ? 'var(--bg)' : much <= 0 ? 'transparent' : `color-mix(in srgb, var(--bg) ${Number((much * 100).toFixed(1))}%, transparent)`);")
    && says("const end = (to: 'bottom' | 'top') => `linear-gradient(to ${to}, ${ENDS.ease.map((much, i) => `${ground(much)} ${Number(((i * 100) / (ENDS.ease.length - 1)).toFixed(2))}%`).join(', ')})`;")
    && says("const BANDS = { foot: end('top') };") && says(thinned) && says('const over = snap(ENDS.top * unit), low0 = snap(ENDS.foot * unit);')
    && says('const up = from < lines[0] + over ? lines[0] - from : null, down = to > lines[4] - low0 ? to - lines[4] : null;')
    && says("data-thin={b.up === null ? undefined : ''}") && says("...(b.up === null ? {} : { '--thin': thin(b.up, plan.over), '--thin-till': `${b.until}%` })")
    && count(built, 'thin(') === 1 && count(built, 'data-thin') === 1 && !/data-end="top"|BANDS\.top/.test(part)
    && says('{b.down !== null && <span className={styles.band} data-end="foot" style={{ bottom: b.down, height: plan.under, background: BANDS.foot }} />}')
    && ruled('.band', ['position: absolute;', 'left: 0;', 'right: 0;']) && count(built, 'className={styles.band}') === 1
    && built.indexOf('className={styles.band}') > built.indexOf('className={styles.piece}') && built.indexOf('className={styles.band}') < built.indexOf('data-pier'),
  `the steps are ${ENDS.ease.join(' ')}, or an end is laid another way`);

// ---- THE RULE
// From 1100 px wide up the quarry's stone ends on no straight line, unless the bar or a card stands before that
// line. Held at each of these widths, with motion and with reduced motion, from the word down to the cards' foot,
// which is as far down as the quarry goes: its lower end is ENDS.short short of Work's last block, and that block
// begins no further under the cards than that in any window from 1100 px wide up (read from Work's sheet every
// 4 px of width from 1100 to 3840). Under the cards no card stands before the stone, so no stone stands there.
// The page as Work's own sheet lays it out there, down from the word's top: the word, the bar, the two rows of
// cards and Work's last block; across: the bar and the cards about the page's middle. The bar's height and a
// card's are their content's, so each stands here at several sizes: the rule holds whatever they are. With them
// the quarry's own sums (Walls.tsx, held as written above and below) and its own seenIn give a side's four boxes.
// Then every side of a box that is not another box's side is a line the stone can end on, and has to be one of:
//   the page's edge, where the stone runs out of the window;
//   an end, where the stone thins to nothing (ENDS.top) or the ground's colour is eased over it (ENDS.foot);
//   the picture's own inner side, where the stone ends by its own outline before it (INNER.clear, read from the
//   pictures further down);
//   the bar's rim, a pixel short of it;
//   a card's rim, a pixel short of it;
//   in the gap between the two rows, the cards' line, where the stone's last ENDS.gap units are eased into the
//   ground by the shade that hangs on the second row (WorkLab.module.css, held below); and down a second row
//   that has no card at that side, the same shade.
const BAR_TALL = [3.5, 6.1, 9], CARD_TALL = [18, 32, 46];
const minus = (spans, [lo, hi]) => spans.flatMap(([a, b]) => (hi <= a || lo >= b ? [[a, b]] : [[a, Math.min(b, lo)], [Math.max(a, hi), b]].filter(([p, q]) => q > p)));
const drawnAt = (wide, calm, barRem, cardRem, second) => {
  const L = laid(wide), k = PICTURE.unit * L.unit, snap = Math.round, floor = Math.floor;
  const own = ownAt(L.unit, wide, calm), kq = QUARRY.unit * own, kf = PICTURE.unit * own, rise = (PICTURE.foot - QUARRY.top) * (kf - k);
  const letters = WORD * L.word, barTop = L.word + L.toBar, barFoot = barTop + Math.max(L.barLeast, barRem * L.rem), cardsTop = barFoot + L.toCards, card = cardRem * L.rem;
  const rows = [[cardsTop, cardsTop + card], [cardsTop + card + L.rows, cardsTop + 2 * card + L.rows]], foot = rows[1][1] + L.toFoot;
  const q0 = snap(letters + (QUARRY.top - PICTURE.word) * k - rise), tall = snap(QUARRY.tall * kq);
  const lines = [snap(-ENDS.over * L.unit), snap(barTop), snap(barFoot), snap(cardsTop), snap(calm ? Math.min(foot - ENDS.short * L.unit, q0 + tall) : foot - ENDS.short * L.unit)];
  const inner = snap(Math.min(wide / 2 - QUARRY.in * kf, QUARRY.wide * kq)), barLeft = (wide - L.bar) / 2, cardsLeft = (wide - L.grid) / 2;
  const barAt = floor(barLeft - 1), cardsAt = floor(cardsLeft - 1);
  const boxes = seenIn(inner, lines, barAt, cardsAt).filter((p) => p.to > p.from && p.far > p.near);
  // Every side of a box, less what another box stands against: what is left is where the stone can end.
  const open = (p, span, stands) => boxes.reduce((left, o) => { const against = o === p ? null : stands(o); return against ? minus(left, against) : left; }, [span]);
  const ends = boxes.flatMap((p) => [
    ...open(p, [p.near, p.far], (o) => (o.from < p.from && p.from <= o.to ? [o.near, o.far] : null)).map(([from, to]) => ({ id: p.id, across: true, at: p.from, from, to })),
    ...open(p, [p.near, p.far], (o) => (o.from <= p.to && p.to < o.to ? [o.near, o.far] : null)).map(([from, to]) => ({ id: p.id, across: true, at: p.to, from, to })),
    ...open(p, [p.from, p.to], (o) => (o.near < p.near && p.near <= o.far ? [o.from, o.to] : null)).map(([from, to]) => ({ id: p.id, across: false, at: p.near, from, to })),
    ...open(p, [p.from, p.to], (o) => (o.near <= p.far && p.far < o.far ? [o.from, o.to] : null)).map(([from, to]) => ({ id: p.id, across: false, at: p.far, from, to })),
  ]);
  // From the word down to the quarry's lower end, which is never under the cards' foot (held below); a line down
  // the page is read stretch by stretch.
  const marks = [lines[1], lines[2], lines[3], rows[0][1], rows[1][0], rows[1][1]], range = [letters, Infinity];
  const within = ends.flatMap((e) => {
    if (e.across) return e.at >= range[0] && e.at <= range[1] ? [e] : [];
    const from = Math.max(e.from, range[0]), to = Math.min(e.to, range[1]);
    if (to <= from) return [];
    const cuts = [from, ...marks.filter((m) => m > from && m < to).sort((a, b) => a - b), to];
    return cuts.slice(1).map((end, i) => ({ ...e, from: cuts[i], to: end }));
  });
  const why = (e) => {
    const mid = (e.from + e.to) / 2;
    if (!e.across) {
      if (e.at === 0) return 'the page\'s edge';
      if (e.at === inner) return 'its own outline';
      if (e.at === barAt && mid > lines[1] && mid < lines[2]) return 'the bar';
      if (e.at !== cardsAt) return null;
      if (mid > rows[0][0] && mid < rows[0][1]) return 'a card';
      if (mid > rows[0][1] && mid < rows[1][0]) return 'the shade';
      return mid > rows[1][0] && mid < rows[1][1] ? (second ? 'a card' : 'the shade') : null;
    }
    if (e.at === lines[0] || e.at === lines[4]) return 'an end';
    if ((e.at === lines[1] || e.at === lines[2]) && e.from >= barAt && e.to <= wide - barLeft) return 'the bar';
    return e.at === lines[3] && e.from >= cardsAt && e.to <= cardsLeft + (L.grid - L.gap) / 2 ? 'a card' : null;
  };
  // Where the frame's foot is by the page's unit: it is at the window's foot where the page rests.
  const frameFoot = letters + (PICTURE.foot - PICTURE.word) * k;
  return { L, k, kq, kf, own, rise, q0, tall, letters, frameFoot, lines, inner, barAt, cardsAt, boxes, under: lines[4] - rows[1][1], ends: within.map((e) => ({ ...e, why: why(e) })) };
};
const trials = WIDTHS.flatMap((wide) => SHAPES.flatMap((shape) => [false, true].flatMap((calm) => BAR_TALL.flatMap((bar) => CARD_TALL.flatMap((card) => [true, false].map((second) => ({ wide, shape, screen: Math.round(shape * wide), calm, second, ...drawnAt(wide, calm, bar, card, second) })))))));
// A width's first trial in a window of one shape, with motion or with reduced motion.
const trialAt = (wide, shape = 0.65, calm = false) => trials.find((x) => x.wide === wide && x.shape === shape && x.calm === calm);
const straight = trials.flatMap((t) => t.ends.filter((e) => !e.why).map((e) => `at ${t.wide} by ${t.screen}${t.calm ? ' with reduced motion' : ''}${t.second ? '' : ' with no card in the second row'}: box ${e.id} ends on a line ${e.across ? 'across' : 'down'} the page at ${e.at}, from ${Math.round(e.from)} to ${Math.round(e.to)}`));
const found = (wide) => { const all = trials.filter((t) => t.wide === wide && !t.calm).flatMap((t) => t.ends.map((e) => e.why)); return [...new Set(all)].filter(Boolean).sort().join(', '); };
// How far under the cards' foot the quarry's lower end is, at the most, in units: over every width.
const lowest = Math.max(...Array.from({ length: (3840 - 1100) / 4 + 1 }, (_, i) => { const L = laid(1100 + 4 * i); return L.toFoot / L.unit - ENDS.short; }));
const reach = WIDTHS.map((wide) => { const t = trialAt(wide, 0.5625); return `${wide}: ${t.inner > t.cardsAt ? (t.inner > t.barAt ? 'to the bar' : 'to the cards') : 'short of the cards'}`; }).join('; ');
check(`THE RULE: from 1100 px wide up the quarry's stone ends on no straight line, unless the bar or a card stands before that line. In a window ${WIDTHS.join(', ')} px wide and ${SHAPES.join(', ')} of that tall, with motion and with reduced motion, from the word down to the cards' foot, whatever the bar's height and the cards', every side of a box of the quarry is the page's edge, an eased end, the stone's own outline, the bar's rim, a card's rim, or the shade in the gap between the rows; and the quarry's lower end is at the cards' foot or over it, so no stone stands under the cards (${trials.length} trials; how far in the stone comes in a window 16 by 9, ${reach}; the lower end is ${(-lowest).toFixed(1)} units or more over the cards' foot)`,
  trials.length === WIDTHS.length * SHAPES.length * 2 * BAR_TALL.length * CARD_TALL.length * 2 && !straight.length && WIDTHS[0] === 1100 && lowest <= 0 && trials.every((t) => t.under <= 0.5) && trials.every((t) => t.ends.length >= 3 && t.L.unit > 0 && t.barAt >= t.cardsAt && t.inner <= t.wide / 2 - t.L.gap / 2)
    && trials.some((t) => t.ends.some((e) => e.why === 'the shade')) && trials.some((t) => t.ends.some((e) => e.why === 'the bar')) && trials.some((t) => t.ends.some((e) => e.why === 'a card')),
  [...new Set(straight)].slice(0, 6).join('; ') || (lowest > 0 ? `the quarry's lower end is as much as ${lowest.toFixed(1)} units under the cards' foot` : `the page is laid out another way than the check reads it; at 1728 the stone ends on: ${found(1728)}`));
// The quarry's own unit (OWN). The page's unit grows more slowly than the window, so a quarry laid by it holds
// less of a wide window than the picture of Work at rest has it hold, and begins far under the window's top
// where the page rests. In a window over OWN.wide px wide the quarry is laid by a unit of its own: the window's
// width over OWN.wide, as far as the cut's pixels allow, and never less than the page's. The window's height is
// not in it (held by the next rule).
// The frame is put up from its foot, which stays at the window's foot where the page rests. The quarry's upper
// end is not put up with it: it stays by the word, where the page's unit has it (held further down). With
// reduced motion it is the page's unit in every window. The unit is read at every px of width from 1100 to 3840;
// the places, in the trials above.
const EVERY = Array.from({ length: WIDTHS[WIDTHS.length - 1] - WIDTHS[0] + 1 }, (_, i) => WIDTHS[0] + i), FRAME = PICTURE.foot * PICTURE.unit;
const owns = EVERY.map((wide) => { const unit = laid(wide).unit; return { wide, unit, own: ownAt(unit, wide, false) }; });
const grown = owns.filter((o) => o.own > o.unit), firstGrown = Math.min(...grown.map((o) => o.wide)), lastGrown = Math.max(...grown.map((o) => o.wide));
// How far under the window's top a trial's quarry begins where the page rests.
const begins = (t) => t.q0 - (t.frameFoot - t.screen);
const big = trialAt(2560, 0.5625), mac = trialAt(1728, 0.65), bigCalm = trialAt(2560, 0.5625, true);
check(`in a wide window the quarry has a unit of its own, so it holds the window as the picture of Work at rest has it: the page's unit up to ${OWN.wide} px wide and with reduced motion; over that the window's width over ${OWN.wide}, so it holds the share of the width it holds at ${OWN.wide}; never more than ${OWN.most}, at which the full cut is drawn at ${(OWN.most * QUARRY.unit).toFixed(1)} of its pixels; never less than the page's. The frame is put up from its foot, and the quarry's upper end stays by the word (read at ${EVERY.length} widths: it is over the page's unit from ${firstGrown} to ${lastGrown} px wide; at 2560 by 1440 it is ${big.own.toFixed(4)} px and the page's is ${big.L.unit.toFixed(4)}: the quarry is ${big.inner} px wide, ${((100 * big.inner) / 2560).toFixed(1)} in 100 of the window, ${((100 * mac.inner) / 1728).toFixed(1)} at 1728, and begins ${Math.round(begins(big))} px under the window's top where the page rests; with reduced motion it is ${bigCalm.inner} px wide and begins ${Math.round(begins(bigCalm))} px under it)`,
  OWN.wide === 1728 && OWN.most >= 1 && OWN.most * QUARRY.unit <= 1.2 + 1e-9
    && says('const own = calm ? unit : Math.max(unit, Math.min(box.width / OWN.wide, OWN.most));')
    && says('const kq = QUARRY.unit * own, kf = PICTURE.unit * own, rise = (PICTURE.foot - QUARRY.top) * (kf - k);')
    && says('const q0 = snap(row(QUARRY.top) - rise), tall = snap(QUARRY.tall * kq)') && says('const lines = [snap(word.top - ENDS.over * unit),') && (part.match(/\bown\b/g) ?? []).length === 3 && (part.match(/\brise\b/g) ?? []).length === 2
    && owns.every((o) => o.wide > OWN.wide || o.own === o.unit) && firstGrown === OWN.wide + 1
    && owns.every((o) => o.own >= o.unit && o.own <= Math.max(o.unit, OWN.most))
    && owns.every((o) => o.wide <= OWN.wide || o.own === Math.max(o.unit, Math.min(o.wide / OWN.wide, OWN.most)))
    && trials.every((t) => (t.calm ? t.own === t.L.unit && t.rise === 0 : Math.abs(t.q0 + PICTURE.foot * t.kf - t.frameFoot) <= 0.5 + 1e-6))
    && trials.every((t) => t.lines[0] === trialAt(t.wide, t.shape, true).lines[0])
    && Math.abs(big.inner / 2560 - mac.inner / 1728) <= 1 / 1728 && begins(big) >= 0 && begins(big) <= 0.02 * big.screen && bigCalm.inner < big.inner && begins(bigCalm) > begins(big),
  `the unit is over the page's from ${firstGrown} to ${lastGrown} px wide; at 2560 by 1440 the quarry is ${big.inner} px wide and begins ${begins(big).toFixed(1)} px under the window's top (own ${big.own.toFixed(4)}, the page's ${big.L.unit.toFixed(4)}); at 1728 it is ${mac.inner} px wide; or Walls.tsx lays it another way`);
// The window's height (ruled Dec 10). It is not in the quarry's unit: a window of any height holds the share of
// its width that its width gives it. Before, the unit was held to the window's height over the frame's, so that
// the frame's first row was never over the window's top where the page rests. That held only in a window a
// little lower than the frame (at 2560 px wide, from 1422 down to 1189 px tall), where it made the quarry
// smaller and laid it again whenever the window's height changed, and in no lower one: there the page's unit put
// the first row over the window's top as it always had. Now the frame's foot is at the window's foot where the
// page rests and what a window cannot hold of the frame is over its top. In a window lower than the frame the
// first row is over the window's top by the frame's height less the window's: the towers run out of the
// window's top, as they do in the picture of Work at rest. In a taller window the first row is under the
// window's top by as much. Held in a window of each shape at each of the nine widths, with motion and with reduced motion, and in
// the window it was ruled for: 2560 by 1290, the page of a browser on a screen 2560 by 1440.
const HIS = { wide: 2560, screen: 1290 };
const his = { ...HIS, shape: HIS.screen / HIS.wide, calm: false, second: true, ...drawnAt(HIS.wide, false, BAR_TALL[1], CARD_TALL[1], true) };
// How far the frame, from the quarry's first row to its foot, is taller than the window.
const taller = (t) => (PICTURE.foot - QUARRY.top) * t.kf - t.screen;
const moving = trials.filter((t) => !t.calm), lows = moving.filter((t) => taller(t) > 0), talls = moving.filter((t) => taller(t) <= 0);
// At each width, how many units, widths and places against the frame's foot the windows of all shapes have.
const kinds = WIDTHS.map((wide) => new Set(moving.filter((t) => t.wide === wide).map((t) => `${t.own} ${t.inner} ${t.q0 - t.frameFoot}`)).size);
check(`the window's height is not in the quarry's unit: at each of the nine widths a window of every shape, from ${NARROW} to ${TALL} of its width tall, has one unit and holds one share of its width. The frame's foot is at the window's foot where the page rests, so in a window lower than the frame the frame's first row is over the window's top by the frame's height less the window's and the towers run out of the window's top, and in a taller one it is under the window's top by as much (${lows.length} trials in lower windows, ${talls.length} in taller; in a window ${HIS.wide} by ${HIS.screen} the unit is ${his.own.toFixed(4)} px as at 2560 by 1440, the quarry is ${his.inner} px wide, ${((100 * his.inner) / HIS.wide).toFixed(1)} in 100 of the window as at 1728; its first row is ${Math.round(-begins(his))} px over the window's top)`,
  says('const own = calm ? unit : Math.max(unit, Math.min(box.width / OWN.wide, OWN.most));') && says('const box = host.getBoundingClientRect(), dense = devicePixelRatio || 1, screen = innerHeight;')
    && says('const page0 = box.top + scrollY, rest = Math.round(row(PICTURE.foot) + page0 - screen);')
    && kinds.every((kind) => kind === 1) && new Set(moving.map((t) => t.shape)).size === SHAPES.length && SHAPES[0] === NARROW && SHAPES[SHAPES.length - 1] === TALL
    && [...trials, his].every((t) => Math.abs(begins(t) + taller(t)) <= 0.5 + 1e-6)
    && lows.length > 0 && talls.length > 0 && lows.every((t) => begins(t) < 0) && talls.every((t) => begins(t) >= -0.5 - 1e-6)
    && his.own === big.own && his.inner === big.inner && Math.abs(his.inner / HIS.wide - mac.inner / 1728) <= 1 / 1728
    && taller(his) > 0 && begins(his) < 0,
  `at ${WIDTHS.filter((_, i) => kinds[i] !== 1).join(', ') || 'no width'} the windows of all shapes have more than one unit, width or place; ${[...trials, his].filter((t) => Math.abs(begins(t) + taller(t)) > 0.5 + 1e-6).length} trials have the first row elsewhere than the frame's height less the window's over the window's top; in a window ${HIS.wide} by ${HIS.screen} the unit is ${his.own.toFixed(4)} px (${big.own.toFixed(4)} at 2560 by 1440), the first row ${begins(his).toFixed(1)} px under the window's top; or Walls.tsx lays it another way`);
// Where the quarry begins (ruled Dec 10). It stood from 160 units over Work's top, and in the fall under the first
// screen its stone filled the window's lower third beside the planet's own debris: it took from that fall. Now it
// begins at Work's own word: its upper end is ENDS.over units over the word's top in every window, by the page's
// unit, and is not put up with the quarry's first row in a wide window. ENDS.over is ENDS.top, the depth of the
// thinned end: so the thinning ends on the word's top line, the stone is whole from the word down, and before the
// word comes up into the window nothing of the quarry is in sight but its thinning. A window shows no stone over
// that end, so the quarry's first rows are seen only where they are under it as it goes out at the window's top
// (first, in Walls.tsx): what is never seen is said here for his own windows and held to no number.
// The hung pieces come back into the fall over it (src/config/hung.ts), and scripts/check-hung.mjs holds every
// step of their pass over the upper end, by how far under Work's top that end is at the least, in the hung
// pieces' own units (RUINS there): read here on Work's own sheet at every px of width from 1100 to 3840.
const hungSheet = read('src/components/Hung.module.css'), ruins = Number(read('scripts/check-hung.mjs').match(/\nconst RUINS = (\d+);/)?.[1] ?? NaN);
// The upper end under Work's top in a window `wide` px across, in the hung pieces' units.
const endAt = (wide) => { const L = laid(wide); return (L.over - ENDS.over * L.unit) / (Math.min(wide, 2400) / 1460); };
const highest = Math.min(...EVERY.map(endAt));
// How much of the quarry's first rows is never under the upper end in the window, px: with motion, the rows over
// that end as it goes out at the window's top.
const unseen = (t) => Math.max(0, t.lines[0] - (t.q0 + (1 - PACE) * (t.lines[0] - (t.frameFoot - t.screen))));
const mine = { wide: 1728, screen: 1117, ...drawnAt(1728, false, BAR_TALL[1], CARD_TALL[1], true) };
check(`the quarry begins at Work's own word: its upper end is ${ENDS.over} units over the word's top in every window, by the page's unit, and its thinning, ${ENDS.top} units deep, ends on the word's top line, so the stone is whole from the word down and none of it is whole before the word; none of it is seen in the fall under the first screen (the end is ${Math.floor(highest)} of the hung pieces' units or more under Work's top at every width; in a window 1728 by 1117 the quarry's first ${Math.round(unseen(mine))} px are never seen, of ${mine.tall}, in one 2560 by 1440 its first ${Math.round(unseen(big))} of ${big.tall}, and in one ${HIS.wide} by ${HIS.screen} its first ${Math.round(unseen(his))})`,
  ENDS.over === ENDS.top && says('const lines = [snap(word.top - ENDS.over * unit),') && says('const over = snap(ENDS.top * unit), low0 = snap(ENDS.foot * unit);')
    && trials.every((t) => t.lines[0] === Math.round(-ENDS.over * t.L.unit) && Math.abs(t.lines[0] + Math.round(ENDS.top * t.L.unit)) <= 1 && t.lines[0] > -t.L.over && t.lines[0] < t.lines[1])
    && hungSheet.includes('--u: calc(min(100vw, 2400px) / 1460);') && Number.isFinite(ruins) && highest >= ruins,
  `ENDS.over is ${ENDS.over} and ENDS.top ${ENDS.top}; the end is ${highest.toFixed(1)} of the hung pieces' units under Work's top at the least and scripts/check-hung.mjs has ${ruins}; or Walls.tsx puts it elsewhere`);
// The shade in the gap. Between two rows of cards no card stands before the stone, so there the stone's last
// ENDS.gap units are eased into the ground's own colour, from ENDS.past units over the gap to as far under it, by
// the steps the quarry's own ends are eased by. It hangs on the second row of the cards' own grid, so the page
// lays it where the cards are and no script follows them; it lies where the quarry lies, over it (it comes after
// the quarry in the page) and under the stream's drawing; and it is there only once the quarry has arrived.
const SHADE = ":global([data-hung='walls'][data-arrived]) ~ .page .row + .row", EMPTY = ":has(> .layer[data-current='true']:empty)", ALONE = ":has(> .layer[data-current='true'] > :only-child)";
const eased = ENDS.ease.map((much, i) => `${much >= 1 ? 'var(--bg)' : much <= 0 ? 'transparent' : `color-mix(in srgb, var(--bg) ${Number((much * 100).toFixed(1))}%, transparent)`} ${Number(((i * 100) / (ENDS.ease.length - 1)).toFixed(2))}%`).join(', ');
const ruledWork = (selectors, lines, indent = '') => new RegExp(`\\n${indent}${[].concat(selectors).map(esc).join(',\\s*')} \\{\\s*${lines.map(esc).join('\\s*')}\\s*\\}`).test(work);
const shadeAt = work.indexOf(`\n  ${SHADE}::before,`), boardAt = work.lastIndexOf('@media', shadeAt);
check(`in a gap between two rows of cards the stone's last ${ENDS.gap} units are eased into the ground, from ${ENDS.past} units over the gap to ${ENDS.past} under it, by the quarry's own ${ENDS.ease.length} steps: the shade hangs on the second row of the cards' own grid, a pixel short of the cards as the quarry's box is, at the quarry's own level and only once the quarry has arrived; and down a second row with no card at a side it runs the row's whole height`,
  ENDS.gap > 0 && ENDS.past > 0 && ENDS.gap <= ENDS.foot
    && ruledWork([`${SHADE}::before`, `${SHADE}::after`], [`--rows: ${said(laidBy('.grid'), 'gap')};`, `--reach: calc(var(--stone) * ${ENDS.gap} / ${STONE});`, `--past: calc(var(--stone) * ${ENDS.past} / ${STONE});`, `--end: ${eased};`,
      "content: '';", 'position: absolute;', 'z-index: 2;', 'top: calc(-1 * (var(--rows) + var(--past)));', 'width: var(--reach);', 'height: calc(var(--rows) + 2 * var(--past));', 'pointer-events: none;', 'background-repeat: no-repeat;',
      'background-position: 0 0, 0 var(--past), 0 100%;', 'background-size: 100% var(--past), 100% var(--rows), 100% var(--past);'], '  ')
    && ruledWork(`${SHADE}::before`, ['right: calc(100% + 1px);', 'background-image: radial-gradient(ellipse var(--reach) var(--past) at 100% 100%, var(--end)), linear-gradient(to left, var(--end)), radial-gradient(ellipse var(--reach) var(--past) at 100% 0%, var(--end));'], '  ')
    && ruledWork(`${SHADE}::after`, ['left: calc(100% + 1px);', 'background-image: radial-gradient(ellipse var(--reach) var(--past) at 0% 100%, var(--end)), linear-gradient(to right, var(--end)), radial-gradient(ellipse var(--reach) var(--past) at 0% 0%, var(--end));'], '  ')
    && ruledWork([`${SHADE}${EMPTY}::before`, `${SHADE}${EMPTY}::after`, `${SHADE}${ALONE}::after`], ['height: calc(100% + var(--rows) + 2 * var(--past));', 'background-size: 100% var(--past), 100% calc(100% - 2 * var(--past)), 100% var(--past);'], '  ')
    && shadeAt > 0 && /^@media \(min-width: 1100px\) \{/.test(work.slice(boardAt)) && count(work, "[data-hung='walls']") === 7 && count(work, 'z-index') === 1
    && /\n\.row \{\s*position: relative;\s*\}/.test(work) && said(laidBy('.grid'), 'gap') !== '' && says('under(cards[side] - 1)')
    && /className=\{styles\.walls\} data-hung="walls" data-arrived=\{arrived \? '' : undefined\}/.test(built),
  `the shade's numbers are not the plan's (${ENDS.gap} units, ${ENDS.past} past, the steps ${ENDS.ease.join(' ')}), or it hangs elsewhere`);
check('nothing stands at Work\'s sides that is not the quarry\'s stone: no loose block is built or named, and every hung piece that hangs from Work\'s top rests over the quarry\'s upper end (scripts/check-hung.mjs holds its pass)',
  !('BLOCKS' in W) && !/block/i.test(part.replace(/view\(block|animation-timeline/g, '')) && !/\.block\b/.test(rules) && WIDE.every((p) => p.at !== 'work' || p.y < highest) && !/LAYERS|config\/hung/.test(part),
  `a block is still named in Walls.tsx or its sheet, or ${WIDE.filter((p) => p.at === 'work' && p.y >= highest).map((p) => p.id).join(' ') || 'no piece'} rests under the quarry's upper end`);
check(`the quarry is the deepest thing by Work: it goes by at ${PACE} of the page's pace, more slowly than any hung piece, and so it stays beside Work from the word to its last block`,
  PACE > 0 && PACE < Math.min(...Object.values(LAYERS).map((l) => l.pace)) && says('const q0 = snap(row(QUARRY.top) - rise), tall = snap(QUARRY.tall * kq), slow = 1 - PACE, topAt = (s: number) => q0 + slow * (s - rest);')
    && says('const moved = pass(PACE - 1, at, rows);'), `PACE is ${PACE} and the slowest hung piece goes at ${Math.min(...Object.values(LAYERS).map((l) => l.pace))}`);
check('a pier stands under each Sun stone, its round seat\'s middle at the stone\'s, and goes with the page as the stone does: it is never moved. The right pier is the left one\'s picture turned over',
  PIER.seat[0] > 0 && PIER.seat[0] < PIER.wide && PIER.seat[1] > 0 && PIER.seat[1] < PIER.tall
    && says("const across = snap(PIER.wide * k), seat = (side === 'left' ? PIER.seat[0] : PIER.wide - PIER.seat[0]) * k;")
    && says('return [{ side, top: snap(s.top + s.height / 2 - box.top - PIER.seat[1] * k), left: snap(s.left + s.width / 2 - box.left - seat), wide: across, tall: snap(PIER.tall * k) }];')
    && ruled(".pier[data-side='right']", ['scale: -1 1;']) && count(rules, 'scale:') === 1 && !/data-pass=""[^>]*data-pier|data-pier=""[^>]*data-pass/.test(built) && count(built, 'data-pass=""') === 1,
  'a pier is placed another way, is moved, or the right one has a picture of its own');

// ---- when it is there
check('a window under 1100 px wide has none: the block is not laid out there, and nothing is built for it',
  BOARD === '(min-width: 1100px)' && /@media \(min-width: 1100px\) \{\s*\.walls \{\s*display: block;\s*\}\s*\}/.test(rules)
    && [...rules.matchAll(/\.walls \{[^}]*display: (\w+);/g)].map((m) => m[1]).join() === 'none,block,none' && [...rules.matchAll(/min-width: (\d+)px/g)].every((m) => +m[1] >= 1100)
    && /const board = matchMedia\(BOARD\)/.test(part) && /setWide\(board\.matches\)/.test(part) && says('const up = plan !== null && shown && wide && near;'),
  'the sheet lays the block out under 1100 px, or Walls.tsx builds it there');
check('a page with no 3D is given none and asks for none of its pictures', /if \(shown \|\| !webgl\(\)\) return;/.test(part) && /html\[data-plain\]\) \.walls \{\s*display: none;/.test(rules), 'Walls.tsx builds it without WebGL, or the sheet shows it on a plain page');
check('nothing of it is built, and no picture asked for, before the visitor has scrolled a page that is not covered and Work is near',
  says('const [wide, setWide] = useState(false), [calm, setCalm] = useState(true), [shown, setShown] = useState(false);') && says('const [near, setNear] = useState(false), [plan, setPlan] = useState<Plan | null>(null);')
    && /let scrolled = scrollY > 0;\s*const look = \(\) => \{ if \(scrolled && !loading\.covered\(\)\) setShown\(true\); \};/.test(part) && count(part, 'setShown(true)') === 1
    && /if \(!shown \|\| !wide \|\| near\) return;\s*const work = document\.getElementById\(WORK\);/.test(part) && /new IntersectionObserver\(\(all\) => \{ if \(all\.some\(\(e\) => e\.isIntersecting\)\) setNear\(true\); \}, \{ rootMargin: `\$\{AHEAD \* 100\}% 0px` \}\)/.test(part)
    && count(part, 'setNear(true)') === 1 && AHEAD > 0 && AHEAD <= 1 && says('if (!host || !wide || !near) return;') && count(built, 'dangerouslySetInnerHTML={') === 4 && count(built, '{plan && up && ') === 2
    && built.indexOf('{plan && up && ') < built.indexOf('dangerouslySetInnerHTML') && !/<img|<picture|<source/.test(built),
  'a gate is open from the start, or a picture stands outside the gates');
const named = under('src').filter((file) => /media\/walls|from '[^']*config\/walls'/.test(read(file)) && file !== PLAN);
check('its pictures are named in one place and built by one part: nothing else can ask for one, no sheet draws one, and none is fetched ahead',
  named.join() === PART && DIR === '/media/walls' && !/url\(/.test(rules) && !/preload|fetchpriority|loading="eager"/i.test(part) && !/^import /m.test(read(PLAN)), named.join(', ') || 'no part builds them');

// ---- the pictures
// A picture's own width and height are in its head: an AVIF's in its first `ispe`, a WebP's in its VP8X.
const sizeOf = (file) => {
  const b = readFileSync(file), avif = file.endsWith('.avif'), at = b.indexOf(avif ? 'ispe' : 'VP8X');
  return at < 0 ? [0, 0] : avif ? [b.readUInt32BE(at + 8), b.readUInt32BE(at + 12)] : [1 + b.readUIntLE(at + 12, 3), 1 + b.readUIntLE(at + 15, 3)];
};
// At each side the quarry and its lit copy; the pier and its lit copy, which serve both sides.
// Each in two cuts: `full` at the cut's own pixels and `slim` at 5/8 of them.
const SLIM = 0.625;
const QUARRIES = SIDES.flatMap((side) => [`quarry-${side}`, `quarry-${side}-lit`]);
const PICS = [...QUARRIES.map((name) => ({ name, w: QUARRY.wide, h: QUARRY.tall })), ...['pier', 'pier-lit'].map((name) => ({ name, w: PIER.wide, h: PIER.tall }))];
const KINDS = ['avif', 'webp'], NAMES = CUTS.map((c) => c.name);
const pixels = (cut, p) => (cut === 'full' ? [p.w, p.h] : [Math.round(p.w * SLIM), Math.round(p.h * SLIM)]);
const file = (p, cut, kind) => path.join(root, 'public', DIR, `${p.name}-${cut}.${kind}`);
const wanted = NAMES.flatMap((cut) => PICS.flatMap((p) => KINDS.map((kind) => `${p.name}-${cut}.${kind}`)));
const there = existsSync(path.join(root, 'public', DIR)) ? readdirSync(path.join(root, 'public', DIR)) : [];
const all = wanted.every((name) => there.includes(name));
check(`every cut of every picture is in public as an AVIF with a WebP beside it, and nothing else is there: ${PICS.length} pictures in ${NAMES.length} cuts`, all && there.length === wanted.length && NAMES.join() === 'full,slim' && PICS.length === 6 && wanted.length === 24,
  `missing: ${wanted.filter((name) => !there.includes(name)).join(' ') || 'none'}; not named: ${there.filter((name) => !wanted.includes(name)).join(' ') || 'none'}`);
const sized = !all ? ['a picture is missing'] : NAMES.flatMap((cut) => PICS.flatMap((p) => KINDS.flatMap((kind) => {
  const [w, h] = sizeOf(file(p, cut, kind)), [cw, ch] = pixels(cut, p);
  return w === cw && h === ch ? [] : [`${p.name}-${cut}.${kind} is ${w} by ${h} and the plan says ${cw} by ${ch}`];
})));
check('each picture has its cut\'s own pixels, and the page gives each its place by the same numbers',
  !sized.length && PICS.every((p) => p.w % 8 === 0 && p.h % 8 === 0)
    && says("const QUARRIES = { left: picture('quarry-left', QUARRY.wide, QUARRY.tall, QUARRY.unit), right: picture('quarry-right', QUARRY.wide, QUARRY.tall, QUARRY.unit) };")
    && says("const LIT = { left: picture('quarry-left-lit', QUARRY.wide, QUARRY.tall, QUARRY.unit), right: picture('quarry-right-lit', QUARRY.wide, QUARRY.tall, QUARRY.unit) };")
    && says("const PIERS = { dim: picture('pier', PIER.wide, PIER.tall, PICTURE.unit), lit: picture('pier-lit', PIER.wide, PIER.tall, PICTURE.unit) };")
    && says('width="${Math.round(across * unit)}" height="${Math.round(down * unit)}"'),
  sized.join(', ') || 'a size is not a whole number of units, or the page names a picture another way');
// What a window is sent for the quarry: all the pictures of one cut, as one kind. A window under 1440 px wide at
// scale 1 takes the slim cut; a wider window or a dense screen the full one. Both only after the first scroll.
const CAPS = { slim: 200000, full: 300000 };
const weight = (cut, kind) => PICS.reduce((sum, p) => sum + statSync(file(p, cut, kind)).size, 0);
const heavy = !all ? ['a picture is missing'] : NAMES.flatMap((cut) => KINDS.flatMap((kind) => (weight(cut, kind) <= CAPS[cut] ? [] : [`${cut} ${kind} ${weight(cut, kind)} B`])));
const sent = !all ? 'a picture is missing' : [...NAMES].reverse().map((cut) => `${cut} ${KINDS.map((kind) => `${weight(cut, kind)} B as ${kind.toUpperCase()}`).join(' and ')}`).join('; ');
check(`a window is sent no more than ${CAPS.slim.toLocaleString('en-US')} bytes for the slim cut and no more than ${CAPS.full.toLocaleString('en-US')} for the full one, as either kind: all ${PICS.length} pictures, both sides (${sent})`, !heavy.length, heavy.join(', '));
// Which cut a window takes: the first whose rule holds, as the browser reads the <source> lines. The slim cut
// has 5/8 of the full cut's pixels. The quarry lays a pixel of its full cut at 3/4 of a unit, and so a slim one
// at 1.2 units; the pier lays a full pixel at 5/8 of a unit and a slim one at 1. The slim cut has the pixels for
// a window up to 1270 px wide at scale 1. It is sent to every window under 1440 all the same, for its bytes
// (ruled Dec 10): from 1271 to 1439 the quarry is drawn larger than the slim cut's pixels, and by how much is
// said here; the pier never is. From 1440 up a window takes the full cut. Read at every px of width from the
// narrowest window that has a quarry to the widest of the nine.
// The full cut has the pixels for the quarry while the quarry's unit is 4/3 px or under. By the page's unit that
// is a window up to about 2940 px wide at scale 1, and a wider one draws the quarry larger than its pixels, 1.2
// times at 3840. The quarry has a unit of its own in a wide window (OWN, held above): the window's width over
// 1728, whatever its height, so a window from 2305 px wide draws the quarry larger than the full cut's pixels,
// 1.111 times at 2560 and 1.2 times at the most, from 2765 px wide, which is what 3840 draws. Only a larger cut
// would hold that, and the bytes are held first. So what is held here: the cut holds its pixels to HELD_TO px
// wide; and how far past them the quarry is drawn at 2560, at the most by its own unit, and at 3840. A dense
// screen draws every picture larger than its pixels and is not read here.
const FULL_FROM = 1440, MOST = 1.01, SOFT = 1.11, HELD_TO = 2304, AT_2560 = 1.12, LARGEST = 1.21, WIDEST = WIDTHS[WIDTHS.length - 1];
// In a window `wide` px across, of any height.
const muchAt = (wide) => { const unit = laid(wide).unit, own = ownAt(unit, wide, false), of = wide >= FULL_FROM ? 1 : SLIM; return { wide, unit, own, quarry: (own * QUARRY.unit) / of, pier: (unit * PICTURE.unit) / of }; };
const drawn = Array.from({ length: WIDEST - WIDTHS[0] + 1 }, (_, i) => muchAt(WIDTHS[0] + i));
// The slim cut: the first window that draws it larger than its pixels, and the most any window draws it at.
const slims = drawn.filter((d) => d.wide < FULL_FROM), outgrown = slims.find((d) => d.quarry > MOST), softest = slims.reduce((m, d) => (d.quarry > m.quarry ? d : m), slims[0]);
// The full cut: the first window in which a picture is drawn larger than its pixels, or none.
const past = drawn.find((d) => d.wide >= FULL_FROM && Math.max(d.quarry, d.pier) > MOST), last = drawn[drawn.length - 1];
// The first window that draws it at the most its own unit allows, and what a window 2560 px wide draws it at.
const capped = drawn.find((d) => d.own >= OWN.most), monitor = muchAt(2560);
check(`a window takes the slim cut up to ${FULL_FROM - 1} px wide at scale 1, and the full cut in a wider window or on a dense screen. The slim cut has the pixels for a window up to ${outgrown ? outgrown.wide - 1 : FULL_FROM - 1} px wide: from ${outgrown ? outgrown.wide : FULL_FROM} to ${FULL_FROM - 1} the quarry is drawn larger than them, ${softest.quarry.toFixed(3)} times at the most (at ${softest.wide}), and the pier never. At scale 1 no window from ${FULL_FROM} to ${past ? past.wide - 1 : WIDEST} px wide draws a picture at more than ${MOST} of its own pixels, read at every px of width; a wider one draws the quarry larger than its pixels, by the quarry's own unit: ${monitor.quarry.toFixed(3)} times at 2560 and ${(OWN.most * QUARRY.unit).toFixed(3)} at the most, from ${capped ? capped.wide : WIDEST} px wide; ${last.quarry.toFixed(3)} times at ${WIDEST}, by the page's unit; and the pier never`,
  CUTS.length === 2 && CUTS[0].name === 'full' && CUTS[0].when === `(min-width: ${FULL_FROM}px), (min-resolution: 1.25dppx)` && CUTS[1].name === 'slim' && CUTS[1].when === ''
    && drawn.every((d) => d.quarry > 0 && d.pier > 0 && d.pier <= MOST) && slims.length === FULL_FROM - WIDTHS[0] && outgrown !== undefined && softest.quarry > MOST && softest.quarry <= SOFT
    && past !== undefined && past.wide > HELD_TO && capped !== undefined && monitor.quarry > MOST && monitor.quarry <= AT_2560 && drawn.every((d) => d.quarry <= LARGEST) && last.quarry <= LARGEST
    && says("const last = CUTS[CUTS.length - 1].name;") && /decoding="async"/.test(part) && count(part, '<picture>') === 1,
  WIDTHS.map((wide) => muchAt(wide)).map((d) => `at ${d.wide} a unit is ${d.unit.toFixed(3)} px and the quarry's own ${d.own.toFixed(3)}, the quarry is drawn at ${d.quarry.toFixed(3)} of its pixels and the pier at ${d.pier.toFixed(3)}`).join('; '));

// A picture's pixels as numbers: red, green, blue and how solid it is, each 0 to 255. Every picture in every cut,
// as each kind.
const pics = {}, unread = [];
if (all) for (const cut of NAMES) for (const p of PICS) for (const kind of KINDS) {
  const name = `${p.name}-${cut}.${kind}`;
  try {
    const { data, info } = await sharp(file(p, cut, kind)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    pics[name] = { data, w: info.width, h: info.height, pic: p.name, cut };
  } catch {
    unread.push(name);
  }
}
// The rules below hold the pictures by their pixels: all of them, or the rules are red.
const seen = all && !unread.length;
check(`every picture can be read: ${wanted.length} files`, seen && Object.keys(pics).length === wanted.length, unread.join(', ') || 'a picture is missing');
// THE LEVEL. The stream is the brightest thing on the screen, and nothing of the quarry may come near it: not a
// torch, not the lit stone, not the lit pier. What a pixel lays on the page is its lightest colour times how
// solid it is, and that is held at 200 of 255 or under in every picture, as it is read back from its file. The
// lit copies lie on their stone at LIGHT.hold and are lifted toward LIGHT.peak by a strike, never over it: so on
// the page too no pixel of the quarry is over this level.
const LEVEL = 200;
const top = (name) => { const { data } = pics[name]; let most = 0; for (let i = 0; i < data.length; i += 4) most = Math.max(most, (Math.max(data[i], data[i + 1], data[i + 2]) * data[i + 3]) / 255); return most; };
const tops = !seen ? [] : Object.keys(pics).map((name) => ({ name, most: top(name) }));
const brightest = tops.reduce((a, b) => (b.most > a.most ? b : a), { most: 0, name: 'no picture' });
check(`no level of any picture of the quarry is over ${LEVEL} of 255, as it is read back from its file: the torches, the lit stone and the lit pier are all dimmer than the stream (the highest: ${brightest.most.toFixed(1)}, in ${brightest.name})`,
  tops.length === wanted.length && tops.every((t) => t.most <= LEVEL) && LIGHT.peak <= 1 && LIGHT.hold <= LIGHT.peak,
  tops.filter((t) => t.most > LEVEL).map((t) => `${t.name} ${t.most.toFixed(1)}`).join(', ') || 'a picture is missing, or the light is laid on at more than its own level');
// The quarry is one warm: copper and bronze, never green, never blue, never grey or white. A picture is held by
// its pixels as it is read back: over every block of 16 by 16 pixels that are all solid and together as light as
// the page's ground, or lighter, green and blue are each under WARM.most of red.
const GROUND = 7;
const WARM = { block: 16, solid: 250, most: 0.9 };
const hues = !seen ? [] : Object.keys(pics).map((name) => {
  const { data, w, h } = pics[name], n = WARM.block;
  let green = 0, blue = 0, blocks = 0;
  for (let j = 0; j + n <= h; j += n) for (let i = 0; i + n <= w; i += n) {
    let r = 0, g = 0, b = 0, solid = true;
    for (let y = j; y < j + n && solid; y++) for (let x = i; x < i + n; x++) {
      const at = (y * w + x) * 4;
      if (data[at + 3] < WARM.solid) { solid = false; break; }
      r += data[at]; g += data[at + 1]; b += data[at + 2];
    }
    if (!solid || r < GROUND * n * n) continue;
    blocks++; green = Math.max(green, g / r); blue = Math.max(blue, b / r);
  }
  return { name, blocks, green, blue };
});
const warm = (f) => f.blocks > 0 && f.green < WARM.most && f.blue < WARM.most;
const greenest = hues.reduce((a, b) => (b.green > a.green ? b : a), { green: 0, name: 'no picture' }), bluest = hues.reduce((a, b) => (b.blue > a.blue ? b : a), { blue: 0, name: 'no picture' });
check(`every picture of the quarry is warm: in every cut, as AVIF and as WebP, every block of ${WARM.block} by ${WARM.block} solid pixels that is as light as the page's ground or lighter has less green and less blue than ${WARM.most} of its red (the most green: ${greenest.green.toFixed(2)} of the red, in ${greenest.name}; the most blue: ${bluest.blue.toFixed(2)}, in ${bluest.name})`,
  hues.length === wanted.length && hues.every(warm),
  hues.filter((f) => !warm(f)).map((f) => (f.blocks ? `${f.name}: green ${f.green.toFixed(2)} of the red in a block, blue ${f.blue.toFixed(2)}` : `${f.name} has no solid block to read`)).join('; ') || 'a picture is missing');
// The lit copy is the same stone with the stream's light on the part of it beside the stream's way, and clear
// elsewhere: the outer fifth of the quarry, at the window's edge, is never lit; and neither is the stone under
// the stream's end, the lower 38 hundredths of the quarry's picture (the picture of Work at the cards has that
// stone dim).
const lays = (d, i) => (d[i + 3] * Math.max(d[i], d[i + 1], d[i + 2], GROUND)) / 255;
const LOW = 0.62;
const outer = !seen ? [] : Object.keys(pics).filter((name) => /^quarry-(left|right)-lit-/.test(name)).map((name) => {
  const { data, w, h } = pics[name], left = name.startsWith('quarry-left'), fifth = Math.floor(w / 5), low = Math.ceil(h * LOW);
  let most = 0, under = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < fifth; x++) most = Math.max(most, lays(data, (y * w + (left ? x : w - 1 - x)) * 4));
  for (let y = low; y < h; y++) for (let x = 0; x < w; x++) under = Math.max(under, lays(data, (y * w + x) * 4));
  return { name, most, under };
});
check(`the lit copy lights the stone beside the stream's way, and nothing at the window's edge or under the stream's end: in every cut, as AVIF and as WebP, no pixel in the outer fifth of a lit copy or in its rows from ${LOW} of its height down lays as much as a level of 255 on the page; and at rest every lit copy is clear`,
  outer.length === 8 && outer.every((f) => f.most < 1 && f.under < 1) && ruled('.lit', ['overflow: clip;', 'opacity: 0;']) && ruled(['.stone', '.lit'], ['position: absolute;', 'inset: 0;'])
    && says('<span className={styles.stone} dangerouslySetInnerHTML={QUARRIES[side]} />') && says('<span className={styles.lit} data-lit="" data-side={side} dangerouslySetInnerHTML={LIT[side]} />')
    && says('<span className={styles.stone} dangerouslySetInnerHTML={PIERS.dim} />') && says('<span className={styles.lit} data-lit="" data-side={p.side} dangerouslySetInnerHTML={PIERS.lit} />'),
  outer.filter((f) => !(f.most < 1 && f.under < 1)).map((f) => `${f.name} lays ${f.most.toFixed(1)} levels in its outer fifth and ${f.under.toFixed(1)} in its lower part`).join(', ') || 'a lit copy is not clear at rest, or is not laid over its own stone');
// The stone's own outline. A quarry's picture ends by itself at its inner side and at its upper end: no stone
// stands in the cut's inmost INNER.clear columns or in its first TOP rows, so a box that shows the picture to its
// inner side or from its first row shows no straight line there. And INNER.bare is true of the pictures: over the
// row it names for a side the inmost columns it names hold nothing, so a box that holds only those columns keeps
// no picture of the rows over it and loses nothing by it. All read back from the files: the dim and the lit, in
// both cuts, as AVIF and as WebP. A slim cut has 5/8 of the pixels, and is read a pixel further. The plan's last
// step is the cut's whole width: over its row a side's cut holds nothing in any column.
const TOP = 32;
const outlines = !seen ? [] : Object.keys(pics).filter((name) => name.startsWith('quarry-')).map((name) => {
  const { data, w, h, cut } = pics[name], side = name.startsWith('quarry-left') ? 'left' : 'right', scale = cut === 'full' ? 1 : SLIM;
  // The most that is laid on the page in the picture's inmost `cols` columns over row `rows`.
  const most = (cols, rows) => { let m = 0; for (let y = 0; y < Math.min(h, rows); y++) for (let x = 0; x < Math.min(w, cols); x++) m = Math.max(m, lays(data, (y * w + (side === 'left' ? w - 1 - x : x)) * 4)); return m; };
  const steps = INNER.bare.map((s) => most(Math.ceil(s.cols * scale), Math.ceil(s.rows[side] * scale)));
  return { name, inner: most(Math.ceil(INNER.clear * scale), h), top: most(w, Math.ceil(TOP * scale)), steps };
});
const outlined = (f) => f.inner < 1 && f.top < 1 && f.steps.every((m) => m < 1);
check(`the stone ends by its own outline at a quarry's inner side and at its upper end: in every cut, dim and lit, as AVIF and as WebP, nothing is laid in the picture's inmost ${INNER.clear} columns or in its first ${TOP} rows; and a box that holds only its inmost columns has nothing to show over the row the plan names: ${INNER.bare.map((s) => `the inmost ${s.cols} over row ${s.rows.left} at the left and ${s.rows.right} at the right`).join(', ')}`,
  outlines.length === 16 && outlines.every(outlined) && INNER.clear > 0 && INNER.clear < QUARRY.wide && INNER.bare.length > 0 && INNER.bare[INNER.bare.length - 1].cols === QUARRY.wide
    && INNER.bare.every((s, i) => s.cols >= INNER.clear && (i === 0 || s.cols > INNER.bare[i - 1].cols) && SIDES.every((side) => s.rows[side] > 0 && s.rows[side] <= QUARRY.tall && (i === 0 || s.rows[side] <= INNER.bare[i - 1].rows[side]))),
  outlines.filter((f) => !outlined(f)).map((f) => `${f.name}: ${f.inner.toFixed(1)} levels in its inmost columns, ${f.top.toFixed(1)} in its first rows, ${f.steps.map((m) => m.toFixed(1)).join(' and ')} over the plan's rows`).join('; ') || 'a picture is missing, or the plan\'s steps are out of order');
// The pier's foot. A pier that ends in a straight cut stands on nothing: its last part thins away into the
// ground's dark. How solid a row is, over the middle half of the pier's width: the last rows are clear, the row
// at two thirds of its height is solid, and from one row to the next it changes by no more than a twelfth.
const feet = !seen ? [] : Object.keys(pics).filter((name) => name.startsWith('pier-')).map((name) => {
  const { data, w, h } = pics[name], a = Math.floor(w / 4), b = Math.ceil((3 * w) / 4);
  const solid = (y) => { let sum = 0; for (let x = a; x < b; x++) sum += data[(y * w + x) * 4 + 3]; return sum / (b - a) / 255; };
  let step = 0;
  for (let y = Math.floor((2 * h) / 3); y < h - 1; y++) step = Math.max(step, Math.abs(solid(y + 1) - solid(y)));
  return { name, last: Math.max(solid(h - 1), solid(h - 2), solid(h - 3)), body: solid(Math.floor((2 * h) / 3)), step };
});
check(`the pier ends on no line: in every cut, dim and lit, as AVIF and as WebP, its last rows are clear, it is solid at two thirds of its height, and from there down no row is more than a twelfth more or less solid than the row over it (the largest step: ${Math.max(0, ...feet.map((f) => f.step)).toFixed(3)})`,
  feet.length === 8 && feet.every((f) => f.last < 0.01 && f.body > 0.98 && f.step <= 1 / 12),
  feet.filter((f) => !(f.last < 0.01 && f.body > 0.98 && f.step <= 1 / 12)).map((f) => `${f.name}: its last rows are ${f.last.toFixed(2)} solid, it is ${f.body.toFixed(2)} solid at two thirds, its largest step is ${f.step.toFixed(3)}`).join('; ') || 'a picture is missing');

// ---- how it arrives
check('nothing of the quarry is shown until every picture of it is read into memory, on both sides, the lit ones among them: it is clear until the block is marked, and it is marked by that alone',
  ruled(['.walls:not([data-arrived]) .box', '.walls:not([data-arrived]) .pier'], ['opacity: 0;'])
    && says("const FIRST = 'picture > img';")
    && /const read = \(img: HTMLImageElement\): Promise<void> => \{\s*const ask = \(more: number\): Promise<void> => img\.decode\(\)\.catch\(\(why: unknown\) => \{ if \(more < 1\) throw why; return ask\(more - 1\); \}\);\s*return ask\(2\);\s*\};/.test(part) && count(part, '.decode()') === 1
    && /const \[arrived, setArrived\] = useState\(false\);/.test(part) && [...part.matchAll(/setArrived\(([^)]*)\)/g)].map((m) => m[1]).join() === 'true,false'
    && /if \(!up \|\| !el\) return;\s*let live = true;\s*void Promise\.all\(\[\.\.\.el\.querySelectorAll<HTMLImageElement>\(FIRST\)\]\.map\(read\)\)\.then\(\(\) => \{\s*if \(!live\) return;\s*for \(const piece of el\.children\) void getComputedStyle\(piece\)\.opacity;\s*setArrived\(true\);\s*\}, \(\) => undefined\);\s*return \(\) => \{ live = false; setArrived\(false\); \};\s*\}, \[up\]\);/.test(part)
    && count(part, 'data-arrived') === 1 && /data-arrived=\{arrived \? '' : undefined\}/.test(built),
  'a piece is not clear before the mark, or the mark does not wait for every picture');
check(`it comes in as one, once: how clear it is is eased from clear over ${ARRIVE} ms on the site's own curve, and each piece is known as clear before the mark`,
  ARRIVE >= 240 && ARRIVE <= 400 && /'--arrive': `\$\{ARRIVE\}ms`/.test(part) && /--ease-settle: cubic-bezier\(/.test(tokens) && count(rules, '--arrive') === 1
    && [...rules.matchAll(/transition[^;]*;/g)].map((m) => m[0]).join(' | ') === 'transition: opacity var(--arrive) var(--ease-settle); | transition: none;',
  `it lasts ${ARRIVE} ms, or it is eased another way`);
check('the light is watched for only once the quarry has arrived, so no light is asked of a picture that is not read; and where the stream already stands by the stones as the quarry comes in, the lit copies come in with it, over the same time',
  says('if (!arrived || !host || !work) return;') && says("const born = performance.now(), ease = getComputedStyle(el).getPropertyValue('--ease-settle').trim() || 'ease-out';")
    && says('if (plain && whole && performance.now() - born < ARRIVE) side.runs = side.lits.map((copy) => copy.animate([{ opacity: 0 }, { opacity: LIGHT.hold }], { duration: ARRIVE, easing: ease }));')
    && says('}, [page, told, up, calm, arrived]);'),
  'the light is watched for before the quarry has arrived, or the lit copies do not come in with it');

// ---- what it costs. A piece that moves is a picture the browser keeps by itself.
const pct = Math.round(REACH * 100), vh = Math.round((0.5 + REACH) * 100), close = Math.round(CLOSE * 100);
check(`a piece is passed all the way through a pass that runs ${REACH} of a screen past each edge of the window: view(block -${pct}%), and half its height and ${vh}vh either way; all of the pass is put up or down, so every piece is where the picture has it when the picture's foot is at the foot of the window`,
  ruled('.walls[data-arrived] [data-near] > .moved', ['animation: quarry-pass linear both, quarry-seen linear none;', `animation-timeline: view(block -${pct}%), view(block -${pct}%);`, 'animation-range: cover 0% cover 100%, cover var(--from, 0%) cover var(--till, 100%);'], '    ')
    && new RegExp(`@keyframes quarry-pass \\{\\s*from \\{\\s*translate: 0 calc\\(var\\(--lag\\) \\* \\(50% \\+ ${vh}vh\\) \\+ var\\(--reg\\)\\);\\s*\\}\\s*to \\{\\s*translate: 0 calc\\(var\\(--lag\\) \\* \\(-50% - ${vh}vh\\) \\+ var\\(--reg\\)\\);\\s*\\}\\s*\\}`).test(rules)
    && /@supports \(animation-timeline: view\(block -20%\)\) \{\s*@media not \(prefers-reduced-motion: reduce\) \{/.test(rules)
    && says('reg: Math.round(-lag * (page0 + from + size / 2 - rest - screen / 2) * 1000) / 1000,') && says('gain: Math.round((1 + size / (2 * (0.5 + REACH) * screen)) * 100000) / 100000,')
    && says('up && !calm && root.current ? follow(root.current, { reach: REACH, mark: true }) : undefined') && count(part, 'follow(') === 1 && REACH >= 0.5,
  'the sheet has another reach than REACH, or the pass is not put where the picture has the pieces');
check('a piece is hidden, and not moved, until it is marked as near the window; and a box keeps no more of the quarry\'s picture than it can ever show, cut to itself: the rows that can come into it as the page scrolls (with reduced motion the rows in it where the picture stands), and none over the row from which its columns hold stone',
  ruled('.moved', ['position: absolute;', 'inset: 0;', 'visibility: hidden;']) && ruled('.piece > .moved', ['overflow: clip;']) && ruled('.piece', ['position: absolute;', 'left: 0;', 'right: 0;'])
    && says('const step = INNER.bare.find((s) => Math.min(QUARRY.wide, (inner - near) / kq) <= s.cols);') && says('const bare = step ? Math.min(tall, under(step.rows[side] * kq)) : 0;')
    && says('const first = Math.min(tall, Math.max(bare, under(calm ? from - q0 : from - topAt(page0 + from))));')
    && says('const low = Math.max(first, Math.min(tall, above(calm ? to - q0 : to - topAt(page0 + to - screen))));') && says('const rows = low - first;')
    && [...rules.matchAll(/visibility: visible;/g)].length === 4 && !/\.moved \{[^}]*visibility: visible/.test(rule('.moved')),
  'a piece is shown or moved without the mark, or a box holds the whole picture');
check(`a part of the quarry is shown only while it has something to show: from when the box that cuts it is within ${SIGHT} of a screen of the window to when that box is out of sight or the first of its rows has gone under the box's foot; and the lower end's band is shown, and the upper end is thinned, only while it is within ${CLOSE} of a screen of it`,
  says('const seen = page0 + from - (1 + SIGHT) * screen, gone = Math.min(page0 + to + SIGHT * screen, rest + (to - q0 - first) / slow);')
    && says('const begin = page0 + at - (1 + REACH) * screen, whole = rows + (1 + 2 * REACH) * screen;')
    && ruled('.walls[data-arrived] .band', ['visibility: hidden;', 'animation: quarry-seen linear none;', `animation-timeline: view(block -${close}%);`, 'animation-range: cover 0% cover 100%;'], '    ')
    && /@keyframes quarry-seen \{\s*from,\s*to \{\s*visibility: visible;\s*\}\s*\}/.test(rules) && SIGHT > 0 && SIGHT <= REACH && CLOSE > 0 && CLOSE <= SIGHT
    && ruled('.walls[data-arrived] .box[data-thin]', ['animation: quarry-thin linear none;', `animation-timeline: view(block -${close}%);`, 'animation-range: cover 0% cover var(--thin-till, 100%);'], '    ')
    && /@keyframes quarry-thin \{\s*from,\s*to \{\s*mask-image: var\(--thin\);\s*\}\s*\}/.test(rules)
    && says('const way = (1 + 2 * CLOSE) * screen, until = up === null ? 0 : Math.min(100, Math.ceil(((up + over + way) / (to - from + way)) * 10000) / 100);'),
  'a part of the quarry is kept, or its upper end is thinned, while it has nothing to show');
// The upper end is the one thing the browser works out for the quarry, and it is not to be worked out where the
// page rests at the cards. A box's own way past the window runs from CLOSE of a screen under it to as far over
// it; the end is thinned up to the share of that way at which its last row is CLOSE of a screen over the window
// (until, above, by Walls.tsx's own sum). Held at each of the nine widths, in windows from NARROW to TALL of
// their width tall, each with the quarry as it is laid in a window of that shape: that share lets the end go no
// earlier than that and no more than a pixel later. The end is by the word (ruled Dec 10), and from the word's
// top to the bar's is 0.086 to 0.13 of the window's width: so in a window up to FLAT of its width tall, a screen
// 5 by 4, the end has gone before the bar's top is at the window's top (read at every px of width from 1100 to
// 3840). In a taller one a tenth of the screen is more than the word and the bar are apart, and the end is let
// go that much later.
const FLAT = 0.8;
// The tallest window that lets the end go by then, as a share of its width: the least over every width.
const flattest = Math.min(...EVERY.map((wide) => { const L = laid(wide); return (L.word + L.toBar + (ENDS.over - ENDS.top) * L.unit - 1) / (CLOSE * wide); }));
const thins = WIDTHS.flatMap((wide) => SHAPES.flatMap((shape) => {
  const t = trialAt(wide, shape), over = Math.round(ENDS.top * t.L.unit), screen = t.screen, way = (1 + 2 * CLOSE) * screen;
  return t.boxes.filter((b) => b.from < t.lines[0] + over).map((b) => {
    const up = t.lines[0] - b.from, until = Math.min(100, Math.ceil(((up + over + way) / (b.to - b.from + way)) * 10000) / 100);
    // Where the window's upper end is, against the page, when the end is let go; and when it is first not near.
    const gone = b.from - (1 + CLOSE) * screen + (until / 100) * (b.to - b.from + way), far = t.lines[0] + over + CLOSE * screen;
    return { wide, shape, screen, id: b.id, up, until, late: gone - far, short: t.lines[1] - gone };
  });
}));
const low = thins.filter((o) => o.shape <= FLAT), worst = low.reduce((m, o) => (o.short / o.screen < m.short / m.screen ? o : m), low[0]), latest = Math.max(...thins.map((o) => -o.short));
check(`the quarry's upper end is thinned in the boxes that hold it, and is let go once its last row is ${CLOSE} of a screen over the window, in every window from ${NARROW} to ${TALL} of its width tall; in one up to ${FLAT} of its width tall that is before the bar's top has come to the window's top: nothing is worked out for the quarry where the page rests at the cards (${thins.length} sums; at 1728 by 1117 it is let go ${Math.round((() => { const t = trialAt(1728); return t.lines[1] - t.lines[0] - Math.round(ENDS.top * t.L.unit) - CLOSE * 1117; })())} px of scroll before that; the least, ${Math.floor(worst.short)} px in a window ${worst.wide} by ${worst.screen}; it holds up to ${flattest.toFixed(3)} of the width at every width; in a window ${TALL} times as tall as it is wide the end is let go as much as ${Math.ceil(latest)} px after it)`,
  thins.every((o) => (o.id === 'a' || o.id === 'c') && o.until > 0 && o.until <= 100 && o.late >= 0 && o.late <= 1 && (o.shape > FLAT || o.short > 0)) && low.length > 0 && flattest >= FLAT
    && WIDTHS.every((wide) => thins.filter((o) => o.wide === wide && o.id === 'c').length === SHAPES.length) && thins.some((o) => o.id === 'a'),
  thins.filter((o) => !(o.late >= 0 && o.late <= 1 && (o.shape > FLAT || o.short > 0))).slice(0, 4).map((o) => `at ${o.wide} by ${o.screen} box ${o.id} is thinned up to ${o.until} in 100 of its way: ${o.late.toFixed(1)} px past its end, ${o.short.toFixed(1)} px before the bar's top`).join('; ') || 'another box than a and c holds the upper end, or the box at the page\'s edge does not');
// The piece over the bar (box a) lies further in than any other, and the page rests at the cards with the bar near
// the window's top: a picture of it kept there is paid for where the cards are drawn. It has nothing to show once
// the first of its rows that hold stone has gone under the bar's top, which is its box's foot, and it is let go
// then (gone, above). How tall a window has to be for that to come before the bar's top is at the window's top,
// by the quarry's own sums: at the picture's own moment the frame's foot is at the window's foot; from there the
// page goes on until the bar's top is at the window's top, and the quarry goes by PACE of that. Held at each of
// the nine widths and at each side, for every window that is at least SHAPE of its width tall; a box holds no
// row over the plan's own (INNER.bare), so the sum is made with that row. What a window needs does not change
// with its height, as the quarry's unit does not (OWN); what it has does, so the sum is held in a window of each
// height: every hundredth of the width from SHAPE to 0.6 of it, and the shapes above.
const SHAPE = 0.5;
const HEIGHTS = [...new Set([...Array.from({ length: 11 }, (_, i) => SHAPE + i / 100), ...SHAPES.filter((shape) => shape >= SHAPE)])].sort((a, b) => a - b);
// How tall a window `wide` by `screen` px would have to be, at each side; none where no piece is over the bar.
const needsAt = (wide, screen) => {
  const t = drawnAt(wide, false, BAR_TALL[1], CARD_TALL[1], true), a = t.boxes.find((p) => p.id === 'a');
  if (!a) return [];
  return SIDES.map((side) => {
    const step = INNER.bare.find((s) => Math.min(QUARRY.wide, (t.inner - a.near) / t.kq) <= s.cols);
    const bare = step ? Math.min(t.tall, Math.floor(step.rows[side] * t.kq)) : 0;
    return { wide, screen, side, needs: t.frameFoot - a.to + (a.to - t.q0 - bare) / (1 - PACE) };
  });
};
const overBar = WIDTHS.flatMap((wide) => HEIGHTS.flatMap((shape) => needsAt(wide, Math.round(shape * wide))));
// The window with the least to spare, as a share of its height.
const tallest = overBar.reduce((m, o) => (o.needs / o.screen > m.needs / m.screen ? o : m), { wide: 1, screen: 1, needs: 0, side: '' });
const needsSaid = (wide, screen) => needsAt(wide, screen).map((o) => `${Math.ceil(o.needs)} px at the ${o.side}`).join(', ');
check(`the piece over the bar is let go before the bar has come to the window's top, in every window that is at least ${SHAPE} of its width tall: the first of its rows that hold stone has gone under the bar's top by then (${overBar.length} sums, in windows ${HEIGHTS[0]} to ${HEIGHTS[HEIGHTS.length - 1]} of their width tall; the window with the least to spare is ${tallest.wide} by ${tallest.screen}: it would have to be ${Math.ceil(tallest.needs)} px tall, at the ${tallest.side}; a window 1728 by 1117 would have to be ${needsSaid(1728, 1117)}; one 2560 by 1440, ${needsSaid(2560, 1440)})`,
  overBar.length > 0 && needsAt(1728, 1117).length === 2 && needsAt(2560, 1440).length === 2 && overBar.some((o) => o.wide === WIDTHS[0]) && overBar.every((o) => o.needs <= o.screen) && says('gone = Math.min(page0 + to + SIGHT * screen, rest + (to - q0 - first) / slow);'),
  overBar.filter((o) => o.needs > o.screen).slice(0, 6).map((o) => `at ${o.wide} by ${o.screen} the ${o.side} one is kept until the window is ${Math.ceil(o.needs)} px tall`).join('; ') || 'no window has a piece over the bar, or it is let go another way');
// Where a listener moves the pieces no timeline lets the upper end's thinning go. There the sheet thins the end
// unless the block is marked data-far, and the quarry's one look a frame marks it so while the end is further
// than CLOSE of a screen from the window: by the scroll the clock read at the frame's start, between the two
// scrolls the plan gives, which are the ones the timeline goes by (the sums above: every box that holds the end
// has it at its own upper end, so one pair serves them all). The look runs only while a box is in the window; a
// window it has not seen, and one that has just been jumped to, thins the end, so no frame shows it as a line.
check(`where a listener moves them, only a marked piece is kept as a picture of its own, and the lower end's bands are simply shown; the upper end is thinned there unless the block is marked as far from it, and the quarry's one look a frame marks it so while that end is further than ${CLOSE} of a screen from the window, by the scroll's own sum: so there too nothing is worked out for the quarry where the page rests at the cards, and the mark is taken off when the look stops`,
  ruled('.walls[data-passing][data-arrived] [data-near] > .moved', ['animation: none;', 'visibility: visible;', 'translate: 0 calc(var(--pass, 0px) * var(--gain, 1) + var(--reg));', 'will-change: translate;'])
    && ruled('.walls[data-passing] .band', ['animation: none;', 'visibility: visible;']) && ruled('.walls[data-passing] .box[data-thin]', ['animation: none;'])
    && ruled('.walls[data-passing]:not([data-far]) .box[data-thin]', ['mask-image: var(--thin);']) && count(rules, 'data-far') === 1 && count(rules, 'will-change') === 1
    && says('const stone = useRef({ x: 0, y: 0, unit: 1, from: -Infinity, till: Infinity, n: 0 });')
    && says('if (a) stone.current = { x: a.left + a.width / 2 - box.left, y: a.top + a.height / 2 - box.top, unit, from: page0 + lines[0] - (1 + CLOSE) * screen, till: page0 + lines[0] + over + CLOSE * screen, n: stone.current.n + 1 };')
    && says('const scripted = el.dataset.passing !== undefined;')
    && says(`let away = false;
    const far = (on: boolean) => {
      if (on === away) return;
      away = on;
      if (on) el.dataset.far = ''; else delete el.dataset.far;
    };`)
    && says('if (scripted) far(clock.view.y < s.from || clock.view.y > s.till);') && count(part, 'far(false)') === 2 && count(part, ' far(') === 3 && count(part, 'dataset.far') === 2 && count(part, 'dataset.passing') === 1
    && thins.every((o) => o.up === 0),
  'will-change is on a piece that is not marked, or the listener\'s sum is another, or the upper end is thinned there wherever the page is');
const writes = [...part.matchAll(/\.style\.(\w+)/g)].map((m) => m[1]);
check('nothing is laid over the quarry, nothing is worked out for it but its upper end, and no rule asks the page what it holds: the sheet has no filter, no shadow, no blend and no :has(); what thins the upper end is the one mask-image in it, the same in the three rules that have it (near the window, where a listener moves the pieces and the end is not far, and with reduced motion), on a box marked data-thin and on nothing else; and all Walls.tsx writes on a picture is how clear a lit copy is and whether the browser is to keep it',
  !/filter|box-shadow|mix-blend|:has\(/.test(rules) && count(rules, 'mask') === 3 && count(rules, 'mask-image: var(--thin);') === 3 && count(rules, '.box[data-thin]') === 4 && count(rules, '[data-thin]') === 4
    && !/\bfilter:|backdropFilter|boxShadow|mixBlendMode|\bmask/.test(part) && writes.length === 4 && writes.every((w) => w === 'opacity' || w === 'willChange'),
  `the sheet has a filter, a shadow, a blend or :has(), or it thins more than the upper end (mask ${count(rules, 'mask')} times, data-thin ${count(rules, '[data-thin]')}), or Walls.tsx writes: ${writes.join(' ')}`);
check('no part of the quarry takes the pointer or follows it', /\n\.walls \{[^}]*pointer-events: none;/.test(rules) && !/pointer|mouse|touch|hover/i.test(part) && !/:hover|cursor/.test(rules), 'the quarry takes or follows the pointer');

// ---- what the quarry is told of the stream
// The stream is the page's own and nothing here may change it. The home page's hub hands the quarry two answers
// of the stream's handle and no way to the handle itself: how far along its route the leading end is, and how
// far along it a place on the page is. Both only read.
const hub = read('src/whole/hub.ts'), streamOwn = read('src/stream/stream.ts'), wholeLab = read('src/components/lab/WholeLab.tsx');
const handed = hub.match(/export interface Told \{([^}]*)\}/)?.[1].split('\n').map((line) => line.trim()).filter(Boolean).join(' | ') ?? '';
check('the quarry is told where the stream is and nothing else: what the hub hands it has two answers, how far along its route the leading end is and how far along it a place is, each only read from the stream; it is one object that cannot be added to, with no way to the stream\'s handle',
  handed === 'head(): number; | nearest(x: number, y: number, from?: number): number;'
    && hub.includes('const told: Told = Object.freeze({ head: () => handle.head(), nearest: (x: number, y: number, from?: number) => handle.nearest(x, y, from) });')
    && /export interface Whole extends Hub \{\s*told\(\): Told;\s*\}/.test(hub) && hub.includes('    told: () => told,\n') && count(hub, 'Object.freeze(') === 1
    && streamOwn.includes('    head() { return sim && !still ? sim.head[0] : route?.branches[0].len ?? 0; },\n')
    && /\n    nearest\(x, y, from = 0\) \{\s*const br = route\?\.branches\[0\];\s*if \(!br\) return 0;\s*let best = Infinity, s = from;\s*for \(let i = Math\.round\(from \/ br\.step\); i < br\.n; i\+\+\) \{ const d = Math\.hypot\(br\.x\[i\] - x, br\.y\[i\] - y\); if \(d < best\) \{ best = d; s = i \* br\.step; \} \}\s*return s;\s*\},/.test(streamOwn)
    && says("import type { Told } from '../whole/hub';") && !/from '[^']*stream/.test(part) && !/from '[^']*whole\/(?!hub')/.test(part) && count(part, 'told.') === 2
    && says('export function Walls({ page, told }: { page: () => HTMLElement | null; told: Told }) {') && wholeLab.includes('<Walls page={at} told={hub.told()} />') && count(wholeLab, 'hub.told()') === 1,
  `the quarry is handed: ${handed || 'nothing'}; or the answers do more than read, or the quarry reaches the stream another way`);
check('the quarry looks once a frame and no more: one sum, on the site\'s own clock, only while a box of it is in the window, with no loop of its own; it asks where its stone is along the route once a plan; all it reads of the window is the scroll the clock read at the frame\'s start; and the one scroll listener is the gate that waits for the first scroll, and it is let go',
  says(`const look = () => {
      const s = stone.current;
      if (stale || s.n !== placing) { at = told.nearest(s.x, s.y); placing = s.n; stale = !(at > 0); first = true; }
      const short = runs && at > 0 ? (at - told.head()) / s.unit : LIGHT.far;
      const to = Math.round(LIGHT.steps * Math.min(1, Math.max(0, (LIGHT.far - short) / (LIGHT.far - LIGHT.lead))));
      if (to !== much) light(to, first);
      else if (kept && ++idle >= LIGHT.rest) keep(false);
      first = false;
      if (scripted) far(clock.view.y < s.from || clock.view.y > s.till);
    };`)
    && says(`const seen = new IntersectionObserver((all) => {
      for (const e of all) { if (e.isIntersecting) inside.add(e.target); else inside.delete(e.target); }
      if (inside.size && !off) { first = true; off = clock.onFrame(look, true); }
      else if (!inside.size && off) { off(); off = null; keep(false); far(false); }
    });
    for (const box of el.querySelectorAll('[data-box]')) seen.observe(box);`)
    && says(`let at = 0, placing = -1, stale = true, runs = host.dataset.stream === 'on';
    const planned = new MutationObserver(() => { runs = host.dataset.stream === 'on'; stale = true; });
    planned.observe(host, { attributes: true, attributeFilter: ['data-stream'] });`)
    && says("import { clock } from '../world/clock';") && count(part, 'onFrame(') === 1 && count(part, 'clock.view.y') === 2 && count(part, 'clock.') === 3 && !/requestAnimationFrame|setInterval|setTimeout|while \(/.test(part)
    && count(part, "addEventListener('scroll'") === 1 && /addEventListener\('scroll', moved, \{ passive: true \}\);\s*return \(\) => \{ heard\(\); removeEventListener\('scroll', moved\); \};/.test(part),
  'the quarry looks more than once a frame, or while no box of it is in the window, or runs a loop, or listens to the scroll for more than its gate');

// ---- the light
// How much of the light is on goes with the stream's leading end: none while the end is LIGHT.far units or more
// short of the Sun stone along its route, all of it within LIGHT.lead, and evenly between. The picture of Work at
// the cards has the quarry lit while the stream's end is still coming down beside the first card, so the light is
// whole well before the end lands; and it rises over a long way, so it does not come on at a touch of the scroll.
check(`the light goes with the stream's leading end: none at ${LIGHT.far} units short of the stone, all of it within ${LIGHT.lead}, in ${LIGHT.steps} even steps between; a part of it is written on the lit copies themselves, and the block is marked only while all of it is on, when the sheet holds the copies at ${LIGHT.hold}`,
  LIGHT.far === 400 && LIGHT.lead === 160 && LIGHT.steps >= 50 && Number.isInteger(LIGHT.steps) && LIGHT.hold > 0 && LIGHT.hold < LIGHT.peak && LIGHT.peak === 1
    && says(`const light = (to: number, plain: boolean) => {
      const whole = to >= LIGHT.steps, part = to > 0 && !whole;
      if (whole !== (much >= LIGHT.steps)) { if (whole) el.dataset.light = 'on'; else delete el.dataset.light; }
      much = to;
      idle = 0;
      keep(part);
      const level = part ? String(Math.round((LIGHT.hold * to * 1000) / LIGHT.steps) / 1000) : '';
      for (const copy of copies) copy.style.opacity = level;`)
    && ruled(".walls[data-light='on'] .lit", ['opacity: var(--hold);']) && /'--hold': LIGHT\.hold/.test(part) && count(rules, 'data-light') === 1
    && says('const sides: Side[] = SIDES.map((side) => ({ lits: [...el.querySelectorAll<HTMLElement>(`[data-lit][data-side="${side}"]`)], runs: [], at: -STRIKE.every }));')
    && says('const copies = sides.flatMap((side) => side.lits);'),
  `far ${LIGHT.far}, lead ${LIGHT.lead}, ${LIGHT.steps} steps, hold ${LIGHT.hold}, peak ${LIGHT.peak}; or the light is written another way`);
// A light on its way is a picture the browser keeps by itself, so a change draws nothing again. One that has
// stopped changing is let go into its stone's picture again.
check(`a lit copy is kept by the browser only while a part of the light is on and changing: it is let go when the light is whole or none, when it has not changed for ${LIGHT.rest} frames, and when the quarry leaves the window`,
  LIGHT.rest >= 2 && LIGHT.rest <= 60
    && says(`const keep = (on: boolean) => {
      if (on === kept) return;
      kept = on;
      for (const copy of copies) copy.style.willChange = on ? 'opacity' : '';
    };`) && says('let much = 0, kept = false, idle = 0, first = true;') && count(part, 'keep(false)') === 2 && count(part, 'keep(part)') === 1 && count(part, 'willChange') === 2
    && says("for (const copy of copies) { copy.style.opacity = ''; copy.style.willChange = ''; }"),
  'a lit copy is kept while its light stands still');

// ---- the strike
const struck = part.slice(part.indexOf('const struck = (e: Event) => {'), part.indexOf("work.addEventListener('streamstrike', struck);"));
const marks = [...part.matchAll(/(\w+)\.dataset\.(\w+) = /g)].map((m) => `${m[1]}.${m[2]}`);
check("a strike is heard from the event Work's section sends for it, and from nothing else: one listener, taken off again; nothing here writes to the stream or sends it anything, and all that is written on the page is the quarry's own block's two marks (that all of its light is on, and that its upper end is far from the window) and its lit copies' own light",
  /const WORK = 'work';/.test(part) && /work = document\.getElementById\(WORK\)/.test(part) && count(part, "work.addEventListener('streamstrike', struck)") === 1 && count(part, "work.removeEventListener('streamstrike', struck)") === 1
    && count(part, 'addEventListener(') === 5 && !/dispatchEvent|setAttribute|toggleAttribute|CustomEvent\(/.test(part) && marks.length === 3 && marks.filter((m) => m === 'el.light').length === 2 && marks.filter((m) => m === 'el.far').length === 1 && count(part, 'delete el.dataset.light') === 3 && count(part, 'delete el.dataset.far') === 1 && count(part, 'delete ') === 4,
  `the listener is not the one on Work's section, or Walls.tsx writes to the page: ${marks.join(' ')}`);
check(`a strike on a side while all of the light is on lifts that side's light from the hold toward the peak by its strength, in three steps and no more, at once, and it falls back to the hold over ${STRIKE.ms} ms, never under it; a side is lifted no more than three times a second, and a strike while the light is not whole lights nothing`,
  STRIKE.ms > 0 && STRIKE.ms <= 450 && STRIKE.lifts.length === 3 && STRIKE.hard.length === 2 && STRIKE.lifts.every((p, i) => p > 0 && p <= 1 && (i === 0 || p > STRIKE.lifts[i - 1])) && STRIKE.hard[0] < STRIKE.hard[1] && STRIKE.hard[1] <= 1
    && STRIKE.every >= 1000 / 3
    && says(`const struck = (e: Event) => {
      const said = (e as CustomEvent<Strike>).detail, side = said ? sides[said.side === 1 ? 1 : 0] : null;
      if (!said || !side || much < LIGHT.steps || e.timeStamp - side.at < STRIKE.every) return;
      side.at = e.timeStamp;
      const lift = STRIKE.lifts[said.hard >= STRIKE.hard[1] ? 2 : said.hard >= STRIKE.hard[0] ? 1 : 0];
      fade(side, [{ level: LIGHT.hold + (LIGHT.peak - LIGHT.hold) * lift }, { level: LIGHT.hold }], { duration: STRIKE.ms, easing: STRIKE.ease });
    };`) && count(part, 'side.at = ') === 1,
  `lifts ${STRIKE.lifts.join(' ')}, from ${STRIKE.hard.join(' and ')}, every ${STRIKE.every} ms, a fall of ${STRIKE.ms} ms`);
check('the listener reads nothing of the layout and looks for nothing in the page', struck.length > 0 && !/getBoundingClientRect|offset(Top|Left|Width|Height|Parent)|client(Top|Left|Width|Height)|getComputedStyle|scroll(X|Y|Top|Left|Height|Width)|inner(Width|Height)|querySelector|getElementById|matchMedia/.test(struck),
  'the listener measures or searches the page');

// ---- reduced motion
check('with reduced motion nothing slides, nothing is watched for and nothing fades: the quarry is there at once when its pictures are read, every piece where the picture has it beside the word, its upper end thinned where it stands, dim as it is at rest, and the piers lit from their first paint and never changing',
  /@media \(prefers-reduced-motion: reduce\) \{\s*\.walls \.moved \{\s*visibility: visible;\s*translate: 0 var\(--off, 0px\);\s*\}\s*\.walls \.box\[data-thin\] \{\s*mask-image: var\(--thin\);\s*\}\s*\.walls \.box \.lit \{\s*opacity: 0;\s*\}\s*\.box,\s*\.pier \{\s*transition: none;\s*\}\s*\}/.test(rules)
    && /const CALM = '\(prefers-reduced-motion: reduce\)';/.test(part) && /less = matchMedia\(CALM\)/.test(part) && /setCalm\(less\.matches\)/.test(part) && /less\.addEventListener\('change', is\)/.test(part)
    && says('up && !calm && root.current ? follow(')
    && says(`if (!up || !el) return;
    if (calm) { el.dataset.light = 'on'; return () => { delete el.dataset.light; }; }
    if (!arrived || !host || !work) return;`)
    && says('const at = snap(Math.min(Math.max(q0 + first, from), Math.max(from, to - rows))), off = snap(q0 + first - at);'),
  'reduced motion is not held');

// ---- how it is joined to the page
const every = read('src/styles/every-page.ts');
check('the home page builds it straight after the back half of the hung pieces, before its sections, and the block carries the mark Hung.tsx counts the sections past',
  /<Hung page=\{at\} part="back" \/>\n(\s*\{\/\*[^\n]*\*\/\}\n)?\s*<Walls page=\{at\} told=\{hub\.told\(\)\} \/>\n\s*<HeroLab hub=\{hub\} \/>/.test(wholeLab) && count(wholeLab, '<Walls ') === 1 && /className=\{styles\.walls\} data-hung="walls"/.test(part) && /aria-hidden="true"/.test(built) && /alt=""/.test(part),
  'WholeLab.tsx builds it elsewhere, or the block has lost its mark');
check("every page has its sheet: its line stands straight after the hung pieces' in src/styles/every-page.ts", every.includes("import '../components/Hung.module.css';\nimport '../components/Walls.module.css';\n"), 'the line is missing or stands elsewhere');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
