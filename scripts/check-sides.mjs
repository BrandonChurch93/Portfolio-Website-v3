// The field's stars beside the sky on a screen wider than 2400 px (src/hero/sky/sides.ts), held to the screens they
// are for. Whether they are painted, and how far out, is one rule that asks the page for three widths and nothing
// else (sideRoom in src/hero/sky/room.ts). On Dec 4 the rule still left wherever the board carried the mark
// data-fit, the board had come to carry that mark on every screen, and no star was painted on any: his monitors
// showed the small points again and nothing here turned red. This is where it does.
//
//   node scripts/check-sides.mjs
//
// Prints PASS or FAIL for each screen and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// room.ts is TypeScript, and not every Node the site builds on runs TypeScript as it stands. So the repository's
// own TypeScript first writes it out as a plain script, into a folder of the machine's own that is taken away
// again, and the check reads that (as scripts/check-way-on.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-sides-'));
let sideRoom;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/hero/sky/room.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  ({ sideRoom } = createRequire(path.join(plain, 'check.cjs'))('./room.js'));
} finally {
  rmSync(plain, { recursive: true, force: true });
}

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};

// Each screen as the page lays it out: the page's width, the board's and the sky's box's, in CSS pixels, and
// whether the screen is one the sky's box fades on (wider than 2400 px). Then what is wanted: null for no stars
// beside the sky, or how far they go out from the sky's side and how far the block goes out from the board's.
// The board is as wide as the sky's box wherever it is not held (HeroLab.module.css); the held widths are the
// stylesheet's own sums for those windows, and the two at 2560 px wide are as measured in the page.
const SCREENS = [
  ["his MacBook's screen, 1728 by 1117: no stars beside the sky", 1728, 1728, 1728, false, null],
  ['a screen 2400 px wide: no stars beside the sky', 2400, 2400, 2400, false, null],
  ['his monitor from his Mac at 1440p, 2560 by 1440: 80 px of stars on each side', 2560, 2400, 2400, true, { past: 80, out: 80 }],
  ['his monitor from his PC at 4K, 3840 by 2160: 720 px of stars on each side', 3840, 2400, 2400, true, { past: 720, out: 720 }],
  ['a 4K monitor at 150%, 2560 by 1440 in its own measure, with a scroll bar that takes 15 px: 72.5 px on each side', 2545, 2400, 2400, true, { past: 72.5, out: 72.5 }],
  ['a window 2560 by 1300, short for its width, the board held at 2350 px: 80 px from the sky, the block out by 105', 2560, 2350, 2400, true, { past: 80, out: 105 }],
  ['a window 2560 by 1080, the board held at the most it gives up, 2092 px: 80 px from the sky, the block out by 234', 2560, 2092, 2400, true, { past: 80, out: 234 }],
  ['a window 3840 by 1080, the board held at 2092 px: 720 px from the sky, the block out by 874', 3840, 2092, 2400, true, { past: 720, out: 874 }],
  ['a window 2410 px wide with a scroll bar that takes 15 px, the page narrower than the sky: no stars beside the sky', 2395, 2395, 2400, true, null],
];

const said = (r) => (r ? `${r.past} px from the sky, the block out by ${r.out}` : 'no stars');
for (const [name, page, board, sky, wide, want] of SCREENS) {
  const got = sideRoom(page, board, sky, wide);
  check(name, want ? !!got && got.past === want.past && got.out === want.out : got === null, said(got));
  // Where there are stars, the sky's box stands between the two sides of them and the block reaches both edges.
  if (got) check(`${name.split(':')[0]}: the two sides and the sky's box are the screen's width, and so are the block's two reaches and the board`, got.past * 2 + sky === page && got.out * 2 + board === page && got.out >= got.past, `${got.past * 2 + sky} and ${got.out * 2 + board} of ${page}`);
}

