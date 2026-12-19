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
//   not the page's edge, its eased lower end, the stone's own outline, the bar's rim, or the line it stands back
//   to from the cards, where it is eased into the ground; or any stone stands under the cards' foot;
//   AT THE CARDS (ruled Dec 11): any stone stands within 100 units of the cards' own box, over the first row or
//   beside any row; or it is not eased into the ground over 100 units more, round the cards' upper outer
//   corner; or what is left of it from there down is not dimmed by 45 in 100 of the ground's colour, laid in the
//   quarry's own moving picture under its eases, or a picture is made part clear to dim it; or the stand-back
//   is measured from anything but the cards' own box, so that the bar's height tells in it; or Work's own sheet
//   lays anything by the quarry;
//   the quarry is seen anywhere but in its five boxes a side, which stand only where the page is empty, a pixel
//   short of the bar and 100 units short of the cards; or anything of it lies over the stream's drawing, or
//   takes the pointer;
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
//   the pier's two pairs of pictures (src/config/front.ts: the plain pair, and the front pair that stands before
//   the ruins): the page names a picture of the pier by anything but the one pair FRONT picks, so that a window
//   could be sent both; or a file of the front pair is not the plain file of its own cut and kind under the tone
//   (scripts/piers.mjs), or is toned over the pier's top course, or is heavier than the plain file it is made of;
//   or the tone lies whole on a pixel that is partly clear, so that a torch behind the pier's foot is dimmed;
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
//   the first screen, where the planet's debris and the hung pieces are; or that end is higher under Work's
//   top than scripts/check-hung.mjs has it, which holds the hung pieces' pass over it;
//   a row of the quarry is over its upper end at any scroll, where a box would cut the towers on a line: it
//   does not come up into the window with the word, whole, its first row on that end, or does not go at its own
//   pace from where the frame's own line has brought its first row down to the end; or it changes pace at a
//   stroke, or its pace ever goes up again: it goes one way only, from the page's down to its own (ruled Dec
//   11); or the stylesheet, or the listener's sum, has a piece elsewhere than that;
//   anything stands at Work's sides that is not the quarry's stone: a loose block, or a hung piece that rests
//   under the quarry's upper end;
//   the quarry goes by at anything but 0.75 of the page's pace (250 px against the cards in 1000 px of scroll;
//   ruled Dec 11), as fast as any hung piece by Work, or outside the paces of the room behind Skills; or a piece
//   is moved or kept by the browser while it is not near the window, or has something to show while it is not
//   marked as near or is out of its pass, or a box keeps more of the quarry's picture than it can ever show; or
//   the pieces of a window 1728 by 1117 px hold more px between them than they held before Dec 11;
//   the picture's own last rows can come up over the quarry's lower end and are not eased into the ground;
//   reduced motion leaves it moving, watched for or fading, or stands it anywhere but at the word, its first
//   row on its upper end;
//   the light is anything but none, a part of it or all of it by where the stream's leading end is: none at 400
//   units short of the stone and all of it within 160; or it is lifted by a strike more than three times a
//   second, or a strike lights a quarry the stream is away from;
//   a picture is kept by the browser for a light that has stopped changing;
//   the quarry has a filter, a shadow, a blend or a mask, or anything is laid over its upper end, or the browser
//   works anything out for it;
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
import { light, toned } from './piers.mjs';