// The fault of Dec 4 was a mark read from the board. sides.ts asks the rule, and reads no mark.
const sides = readFileSync(path.join(root, 'src/hero/sky/sides.ts'), 'utf8');
check('sides.ts leaves by the three widths alone: it asks sideRoom and reads no mark from the page', /\bsideRoom\(/.test(sides) && !/hasAttribute|data-fit/.test(sides), 'it reads a mark, or does not ask sideRoom');
// A canvas of its own height in a box of its own is rounded to whole pixels apart from the sky's. Under a held
// board the sky's rows are not its box's, and at 2560 by 1300 at 2 the stars beside stood up to 0.9 of a pixel
// under the sky's own. Each canvas has the sky's rows and the sky's height.
check("sides.ts makes each canvas as tall as the sky's own, rows and height: the two are rounded as one", /side\(d, n, s, H, -N - E, N \+ E \+ F, H\)/.test(sides) && /side\(d, n, s, H, W - F, N \+ E \+ F, H\)/.test(sides) && /c\.style\.height = '100%'/.test(sides), 'a canvas has rows or a height of its own');

// Where the first screen's depth is on, the sky and these stars go to either side with the pointer as one sheet
// (src/hero/depth.ts). Each canvas is painted wider at the screen's edge by the sheet's reach, and that reach is
// read from the one number the sheet is slid by, so the two cannot come apart and bare the screen's edge.
const depth = readFileSync(path.join(root, 'src/hero/depth.ts'), 'utf8');
check("sides.ts paints each canvas wider at the screen's edge by the reach depth.ts slides the sky by, and depth.ts slides the block's canvases with the sky", /\bE = depthWanted\([^;]*DEPTH\.sky\.x/.test(sides) && /Math\.abs\(m \* k - Math\.round\(m \* k\)\) < 1e-6\) return Math\.round\(m \* k\)/.test(sides) && /-N - E, N \+ E \+ F/.test(sides) && /W - F, N \+ E \+ F/.test(sides) && /beside\.children/.test(depth) && /by: DEPTH\.sky\b/.test(depth), 'the canvases are not painted by the sky\'s reach, or are not slid with it');

// Where the sky fills the screen's width (2400 px and under) the depth slides the sky's canvas in its box, and the
// side the canvas has left is the page's ground. The canvas's own two sides hold no light: its last draw of a frame
// multiplies them down to nothing at its edge (src/hero/sky/index.ts), over more than it is ever slid. Nothing is
// laid over the sky for it: two strips of the ground's colour were, until Dec 5, and a blend of the ground with
// itself is rounded down by some browsers, which drew upright streaks a level darker at the screen's sides.
const frame = readFileSync(path.join(root, 'src/hero/sky/index.ts'), 'utf8'), sheet = readFileSync(path.join(root, 'src/components/lab/HeroLab.module.css'), 'utf8');
const reach = /\bsky: \{ x: (\d+)/.exec(depth), fade = /\bfade: (\d+)/.exec(depth);
check("where the depth slides the sky's canvas in its box, the canvas fades its own two sides by more than it is slid, and the page lays nothing over the sky", /gl\.blendFunc\(gl\.ZERO, gl\.SRC_ALPHA\);\s*rect\(fd, 0, 0, side, H\);\s*rect\(fd, W - side, 0, W, H\);/.test(frame) && Boolean(reach && fade && +fade[1] > +reach[1]) && !/\.sky::(before|after)/.test(sheet), "the sky's frame does not end with the fade of its sides, the fade is no wider than the slide, or something is laid over the sky again");

// A page can change its width by less than one of the sky's pixels: the preloader holds it with the scroll bar's
// room kept as a whole number of CSS pixels, and at Windows' 175% the page let go is a quarter of a pixel wider than
// the page held. No star is painted anew for that. Until Dec 5 only the block was then put in its place, the two
// canvases kept the place the held page gave them, and they were rounded to the pixel beside the sky's own: under
// the sky's faded sides every star stood twice. One function places the block and its two canvases, nothing else
// places a canvas, and it is called at the painting and at the one that paints nothing.
const placed = /const place = \(([^)]*)\): void => \{([\s\S]*?)\n  \};/.exec(sides);
const lays = placed ? placed[2] : '', rest = placed ? sides.replace(placed[0], '') : sides;
check('sides.ts has one function that places the block and its two canvases', /box\.style\.left = box\.style\.right = /.test(lays) && /c\.style\.left = /.test(lays) && /c\.style\.width = /.test(lays), 'no place(), or it leaves out the block, a canvas\'s left or its width');
check('sides.ts places a canvas nowhere else', !/\.style\.(left|width|right) = `/.test(rest), 'a left, a right or a width is set outside place()');
check('sides.ts places them at a painting that paints nothing, as at one that paints', /if \(key === made\) \{ place\(past, out, p\.w, N, E, F, k\); return; \}/.test(rest) && (rest.match(/\bplace\(past, out, p\.w, N, E, F, k\);/g) ?? []).length === 2, 'the painting that paints nothing does not call place(), or the painting does not');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