// walls.ts, hung.ts and front.ts are TypeScript, and not every Node the site builds on runs TypeScript as it stands. So the
// repository's own TypeScript first writes them out as plain scripts, into a folder of the machine's own that is
// taken away again, and the check reads those (as scripts/check-hung.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-walls-'));
let W, hung, front;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['src/config/walls.ts', 'src/config/hung.ts', 'src/config/front.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  W = need('./walls.js');
  hung = need('./hung.js');
  front = need('./front.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { STONE, PICTURE, WORD, QUARRY, OWN, INNER, PACE, REACH, SIGHT, CLOSE, PIER, ENDS, BACK, TURN, seenIn, BOARD, DIR, CUTS, LIGHT, STRIKE, AHEAD, ARRIVE } = W;
// The pace of the frame's own line (DEEP in the plan; the name is taken here by the pier's tone, further down).
const FRAME_PACE = W.DEEP;
const { LAYERS, WIDE } = hung;
const { FRONT, PAIRS, PAIR, TONE } = front;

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
// The quarry is seen only where the page is empty: in five boxes a side that go with the page and cut it to
// themselves. Nothing of the page is ever drawn over it, and it is never over the bar or a card. The rim is the
// line BACK.off over the cards' top: the four boxes over it end on it, and the fifth runs down from it at the
// page's edge, BACK.off short of the cards' line (AT THE CARDS, held below).
// Four trials of seenIn by itself, in round numbers: a page with room for all five; a quarry too narrow to
// reach the cards' line (`none`); a rim that lies over the bar's top (`high`); and cards that stand nearer the
// page's edge than the stone stands back, where the fifth box has no room (`tight`).
const SIDES = ['left', 'right'];
const LINES = [100, 900, 960, 1100, 2400];
const trial = seenIn(510, LINES, 471, 339, 100), none = seenIn(300, LINES, 700, 600, 100), high = seenIn(510, [100, 900, 1000, 1040, 2400], 471, 339, 200), tight = seenIn(300, LINES, 200, 60, 100);
const apart = (list) => list.every((p, i) => list.every((q, j) => j <= i || Math.min(p.to, q.to) <= Math.max(p.from, q.from) || Math.min(p.far, q.far) <= Math.max(p.near, q.near)));
const sizes = (list) => JSON.stringify(list.map((p) => [p.from, p.to, p.near, p.far]));
check('the quarry is seen only where the page is empty: in five boxes a side, at the page\'s edge from the quarry\'s upper end to the rim over the cards, over the bar between that box and the quarry\'s inner side, beside the bar and under the bar\'s foot, a pixel short of the bar, and at the page\'s edge beside the cards from the rim to the quarry\'s lower end; no two of them share any room, a part with no room in a window has no size, and each box cuts what is in it to itself',
  says('const tall = snap(QUARRY.tall * kq), line = snap(word.top - ENDS.over * unit), low0 = snap(ENDS.foot * unit);')
    && says('const lines = [line, snap(bar.top), snap(bar.top + bar.tall), snap(cards.top), snap(calm ? Math.min(foot.top - ENDS.short * unit, q0 + tall) : foot.top - ENDS.short * unit)];')
    && says('const boxes = (side: SideName): Box[] => seenIn(inner, lines, under(bar[side] - 1), under(cards[side] - 1), back).map(({ id, from, to, near, far }, _, parts) => {')
    && says('const size = snap(QUARRY.wide * kq), inner = snap(Math.min(box.width / 2 - QUARRY.in * kf, QUARRY.wide * kq));')
    && says('return { id, top: from, tall: to - from, wide: far - near, near, at: at - from, rows, first, off, from: share(seen), till: share(gone), stay, ride, meet: fine(meet + turn), down, rim: over, edge: aside - near, sunk, ...moved, reg: Math.round((moved.reg + off) * 1000) / 1000 };')
    && says("<div key={`${side}-${b.id}`} className={styles.box} data-side={side} data-box={b.id} style={{ top: b.top, height: b.tall, width: b.wide, '--in': `${b.near}px` } as CSSProperties}>")
    && ruled('.box', ['overflow: clip;']) && ruled(".box[data-side='left']", ['left: var(--in);']) && ruled(".box[data-side='right']", ['right: var(--in);'])
    && count(built, 'className={styles.box}') === 1 && count(built, 'className={styles.piece}') === 1 && built.indexOf('className={styles.piece}') > built.indexOf('className={styles.box}')
    && [trial, none, high, tight].every((list) => list.map((p) => p.id).join() === 'a,b,c,d,e' && apart(list) && list.every((p) => p.to >= p.from && p.far >= p.near))
    && sizes(trial) === '[[100,900,339,510],[900,1000,339,471],[100,1000,0,339],[960,1000,471,510],[1000,2400,0,239]]'
    && sizes(none) === '[[100,900,300,300],[900,1000,300,300],[100,1000,0,300],[960,1000,300,300],[1000,2400,0,300]]'
    && sizes(high) === '[[100,840,339,510],[900,900,339,471],[100,840,0,339],[1000,1000,471,510],[840,2400,0,139]]'
    && sizes(tight) === '[[100,900,60,300],[900,1000,60,200],[100,1000,0,60],[960,1000,200,300],[1000,2400,0,0]]'
    && ENDS.over > 0 && ENDS.short >= 0,
  `the boxes are measured another way, or a box does not cut its picture: ${JSON.stringify(trial.map((p) => [p.id, p.from, p.to, p.near, p.far]))}; ${sizes(none)}; ${sizes(high)}; ${sizes(tight)}`);
check('the five boxes of a side show one quarry: each holds the one picture at the same place, its outer edge at the page\'s edge or out past it, and its inner side where the picture has it from the page\'s middle',
  ruled('.piece img', ['top: var(--first);', 'width: var(--wide);', 'height: var(--tall);']) && ruled(".box[data-side='left'] img", ['left: calc(var(--out) - var(--in));']) && ruled(".box[data-side='right'] img", ['right: calc(var(--out) - var(--in));'])
    && says("keep({ wide: size, tall, out: inner - size, turn: Math.round(slow * turn * 1000) / 1000, under: low0, soft, boxes: { left: boxes('left'), right: boxes('right') }, piers });")
    && says("const all = plan && up ? ({ '--arrive': `${ARRIVE}ms`, '--hold': LIGHT.hold, '--wide': `${plan.wide}px`, '--tall': `${plan.tall}px`, '--out': `${plan.out}px`, '--turn': `${plan.turn}px` } as CSSProperties) : undefined;")
    && says("style={{ top: b.at, height: b.rows, '--first': `${-b.first}px`, '--off': `${b.off}px`, '--from': `${b.from}%`, '--till': `${b.till}%`, ...(b.ride === null ? {} : { '--stay': `${b.stay}px`, '--ride': `${b.ride}%`, '--meet': `${b.meet}%` }), ...vars(b) } as CSSProperties}"),
  'a box holds the picture at another place than its neighbour');
const levels = [...rules.matchAll(/\n([^\n{}]+) \{[^}]*?z-index: ([^;]+);/g)].map((m) => `${m[1]} ${m[2]}`).join(' | ');
check('all of it lies where the hung pieces lie, over the page and under the stream\'s drawing: the block has no level and no height of its own, and its boxes and its piers are at 2',
  ruled('.walls', ['position: absolute;', 'inset: 0 0 auto;', 'height: 0;', 'display: none;', 'pointer-events: none;', 'overflow-anchor: none;'])
    && ruled(['.box', '.pier'], ['position: absolute;', 'z-index: 2;', 'transition: opacity var(--arrive) var(--ease-settle);']) && count(rules, 'z-index') === 1 && !/zIndex/.test(part),
  `the block has a height or a level, or a piece has another level than 2: ${levels}`);
// The quarry's two ends, so neither is a line and a later piece can join its foot. The lower end lies across all
// of the quarry's width: every box holds its part of it, and over it lies the ground's own colour. At the upper
// end the page may show anything behind the quarry, and a colour laid there dims it and cuts it on the band's
// straight sides; and a stone thinned there (as it was until Dec 11) read as a picture cut on a level line as
// the word came up. So nothing is laid there and nothing is thinned: the quarry's first row is never over that
// end (held further down), and the stone ends by the towers' own outline (read from the pictures further down).
check(`the quarry's upper end and its lower are no lines: at the upper nothing is laid over what the page shows behind it and nothing of the stone is thinned, and the stone ends by its own outline; over the lower lies the ground's own colour, whole at the end and clear toward the quarry, by ${ENDS.ease.length} eased steps over ${ENDS.foot} units, across every box that reaches it`,
  !('top' in ENDS) && !('gap' in ENDS) && !('past' in ENDS) && ENDS.foot > 0 && ENDS.ease.length >= 5 && ENDS.ease[0] === 1 && ENDS.ease[ENDS.ease.length - 1] === 0 && ENDS.ease.every((much, i) => i === 0 || much < ENDS.ease[i - 1])
    && says("const ground = (much: number) => (much >= 1 ? 'var(--bg)' : much <= 0 ? 'transparent' : `color-mix(in srgb, var(--bg) ${Number((much * 100).toFixed(1))}%, transparent)`);")
    && says("const steps = (most = 1) => ENDS.ease.map((much, i) => `${ground(much * most)} ${Number(((i * 100) / (ENDS.ease.length - 1)).toFixed(2))}%`).join(', ');")
    && says("const end = (to: 'top' | 'left' | 'right', most = 1) => `linear-gradient(to ${to}, ${steps(most)})`;")
    && says("const BANDS = { foot: end('top'), left: end('left'), right: end('right'), rim: `${end('top')}, ${end('top', BACK.dim)}`, dim: ground(BACK.dim) };") && says('const down = to > lines[4] - low0 ? to - lines[4] : null;')
    && !/thin|data-end="top"|BANDS\.top|rgb\(0 0 0/.test(part) && !/thin/.test(rules)
    && says('{b.down !== null && <span className={styles.band} data-end="foot" style={{ bottom: b.down, height: plan.under, background: BANDS.foot }} />}')
    && ruled('.band', ['position: absolute;', 'left: 0;', 'right: 0;']) && count(built, 'className={styles.band}') === 2 && count(built, 'data-end="foot"') === 1
    && built.indexOf('className={styles.band}') > built.indexOf('className={styles.piece}') && built.lastIndexOf('className={styles.band}') < built.indexOf('data-pier'),
  `the steps are ${ENDS.ease.join(' ')}, or an end is laid another way, or the upper end is thinned`);

// ---- THE RULE
// From 1100 px wide up the quarry's stone ends on no straight line, unless the bar stands before that line. Held
// at each of these widths, with motion and with reduced motion, from the word down to the cards' foot, which is
// as far down as the quarry goes: its lower end is ENDS.short short of Work's last block, and that block begins
// no further under the cards than that in any window from 1100 px wide up (read from Work's sheet every 4 px of
// width from 1100 to 3840). Under the cards no card stands before the stone, so no stone stands there.
// The page as Work's own sheet lays it out there, down from the word's top: the word, the bar, the two rows of
// cards and Work's last block; across: the bar and the cards about the page's middle. The bar's height and a
// card's are their content's, so each stands here at several sizes: the rule holds whatever they are. With them
// the quarry's own sums (Walls.tsx, held as written above and below) and its own seenIn give a side's five boxes.
// Then every side of a box that is not another box's side is a line the stone can end on, and has to be one of:
//   the page's edge, where the stone runs out of the window;
//   the quarry's lower end, where the ground's colour is eased over it (ENDS.foot);
//   the picture's own inner side, where the stone ends by its own outline before it (INNER.clear, read from the
//   pictures further down);
//   (the quarry's upper end is over the word and is not read here: the stone ends there by its own outline too,
//   for no row of the picture is ever over that end, which is held further down at every scroll, and the
//   picture's own first rows are clear, TOP, read from the pictures further down);
//   the bar's rim, a pixel short of it;
//   the line the stone stands back to from the cards (BACK): the rim over the first row, where a band eases the
//   stone into the ground in every box whose foot is on it, and the inner side of the box beside the cards,
//   where the ease lies in the moving picture itself (both held as written under AT THE CARDS, below).
// No side of a box is a card's rim any more, and nothing is laid in the gap between the rows: the stone is
// BACK.off units away from both (ruled Dec 11).
const BAR_TALL = [3.5, 6.1, 9], CARD_TALL = [18, 32, 46];
const minus = (spans, [lo, hi]) => spans.flatMap(([a, b]) => (hi <= a || lo >= b ? [[a, b]] : [[a, Math.min(b, lo)], [Math.max(a, hi), b]].filter(([p, q]) => q > p)));
const drawnAt = (wide, calm, barRem, cardRem) => {
  const L = laid(wide), k = PICTURE.unit * L.unit, snap = Math.round, floor = Math.floor;
  const own = ownAt(L.unit, wide, calm), kq = QUARRY.unit * own, kf = PICTURE.unit * own, rise = (PICTURE.foot - QUARRY.top) * (kf - k);
  const letters = WORD * L.word, barTop = L.word + L.toBar, barFoot = barTop + Math.max(L.barLeast, barRem * L.rem), cardsTop = barFoot + L.toCards, card = cardRem * L.rem;
  const rows = [[cardsTop, cardsTop + card], [cardsTop + card + L.rows, cardsTop + 2 * card + L.rows]], foot = rows[1][1] + L.toFoot;
  const tall = snap(QUARRY.tall * kq), line = snap(-ENDS.over * L.unit), low0 = snap(ENDS.foot * L.unit), back = snap(BACK.off * L.unit), soft = snap(BACK.ease * L.unit);
  // The frame's own line has the quarry's upper end at `deep` at the picture's own moment; the quarry's own
  // pace's line has it at q0 there, and the two are on the quarry's upper end at one scroll.
  const deep = snap(letters + (QUARRY.top - PICTURE.word) * k - rise), q0 = calm ? line : snap(line - ((1 - PACE) * (line - deep)) / (1 - FRAME_PACE));
  const lines = [line, snap(barTop), snap(barFoot), snap(cardsTop), snap(calm ? Math.min(foot - ENDS.short * L.unit, q0 + tall) : foot - ENDS.short * L.unit)];
  const inner = snap(Math.min(wide / 2 - QUARRY.in * kf, QUARRY.wide * kq)), barLeft = (wide - L.bar) / 2, cardsLeft = (wide - L.grid) / 2;
  const barAt = floor(barLeft - 1), cardsAt = floor(cardsLeft - 1), aside = cardsAt - back;
  // The rim is where the box beside the cards begins, as Walls.tsx takes it.
  const five = seenIn(inner, lines, barAt, cardsAt, back), rim = five[five.length - 1].from;
  const boxes = five.filter((p) => p.to > p.from && p.far > p.near);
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
  const marks = [lines[1], lines[2], rim, lines[3], rows[0][1], rows[1][0], rows[1][1]], range = [letters, Infinity];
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
      // The inner side of the box beside the cards, on the line the stone stands back to.
      return e.id === 'e' && e.at === aside && mid > rim ? 'the stand-back' : null;
    }
    if (e.at === lines[0]) return 'its own outline';
    if (e.at === lines[4]) return 'an end';
    // The foot of a box over the cards, on the rim.
    if (e.at === rim && e.id !== 'e') return 'the stand-back';
    return (e.at === lines[1] || e.at === lines[2]) && e.from >= barAt && e.to <= wide - barLeft ? 'the bar' : null;
  };
  // Where the frame's foot is by the page's unit: it is at the window's foot where the page rests.
  const frameFoot = letters + (PICTURE.foot - PICTURE.word) * k;
  return { L, k, kq, kf, own, rise, deep, q0, tall, low0, letters, frameFoot, lines, inner, barAt, cardsAt, cardsLeft, cards: [rows[0][0], rows[1][1]], back, soft, rim, aside, boxes, under: lines[4] - rows[1][1], ends: within.map((e) => ({ ...e, why: why(e) })) };
};
const trials = WIDTHS.flatMap((wide) => SHAPES.flatMap((shape) => [false, true].flatMap((calm) => BAR_TALL.flatMap((bar) => CARD_TALL.map((card) => ({ wide, shape, screen: Math.round(shape * wide), calm, bar, card, ...drawnAt(wide, calm, bar, card) }))))));
// A width's first trial in a window of one shape, with motion or with reduced motion.
const trialAt = (wide, shape = 0.65, calm = false) => trials.find((x) => x.wide === wide && x.shape === shape && x.calm === calm);
const straight = trials.flatMap((t) => t.ends.filter((e) => !e.why).map((e) => `at ${t.wide} by ${t.screen}${t.calm ? ' with reduced motion' : ''}: box ${e.id} ends on a line ${e.across ? 'across' : 'down'} the page at ${e.at}, from ${Math.round(e.from)} to ${Math.round(e.to)}`));
const found = (wide) => { const all = trials.filter((t) => t.wide === wide && !t.calm).flatMap((t) => t.ends.map((e) => e.why)); return [...new Set(all)].filter(Boolean).sort().join(', '); };
// How far under the cards' foot the quarry's lower end is, at the most, in units: over every width.
const lowest = Math.max(...Array.from({ length: (3840 - 1100) / 4 + 1 }, (_, i) => { const L = laid(1100 + 4 * i); return L.toFoot / L.unit - ENDS.short; }));
const reach = WIDTHS.map((wide) => { const t = trialAt(wide, 0.5625); return `${wide}: ${t.inner > t.cardsAt ? (t.inner > t.barAt ? 'to the bar' : 'to the cards\' line') : 'short of the cards\' line'}`; }).join('; ');
check(`THE RULE: from 1100 px wide up the quarry's stone ends on no straight line, unless the bar stands before that line. In a window ${WIDTHS.join(', ')} px wide and ${SHAPES.join(', ')} of that tall, with motion and with reduced motion, from the word down to the cards' foot, whatever the bar's height and the cards', every side of a box of the quarry is the page's edge, the eased lower end, the stone's own outline, the bar's rim, or the line the stone stands back to from the cards, where it is eased into the ground; no side of a box is a card's rim; and the quarry's lower end is at the cards' foot or over it, so no stone stands under the cards (${trials.length} trials; how far in the stone comes over the cards in a window 16 by 9, ${reach}; the lower end is ${(-lowest).toFixed(1)} units or more over the cards' foot)`,
  trials.length === WIDTHS.length * SHAPES.length * 2 * BAR_TALL.length * CARD_TALL.length && !straight.length && WIDTHS[0] === 1100 && lowest <= 0 && trials.every((t) => t.under <= 0.5) && trials.every((t) => t.ends.length >= 3 && t.L.unit > 0 && t.barAt >= t.cardsAt && t.inner <= t.wide / 2 - t.L.gap / 2)
    && trials.some((t) => t.ends.some((e) => e.why === 'the stand-back' && e.across)) && trials.some((t) => t.ends.some((e) => e.why === 'the stand-back' && !e.across)) && trials.some((t) => t.ends.some((e) => e.why === 'the bar'))
    && trials.every((t) => t.boxes.every((p) => (p.id === 'e' ? p.from === t.rim && p.far <= t.aside : p.to <= t.rim))),
  [...new Set(straight)].slice(0, 6).join('; ') || (lowest > 0 ? `the quarry's lower end is as much as ${lowest.toFixed(1)} units under the cards' foot` : `the page is laid out another way than the check reads it; at 1728 the stone ends on: ${found(1728)}`));
// AT THE CARDS (ruled Dec 11). The stone stood a pixel from a card's rim, beside the cards and over the first
// row: "they're almost touching the cards themselves which kind of makes it busy". Now no box of the quarry
// stands within BACK.off units of the cards' own box: the four over the cards end on the rim, BACK.off over the
// cards' top, and the one beside them ends BACK.off short of the cards' line. Both are measured from the cards
// as they are laid ([data-shades], the grid Work's two rows stand in), so the bar over them can be any height:
// held here at the bar's three heights, which change nothing in how far the stone stands from the cards. A row
// with no card at a side (a category of two or three projects) is still the cards' own box: the stone stands as
// far from it. How far a box stands from the cards' box here: straight across where the two are level, straight
// down where one is over the other, and from corner to corner where they are neither.
const gapTo = (t, p) => Math.hypot(Math.max(0, t.cardsLeft - p.far), Math.max(0, t.cards[0] - p.to, p.from - t.cards[1]));
const nearest = (t, which = () => true) => Math.min(Infinity, ...t.boxes.filter(which).map((p) => gapTo(t, p)));
// Beside the cards: the boxes that are level with them.
const besideCards = (t) => nearest(t, (p) => p.to > t.cards[0] && p.from < t.cards[1]);
// At each width and height, with each height of the cards: how many distances the bar's three heights give. The
// cards' top is taken to a whole pixel, as the quarry's lines all are, so over the first row the bar's height
// can tell by a part of a pixel and no more.
const byBar = new Map();
for (const t of trials) { const key = `${t.wide} ${t.shape} ${t.calm} ${t.card}`; byBar.set(key, (byBar.get(key) ?? new Set()).add(`${besideCards(t).toFixed(3)} ${t.lines[3] - t.rim} ${t.cardsAt - t.aside}`)); }
const tooNear = trials.filter((t) => nearest(t) < t.back - 0.5 - 1e-9);
const atCards = (t) => `beside a card ${besideCards(t).toFixed(1)} px and over the first row ${(t.cards[0] - t.rim).toFixed(1)} px`;
const mine0 = { wide: 1728, screen: 1117, shape: 1117 / 1728, calm: false, ...drawnAt(1728, false, BAR_TALL[1], CARD_TALL[1]) }, big0 = trialAt(2560, 0.5625);
check(`AT THE CARDS: no box of the quarry stands within ${BACK.off} units of the cards' own box, over the first row or beside any row, in any trial: the boxes over the cards end on the rim, ${BACK.off} units over the cards' top, and the box beside them ends ${BACK.off} units short of the cards' line; it is measured from the cards as they are laid and from nothing over them, so the bar's height does not tell in it (in a window 1728 by 1117 the stone stands ${atCards(mine0)}, where it stood 1.8 and 0.1; in one 2560 by 1440 ${atCards(big0)}, where it stood 1.0 and 0; the least in any trial is ${Math.min(...trials.map((t) => nearest(t) / t.L.unit)).toFixed(1)} units)`,
  BACK.off === 100 && !tooNear.length && trials.every((t) => t.back === Math.round(BACK.off * t.L.unit) && t.rim === Math.max(t.lines[0], Math.min(t.lines[3] - t.back, t.lines[4])) && t.aside === t.cardsAt - t.back)
    && [...byBar.values()].every((set) => set.size === 1) && byBar.size === trials.length / BAR_TALL.length && trials.every((t) => Math.abs(t.cards[0] - t.rim - t.back) <= 0.5 + 1e-9)
    && trials.some((t) => t.boxes.some((p) => p.id === 'e')) && mine0.boxes.some((p) => p.id === 'e' && p.far === mine0.aside) && big0.boxes.some((p) => p.id === 'e' && p.far === big0.aside)
    && /const CARDS = '\[data-shades\]';/.test(part) && count(part, 'CARDS') === 2
    && says('const back = snap(BACK.off * unit), soft = snap(BACK.ease * unit);')
    && says('const rim = parts[parts.length - 1].from, aside = under(cards[side] - 1) - back;') && count(part, 'bar.tall') === 1 && count(part, 'bar.top') === 2,
  tooNear.slice(0, 4).map((t) => `at ${t.wide} by ${t.screen}${t.calm ? ' with reduced motion' : ''} a box stands ${nearest(t).toFixed(1)} px from the cards and the stone is to stand back ${t.back}`).join('; ') || `BACK.off is ${BACK.off}; or the bar's height tells in the distance (${[...byBar.values()].filter((set) => set.size !== 1).length} windows); or Walls.tsx measures it another way`);
// Where the stone stands back it ends on no line (BACK.ease). Over the rim a band lies in every box that reaches
// down into the rim's last BACK.ease units: the ground's own colour by the quarry's own steps, clear at its upper
// end and whole at the rim, where those boxes end. Down the inner side of the box beside the cards the same steps
// lie across that box's last BACK.ease units, in the moving picture itself, for they run all the way down it.
// And the box at the page's edge ends on the rim from the cards' line out, and goes on under the rim as the box
// beside the cards short of the line the stone stands back to: there the band goes round the corner where that
// line meets the rim, on a quarter circle about that point. So the stone is eased by how far it is from the
// ground that is kept clear, whichever way that lies. A band has nothing to read in and is shown only near the
// window, as the lower end's is (CLOSE, held further down).
const banded = trials.flatMap((t) => t.boxes.filter((p) => p.id !== 'e').map((p) => ({ t, p, band: p.to > Math.max(p.from, t.rim - t.soft) ? t.rim - t.soft - p.from : null })));
check(`where the stone stands back from the cards it ends on no line: over the rim a band of the ground's own colour lies in every box that reaches into the rim's last ${BACK.ease} units, clear at its upper end and whole at the rim by the quarry's ${ENDS.ease.length} steps; in the box at the page's edge it goes round the cards' upper outer corner, on a quarter circle about the point where the rim meets the line the stone stands back to beside the cards; and down the inner side of the box beside the cards the same steps lie in the moving picture itself (${banded.filter((b) => b.band !== null).length} bands in ${trials.length} trials)`,
  BACK.ease === 100 && trials.every((t) => t.soft === Math.round(BACK.ease * t.L.unit) && t.soft > 0)
    && banded.every(({ t, p, band }) => (band === null ? p.to <= t.rim - t.soft : p.to > t.rim - t.soft && (p.to < t.rim || band + t.soft === p.to - p.from)))
    && banded.some(({ t, p, band }) => band !== null && p.to < t.rim) && trials.every((t) => t.boxes.some((p) => p.id === 'c' && p.to === t.rim))
    && says("const over = id !== 'e' && to > Math.max(from, rim - soft) ? rim - soft - from : null;")
    && says("const brim = (side: SideName, at: number, wide: number, soft: number) => (at <= 0 ? BANDS.rim : [")
    && says("`radial-gradient(circle ${soft}px at ${side === 'left' ? '100%' : '0%'} 100%, ${steps()}) ${side} ${at - soft}px top 0 / ${soft}px 100% no-repeat`,")
    && says("...(wide > at ? [`${end('top')} ${side} ${at}px top 0 / ${wide - at}px 100% no-repeat`] : []),")
    && says("end('top', BACK.dim),\n].join(', '));") && count(part, 'brim(') === 1
    && says('{b.rim !== null && <span className={styles.band} data-end="rim" style={{ top: b.rim, height: plan.soft, background: brim(side, b.edge, b.wide, plan.soft) }} />}')
    && says("{b.id === 'e' && b.edge - plan.soft < b.wide && <span className={styles.eased} data-end=\"side\" style={{ top: 0, bottom: 0, [side]: b.edge - plan.soft, width: plan.soft, background: BANDS[side] }} />}")
    && says('rim: over, edge: aside - near, sunk,')
    && ruled('.eased', ['position: absolute;']) && count(built, 'className={styles.eased}') === 3 && count(built, 'data-end="rim"') === 1 && count(built, 'data-end="side"') === 1
    && built.indexOf('className={styles.moved}') < built.indexOf('data-end="side"') && built.indexOf('data-end="side"') < built.indexOf('data-end="rim"') && built.indexOf('data-end="rim"') < built.indexOf('data-end="foot"'),
  `BACK.ease is ${BACK.ease}; or a box that reaches into the rim's last units has no band, or one that does not has one (${banded.filter(({ t, p, band }) => (band === null) !== (p.to <= t.rim - t.soft)).length} boxes); or Walls.tsx lays the band, the corner or the side another way`);
// What is left of the stone from the rim down is dimmed (BACK.dim): that much of the ground's own colour lies over
// all of the moving picture in the box beside the cards, in that picture itself: over the stone and its lit
// copy, torches with them, and under the eases, so where the stone is eased out the ground is whole and its
// own. No picture is made part clear to dim it. It was, in the first build of Dec 11 (opacity on that box's
// picture), and in that build's own stills the browser drew the ground a level off wherever the picture was
// part clear: 6 3 2 beside the page's 7 4 3, down all of the box's inner side, which is a straight line. So
// every opacity in the sheet is none or the light's hold, and no rule of the sheet names one box. No other box
// is dimmed. Over the rim the band's second gradient eases the same dimming in, from clear to BACK.dim of the
// ground at the rim, in every box that holds the band: so the stone at the page's edge goes dim by degrees and
// is as dim at the rim as it is under it. The stream's own drawing lies over the quarry (held above) and
// nothing here touches it.
const clears = [...rules.matchAll(/(?:^|[\s;{])opacity:\s*([^;]+);/g)].map((m) => m[1]);
check(`from the rim down what is left of the stone is dimmed: ${Math.round(BACK.dim * 100)} in 100 of the ground's own colour lies over all of the moving picture in the box beside the cards, in that picture itself, over the stone and its lit copy and under the eases; no picture is made part clear to dim it, and no other box is dimmed; over the rim the band eases the same dimming in from clear, so the stone goes dim by degrees and is as dim at the rim as under it`,
  BACK.dim === 0.45 && ENDS.ease[0] === 1 && count(rules, '--dim') === 0 && count(part, '--dim') === 0 && count(rules, 'data-box') === 0 && !/opacity:\s*calc\(/.test(rules)
    && clears.length === 4 && clears.every((much) => much === '0' || much === 'var(--hold)') && !/\bopacity:/.test(built)
    && count(part, 'BACK.dim') === 3 && says("dim: ground(BACK.dim) };") && count(part, 'BANDS.dim') === 1
    && says("{b.id === 'e' && <span className={styles.eased} data-end=\"dim\" style={{ inset: 0, background: BANDS.dim }} />}") && count(built, 'data-end="dim"') === 1
    && built.indexOf('className={styles.lit} data-lit=""') < built.indexOf('data-end="dim"') && built.indexOf('data-end="dim"') < built.indexOf('data-end="last"') && built.indexOf('data-end="last"') < built.indexOf('data-end="side"')
    && says("rim: `${end('top')}, ${end('top', BACK.dim)}`, dim:") && says("end('top', BACK.dim),\n].join(', '));")
    && says('<div key={`${side}-${b.id}`} className={styles.box} data-side={side} data-box={b.id}'),
  `BACK.dim is ${BACK.dim}; or the dim is not the ground's colour in the moving picture of the box beside the cards, under its eases; or a picture is made part clear (the sheet's opacities: ${clears.join(' | ')}; --dim ${count(rules, '--dim') + count(part, '--dim')} times); or the band over the rim does not ease the same dimming in`);
// The quarry's own unit (OWN). The page's unit grows more slowly than the window, so a quarry laid by it holds
// less of a wide window than the picture of Work at rest has it hold, and begins far under the window's top
// where the page rests. In a window over OWN.wide px wide the quarry is laid by a unit of its own: the window's
// width over OWN.wide, as far as the cut's pixels allow, and never less than the page's. The window's height is
// not in it (held by the next rule).
// The frame is put up from its foot, which stays at the window's foot where the page rests. The quarry's upper
// end is not put up with it: it stays by the word, where the page's unit has it (held further down). With
// reduced motion it is the page's unit in every window, and the quarry stands at the word (held further down).
// The unit is read at every px of width from 1100 to 3840; the places, in the trials above.
const EVERY = Array.from({ length: WIDTHS[WIDTHS.length - 1] - WIDTHS[0] + 1 }, (_, i) => WIDTHS[0] + i), FRAME = PICTURE.foot * PICTURE.unit;
const owns = EVERY.map((wide) => { const unit = laid(wide).unit; return { wide, unit, own: ownAt(unit, wide, false) }; });
const grown = owns.filter((o) => o.own > o.unit), firstGrown = Math.min(...grown.map((o) => o.wide)), lastGrown = Math.max(...grown.map((o) => o.wide));
// How far under the window's top the frame's own line has a trial's quarry where the page rests (with reduced
// motion: where it stands, at the word).
const begins = (t) => (t.calm ? t.q0 : t.deep) - (t.frameFoot - t.screen);
const big = trialAt(2560, 0.5625), mac = trialAt(1728, 0.65), bigCalm = trialAt(2560, 0.5625, true);
check(`in a wide window the quarry has a unit of its own, so it holds the window as the picture of Work at rest has it: the page's unit up to ${OWN.wide} px wide and with reduced motion; over that the window's width over ${OWN.wide}, so it holds the share of the width it holds at ${OWN.wide}; never more than ${OWN.most}, at which the full cut is drawn at ${(OWN.most * QUARRY.unit).toFixed(1)} of its pixels; never less than the page's. The frame is put up from its foot, and the quarry's upper end stays by the word (read at ${EVERY.length} widths: it is over the page's unit from ${firstGrown} to ${lastGrown} px wide; at 2560 by 1440 it is ${big.own.toFixed(4)} px and the page's is ${big.L.unit.toFixed(4)}: the quarry is ${big.inner} px wide, ${((100 * big.inner) / 2560).toFixed(1)} in 100 of the window, ${((100 * mac.inner) / 1728).toFixed(1)} at 1728, and the frame's own line has it ${Math.round(begins(big))} px under the window's top where the page rests; with reduced motion it is ${bigCalm.inner} px wide and stands at the word, ${Math.round(begins(bigCalm))} px under the window's top there)`,
  OWN.wide === 1728 && OWN.most >= 1 && OWN.most * QUARRY.unit <= 1.2 + 1e-9
    && says('const own = calm ? unit : Math.max(unit, Math.min(box.width / OWN.wide, OWN.most));')
    && says('const kq = QUARRY.unit * own, kf = PICTURE.unit * own, rise = (PICTURE.foot - QUARRY.top) * (kf - k);')
    && says('const deep = snap(row(QUARRY.top) - rise);') && says('const tall = snap(QUARRY.tall * kq), line = snap(word.top - ENDS.over * unit),') && (part.match(/\bown\b/g) ?? []).length === 3 && (part.match(/\brise\b/g) ?? []).length === 2
    && owns.every((o) => o.wide > OWN.wide || o.own === o.unit) && firstGrown === OWN.wide + 1
    && owns.every((o) => o.own >= o.unit && o.own <= Math.max(o.unit, OWN.most))
    && owns.every((o) => o.wide <= OWN.wide || o.own === Math.max(o.unit, Math.min(o.wide / OWN.wide, OWN.most)))
    && trials.every((t) => (t.calm ? t.own === t.L.unit && t.rise === 0 && t.q0 === t.lines[0] : Math.abs(t.deep + PICTURE.foot * t.kf - t.frameFoot) <= 0.5 + 1e-6))
    && trials.every((t) => t.lines[0] === trialAt(t.wide, t.shape, true).lines[0])
    && Math.abs(big.inner / 2560 - mac.inner / 1728) <= 1 / 1728 && begins(big) >= 0 && begins(big) <= 0.02 * big.screen && bigCalm.inner < big.inner && begins(bigCalm) > begins(big),
  `the unit is over the page's from ${firstGrown} to ${lastGrown} px wide; at 2560 by 1440 the quarry is ${big.inner} px wide and the frame's own line has it ${begins(big).toFixed(1)} px under the window's top (own ${big.own.toFixed(4)}, the page's ${big.L.unit.toFixed(4)}); at 1728 it is ${mac.inner} px wide; or Walls.tsx lays it another way`);
// The window's height (ruled Dec 10). It is not in the quarry's unit: a window of any height holds the share of
// its width that its width gives it. Before, the unit was held to the window's height over the frame's, so that
// the frame's first row was never over the window's top where the page rests. That held only in a window a
// little lower than the frame (at 2560 px wide, from 1422 down to 1189 px tall), where it made the quarry
// smaller and laid it again whenever the window's height changed, and in no lower one: there the page's unit put
// the first row over the window's top as it always had. Now the frame's foot is at the window's foot where the
// page rests and what a window cannot hold of the frame is over its top. In a window lower than the frame the
// first row is over the window's top by the frame's height less the window's: the towers run out of the
// window's top, as they do in the picture of Work at rest. In a taller window the first row is under the
// window's top by as much. Held in a window of each shape at each of the nine widths and in the window it was
// ruled for: 2560 by 1290, the page of a browser on a screen 2560 by 1440.
// Since Dec 11 that is a line the quarry is not on: the frame's own (DEEP), which says where the quarry leaves
// the word, where it has brought the first row down to the quarry's upper end (held further down). Before that
// the quarry stands whole at the word, after it it goes at its own pace (PACE), and with reduced motion it
// stands at the word in every window. So this is held with motion, of the frame's line.
const HIS = { wide: 2560, screen: 1290 };
const his = { ...HIS, shape: HIS.screen / HIS.wide, calm: false, ...drawnAt(HIS.wide, false, BAR_TALL[1], CARD_TALL[1]) };
// How far the frame, from the quarry's first row to its foot, is taller than the window.
const taller = (t) => (PICTURE.foot - QUARRY.top) * t.kf - t.screen;
const moving = trials.filter((t) => !t.calm), lows = moving.filter((t) => taller(t) > 0), talls = moving.filter((t) => taller(t) <= 0);
// At each width, how many units, widths and places against the frame's foot the windows of all shapes have.
const kinds = WIDTHS.map((wide) => new Set(moving.filter((t) => t.wide === wide).map((t) => `${t.own} ${t.inner} ${t.deep - t.frameFoot}`)).size);
check(`the window's height is not in the quarry's unit: at each of the nine widths a window of every shape, from ${NARROW} to ${TALL} of its width tall, has one unit and holds one share of its width. The frame's own line has the frame's foot at the window's foot where the page rests, so in a window lower than the frame it has the frame's first row over the window's top by the frame's height less the window's and the towers run out of the window's top, and in a taller one it has it under the window's top by as much (${lows.length} trials in lower windows, ${talls.length} in taller; in a window ${HIS.wide} by ${HIS.screen} the unit is ${his.own.toFixed(4)} px as at 2560 by 1440, the quarry is ${his.inner} px wide, ${((100 * his.inner) / HIS.wide).toFixed(1)} in 100 of the window as at 1728; that line has its first row ${Math.round(-begins(his))} px over the window's top)`,
  says('const own = calm ? unit : Math.max(unit, Math.min(box.width / OWN.wide, OWN.most));') && says('const box = host.getBoundingClientRect(), dense = devicePixelRatio || 1, screen = pageHeight();')
    && says('const page0 = box.top + scrollY, rest = Math.round(row(PICTURE.foot) + page0 - screen);')
    && kinds.every((kind) => kind === 1) && new Set(moving.map((t) => t.shape)).size === SHAPES.length && SHAPES[0] === NARROW && SHAPES[SHAPES.length - 1] === TALL
    && [...moving, his].every((t) => Math.abs(begins(t) + taller(t)) <= 0.5 + 1e-6) && moving.length === trials.length / 2
    && lows.length > 0 && talls.length > 0 && lows.every((t) => begins(t) < 0) && talls.every((t) => begins(t) >= -0.5 - 1e-6)
    && his.own === big.own && his.inner === big.inner && Math.abs(his.inner / HIS.wide - mac.inner / 1728) <= 1 / 1728
    && taller(his) > 0 && begins(his) < 0,
  `at ${WIDTHS.filter((_, i) => kinds[i] !== 1).join(', ') || 'no width'} the windows of all shapes have more than one unit, width or place; ${[...moving, his].filter((t) => Math.abs(begins(t) + taller(t)) > 0.5 + 1e-6).length} trials have the first row elsewhere than the frame's height less the window's over the window's top; in a window ${HIS.wide} by ${HIS.screen} the unit is ${his.own.toFixed(4)} px (${big.own.toFixed(4)} at 2560 by 1440), the first row ${begins(his).toFixed(1)} px under the window's top; or Walls.tsx lays it another way`);
// Where the quarry begins (ruled Dec 10). It stood from 160 units over Work's top, and in the fall under the first
// screen its stone filled the window's lower third beside the planet's own debris: it took from that fall. Now it
// begins at Work's own word: its upper end is ENDS.over units over the word's top in every window, by the page's
// unit, and is not put up with the quarry's first row in a wide window. No box of the quarry is over that end,
// so nothing of it is seen over it.
// The hung pieces come back into the fall over it (src/config/hung.ts), and scripts/check-hung.mjs holds every
// step of their pass over the upper end, by how far under Work's top that end is at the least, in the hung
// pieces' own units (RUINS there): read here on Work's own sheet at every px of width from 1100 to 3840.
const hungSheet = read('src/components/Hung.module.css'), ruins = Number(read('scripts/check-hung.mjs').match(/\nconst RUINS = (\d+);/)?.[1] ?? NaN);
// The upper end under Work's top in a window `wide` px across, in the hung pieces' units.
const endUnder = (wide) => { const L = laid(wide); return (L.over - ENDS.over * L.unit) / (Math.min(wide, 2400) / 1460); };
const highest = Math.min(...EVERY.map(endUnder));
const mine = mine0;
check(`the quarry begins at Work's own word: its upper end is ${ENDS.over} units over the word's top in every window, by the page's unit, and no box of it is over that end; none of it is seen in the fall under the first screen (the end is ${Math.floor(highest)} of the hung pieces' units or more under Work's top at every width)`,
  ENDS.over === 100 && says('const tall = snap(QUARRY.tall * kq), line = snap(word.top - ENDS.over * unit),') && says('const lines = [line, snap(bar.top),')
    && trials.every((t) => t.lines[0] === Math.round(-ENDS.over * t.L.unit) && t.lines[0] > -t.L.over && t.lines[0] < t.lines[1] && t.boxes.every((b) => b.from >= t.lines[0]) && t.boxes.some((b) => b.from === t.lines[0]))
    && hungSheet.includes('--u: calc(min(100vw, 2400px) / 1460);') && Number.isFinite(ruins) && highest >= ruins,
  `ENDS.over is ${ENDS.over}; the end is ${highest.toFixed(1)} of the hung pieces' units under Work's top at the least and scripts/check-hung.mjs has ${ruins}; or Walls.tsx puts it elsewhere`);
// How the quarry comes in (ruled Dec 11). The frame has a line of its own: where the frame has the quarry at
// the picture's own moment, and going by at DEEP from there both ways. By that line alone the quarry's first rows
// are over its upper end while the word comes up, and the box cut them there: thinned, it read as a picture cut
// on a level line. So the quarry stands whole, its first row on its upper end, and comes up into the window
// with the word at the page's pace; and from where the frame's line has brought the first row down to the end it
// goes at its own pace (PACE), on the line of that pace that meets the end there. At every scroll its first row
// is at the lower of the two, never over the end: no row of the towers is ever cut, and nothing is thinned. The
// change of pace is rounded, from TURN units of scroll before the two meet to as many after, by the square of
// the way gone, so the quarry's pace goes evenly from the page's to its own and it leaves the rounding on its
// own line.
// ONE WAY ONLY (ruled Dec 11, later). Until then the quarry went on at the frame's own pace, 0.22: against the
// cards it went 780 px in 1000 px of scroll. It now goes at 0.75, and it does not go by the frame's pace on the
// way there: from the page's pace its own comes down to PACE and stays, so it is never slower than PACE and
// never gains pace again, at any scroll from a screen before its upper end comes into the window to a screen
// after its lower end has gone out. Where it leaves the word is where it left it (the frame's line says so).
// Held by Walls.tsx's own sums, as written, on the page as Work's sheet lays it out, in every trial above and in
// his own windows: what a trial's quarry does, come(t); what each of its pieces is given, pieces(t, side); and
// where the stylesheet's sum and the listener's then have the piece, at every STEP px of scroll while its box
// is in the window: all the way to the end of the rounding, and from there on within the piece's own pass. A
// place in a trial is measured from the top of Work's word, and so is the scroll.
const come = (t) => {
  const slow = 1 - PACE, line = t.lines[0], rest = Math.round(t.frameFoot - t.screen), topAt = (s) => t.q0 + slow * (s - rest);
  const meet = rest + (line - t.q0) / slow, turn = TURN * t.L.unit;
  const endAt = (s) => { const u = s - meet + turn; return t.calm || u <= 0 ? line : u >= 2 * turn ? topAt(s) : line + (slow * u * u) / (4 * turn); };
  return { slow, line, rest, topAt, meet, turn, endAt };
};
const pieces = (t, side) => {
  const c = come(t), { tall, q0, screen, calm } = t, lag = Math.round((PACE - 1) * 1000) / 1000;
  return t.boxes.map(({ id, from, to, near, far }) => {
    const step = INNER.bare.find((s) => Math.min(QUARRY.wide, (t.inner - near) / t.kq) <= s.cols);
    const bare = step ? Math.min(tall, Math.floor(step.rows[side] * t.kq)) : 0;
    const first = Math.min(tall, Math.max(bare, Math.floor(from - c.endAt(from))));
    const low = Math.max(first, Math.min(tall, Math.ceil(to - c.endAt(to - screen))));
    const rows = low - first;
    const out = Math.min(to, Math.max(c.line + low, (q0 + low - c.slow * c.rest) / PACE), c.rest + (to - q0 - first) / c.slow);
    const at = Math.round(Math.min(Math.max(calm ? q0 + first : from + (out - from - rows) / 2, from), Math.max(from, to - rows))), off = Math.round(q0 + first - at), stay = Math.round(c.line + first - at);
    const begin = at - (1 + REACH) * screen, whole = rows + (1 + 2 * REACH) * screen;
    const fine = (s) => Math.round(((s - begin) / whole) * 100000000) / 1000000;
    const ride = calm || begin >= c.meet - c.turn ? null : fine(c.meet - c.turn);
    const reg = Math.round((Math.round(-lag * (at + rows / 2 - c.rest - screen / 2) * 1000) / 1000 + off) * 1000) / 1000;
    const gain = Math.round((1 + rows / (2 * (0.5 + REACH) * screen)) * 100000) / 100000;
    // Between which scrolls it is shown: the shares of its pass Walls.tsx writes as --from and --till, as scrolls.
    const share = (s) => Math.round(Math.min(1, Math.max(0, (s - begin) / whole)) * 10000) / 100;
    const seen = begin + (share(from - (1 + SIGHT) * screen) * whole) / 100, gone = begin + (share(Math.min(to + SIGHT * screen, c.rest + (to - q0 - first) / c.slow)) * whole) / 100;
    // The picture's own last rows, where the piece holds any of them (with motion).
    const sunk = !calm && first + rows > tall - t.low0 ? tall - t.low0 - first : null;
    return { id, side, from, to, wide: far - near, first, low, rows, at, off, stay, begin, whole, seen, gone, ride, meet: fine(c.meet + c.turn), lag, reg, gain, bare, sunk };
  });
};
// The curve the sheet rounds the change of pace by: cubic-bezier(x1, y1, x2, y2) at `x` of the way.
const bezier = (x1, y1, x2, y2) => (x) => {
  const of = (a, b, u) => 3 * a * u * (1 - u) * (1 - u) + 3 * b * u * u * (1 - u) + u * u * u;
  let lo = 0, hi = 1;
  for (let i = 0; i < 50; i++) { const u = (lo + hi) / 2; if (of(x1, x2, u) < x) lo = u; else hi = u; }
  return of(y1, y2, (lo + hi) / 2);
};
const CURVE = [0.3333, 0, 0.6667, 0.3333], curve = bezier(...CURVE);
const quarryTimeline = `var(--pass-${Math.round(REACH * 100)}, view(block -${Math.round(REACH * 100)}%))`;
// Where the stylesheet has a piece when the window's upper end is at `s`: its pass, and over that, for a piece
// that rides, where it stays up to --ride of the pass and the rounding from there to --meet.
const tiedAt = (t, c, p, s) => {
  const k = (s - p.begin) / p.whole, own = p.reg + p.lag * (p.rows / 2 + (0.5 + REACH) * t.screen) * (1 - 2 * Math.min(1, Math.max(0, k)));
  if (p.ride === null || 100 * k >= p.meet) return own;
  return 100 * k < p.ride ? p.stay : p.stay + (Math.round(c.slow * c.turn * 1000) / 1000) * curve((100 * k - p.ride) / (p.meet - p.ride));
};
// Where the listener's sum has it (passing.ts writes --pass to a tenth of a pixel; the sheet takes the lowest of
// five lines).
const heardAt = (t, c, p, s) => {
  const k = Math.min(1, Math.max(0, (s + t.screen * (1 + REACH) - p.at) / (t.screen * (1 + 2 * REACH) + p.rows)));
  const own = (Math.round(p.lag * t.screen * (0.5 + REACH) * (1 - 2 * k) * 10) / 10) * p.gain + p.reg;
  if (p.ride === null) return own;
  const ahead = own - p.stay, turn = Math.round(c.slow * c.turn * 1000) / 1000;
  return p.stay + Math.max(0, ahead / 4 + (turn * 3) / 16, ahead / 2 + turn / 4, (ahead * 3) / 4 + (turn * 3) / 16, ahead);
};
const STEP = 7;
// Every trial with motion, and his own windows; each read at both sides.
const comes = [...moving, his, mine].map((t) => {
  const c = come(t), found = { t, c, over: 0, late: 0, early: 0, jolt: 0, gains: 0, under: 0, tied: 0, heard: 0, kept: 0, rides: 0, alone: 0, lost: 0, unseen: 0, far: 0, cut: 0 };
  // The quarry's first row against its upper end and against its own pace's line, and how much its pace changes
  // from one px of scroll to the next, from a screen before the end comes into the window to a screen after the
  // quarry's lower end has gone out at the window's top. `pace` is how far the page carries the quarry along in
  // one px of scroll: none while it goes with the page, and `slow`, all but its own pace, from the rounding on.
  // gains: the most it ever falls from one px to the next, which is the quarry gaining pace again. under: the
  // most it is over `slow`, which is the quarry going by more slowly than its own pace.
  let last = null;
  for (let s = Math.min(c.line, c.meet) - 2 * t.screen; s <= Math.max(c.line, c.meet + c.turn, t.lines[4]) + t.screen; s += 1) {
    const y = c.endAt(s), pace = y - c.endAt(s - 1);
    found.over = Math.max(found.over, c.line - y, c.topAt(s) - y);
    if (s <= c.meet - c.turn) found.early = Math.max(found.early, Math.abs(y - c.line));
    if (s >= c.meet + c.turn) found.late = Math.max(found.late, Math.abs(y - c.topAt(s)));
    if (last !== null) { found.jolt = Math.max(found.jolt, Math.abs(pace - last)); found.gains = Math.max(found.gains, last - pace); }
    found.under = Math.max(found.under, pace - c.slow, -pace);
    last = pace;
  }
  for (const side of SIDES) for (const p of pieces(t, side)) {
    if (p.ride === null) found.alone += 1; else found.rides += 1;
    // A piece that does not ride is not in the window until the rounding is over.
    if (p.ride === null && p.from - t.screen < c.meet + c.turn && p.rows > 0) found.lost += 1;
    if (p.ride !== null && !(p.ride > 0 && p.meet > p.ride && p.meet <= 100)) found.lost += 1;
    for (let s = p.from - t.screen; s <= p.to; s += STEP) {
      // What the box shows there: the rows of the picture that are in the box and in the window, if any hold
      // stone. While it shows any the piece has to be shown (--from, --till, which lie within its pass) and
      // marked as near (passing.ts marks a piece while its own box, as its box cuts it, is within a share of
      // the screen of the window: far, how far off it is at the most while it has something to show).
      const y = c.endAt(s), upper = Math.max(p.from, s), lower = Math.min(p.to, s + t.screen);
      if (lower > upper && Math.max(p.bare, upper - y) < Math.min(t.tall, lower - y) - 1e-6) {
        if (s < p.seen - 1 || s > p.gone + 1) found.unseen += 1;
        found.far = Math.max(found.far, Math.max(0, p.at - (s + t.screen), s - Math.min(p.at + p.rows, p.to)) / t.screen);
        // The picture's own last row stands in the box, over the box's foot: a piece that shows it eases it.
        if (y + t.tall < lower - 1e-6 && p.sunk === null) found.cut += 1;
      }
      // Once the rounding is over a piece is where its pass has it, as it was before Dec 11, and is shown only
      // within its pass (--from, --till): what is read here from there on is the pass.
      if (s > c.meet + c.turn && (s < p.begin || s > p.begin + p.whole)) continue;
      const is = c.endAt(s) + p.first - p.at;
      found.tied = Math.max(found.tied, Math.abs(tiedAt(t, c, p, s) - is));
      found.heard = Math.max(found.heard, Math.abs(heardAt(t, c, p, s) - is));
      // What the box shows of the picture there is among the rows the piece holds.
      const top = Math.max(p.from, s), foot = Math.min(p.to, s + t.screen);
      if (foot > top) found.kept = Math.max(found.kept, Math.max(p.bare, top - c.endAt(s)) < p.first - 1e-6 ? 1 : 0, Math.min(t.tall, foot - c.endAt(s)) > p.low + 1e-6 ? 1 : 0);
    }
  }
  return found;
});
const worstOf = (key) => comes.reduce((m, f) => (f[key] > m[key] ? f : m), comes[0]);
const saidAt = (f) => `${f.t.wide} by ${f.t.screen}`;
// Where the two lines meet, against the scroll at which the upper end is at the window's top: px after it.
const after = (t) => { const c = come(t); return c.meet - c.line; };
const wideOne = { wide: 3840, screen: 2160, shape: 0.5625, calm: false, ...drawnAt(3840, false, BAR_TALL[1], CARD_TALL[1]) };
const near64 = Math.max(...comes.map((f) => (f.c.slow * f.c.turn) / 64));
// Where the frame's own line has the first row on the upper end: where the quarry left the word at 0.22. The
// quarry's own line is laid through that scroll, on whole pixels, so the two are within half a pixel of the
// page over `slow` of each other.
const left = (f) => Math.abs(f.c.meet - (f.c.rest + (f.c.line - f.t.deep) / (1 - FRAME_PACE)));
check(`the quarry comes up with the word and then slows to its own pace, one way only: it stands whole, its first row on its upper end, and goes with the page until the frame's own line has brought that row down to the end, and from there it goes at its own pace, ${PACE} of the page's, and never at the frame's ${FRAME_PACE}; at every scroll its first row is at the lower of the two, so no row of it is ever over the end and no box cuts the towers; the change of pace is rounded from ${TURN} units of scroll before the two meet to ${TURN} after, and the pace changes by no more than a ${Math.round(1 / worstOf('jolt').jolt)}th of the page's from one px of scroll to the next; from a screen before its upper end comes into the window to a screen after its lower end has gone out it never goes by more slowly than its own pace and never gains pace again (${comes.length} windows, read at every px of scroll; it leaves the word where it left it, to within ${Math.max(...comes.map(left)).toFixed(1)} px of scroll: in a window 1728 by 1117 the two meet ${after(mine).toFixed(1)} px of scroll after the end has gone out at the window's top, in one 2560 by 1440 ${after(big).toFixed(1)} px after, in one ${HIS.wide} by ${HIS.screen} ${after(his).toFixed(1)} px after, and in one 3840 by 2160 ${(-after(wideOne)).toFixed(1)} px before)`,
  TURN > 0 && TURN <= 60 && says('const meet = rest + (line - q0) / slow, turn = TURN * unit;')
    && FRAME_PACE === 0.22 && count(part, 'DEEP') === 2 && says('const slow = 1 - PACE, q0 = calm ? line : snap(line - (slow * (line - deep)) / (1 - DEEP)), topAt = (s: number) => q0 + slow * (s - rest);')
    && comes.every((f) => f.gains <= 1e-9 && f.under <= 1e-9 && left(f) <= 0.5 / f.c.slow + 1e-6)
    && says('const endAt = (s: number) => { const u = s - meet + turn; return calm || u <= 0 ? line : u >= 2 * turn ? topAt(s) : line + (slow * u * u) / (4 * turn); };')
    && says('const first = Math.min(tall, Math.max(bare, under(from - endAt(page0 + from))));') && says('const low = Math.max(first, Math.min(tall, above(to - endAt(page0 + to - screen))));')
    && count(part, 'topAt(') === 1 && count(part, 'endAt(') === 2
    && comes.length === moving.length + 2 && comes.every((f) => f.over <= 1e-9 && f.early <= 1e-9 && f.late <= 1e-9 && f.jolt <= f.c.slow / (2 * f.c.turn) + 1e-9 && f.kept === 0)
    && Math.abs(mine.L.unit - 1) < 0.001 && after(mine) > 0 && after(wideOne) < 0,
  `in a window ${saidAt(worstOf('over'))} a row of the quarry is ${worstOf('over').over.toFixed(2)} px over its upper end or over its own pace's line; or before the rounding it is ${worstOf('early').early.toFixed(2)} px off the end (${saidAt(worstOf('early'))}), or after it ${worstOf('late').late.toFixed(2)} px off its own line (${saidAt(worstOf('late'))}); or its pace changes by ${worstOf('jolt').jolt.toFixed(4)} of the page's in one px (${saidAt(worstOf('jolt'))}); or it gains pace again (${comes.filter((f) => f.gains > 1e-9).length} windows) or goes by more slowly than its own pace (${comes.filter((f) => f.under > 1e-9).length} windows); or it leaves the word ${Math.max(...comes.map(left)).toFixed(1)} px of scroll from where it left it; or a box shows a row its piece does not hold (${comes.filter((f) => f.kept).length} windows); or Walls.tsx has another sum`);
const ridden = comes.reduce((n, f) => n + f.rides, 0), alone = comes.reduce((n, f) => n + f.alone, 0);
check(`the stylesheet has every piece where that puts it: a piece marked data-ride stays where the quarry's first row is on its upper end up to --ride of its pass, comes away from there to --meet by the square of the way gone, as far as --turn, and from there its pass alone moves it, which is as it was; a piece whose pass begins after the rounding does is not marked and is not in the window until the rounding is over (${ridden} pieces that ride and ${alone} that do not, each read every ${STEP} px of scroll while its box is in the window: the most a piece is off, ${worstOf('tied').tied.toFixed(3)} px, in a window ${saidAt(worstOf('tied'))})`,
  ruled('.walls[data-arrived] [data-near][data-ride] > .moved', [`animation: quarry-pass linear both, quarry-seen linear none, quarry-stay linear backwards, quarry-turn cubic-bezier(${CURVE.join(', ')}) none;`, `animation-timeline: ${Array(4).fill(quarryTimeline).join(', ')};`, 'animation-range: cover 0% cover 100%, cover var(--from, 0%) cover var(--till, 100%), cover 0% cover var(--ride), cover var(--ride) cover var(--meet);'], '    ')
    && /@keyframes quarry-stay \{\s*from,\s*to \{\s*translate: 0 var\(--stay\);\s*\}\s*\}/.test(rules) && /@keyframes quarry-turn \{\s*from \{\s*translate: 0 var\(--stay\);\s*\}\s*to \{\s*translate: 0 calc\(var\(--stay\) \+ var\(--turn\)\);\s*\}\s*\}/.test(rules)
    && count(rules, 'quarry-stay') === 2 && count(rules, 'quarry-turn') === 2 && count(rules, 'transform') === 0 && count(rules, '[data-ride]') === 2
    && Array.from({ length: 101 }, (_, i) => i / 100).every((x) => Math.abs(curve(x) - x * x) < 0.0005)
    && says('const fine = (s: number) => Math.round(((s - begin) / whole) * 100000000) / 1000000;') && says('const ride = calm || begin >= meet - turn ? null : fine(meet - turn);')
    && says('const at = snap(Math.min(Math.max(calm ? q0 + first : from + (out - from - rows) / 2, from), Math.max(from, to - rows))), off = snap(q0 + first - at), stay = snap(line + first - at);')
    && says("data-ride={b.ride === null ? undefined : ''}") && count(built, 'data-ride') === 1 && count(built, "'--stay'") === 1
    && ridden > 0 && comes.every((f) => f.lost === 0 && f.tied <= 0.02),
  `${comes.filter((f) => f.lost).length} windows have a piece that does not ride and is in the window before the rounding is over, or one whose shares are out of order; the most a piece is off is ${worstOf('tied').tied.toFixed(3)} px, in a window ${saidAt(worstOf('tied'))}; or the sheet moves a piece another way`);
// The picture's own foot (ruled Dec 11). At 0.22 the quarry's last row stood under its lower end in every
// window, and the end's band lay on the stone. At 0.75 the quarry goes by nearly with the page, and its picture
// is 1344 units tall: in most windows its own last row comes up over the lower end, with bare ground between the
// two. So the picture's last ENDS.foot units are eased into the ground in the moving picture itself, by the
// steps the lower end is eased by, in every piece that holds any of them: the picture ends on no line, wherever
// its foot stands. footOver: how far over the quarry's lower end the picture's own foot stands as that end
// comes up into the window; from there on the page carries the quarry down toward the end, so that is the most
// it stands over it while the end is in the window.
const footOver = (t) => { const c = come(t); return t.lines[4] - (c.endAt(t.lines[4] - t.screen) + t.tall); };
const bigMid = moving.find((t) => t.wide === 2560 && t.shape === 0.5625 && t.bar === BAR_TALL[1] && t.card === CARD_TALL[1]);
const ownFeet = moving.map((t) => ({ t, over: footOver(t) })), highFoot = ownFeet.reduce((m, f) => (f.over / f.t.L.unit > m.over / m.t.L.unit ? f : m), ownFeet[0]);
check(`the picture's own foot is no line: its last ${ENDS.foot} units are eased into the ground in the moving picture itself, by the lower end's own steps, in every piece that holds any of them, and no box ever shows the picture's last row in a piece that does not (as the quarry's lower end comes up into the window the picture's own foot stands ${Math.round(footOver(mine))} px over it in a window 1728 by 1117, and ${Math.round(footOver(bigMid))} px in one 2560 by 1440, with the bar and the cards at their middle sizes; it stands over it in ${ownFeet.filter((f) => f.over > 0).length} of ${ownFeet.length} windows, by ${Math.round(highFoot.over / highFoot.t.L.unit)} units at the most, in one ${highFoot.t.wide} px wide with the tallest cards)`,
  says('const sunk = !calm && first + rows > tall - low0 ? tall - low0 - first : null;')
    && says('{b.sunk !== null && <span className={styles.eased} data-end="last" style={{ top: b.sunk, left: 0, right: 0, height: plan.under, background: BANDS.foot }} />}')
    && count(built, 'data-end="last"') === 1 && built.indexOf('className={styles.moved}') < built.indexOf('data-end="last"') && built.indexOf('data-end="last"') < built.indexOf('data-end="rim"')
    && comes.every((f) => f.cut === 0) && footOver(mine) > 0
    && SIDES.every((side) => pieces(mine, side).some((p) => p.id === 'e' && p.sunk !== null && p.sunk + mine.low0 === p.rows)),
  `${comes.filter((f) => f.cut).length} windows have a box that shows the picture's last row in a piece that does not ease it; or in a window 1728 by 1117 the picture's foot is not over the lower end (${Math.round(footOver(mine))} px); or Walls.tsx eases it another way`);
// Work's own sheet lays nothing by the quarry (ruled Dec 11). It laid a shade in the gap between the two rows of
// cards, where the stone stood a pixel from the cards with no card before it. The stone now stands BACK.off
// units away from the cards down both rows, and the quarry's own boxes ease it into the ground there (AT THE
// CARDS, above): so the shade is taken out, and with it the one rule of Work's sheet that knew the quarry. What
// the quarry needs of Work is where its word, its bar and its cards are, which it measures (Walls.tsx).
check("Work's own sheet lays nothing by the quarry: the shade it laid in the gap between the two rows of cards is gone, no rule of it names the quarry's block, and nothing in it is given a level of its own or cut by a mask",
  count(work, "[data-hung='walls']") === 0 && count(work, 'data-hung') === 0 && count(work, 'z-index') === 0 && !/mask|--reach|--past/.test(work) && !/\.row \+ \.row::(before|after)/.test(work)
    && /\n\.row \{\s*position: relative;\s*\}/.test(work) && said(laidBy('.grid'), 'gap') !== '' && says('under(cards[side] - 1)')
    && /className=\{styles\.walls\} data-hung="walls" data-arrived=\{arrived \? '' : undefined\}/.test(built),
  `Work's sheet names the quarry's block ${count(work, 'data-hung')} times, gives a level ${count(work, 'z-index')} times, or still lays a shade in the gap`);
check('nothing stands at Work\'s sides that is not the quarry\'s stone: no loose block is built or named, and every hung piece that hangs from Work\'s top rests over the quarry\'s upper end (scripts/check-hung.mjs holds its pass)',
  !('BLOCKS' in W) && !/block/i.test(part.replace(/view\(block|animation-timeline/g, '')) && !/\.block\b/.test(rules) && WIDE.every((p) => p.at !== 'work' || p.y < highest) && !/LAYERS|config\/hung/.test(part),
  `a block is still named in Walls.tsx or its sheet, or ${WIDE.filter((p) => p.at === 'work' && p.y >= highest).map((p) => p.id).join(' ') || 'no piece'} rests under the quarry's upper end`);
// The pace (ruled Dec 11). At 0.22 the quarry went 780 px against the cards in 1000 px of scroll, and the eye
// went to the stone behind the cards. It now goes at 0.75: 250 px in 1000, within what the room behind Skills
// shows at rest, whose far wall goes 150 and whose abyss 350 (src/config/room.ts takes its paces from the hung
// pieces' layers). By Work it is still the deepest thing in sight: every hung piece that hangs from Work's top
// is a far one or nearer, and goes by faster than the quarry (no deep piece hangs there: src/config/hung.ts).
const roomPlan = read('src/config/room.ts'), byWork = WIDE.filter((p) => p.at === 'work'), slowest = Math.min(...byWork.map((p) => LAYERS[p.layer].pace));
const travel = (pace) => Math.round((1 - pace) * 1000);
check(`the quarry goes by at ${PACE} of the page's pace once it has come up with the word: against the cards it goes ${travel(PACE)} px in 1000 px of scroll, where it went ${travel(FRAME_PACE)}; that is within the paces of the room behind Skills, whose far wall goes ${travel(LAYERS.far.pace)} and whose abyss ${travel(LAYERS.deep.pace)}; and by Work it is still the deepest thing in sight: each of the ${byWork.length} hung pieces that hang from Work's top goes by faster, the slowest at ${slowest}`,
  PACE === 0.75 && LAYERS.deep.pace <= PACE && PACE <= LAYERS.far.pace && /abyss: \{[^}]*pace: LAYERS\.deep\.pace/.test(roomPlan) && /far: \{[^}]*pace: LAYERS\.far\.pace/.test(roomPlan)
    && byWork.length > 0 && byWork.every((p) => p.layer !== 'deep' && LAYERS[p.layer].pace > PACE)
    && says('const slow = 1 - PACE, q0 = calm ? line : snap(line - (slow * (line - deep)) / (1 - DEEP)), topAt = (s: number) => q0 + slow * (s - rest);')
    && says('const moved = pass(PACE - 1, at, rows);'),
  `PACE is ${PACE}; the room's far wall goes by at ${LAYERS.far.pace} and its abyss at ${LAYERS.deep.pace}; the slowest hung piece by Work goes at ${slowest} (${byWork.filter((p) => LAYERS[p.layer].pace <= PACE).map((p) => p.id).join(' ') || 'none'} at the quarry's pace or under it); or Walls.tsx moves it by another`);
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
// On a screen of the gates (src/config/gates.ts) the two Sun stones at Work's head sit in the quarry's own pier, front on:
// src/components/Places.tsx builds those two seats from the same plan, and it is the only other part that may.
const named = under('src').filter((file) => /media\/walls|from '[^']*config\/walls'/.test(read(file)) && file !== PLAN), SEATS = 'src/components/Places.tsx';
check("its pictures are named in one place and built by two parts, the quarry and the gates' two seats: nothing else can ask for one, no sheet draws one, and none is fetched ahead",
  named.join() === [SEATS, PART].join() && DIR === '/media/walls' && !/url\(/.test(rules) && !/preload|fetchpriority|loading="eager"/i.test(part) && !/preload|fetchpriority|loading="eager"/i.test(read(SEATS))
    && !/^import /m.test(read(PLAN)), named.join(', ') || 'no part builds them');

// ---- the pictures
// A picture's own width and height are in its head: an AVIF's in its first `ispe`, a WebP's in its VP8X.
const sizeOf = (file) => {
  const b = readFileSync(file), avif = file.endsWith('.avif'), at = b.indexOf(avif ? 'ispe' : 'VP8X');
  return at < 0 ? [0, 0] : avif ? [b.readUInt32BE(at + 8), b.readUInt32BE(at + 12)] : [1 + b.readUIntLE(at + 12, 3), 1 + b.readUIntLE(at + 15, 3)];
};
// At each side the quarry and its lit copy; the pier and its lit copy, which serve both sides. The pier has two
// pairs of them (src/config/front.ts): the plain pair, and the front pair, which is the plain one toned. Both
// pairs are in public, and a window is sent one of them.
// Each in two cuts: `full` at the cut's own pixels and `slim` at 5/8 of them.
const SLIM = 0.625;
const QUARRIES = SIDES.flatMap((side) => [`quarry-${side}`, `quarry-${side}-lit`]);
const PIER_NAMES = [PAIRS.plain, PAIRS.front].flatMap((pair) => [pair.dim, pair.lit]);
const PICS = [...QUARRIES.map((name) => ({ name, w: QUARRY.wide, h: QUARRY.tall })), ...PIER_NAMES.map((name) => ({ name, w: PIER.wide, h: PIER.tall }))];
const KINDS = ['avif', 'webp'], NAMES = CUTS.map((c) => c.name);
const pixels = (cut, p) => (cut === 'full' ? [p.w, p.h] : [Math.round(p.w * SLIM), Math.round(p.h * SLIM)]);
const file = (p, cut, kind) => path.join(root, 'public', DIR, `${p.name}-${cut}.${kind}`);
const wanted = NAMES.flatMap((cut) => PICS.flatMap((p) => KINDS.map((kind) => `${p.name}-${cut}.${kind}`)));
const there = existsSync(path.join(root, 'public', DIR)) ? readdirSync(path.join(root, 'public', DIR)) : [];
const all = wanted.every((name) => there.includes(name));
check(`every cut of every picture is in public as an AVIF with a WebP beside it, and nothing else is there: ${PICS.length} pictures in ${NAMES.length} cuts`, all && there.length === wanted.length && NAMES.join() === 'full,slim' && PICS.length === 8 && new Set(PICS.map((p) => p.name)).size === 8 && wanted.length === 32,
  `missing: ${wanted.filter((name) => !there.includes(name)).join(' ') || 'none'}; not named: ${there.filter((name) => !wanted.includes(name)).join(' ') || 'none'}`);
const sized = !all ? ['a picture is missing'] : NAMES.flatMap((cut) => PICS.flatMap((p) => KINDS.flatMap((kind) => {
  const [w, h] = sizeOf(file(p, cut, kind)), [cw, ch] = pixels(cut, p);
  return w === cw && h === ch ? [] : [`${p.name}-${cut}.${kind} is ${w} by ${h} and the plan says ${cw} by ${ch}`];
})));
check('each picture has its cut\'s own pixels, and the page gives each its place by the same numbers',
  !sized.length && PICS.every((p) => p.w % 8 === 0 && p.h % 8 === 0)
    && says("const QUARRIES = { left: picture('quarry-left', QUARRY.wide, QUARRY.tall, QUARRY.unit), right: picture('quarry-right', QUARRY.wide, QUARRY.tall, QUARRY.unit) };")
    && says("const LIT = { left: picture('quarry-left-lit', QUARRY.wide, QUARRY.tall, QUARRY.unit), right: picture('quarry-right-lit', QUARRY.wide, QUARRY.tall, QUARRY.unit) };")
    && says("const PIERS = { dim: picture(PAIR.dim, PIER.wide, PIER.tall, PICTURE.unit), lit: picture(PAIR.lit, PIER.wide, PIER.tall, PICTURE.unit) };")
    && says('width="${Math.round(across * unit)}" height="${Math.round(down * unit)}"'),
  sized.join(', ') || 'a size is not a whole number of units, or the page names a picture another way');
// What a window is sent for the quarry: the quarry's four pictures and one pair of the pier's, in one cut, as
// one kind. A window under 1440 px wide at scale 1 takes the slim cut; a wider window or a dense screen the full
// one. Both only after the first scroll. Held for the pair FRONT picks and for the other pair alike, so FRONT
// can be turned either way and no window is sent more than it may be.
const CAPS = { slim: 200000, full: 300000 };
const WAYS = [['the front pair', PAIRS.front], ['the plain pair', PAIRS.plain]];
const sentOf = (pair) => PICS.filter((p) => !PIER_NAMES.includes(p.name) || p.name === pair.dim || p.name === pair.lit);
const weight = (cut, kind, pair) => sentOf(pair).reduce((sum, p) => sum + statSync(file(p, cut, kind)).size, 0);
const heavy = !all ? ['a picture is missing'] : WAYS.flatMap(([way, pair]) => NAMES.flatMap((cut) => KINDS.flatMap((kind) => (weight(cut, kind, pair) <= CAPS[cut] ? [] : [`with ${way} ${cut} ${kind} ${weight(cut, kind, pair)} B`]))));
const sent = (pair) => (!all ? 'a picture is missing' : [...NAMES].reverse().map((cut) => `${cut} ${KINDS.map((kind) => `${weight(cut, kind, pair)} B as ${kind.toUpperCase()}`).join(' and ')}`).join('; '));
check(`a window is sent no more than ${CAPS.slim.toLocaleString('en-US')} bytes for the slim cut and no more than ${CAPS.full.toLocaleString('en-US')} for the full one, as either kind: ${sentOf(PAIR).length} pictures, the quarry's four on both sides and one pair of the pier's. With ${WAYS.map(([way, pair]) => `${way}${pair === PAIR ? ', which is the one the page names' : ''}: ${sent(pair)}`).join('. With ')}`,
  !heavy.length && WAYS.every(([, pair]) => sentOf(pair).length === 6), heavy.join(', ') || 'a window is not sent six pictures');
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
const feet = !seen ? [] : Object.keys(pics).filter((name) => PIER_NAMES.includes(pics[name].pic)).map((name) => {
  const { data, w, h } = pics[name], a = Math.floor(w / 4), b = Math.ceil((3 * w) / 4);
  const solid = (y) => { let sum = 0; for (let x = a; x < b; x++) sum += data[(y * w + x) * 4 + 3]; return sum / (b - a) / 255; };
  let step = 0;
  for (let y = Math.floor((2 * h) / 3); y < h - 1; y++) step = Math.max(step, Math.abs(solid(y + 1) - solid(y)));
  return { name, last: Math.max(solid(h - 1), solid(h - 2), solid(h - 3)), body: solid(Math.floor((2 * h) / 3)), step };
});
check(`the pier ends on no line: in every cut, dim and lit, of the plain pair and of the front pair, as AVIF and as WebP, its last rows are clear, it is solid at two thirds of its height, and from there down no row is more than a twelfth more or less solid than the row over it (the largest step: ${Math.max(0, ...feet.map((f) => f.step)).toFixed(3)})`,
  feet.length === 16 && feet.every((f) => f.last < 0.01 && f.body > 0.98 && f.step <= 1 / 12),
  feet.filter((f) => !(f.last < 0.01 && f.body > 0.98 && f.step <= 1 / 12)).map((f) => `${f.name}: its last rows are ${f.last.toFixed(2)} solid, it is ${f.body.toFixed(2)} solid at two thirds, its largest step is ${f.step.toFixed(3)}`).join('; ') || 'a picture is missing');

// The pier's two pairs. The front pair is the plain pair toned (TONE in src/config/front.ts; scripts/piers.mjs
// makes it), and a window is sent one pair and never both: the page names a picture of the pier by PAIR alone,
// which is the front pair while FRONT is over 0 and the plain pair at 0. With FRONT at 0 nothing of the plain
// pair has changed: its eight files are the ones every rule above reads.
const frontPlan = read('src/config/front.ts').replace(/^\s*\/\/.*$/gm, '');
check(`a window is sent one pair of the pier's two pictures and never the other: the page names a picture of the pier by PAIR alone, which is the front pair while FRONT is over 0 and the plain pair at 0 (FRONT is ${FRONT}: ${PAIR.dim} and ${PAIR.lit}); no name is in both pairs; and the plan of it reads nothing`,
  FRONT >= 0 && PAIR === (FRONT > 0 ? PAIRS.front : PAIRS.plain) && new Set(PIER_NAMES).size === 4 && PIER_NAMES.every((name) => /^pier(-[a-z]+)*$/.test(name))
    && frontPlan.includes('export const PAIR = FRONT > 0 ? PAIRS.front : PAIRS.plain;') && !/^import /m.test(frontPlan)
    && says("import { PAIR } from '../config/front';") && count(part, 'PAIR') === 3 && count(part, 'picture(') === 6 && !/['"`]pier(-[a-z]+)*['"`]/.test(part),
  `FRONT is ${FRONT} and the page would name ${PAIR.dim} and ${PAIR.lit}; or the page names a picture of the pier by itself, or by more than PAIR`);
// Held by the files. Each plain file is toned again here, by the script's own sum, and the front file of the
// same cut and kind is read against that as both lie on the page: each colour by how solid its pixel is. A front
// file is packed once more than the plain one, so it is not the toned pixels to the last value: a colour is
// within NEAR.far levels of them on average, the whole picture's light within NEAR.light of theirs (a tone with
// other numbers moves the light of a picture; packing it does not), and a pixel within NEAR.clear of as clear
// as the plain one's. Over the tone's first row a front file is the plain one, as near: the top course is left
// as it is cut. From the tone's second row down it has between DEEP[0] and DEEP[1] of the plain one's light: it
// is the darker of the two, and not a black block. And no front file is heavier than the plain file it is made
// of, so the front pair costs a window no more than the plain one.
const NEAR = { far: 4, light: 0.5, clear: 0.5 }, DEEP = [0.5, 0.85];
const toneOf = !seen ? [] : NAMES.flatMap((cut) => KINDS.flatMap((kind) => ['dim', 'lit'].map((copy) => {
  const name = `${PAIRS.front[copy]}-${cut}.${kind}`, was = pics[`${PAIRS.plain[copy]}-${cut}.${kind}`], now = pics[name];
  const over = statSync(file({ name: PAIRS.front[copy] }, cut, kind)).size - statSync(file({ name: PAIRS.plain[copy] }, cut, kind)).size;
  if (was.w !== now.w || was.h !== now.h) return { name, far: Infinity, light: Infinity, clear: Infinity, top: Infinity, deep: 0, over };
  const want = toned(was.data, was.w, was.h, TONE, PIER.tall, ENDS.ease), px = was.w * was.h;
  let far = 0, lightWant = 0, lightNow = 0, clear = 0, top = 0, tops = 0, under = 0, underWas = 0;
  for (let y = 0; y < was.h; y++) {
    const row = ((y + 0.5) * PIER.tall) / was.h;
    for (let x = 0; x < was.w; x++) {
      const i = (y * was.w + x) * 4, a = was.data[i + 3] / 255, b = now.data[i + 3] / 255;
      for (let c = 0; c < 3; c++) far += Math.abs(want[i + c] * a - now.data[i + c] * b);
      lightWant += light(want[i], want[i + 1], want[i + 2]) * a;
      lightNow += light(now.data[i], now.data[i + 1], now.data[i + 2]) * b;
      clear += Math.abs(was.data[i + 3] - now.data[i + 3]);
      if (row <= TONE.top[0]) { for (let c = 0; c < 3; c++) top += Math.abs(was.data[i + c] * a - now.data[i + c] * b); tops += 3; }
      if (row >= TONE.top[1]) { underWas += light(was.data[i], was.data[i + 1], was.data[i + 2]) * a; under += light(now.data[i], now.data[i + 1], now.data[i + 2]) * b; }
    }
  }
  return { name, far: far / (px * 3), light: Math.abs(lightNow - lightWant) / px, clear: clear / px, top: tops ? top / tops : Infinity, deep: underWas ? under / underWas : 0, over };
})));
const tonedSo = (f) => f.far <= NEAR.far && f.light <= NEAR.light && f.clear <= NEAR.clear && f.top <= NEAR.far && f.deep >= DEEP[0] && f.deep <= DEEP[1] && f.over <= 0;
const furthest = (key) => toneOf.reduce((m, f) => (f[key] > m[key] ? f : m), toneOf[0] ?? { name: 'no picture', far: 0, light: 0, clear: 0, top: 0, deep: 0, over: 0 });
check(`the pier's front pair is its plain pair toned, and nothing else: in every cut, the stone and its lit copy, as AVIF and as WebP, the front file lies within ${NEAR.far} levels of 255 on average of the plain file of its own cut and kind toned again (the furthest: ${furthest('far').far.toFixed(2)}, in ${furthest('far').name}), the whole picture's light within ${NEAR.light} of a level (${furthest('light').light.toFixed(2)}, in ${furthest('light').name}), and a pixel within ${NEAR.clear} of 255 of as clear on average (${furthest('clear').clear.toFixed(2)}, in ${furthest('clear').name}); over row ${TONE.top[0]} of ${PIER.tall}, its top course, it is the plain file as near (${furthest('top').top.toFixed(2)}, in ${furthest('top').name}); from row ${TONE.top[1]} down it has ${Math.min(...toneOf.map((f) => f.deep), 1).toFixed(2)} to ${Math.max(...toneOf.map((f) => f.deep), 0).toFixed(2)} of the plain file's light; and no front file is heavier than the plain file it is made of (the nearest is ${Math.max(...toneOf.map((f) => f.over), -Infinity) <= 0 ? `${-Math.max(...toneOf.map((f) => f.over))} bytes lighter` : `${Math.max(...toneOf.map((f) => f.over))} bytes heavier`})`,
  toneOf.length === 8 && toneOf.every(tonedSo) && TONE.pivot > 0 && TONE.pivot <= 255 && TONE.power >= 1 && TONE.top[0] >= 0 && TONE.top[0] < TONE.top[1] && TONE.top[1] < PIER.tall / 4 && TONE.hue.every((h) => h >= 1 && h <= 1.5),
  toneOf.filter((f) => !tonedSo(f)).map((f) => `${f.name}: ${f.far.toFixed(2)} levels from the plain file toned, its light ${f.light.toFixed(2)} off, ${f.clear.toFixed(2)} more or less clear, ${f.top.toFixed(2)} from the plain file over the tone, ${f.deep.toFixed(2)} of its light under it, ${f.over} bytes heavier`).join('; ') || 'a picture is missing, or the tone\'s numbers are out of their bounds. The pair is made again by: node scripts/piers.mjs');
// The pier's foot goes clear, and a torch of the ruins stands behind it for part of the way. So the tone lies on
// a pixel by how solid it is (TONE.solid): the script's own sum is asked of two pixels of one colour under the
// tone's rows, one solid and one half clear. The half clear one may fall half as far as the solid one at the most.
const two = toned(Buffer.from([120, 80, 40, 255, 120, 80, 40, 128]), 2, 1, { ...TONE, top: [-2, -1] }, 1, ENDS.ease);
const fall = (i) => light(120, 80, 40) - light(two[i], two[i + 1], two[i + 2]);
check(`what stands behind the pier's foot is seen through it as it was: the tone lies on a pixel by how solid it is, to the power ${TONE.solid}; of two pixels of one colour the solid one goes down ${fall(0).toFixed(1)} levels of light and the half clear one ${fall(4).toFixed(1)}; and how clear each is is left as it was`,
  TONE.solid >= 1 && TONE.solid <= 4 && fall(0) > 4 && fall(4) >= 0 && fall(4) <= fall(0) / 2 && two[3] === 255 && two[7] === 128,
  `the solid pixel goes down ${fall(0).toFixed(1)} levels and the half clear one ${fall(4).toFixed(1)}, which is more than half as far; or TONE.solid (${TONE.solid}) is not between 1 and 4`);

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
  ruled('.walls[data-arrived] [data-near] > .moved', ['animation: quarry-pass linear both, quarry-seen linear none;', `animation-timeline: ${Array(2).fill(quarryTimeline).join(', ')};`, 'animation-range: cover 0% cover 100%, cover var(--from, 0%) cover var(--till, 100%);'], '    ')
    && new RegExp(`@keyframes quarry-pass \\{\\s*from \\{\\s*translate: 0 calc\\(var\\(--lag\\) \\* \\(50% \\+ ${vh / 100} \\* var\\(--page-h, 100vh\\)\\) \\+ var\\(--reg\\)\\);\\s*\\}\\s*to \\{\\s*translate: 0 calc\\(var\\(--lag\\) \\* \\(-50% - ${vh / 100} \\* var\\(--page-h, 100vh\\)\\) \\+ var\\(--reg\\)\\);\\s*\\}\\s*\\}`).test(rules)
    && /@supports \(animation-timeline: view\(block -20%\)\) \{\s*@media not \(prefers-reduced-motion: reduce\) \{/.test(rules)
    && says('reg: Math.round(-lag * (page0 + from + size / 2 - rest - screen / 2) * 1000) / 1000,') && says('gain: Math.round((1 + size / (2 * (0.5 + REACH) * screen)) * 100000) / 100000,')
    && says('up && !calm && root.current ? follow(root.current, { reach: REACH, mark: true }) : undefined') && count(part, 'follow(') === 1 && REACH >= 0.5,
  'the sheet has another reach than REACH, or the pass is not put where the picture has the pieces');
check('a piece is hidden, and not moved, until it is marked as near the window; and a box keeps no more of the quarry\'s picture than it can ever show, cut to itself: the rows that can come into it as the page scrolls (with reduced motion the rows in it where the quarry stands), and none over the row from which its columns hold stone',
  ruled('.moved', ['position: absolute;', 'inset: 0;', 'visibility: hidden;']) && ruled('.piece > .moved', ['overflow: clip;']) && ruled('.piece', ['position: absolute;', 'left: 0;', 'right: 0;'])
    && says('const step = INNER.bare.find((s) => Math.min(QUARRY.wide, (inner - near) / kq) <= s.cols);') && says('const bare = step ? Math.min(tall, under(step.rows[side] * kq)) : 0;')
    && says('const first = Math.min(tall, Math.max(bare, under(from - endAt(page0 + from))));')
    && says('const low = Math.max(first, Math.min(tall, above(to - endAt(page0 + to - screen))));') && says('const rows = low - first;')
    && comes.every((f) => f.kept === 0) && [...rules.matchAll(/visibility: visible;/g)].length === 4 && !/\.moved \{[^}]*visibility: visible/.test(rule('.moved')),
  'a piece is shown or moved without the mark, or a box holds the whole picture');
check(`a part of the quarry is shown only while it has something to show: from when the box that cuts it is within ${SIGHT} of a screen of the window to when that box is out of sight or the first of its rows has gone under the box's foot; and a band, at the lower end or over the rim, is shown only while it is within ${CLOSE} of a screen of the window`,
  says('const seen = page0 + from - (1 + SIGHT) * screen, gone = Math.min(page0 + to + SIGHT * screen, rest + (to - q0 - first) / slow);')
    && says('const begin = page0 + at - (1 + REACH) * screen, whole = rows + (1 + 2 * REACH) * screen;')
    && ruled('.walls[data-arrived] .band', ['visibility: hidden;', 'animation: quarry-seen linear none;', `animation-timeline: view(block -${close}%);`, 'animation-range: cover 0% cover 100%;'], '    ')
    && /@keyframes quarry-seen \{\s*from,\s*to \{\s*visibility: visible;\s*\}\s*\}/.test(rules) && SIGHT > 0 && SIGHT <= REACH && CLOSE > 0 && CLOSE <= SIGHT
    && count(rules, 'animation-timeline') === 4 && count(rules, '@keyframes') === 4,
  'a part of the quarry is kept while it has nothing to show');
// And the other way round: a piece is shown, and marked, for as long as it has something to show. At 0.22 a
// piece was marked as near from more than two screens off (passing.ts: the slower the piece, the further). At
// 0.75 it is marked from half a screen off, by its own box, which goes with the page while the picture in it is
// carried along: so a piece's own box stands in the middle of the part of its box that is in the window while
// the piece has anything to show (Walls.tsx, `at`). Held at every STEP px of scroll in every window above: while
// a box shows any row of its piece that holds stone, the scroll is between the shares Walls.tsx writes as
// --from and --till, which lie within the pass; and the piece's own box, as its box cuts it, is no further from
// the window than MARK less LATE of a screen: LATE of a screen of scroll is left for the observer's answer, which
// comes a frame late (passing.ts plans a third for it).
const passing = read('src/components/passing.ts');
const lagNow = Math.round((PACE - 1) * 1000) / 1000, MARK = Math.ceil(((lagNow < 0 ? (-lagNow * 0.5) / (1 + lagNow) : 0) + 1 / 3) * 100) / 100, LATE = 0.28;
check(`a piece is shown and marked for as long as it has something to show: at every scroll at which a box shows a row of its piece that holds stone the scroll is between the piece's --from and --till, within its pass, and the piece's own box is within ${(MARK - LATE).toFixed(2)} of a screen of the window, where a piece of this pace is marked from ${MARK} of a screen off: ${LATE} of a screen of scroll or more is left for the observer's answer (${comes.length} windows, each piece read every ${STEP} px of scroll; the furthest a piece's own box is from the window while it shows is ${worstOf('far').far.toFixed(2)} of a screen, in a window ${saidAt(worstOf('far'))}; in one 1728 by 1117 it is ${comes[comes.length - 1].far.toFixed(2)})`,
  passing.includes('const SLACK = 1 / 3;') && passing.includes('const lead = (lag: number): number => (lag < 0 ? (-lag * 0.5) / (1 + lag) : 0);') && passing.includes('const within = (lag: number): number => Math.ceil((lead(lag) + SLACK) * 100);')
    && passing.includes('const far = within(p.lag), had = marked.get(far);') && passing.includes('const made = new IntersectionObserver(near, { rootMargin: `${far}% 0px` });')
    && MARK === 0.5 && comes[comes.length - 1].t === mine && comes.every((f) => f.unseen === 0 && f.far <= MARK - LATE + 1e-9)
    && says('const out = Math.min(to, Math.max(line + low, (q0 + low - slow * (rest - page0)) / PACE), rest - page0 + (to - q0 - first) / slow);')
    && says('const at = snap(Math.min(Math.max(calm ? q0 + first : from + (out - from - rows) / 2, from), Math.max(from, to - rows))), off = snap(q0 + first - at), stay = snap(line + first - at);'),
  `${comes.filter((f) => f.unseen).length} windows have a piece with something to show outside its --from and --till; the furthest a piece's own box is from the window while it shows is ${worstOf('far').far.toFixed(3)} of a screen (${saidAt(worstOf('far'))}) and a piece is marked from ${MARK} off; or passing.ts marks a piece another way; or Walls.tsx puts a piece's own box elsewhere`);
// What the pieces hold. A moving picture is kept by the browser at the size of what is moved: a piece's own box,
// its width by its rows. HELD: what the four boxes a side held between them before Dec 11: in a window 1728 by
// 1117 as measured on the built page, and in the two wider ones by that day's own sums on the page as this
// check lays it out, with the bar and the cards at their middle sizes. Up to 2560 px wide the five hold less:
// the box beside the cards is narrower than the one over them, and both are shorter. At 3840 the quarry's inner
// side is short of the cards' line, so the box beside the cards is nearly as wide as the one over them, and at
// 0.75 both hold the rows that cross the rim while it is in the window: there they hold more, by MORE at the most.
const HELD = { mine: 876137, big: 2214179, wide: 3901527 }, MORE = 1.13;
const holds = (t) => SIDES.flatMap((side) => pieces(t, side)).reduce((n, p) => n + p.wide * p.rows, 0), px = (n) => n.toLocaleString('en-US');
check(`the pieces of a window 1728 by 1117 px hold ${px(holds(mine))} px between them, no more than the ${px(HELD.mine)} the four boxes a side held before Dec 11; in one 2560 by 1440 they hold ${px(holds(bigMid))}, where they held ${px(HELD.big)}; in one 3840 by 2160, where the box beside the cards is nearly as wide as the one over them and both hold the rows that cross the rim, ${px(holds(wideOne))}, where they held ${px(HELD.wide)}: no more than ${MORE} of that`,
  holds(mine) > 0 && holds(mine) <= HELD.mine && holds(bigMid) <= HELD.big && holds(wideOne) <= HELD.wide * MORE,
  `the pieces hold ${px(holds(mine))} px in a window 1728 by 1117 (${px(HELD.mine)} before), ${px(holds(bigMid))} in one 2560 by 1440 (${px(HELD.big)}), ${px(holds(wideOne))} in one 3840 by 2160 (${px(HELD.wide)})`);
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
  const t = drawnAt(wide, false, BAR_TALL[1], CARD_TALL[1]), a = t.boxes.find((p) => p.id === 'a');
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
// Where a listener moves the pieces it writes the pass's own sum, and the sheet has a piece that rides at the
// lowest of five lines: where it stays; where its pass has it; and three between, which touch the stylesheet's
// rounding at a quarter, a half and three quarters of its way. Five straight lines are not that curve: between
// two of them the piece is over the curve by a 64th of --turn at the most, which is under a pixel in every
// window. Held by the same sums at the same scrolls as the stylesheet's.
check(`where a listener moves them, only a marked piece is kept as a picture of its own, and the lower end's band is simply shown; a piece that rides is there at the lowest of five lines: where it stays, where its pass has it, and three between them that touch the stylesheet's rounding, so it is where the stylesheet has it to within a 64th of the rounding's own depth and the tenth of a pixel the listener writes to, and nothing is worked out for the quarry there either (the most a piece is off the rule, ${worstOf('heard').heard.toFixed(2)} px, in a window ${saidAt(worstOf('heard'))}; a 64th of the rounding is ${near64.toFixed(2)} px at the most)`,
  ruled('.walls[data-passing][data-arrived] [data-near] > .moved', ['--own: calc(var(--pass, 0px) * var(--gain, 1) + var(--reg));', 'animation: none;', 'visibility: visible;', 'translate: 0 var(--own);', 'will-change: translate;'])
    && ruled('.walls[data-passing][data-arrived] [data-near][data-ride] > .moved', ['--ahead: calc(var(--own) - var(--stay));', 'translate: 0 calc(var(--stay) + max(0px, var(--ahead) / 4 + var(--turn) * 3 / 16, var(--ahead) / 2 + var(--turn) / 4, var(--ahead) * 3 / 4 + var(--turn) * 3 / 16, var(--ahead)));'])
    && ruled('.walls[data-passing] .band', ['animation: none;', 'visibility: visible;']) && count(rules, 'data-passing') === 3 && count(rules, 'data-far') === 0 && count(rules, 'will-change') === 1
    && says('const stone = useRef({ x: 0, y: 0, unit: 1, n: 0 });')
    && says('if (a) stone.current = { x: a.left + a.width / 2 - box.left, y: a.top + a.height / 2 - box.top, unit, n: stone.current.n + 1 };')
    && !/dataset\.passing|dataset\.far|scripted/.test(part)
    && near64 < 1 && comes.every((f) => f.heard <= (f.c.slow * f.c.turn) / 64 + 0.1),
  `will-change is on a piece that is not marked, or the listener's sum is another: the most a piece is off the rule is ${worstOf('heard').heard.toFixed(2)} px, in a window ${saidAt(worstOf('heard'))}, and a 64th of the rounding is ${near64.toFixed(2)} px at the most`);
const writes = [...part.matchAll(/\.style\.(\w+)/g)].map((m) => m[1]);
check('nothing is laid over the quarry, nothing is worked out for it, and no rule asks the page what it holds: the sheet has no filter, no shadow, no blend, no mask and no :has(), at its upper end as anywhere; and all Walls.tsx writes on a picture is how clear a lit copy is and whether the browser is to keep it',
  !/filter|box-shadow|mix-blend|mask|clip-path|:has\(/.test(rules) && count(rules, '[data-thin]') === 0
    && !/\bfilter:|backdropFilter|boxShadow|mixBlendMode|\bmask|clipPath|data-thin/.test(part) && writes.length === 4 && writes.every((w) => w === 'opacity' || w === 'willChange'),
  `the sheet has a filter, a shadow, a blend, a mask or :has() (mask ${count(rules, 'mask')} times), or Walls.tsx writes: ${writes.join(' ')}`);
check('no part of the quarry takes the pointer or follows it', /\n\.walls \{[^}]*pointer-events: none;/.test(rules) && !/pointer|mouse|touch|hover/i.test(part) && !/:hover|cursor/.test(rules), 'the quarry takes or follows the pointer');

// ---- what the quarry is told of the stream
// The stream is the page's own and nothing here may change it. The home page's hub hands a part that looks on
// three answers of the stream's handle and no way to the handle itself: how far along its route the leading end
// is, how far along it a place on the page is, and how full the bowl hung on its way is. All three only read; the
// quarry asks the first two. The one thing a part may tell the stream is where that bowl hangs, or that there is
// none (scripts/check-crucible.mjs holds what the stream does with it).
const hub = read('src/whole/hub.ts'), streamOwn = read('src/stream/stream.ts'), wholeLab = read('src/components/lab/WholeLab.tsx');
const handed = hub.match(/export interface Told \{([^}]*)\}/)?.[1].split('\n').map((line) => line.trim()).filter(Boolean).join(' | ') ?? '';
check('the quarry is told where the stream is and nothing else: what the hub hands it has three answers, how far along its route the leading end is, how far along it a place is and how full the bowl on its way is, each only read from the stream, and the quarry asks the first two; it is one object that cannot be added to, with no way to the stream\'s handle',
  handed === 'head(): number; | nearest(x: number, y: number, from?: number): number; | level(): number;'
    && hub.includes('const told: Told = Object.freeze({ head: () => handle.head(), nearest: (x: number, y: number, from?: number) => handle.nearest(x, y, from), level: () => handle.level() });')
    && /export interface Whole extends Hub \{\s*told\(\): Told;\s*\/\/[^\n]*\n\s*hang\(bowl: Bowl \| null\): void;\s*\}/.test(hub) && hub.includes('    told: () => told,\n') && count(hub, 'Object.freeze(') === 1
    && streamOwn.includes('    head() { return sim && !still ? sim.head[0] : route?.branches[0].len ?? 0; },\n') && streamOwn.includes('    level() { return sim ? sim.level : 0; },\n')
    && /\n    nearest\(x, y, from = 0\) \{\s*const br = route\?\.branches\[0\];\s*if \(!br\) return 0;\s*let best = Infinity, s = from;\s*for \(let i = Math\.round\(from \/ br\.step\); i < br\.n; i\+\+\) \{ const d = Math\.hypot\(br\.x\[i\] - x, br\.y\[i\] - y\); if \(d < best\) \{ best = d; s = i \* br\.step; \} \}\s*return s;\s*\},/.test(streamOwn)
    && says("import type { Told } from '../whole/hub';") && !/from '[^']*stream/.test(part) && !/from '[^']*whole\/(?!hub')/.test(part) && count(part, 'told.') === 2
    && says('export function Walls({ page, told }: { page: () => HTMLElement | null; told: Told }) {') && wholeLab.includes('<Walls page={at} told={hub.told()} />') && count(wholeLab, 'hub.told()') === 1,
  `the quarry is handed: ${handed || 'nothing'}; or the answers do more than read, or the quarry reaches the stream another way`);
check('the quarry looks once a frame and no more: one sum, on the site\'s own clock, only while a box of it is in the window, with no loop of its own; it asks where its stone is along the route once a plan; it reads nothing of the window; and the one scroll listener is the gate that waits for the first scroll, and it is let go',
  says(`const look = () => {
      const s = stone.current;
      if (stale || s.n !== placing) { at = told.nearest(s.x, s.y); placing = s.n; stale = !(at > 0); first = true; }
      const short = runs && at > 0 ? (at - told.head()) / s.unit : LIGHT.far;
      const to = Math.round(LIGHT.steps * Math.min(1, Math.max(0, (LIGHT.far - short) / (LIGHT.far - LIGHT.lead))));
      if (to !== much) light(to, first);
      else if (kept && ++idle >= LIGHT.rest) keep(false);
      first = false;
    };`)
    && says(`const seen = new IntersectionObserver((all) => {
      for (const e of all) { if (e.isIntersecting) inside.add(e.target); else inside.delete(e.target); }
      if (inside.size && !off) { first = true; off = clock.onFrame(look, true); }
      else if (!inside.size && off) { off(); off = null; keep(false); }
    });
    for (const box of el.querySelectorAll('[data-box]')) seen.observe(box);`)
    && says(`let at = 0, placing = -1, stale = true, runs = host.dataset.stream === 'on';
    const planned = new MutationObserver(() => { runs = host.dataset.stream === 'on'; stale = true; });
    planned.observe(host, { attributes: true, attributeFilter: ['data-stream'] });`)
    && says("import { clock } from '../world/clock';") && count(part, 'onFrame(') === 1 && count(part, 'clock.') === 1 && !/requestAnimationFrame|setInterval|setTimeout|while \(|clock\.view/.test(part)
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
check("a strike is heard from the event Work's section sends for it, and from nothing else: one listener, taken off again; nothing here writes to the stream or sends it anything, and all that is written on the page is the quarry's own block's one mark, that all of its light is on, and its lit copies' own light",
  /const WORK = 'work';/.test(part) && /work = document\.getElementById\(WORK\)/.test(part) && count(part, "work.addEventListener('streamstrike', struck)") === 1 && count(part, "work.removeEventListener('streamstrike', struck)") === 1
    && count(part, 'addEventListener(') === 5 && !/dispatchEvent|setAttribute|toggleAttribute|CustomEvent\(/.test(part) && marks.length === 2 && marks.every((m) => m === 'el.light') && count(part, 'delete el.dataset.light') === 3 && count(part, 'delete ') === 3,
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
// The quarry stands at the word (ruled Dec 11): its first row on its upper end, by the page's unit, and it goes
// with the page, as it does with motion while the word comes up. Before, it stood where the frame has it at the
// picture's own moment, and what was over the upper end there was cut: the towers' upper 669 px in a window 1728
// px wide. Its lower end is the picture's own, or Work's where that comes first.
const calms = trials.filter((t) => t.calm), calmMine = { wide: 1728, screen: 1117, shape: 1117 / 1728, calm: true, ...drawnAt(1728, true, BAR_TALL[1], CARD_TALL[1]) }, calmBig = { wide: 2560, screen: 1440, shape: 0.5625, calm: true, ...drawnAt(2560, true, BAR_TALL[1], CARD_TALL[1]) };
// What a box shows with reduced motion: the rows that are in it where the quarry stands. A piece that is off
// those rows, or one that is given a ride, is counted.
const stood = [...calms, calmMine, calmBig].map((t) => SIDES.flatMap((side) => pieces(t, side)).filter((p) => p.ride !== null || p.at + p.off - p.first !== t.lines[0] || p.first > Math.max(p.bare, p.from - t.lines[0]) || p.low < Math.min(t.tall, p.to - t.lines[0])).length);
check(`with reduced motion nothing slides, nothing is watched for and nothing fades: the quarry is there at once when its pictures are read, standing at the word with its first row on its upper end and going with the page, every box showing the rows that are in it there, dim as it is at rest, and the piers lit from their first paint and never changing; its lower end is the picture's own, or Work's where that comes first (${calms.length} trials; in a window 1728 px wide with the bar and the cards at their middle sizes it ends ${calmMine.lines[4] - calmMine.lines[0]} px under its upper end, which is ${calmMine.lines[4] === calmMine.lines[0] + calmMine.tall ? "the picture's own end" : "Work's"}, and in one 2560 px wide ${calmBig.lines[4] - calmBig.lines[0]} px under it, which is ${calmBig.lines[4] === calmBig.lines[0] + calmBig.tall ? "the picture's own end" : "Work's"})`,
  /@media \(prefers-reduced-motion: reduce\) \{\s*\.walls \.moved \{\s*visibility: visible;\s*translate: 0 var\(--off, 0px\);\s*\}\s*\.walls \.box \.lit \{\s*opacity: 0;\s*\}\s*\.box,\s*\.pier \{\s*transition: none;\s*\}\s*\}/.test(rules)
    && /const CALM = '\(prefers-reduced-motion: reduce\)';/.test(part) && /less = matchMedia\(CALM\)/.test(part) && /setCalm\(less\.matches\)/.test(part) && /less\.addEventListener\('change', is\)/.test(part)
    && says('up && !calm && root.current ? follow(')
    && says(`if (!up || !el) return;
    if (calm) { el.dataset.light = 'on'; return () => { delete el.dataset.light; }; }
    if (!arrived || !host || !work) return;`)
    && says('q0 = calm ? line : snap(line - (slow * (line - deep)) / (1 - DEEP)),') && says('return calm || u <= 0 ? line :') && says('const ride = calm || begin >= meet - turn ? null : fine(meet - turn);')
    && says('const sunk = !calm && first + rows > tall - low0 ? tall - low0 - first : null;')
    && says('const at = snap(Math.min(Math.max(calm ? q0 + first : from + (out - from - rows) / 2, from), Math.max(from, to - rows))), off = snap(q0 + first - at), stay = snap(line + first - at);')
    && calms.length === trials.length / 2 && calms.every((t) => t.q0 === t.lines[0] && t.lines[4] === Math.round(Math.min(t.lines[4], t.lines[0] + t.tall)) && t.lines[4] <= t.lines[0] + t.tall) && stood.every((n) => n === 0)
    && calms.some((t) => t.lines[4] === t.lines[0] + t.tall) && calms.some((t) => t.lines[4] < t.lines[0] + t.tall),
  `reduced motion is not held: ${calms.filter((t) => t.q0 !== t.lines[0]).length} trials stand the quarry elsewhere than at the word, ${calms.filter((t) => t.lines[4] > t.lines[0] + t.tall).length} run it on under the picture's end, and ${stood.reduce((a, n) => a + n, 0)} pieces are off the rows their boxes show there`);

// ---- how it is joined to the page
const every = read('src/styles/every-page.ts');
check("the home page builds it after the back half of the hung pieces and the gates' painted places, straight before its sections, and the block carries the mark Hung.tsx counts the sections past",
  /<Hung page=\{at\} part="back" \/>\n(\s*\{\/\*[^\n]*\*\/\}\n)?\s*<Places page=\{at\} hub=\{hub\} \/>\n(\s*\{\/\*[^\n]*\*\/\}\n)?\s*<Walls page=\{at\} told=\{hub\.told\(\)\} \/>\n\s*<HeroLab hub=\{hub\} \/>/.test(wholeLab) && count(wholeLab, '<Walls ') === 1 && /className=\{styles\.walls\} data-hung="walls"/.test(part) && /aria-hidden="true"/.test(built) && /alt=""/.test(part),
  'WholeLab.tsx builds it elsewhere, or the block has lost its mark');
check("every page has its sheet: its line stands straight after the hung pieces' in src/styles/every-page.ts", every.includes("import '../components/Hung.module.css';\nimport '../components/Walls.module.css';\n"), 'the line is missing or stands elsewhere');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
