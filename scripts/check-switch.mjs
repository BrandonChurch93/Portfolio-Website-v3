// The change of category on the page of all his work (src/components/switch.ts, moved by useSwitch.ts), held to
// its rule. Until Dec 5 a change was one frame: the old cards were gone and the new ones stood there (his words:
// "it just happens instantly"). Then the cards that showed stepped back and stood dimmed until the next were made
// (his words of Dec 6: "the cards freeze and become transparent for a second and then the new cards come in").
// Now the cards that show go at the press, one after another, and the new ones come the same way when the last
// of them is gone. What goes, what comes and when is one rule that reads no page. This holds that rule against
// all the views, including the desktop Software topics:
//
//   for every change of category, all that showed goes and all that will show comes. No card stays, even where
//   both walls show the same project: a project shows under its home category and may show under Featured, AI
//   and Virtual & Augmented Reality as well, and each category's wall is made of cards of its own. Until Dec 8
//   a category had sub categories, and a card they shared stayed (his words of Dec 7: "No sub categories
//   anymore");
//   no pose holds: a card that shows is at rest or going, and there is nothing between the two to stand in;
//   a card that goes falls and draws back far enough to be seen as a move, and is gone at the end; one at rest
//   has nothing left on it: whole, with no transform;
//   a pose is told as opacity and transform, and nothing else;
//   a motion tells the browser all that is not at rest at both its ends, so nothing shows whole while it moves;
//   the cards go in the order they are read, and however many go the last is gone within a third of a second;
//   the change is not held for the end of a going that nobody sees: 40 to 60 ms of the last card's are spared;
//   a motion begins at the moment the page names and not a frame or two after: the frame after a press shows
//   the first card on its way;
//   the new cards come in the order they are read, and however many come the last is whole within 700 ms of
//   the press by the rule, which leaves the frames of a screen their room under 750;
//   a press sends the cards it takes at once, a pick taken back puts every card to rest, and the last press is
//   the one that counts;
//   only a press plays the change: a page that wakes with what the visitor left (Back, Forward, a reload) has
//   nothing in hand;
//   the curve is the site's own, the change writes no style, nothing waits for a picture or stops part way, and
//   the page sends its presses through the rule;
//   on a phone the cards are asked which is nearest the middle of the screen once more when the change is over,
//   through what a scroll asks through: asked only as they came, a card that waited its turn out of sight was
//   passed over, and one on its way was counted where it did not stand;
//   the other categories' pictures are fetched ahead only under a mouse on a wide window, one at a time and
//   behind the rest, and none before the pictures of the wall that shows have come;
//   a press whose first row has gone up past the top of the Index, the column the filter stands in beside the
//   cards, brings the page back until the count is level with the Index and the first row is under it; every
//   other press leaves the page where it is, and none moves it down. Until Dec 9 a press from far down a long
//   category showed the next one from wherever the page stood: its first row above the window, and under a short
//   category the foot of the page and no card;
//   the work the metal of one of this page's cards is made from waits in a line for the one worker
//   (src/metal/line.ts, used by src/metal/sdf.ts): the worker has one such piece at a time, a piece whose card
//   is gone by its turn never reaches it, and one whose card is on its way out stands aside until the card is
//   gone, or is back. Until Dec 9 every piece went to the worker as it was made: as categories were pressed one
//   after another the worker made the cards of every one that had been left before it came to the one that
//   showed (his words of Dec 9: "nothing was coming on screen when switching categories or filtering"). The
//   work of every other plate, the home page's cards among them, still goes to the worker as it is made: no
//   press takes those away, and with a turn to wait for the home page's first cards came later than they had.
//
// It opens no browser: that the cards on a built page go and come so, that a visitor who asked for less motion
// gets the change at once, that Back shows the kept category with nothing moved and that the card in the middle
// of a phone's screen is awake when the new cards stand is measured on a built site.
//
//   node scripts/check-switch.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// switch.ts and work.ts are TypeScript, and not every Node the site builds on runs TypeScript as it stands. So the
// repository's own TypeScript first writes them out as plain scripts, into a folder of the machine's own that is
// taken away again, and the check reads those (as scripts/check-back.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-switch-'));
let rule, catalog, lineOf, wallProbe;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  // The line to the worker is written out with them where the tree has it: a tree without it is told so below.
  const line = path.join(root, 'src/metal/line.ts');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/components/switch.ts'), path.join(root, 'src/content/work-topics.ts'), path.join(root, 'src/lamp/workWall.ts'), ...(existsSync(line) ? [line] : [])], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const load = createRequire(path.join(plain, 'check.cjs'));
  const at = (name) => [`./${name}.js`, `./components/${name}.js`, `./content/${name}.js`, `./metal/${name}.js`].find((file) => existsSync(path.join(plain, file)));
  rule = load(at('switch'));
  ({ views: catalog } = load(at('work-topics')));
  lineOf = at('line') ? load(at('line')).lineOf : null;

  // The real light and the real clock, with only the kind of device and the nearest wall supplied here.
  const device = load('./world/device.js'), { clock } = load('./world/clock.js');
  const { workLight } = load('./lamp/workWall.js');
  const host = { closest: (s) => s === '[data-work-wall]' ? host : null };
  const desktop = workLight(host);
  device.handheld = () => true;
  const other = workLight({ closest: () => null }), light = workLight(host);
  const atView = (w, h, y) => {
    Object.assign(clock.view, { w, h, y });
    return light && [light.px, light.py, light.led];
  };
  wallProbe = { desktop, other, top: atView(744, 1133, 0), down: atView(744, 1070, 705),
    up: atView(744, 1133, 80), side: atView(1133, 744, 80) };
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { SWITCH, POSE, REST, shownOn, partsOf, gapsOf, slotsOf, picking, plays, turnedOn, roleOf, frameOf, between, landing } = rule;

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const few = (list, n = 4) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;

// Every wall the page can show: each category.
const walls = catalog.map((_, category) => ({ category }));
const said = (w) => catalog[w.category].name;
const changes = walls.flatMap((from) => walls.filter((to) => to !== from).map((to) => [from, to]));
const told = ([from, to]) => `${said(from)} to ${said(to)}`;
const rolesOn = (shown, hand) => shownOn(catalog, shown).map((slug) => roleOf(catalog, shown, hand, slug));
const all = (shown, hand, role) => rolesOn(shown, hand).every((r) => r === role);

// The changes between two walls that show one project: his rule makes them (Featured picks from every home, and
// AI is found in every home), and they are the ones a card could be thought to stay in.
const both = changes.filter(([from, to]) => shownOn(catalog, from).some((slug) => shownOn(catalog, to).includes(slug)));
check('the list holds two categories, and two of them show one project', catalog.length > 1 && both.length > 0, `found ${catalog.length} and ${both.length} such changes`);

// What a change does with the cards.
const lost = changes.filter(([from, to]) => {
  const { goes, comes } = partsOf(catalog, from, to);
  return !same(goes, shownOn(catalog, from)) || !same(comes, shownOn(catalog, to));
}).map(told);
check(`for every change of category, all that showed goes and all that will show comes, each in its order (${changes.length} changes)`, lost.length === 0, few(lost));
const kept = changes.filter(([from, to]) => !same(Object.keys(partsOf(catalog, from, to)).sort(), ['comes', 'goes'])).map(told);
check(`no card stays: a change says what goes and what comes and nothing else, also where both walls show one project (${both.length} such changes)`, kept.length === 0, few(kept));
const stirred = walls.filter((w) => { const p = partsOf(catalog, w, w); return p.goes.length || p.comes.length; }).map(said);
check('a change to what already shows moves nothing', stirred.length === 0, few(stirred));

// How a card stands: at rest, or going. Nothing between the two.
const held = ['back', 'dim', 'hair', 'hold'].filter((name) => name in SWITCH || name in POSE);
check('no pose holds: a card that shows is at rest or going, and there is nothing between the two to stand in', same(Object.keys(POSE).sort(), ['out', 'rest']) && held.length === 0 && !('making' in rule) && !('going' in rule), `poses ${Object.keys(POSE).join(', ')}${held.length ? `; still there: ${held.join(', ')}` : ''}`);
check('a card that goes is gone at the end, in 200 to 240 ms, falling 28 to 40 px and drawing back to about 0.96', POSE.out.shows === 0 && POSE.out.ms === SWITCH.out && SWITCH.out >= 200 && SWITCH.out <= 240 && POSE.out.down === SWITCH.drop && SWITCH.drop >= 28 && SWITCH.drop <= 40 && POSE.out.size === SWITCH.small && SWITCH.small >= 0.94 && SWITCH.small <= 0.98, JSON.stringify(POSE.out));
check('a card at rest has nothing left on it: whole, with no transform', same(frameOf(POSE.rest.shows, POSE.rest.down, POSE.rest.size), { opacity: 1, transform: 'none' }) && same(frameOf(1), { opacity: 1, transform: 'none' }), JSON.stringify(frameOf(POSE.rest.shows, POSE.rest.down, POSE.rest.size)));
const frames = [...Object.values(POSE).map((p) => frameOf(p.shows, p.down, p.size)), frameOf(0, SWITCH.rise)];
const odd = frames.filter((f) => !same(Object.keys(f).sort(), ['opacity', 'transform']) || !/^(none|translateY\(-?[\d.]+px\) scale\([\d.]+\))$/.test(f.transform)).map((f) => JSON.stringify(f));
check('a pose is told as opacity and transform, and nothing else: nothing is laid out again for it', odd.length === 0, few(odd));
check('a card that comes rises 30 to 40 px into its place in 260 to 300 ms, and is not made smaller or larger', frameOf(0, SWITCH.rise).transform === `translateY(${SWITCH.rise}px) scale(1)` && SWITCH.rise >= 30 && SWITCH.rise <= 40 && SWITCH.in >= 260 && SWITCH.in <= 300, JSON.stringify(frameOf(0, SWITCH.rise)));
// What the browser is told of a motion. A card caught half way is read as the browser has it: a matrix.
const out = frameOf(POSE.out.shows, POSE.out.down, POSE.out.size);
const keys = (frames) => frames.map((f) => Object.keys(f).sort().join('+')).join(' ');
const motions = [
  ['a card that had only begun to go and comes back is not whole until it is back', same(between({ opacity: 0.8, transform: 'matrix(0.99, 0, 0, 0.99, 0, 6)' }, frameOf(1)).map((f) => f.opacity), [0.8, 1])],
  ['a card that had not yet come and is sent off stays out of sight', same(between({ opacity: 0, transform: `matrix(1, 0, 0, 1, 0, ${SWITCH.rise})` }, out).map((f) => f.opacity), [0, 0])],
  ['a card that goes or comes is told whole', [between(frameOf(1), out), between(frameOf(0, SWITCH.rise), frameOf(1))].every((m) => keys(m) === 'opacity+transform opacity+transform')],
  ['a line that only fades is not moved', keys(between(frameOf(1), frameOf(0))) === 'opacity opacity' && keys(between(frameOf(0), frameOf(1))) === 'opacity opacity'],
  ['a card that only goes to its new place is not faded', keys(between({ opacity: 1, transform: 'translate(40px, -80px)' }, frameOf(1))) === 'transform transform'],
].filter(([, ok]) => !ok).map(([name]) => name);
check('a motion tells the browser all that is not at rest at both its ends: nothing shows whole while it moves', motions.length === 0, few(motions));

// When the cards go, and when the new ones come.
const counts = Array.from({ length: 60 }, (_, i) => i + 1);
const ordered = (times, n) => times.length === n && times[0] === 0 && !times.some((at, i) => i > 0 && at <= times[i - 1]);
const jammed = walls.filter((w) => gapsOf(shownOn(catalog, w).length).some((at, i) => Math.abs(at - i * SWITCH.gap) > 1e-9 && shownOn(catalog, w).length <= 5)).map(said);
check(`the cards go in the order they are read, the first at the press and the others ${SWITCH.gap} ms apart, for every wall of five or fewer`, jammed.length === 0 && SWITCH.gap >= 25 && SWITCH.gap <= 35, few(jammed));
const slow = counts.filter((n) => !ordered(gapsOf(n), n) || gapsOf(n)[n - 1] + SWITCH.out > SWITCH.gone + 1e-9);
check('however many cards go, each goes after the one before it and the last is gone within a third of a second of the press', slow.length === 0 && SWITCH.gone >= SWITCH.out && SWITCH.gone <= 334, `not for ${few(slow.map(String))}`);
const uneven = walls.filter((w) => {
  const slots = slotsOf(shownOn(catalog, w).length);
  return slots.some((at, i) => Math.abs(at - i * SWITCH.step) > 1e-9) && shownOn(catalog, w).length <= 5;
}).map(said);
check(`the new cards come in the order they are read, ${SWITCH.step} ms apart, for every wall of five or fewer`, uneven.length === 0 && SWITCH.step >= 40 && SWITCH.step <= 50, few(uneven));
const late = counts.filter((n) => !ordered(slotsOf(n), n) || slotsOf(n)[n - 1] + SWITCH.in > SWITCH.most + 1e-9);
check('the change is not held for the end of a going that nobody sees: 40 to 60 ms of the last card\'s are spared', SWITCH.spare >= 40 && SWITCH.spare <= 60 && SWITCH.spare < SWITCH.out / 2, `${SWITCH.spare} ms of ${SWITCH.out}`);
check('however many cards come, each comes after the one before it and the last is whole within 700 ms of the press', late.length === 0 && SWITCH.gone - SWITCH.spare + SWITCH.most <= 700, `not for ${few(late.map(String))}; ${SWITCH.gone - SWITCH.spare + SWITCH.most} ms at the most`);
// From the press to the last card whole, where the next category is made: every change of category as it stands.
// The floor is the rule's own: what it gives for one card for one, which is the least a change can be. It is
// worked out here from the rule's numbers and is typed nowhere. Until Dec 8 this asked 500 ms and more of every
// change, and no two categories were both small. Now Games and 3D Assets hold two each (his list of Dec 7), and
// two cards for two take less. The timing is not changed for it: it is approved and live. So the old guard is
// kept as a line of its own, on what it was written for: four cards for four, 500 ms or more.
const spanOf = (goes, comes) => (gapsOf(goes).at(-1) ?? -SWITCH.out) + SWITCH.out - SWITCH.spare + (slotsOf(comes).at(-1) ?? -SWITCH.in) + SWITCH.in;
const least = spanOf(1, 1);
const span = ([from, to]) => { const { goes, comes } = partsOf(catalog, from, to); return spanOf(goes.length, comes.length); };
const spans = changes.map(span), off = changes.filter((c) => span(c) < least || span(c) > 700).map((c) => `${told(c)} ${span(c)} ms`);
check(`a change of category takes ${Math.min(...spans)} to ${Math.max(...spans)} ms from the press to the last card whole: seen as a move, and never a wait (${least} to 700, the least being one card for one)`, off.length === 0 && least === SWITCH.out - SWITCH.spare + SWITCH.in, few(off));
check(`a change of four cards for four takes ${spanOf(4, 4)} ms: 500 or more, as every change was asked until Dec 8`, spanOf(4, 4) >= 500 && spanOf(4, 4) <= 700, `${spanOf(4, 4)} ms`);

// The pick in hand, and what each card that shows does.
const other = (w) => ({ category: (w.category + 1) % catalog.length });
check('with nothing picked every card is at rest', walls.every((w) => all(w, REST, 'rest')), 'a card moves');
const stays = walls.filter((w) => !all(w, picking(REST, w, other(w)), 'out')).map(said);
check('a press for another category sends every card that shows at once: none waits for the next to be made', stays.length === 0, few(stays));
const left = walls.filter((w) => !all(w, picking(picking(REST, w, other(w)), w, { ...w }), 'rest')).map(said);
check('a pick taken back puts every card to rest', left.length === 0, few(left));
const [a, b, c = b] = walls;
const second = [
  ['a second pick takes the first one\'s place', same(picking(picking(REST, a, b), a, c).picked, c)],
  ['a pick for what already shows takes back the pick that waited', picking(picking(REST, a, b), a, { ...a }).picked === null],
].filter(([, ok]) => !ok).map(([name]) => name);
check('the last press is the one that counts', second.length === 0, few(second));

// A press and a wake.
const woken = [
  ['a page that wakes has nothing in hand, and plays nothing', !plays(REST)],
  ['a pick whose cards have been sent off plays', plays(picking(REST, a, b))],
  ['a pick taken back plays nothing', !plays(picking(picking(REST, a, b), a, { ...a }))],
  ['once the page has turned nothing is in hand', !plays(turnedOn(picking(REST, a, b)))],
].filter(([, ok]) => !ok).map(([name]) => name);
check('only a press plays the change: a page that wakes with what the visitor left (Back, Forward, a reload) plays nothing', woken.length === 0, few(woken));

// The files themselves: the curve, what is written to the page, and the page's own lines.
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const mover = read('src/components/useSwitch.ts'), ruled = read('src/components/switch.ts'), page = read('src/components/AllWork.tsx');
check('the same set of views drives the current wall, the hidden wall and their motion',
  mover.includes('views[at.category]?.items') && mover.includes('roleOf(views, shown, hand,') &&
  page.includes('const now = views[category]') && page.includes('cat: views[next], items: views[next].items') &&
  page.includes('views[index].items.flatMap('), 'a topic falls outside the switch or its pictures');
check('the change is moved on the site\'s own curve, and none is written into it', /--ease-settle:\s*cubic-bezier\(/.test(read('src/styles/tokens.css')) && mover.includes("getPropertyValue('--ease-settle')") && !/cubic-bezier|steps\(/.test(mover + ruled), 'another curve');
check('every card of the next wall that is near the window comes in its turn, and the cards that showed are not read for it', mover.includes('const fresh = cardsOf(w).filter((el) => near(el.getBoundingClientRect()));') && !/stood\.cards|before\.cards/.test(mover), 'the mover reads the old cards');
check('the change writes no style and no class: the browser moves opacity and transform, and what ends at rest is taken off', !/\.style\b|setProperty|classList|className/.test(mover) && mover.includes('.animate(between(') && mover.includes('anim.cancel()'), 'something is written');
check('a motion begins at the moment the page names, not a frame or two after it is made: the next frame shows it on its way', (mover.match(/\.animate\(/g) ?? []).length === 3 && (mover.match(/begun\((?:el|line)\.animate\(between\(/g) ?? []).length === 3 && /try \{ anim\.startTime = at; \}/.test(mover) && /POSE\.out\.ms, '', Math\.max\(0, turn - now\), now\);/.test(mover), 'one is left to the browser');
check('nothing waits for a picture and no motion is stopped part way: a card comes when its plate is made, in its turn', !/new Image|\.decode\(|\.pause\(|playbackRate/.test(mover) && /if \(!made \|\| now < turn - frame \/ 2\) continue;/.test(mover) && /if \(commit && gone\(now\) <= SWITCH\.spare \+ frame \/ 2\) turn\(true\);/.test(mover), 'the mover waits');
// The card that is awake on a phone, which nothing hovers (WorkCard.tsx): the one nearest the middle of the screen.
const cards = read('src/components/WorkCard.tsx');
check('moving focus to another link on the same card keeps it awake for touch as well as keyboard (WorkCard.tsx)',
  cards.includes('if (!e.currentTarget.contains(e.relatedTarget as Node | null)) unkeyed(e.currentTarget);'),
  'a tap within the card can be cancelled by the previous link losing focus');
const asks = [
  ['a card that is out of sight is passed over', /if \(getComputedStyle\(el\)\.visibility === 'hidden'\) continue;/],
  ['which is nearest is read on the next frame, once however often it is asked', /const ask = \(\) => \{ if \(!queued\) \{ queued = true; requestAnimationFrame\(pick\); \} \};/],
  ['the mover asks through what a scroll asks through', /askNearest = ask;\s+addEventListener\('scroll', ask, \{ passive: true \}\);/],
  ['it is handed to the mover, and asks nothing where no card wakes by itself', /export const askWhichIsNearest = \(\): void => askNearest\?\.\(\);/],
].filter(([, line]) => !line.test(cards)).map(([name]) => name);
const over = /\n    release\(now\);\n(?:    \/\/[^\n]*\n)*    if \(!moving\.size && !commit && !due\.size && !held\.size\) \{ stop\(\); askWhichIsNearest\(\); \}\n  \}\n/.test(mover) && /import \{ askWhichIsNearest \} from '\.\/WorkCard';/.test(mover) && (mover.match(/askWhichIsNearest\(\)/g) ?? []).length === 1;
check('on a phone the cards are asked which is nearest the middle of the screen once more when the change is over and every card stands in its place: asked only as they came, a card that waited its turn out of sight was passed over and none was awake (useSwitch.ts, WorkCard.tsx)', asks.length === 0 && over, asks.length ? few(asks) : 'the mover does not ask where the change is over, once, after the last card is let go');
const doors = [/const change = useSwitch\(page, category\);/, /change\.after\(index, \(\) => setCategory\(index\)\);/].filter((line) => !line.test(page)).map(String);
check('the page sends every press through the rule, a phone\'s and a desktop\'s alike, and makes no change of its own (AllWork.tsx)', doors.length === 0 && (page.match(/change\.after\(/g) ?? []).length === 1 && !/flushSync|setCategory\((?!index\)|was\.category\))/.test(page), few(doors));
// The pictures fetched ahead: who gets them, and that the wall that shows is waited for first.
const ahead = [
  /const AHEAD = \{ from: 1100, idle: 2000, slow: \/2g\|3g\/ \} as const;/,
  /if \(handheld\(\) \|\| !matchMedia\('\(pointer: fine\)'\)\.matches \|\| innerWidth < AHEAD\.from \|\| line\?\.saveData \|\| AHEAD\.slow\.test\(line\?\.effectiveType \?\? ''\)\) return;/,
  /for \(const src of own\.splice\(0\)\) fetched\(src, false, \(\) => \{ if \(--left === 0\) soon\(\); \}\);\s+return;/,
  /if \(src\) fetched\(src, true, soon\);/,
  /if \(document\.readyState === 'complete'\) soon\(\);\s+else addEventListener\('load', soon, \{ once: true \}\);/,
].filter((line) => !line.test(page)).map(String);
check('the other categories\' pictures are fetched ahead only under a mouse on a wide window, never for a visitor who saves data or on a slow line, one at a time behind the rest and after the page has loaded, and none before the pictures of the wall that shows have come (AllWork.tsx)', ahead.length === 0 && (page.match(/fetched\(src, true/g) ?? []).length === 1, few(ahead));

// ---- Where the page goes after a press (landing, in switch.ts, used by AllWork.tsx).
if (typeof landing !== 'function') check('a press whose first row has gone up past the top of the Index brings the page back to it (switch.ts)', false, 'switch.ts has no landing: a press from far down a category shows the next one from wherever the page stood');
else {
  // The tops of the first row, of the Index and of the count in the window, in px, and how far the page is to
  // move. The Index holds 108 px down the window, and at rest the first row stands 60 px under the count.
  const lands = [
    ['the page at its top, the count level with the Index', [520, 460, 460], 0],
    ['the Index holds and the first row\'s top is in sight under the top of it', [109, 108, 49], 0],
    ['the first row\'s top is level with the top of the Index', [108, 108, 48], 0],
    ['the first row\'s top has gone a px past the top of the Index', [107, 108, 47], -61],
    ['far down a long category', [-2940, 108, -3000], -3108],
    ['the filter lies over the cards, in a narrow window', [300, 120, 240], 0],
    ['the filter lies over the cards and has left the window', [-500, -700, -560], 0],
    ['the Index holds where it is found', [-2940, 108, -3000, 108], -3108],
    ['at the foot of a category the Index is pushed 18 px up from where it holds: the count is put level with where it holds', [-86, 78, -126, 96], -222],
    ['pushed up, and the first row\'s top is in sight between where the Index is and where it holds', [90, 78, 30, 96], -66],
    ['the Index has not come to where it holds: it is taken where it is found', [520, 460, 460, 96], 0],
    ['where the Index holds cannot be read: it is taken where it is found', [107, 108, 47, NaN], -61],
  ].filter(([, at, by]) => landing(...at) !== by).map(([name, at, by]) => `${name}: ${landing(...at)} for ${by}`);
  check('a press whose first row has gone up past the top of the Index brings the page back until the count is level with the Index, and every other press leaves the page where it is', lands.length === 0, few(lands));
  const down = [];
  for (let first = -4000; first <= 2000; first += 97) for (let index = -200; index <= 600; index += 53) for (const under of [0, 44, 60, 300]) {
    const by = landing(first, index, first - under);
    if (by > 0 || (by !== 0 && first - under - by !== index)) down.push(`${first} ${index} ${first - under}: ${by}`);
  }
  check('the page is never moved down by a press, and where it is moved the count ends level with the Index', down.length === 0, few(down));
}
const lander = [
  ['the first row is read off the wall that shows, the Index off its own box, the count off its line, and where the Index holds off the sheet, only where it holds', /const by = landing\(wall\.getBoundingClientRect\(\)\.top, bar\.current\.getBoundingClientRect\(\)\.top, line\.getBoundingClientRect\(\)\.top, laid\.position === 'sticky' \? parseFloat\(laid\.top\) : null\);/],
  ['the page is moved the way the site moves a page, at once for a visitor who asked for less motion', /if \(by\) scrollBy\(\{ top: by, behavior: matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches \? 'auto' : 'smooth' \}\);/],
  ['a press for another category lands, after it has gone through the rule; a press for the one that shows does not', /change\.after\(index, \(\) => setCategory\(index\)\);\n    if \(index !== category\) land\(\);\n/],
].filter(([, line]) => !line.test(page)).map(([name]) => name);
check('the page of all his work lands after a press for another category, and moves the page nowhere else (AllWork.tsx)', lander.length === 0 && (page.match(/scrollBy\(/g) ?? []).length === 1 && (page.match(/\bland\(\)/g) ?? []).length === 1, lander.length ? few(lander) : 'the page is moved more than once, or never');

// ---- The line to the worker (src/metal/line.ts): what reaches the worker, and what never does.
// A worker that only notes what it is handed, and a clock that only notes that it was asked. A piece is a card's:
// wanted while the card is on the page, aside while the card is on its way out. A plain piece is any other
// plate's: nobody can call it off.
const lined = () => {
  const got = [], ticks = [], ended = [], off = new Set(), going = new Set();
  const line = lineOf((id, work) => got.push({ id, work }), (look) => ticks.push(look));
  const add = (...cards) => { for (const card of cards) line.add({ work: card, wanted: () => !off.has(card), aside: () => going.has(card), done: (made) => ended.push(`${card}:${made === null ? 'nothing' : made}@${got.length}`) }); };
  const plain = (...plates) => { for (const plate of plates) line.add({ work: plate, done: (made) => ended.push(`${plate}:${made === null ? 'nothing' : made}@${got.length}`) }); };
  const answer = (card) => line.answer(got.find((piece) => piece.work === card)?.id ?? 0, card.toUpperCase());
  return { line, got, ticks, ended, off, going, add, plain, answer, handed: () => got.map((piece) => piece.work).join(' ') };
};
if (!lineOf) check('the work for a card that is gone never reaches the worker (src/metal/line.ts)', false, 'src/metal/line.ts is not there: every piece of work is handed to the worker as it is made, whatever becomes of its card');
else {
  // Four cards of one wall. The worker has the first. A press takes the wall away, and the next wall's three come.
  const t = lined();
  t.add('a1', 'a2', 'a3', 'a4');
  const first = t.handed();
  for (const card of ['a2', 'a3', 'a4']) t.off.add(card);
  t.add('b1', 'b2', 'b3');
  t.answer('a1');
  t.answer('b1');
  t.answer('b2');
  t.answer('b3');
  check('the worker has one card\'s piece of work at a time, in the order they came', first === 'a1' && t.handed() === 'a1 b1 b2 b3', `handed ${first} at first, then ${t.handed()}`);
  const reached = t.got.filter((piece) => t.off.has(piece.work)).map((piece) => piece.work);
  check('the work for a card that is gone never reaches the worker: a press takes a wall away, and none of its pieces that waited is handed over', reached.length === 0, `the worker was handed ${few(reached)}`);
  check('a piece that is never handed over is told so, once, as soon as the line is next looked at; one that is made is told what was made, after the next was handed over', same(t.ended, ['a2:nothing@1', 'a3:nothing@1', 'a4:nothing@1', 'a1:A1@2', 'b1:B1@3', 'b2:B2@4', 'b3:B3@4']), t.ended.join(' '));

  // A card on its way out: its piece stands aside. The press is taken back, and it is made after all.
  const back = lined();
  back.add('a1', 'a2');
  back.going.add('a2');
  back.add('b1');
  back.answer('a1');
  const passed = back.handed(), early = back.ticks.length;
  back.answer('b1');
  const asked = back.ticks.length;
  back.ticks.shift()();
  const still = back.handed(), again = back.ticks.length;
  back.going.delete('a2');
  back.ticks.shift()();
  check('a piece whose card is on its way out stands aside: the one behind it is handed over, and it is asked about again only while the worker has nothing', passed === 'a1 b1' && early === 0 && asked === 1 && still === 'a1 b1' && again === 1, `handed ${passed}, asked the clock ${early} times with a piece out and ${asked} with none, then handed ${still} and asked ${again}`);
  check('where the press is taken back the card\'s piece is handed over the next time it is asked about, and the clock is let go', back.handed() === 'a1 b1 a2' && back.ticks.length === 0, `handed ${back.handed()}, the clock asked ${back.ticks.length} more times`);
  // The same, and the card is taken away: its piece is never handed over.
  const away = lined();
  away.going.add('a1');
  away.add('a1');
  const held = away.handed();
  away.off.add('a1');
  away.ticks.shift()();
  check('where the card is taken away its piece is never handed over, and the clock is let go', held === '' && away.handed() === '' && same(away.ended, ['a1:nothing@0']) && away.ticks.length === 0, `handed "${away.handed()}", told ${away.ended.join(' ')}, the clock asked ${away.ticks.length} more times`);

  // Plates nobody can call off, among two cards: they are the worker's as they come, and take no card's turn.
  const mixed = lined();
  mixed.add('a1', 'a2');
  mixed.plain('p1', 'p2');
  const once = mixed.handed();
  mixed.answer('p1');
  const kept = mixed.handed();
  mixed.answer('a1');
  mixed.plain('p3');
  mixed.answer('p2');
  mixed.answer('a2');
  mixed.answer('p3');
  check('a piece nobody can call off does not wait: it is handed over as it comes, whatever the worker has, and neither takes a card\'s turn nor gives one', once === 'a1 p1 p2' && kept === once && mixed.handed() === 'a1 p1 p2 a2 p3' && same(mixed.ended, ['p1:P1@3', 'a1:A1@4', 'p2:P2@5', 'a2:A2@5', 'p3:P3@5']) && mixed.ticks.length === 0, `handed ${once}, then ${kept} after a plain piece was answered, then ${mixed.handed()}; told ${mixed.ended.join(' ')}`);
  // The home page at its load: nothing there can be called off, and the worker has all of it at once.
  const home = lined();
  home.plain('p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11');
  check('work that nobody can call off is all the worker\'s before any of it is answered: the page is not waited for between pieces', home.got.length === 11 && home.ended.length === 0 && home.ticks.length === 0, `${home.got.length} of 11 handed over with none answered`);

  // A worker that fails: every piece is given back, the worker's own first, and the line is left empty.
  const lost = lined();
  lost.add('a1', 'a2', 'a3');
  const given = lost.line.empty().map((piece) => piece.work).join(' ');
  lost.answer('a1');
  lost.add('b1');
  check('a worker that fails is given nothing more to wait for: every piece comes back, its own first, and the line starts again empty', given === 'a1 a2 a3' && same(lost.ended, []) && lost.handed() === 'a1 b1', `gave back ${given}, told ${lost.ended.join(' ')}, handed ${lost.handed()}`);
  const both = lined();
  both.add('a1', 'a2');
  both.plain('p1');
  const all = both.line.empty().map((piece) => piece.work).join(' ');
  check('a worker that fails gives back the pieces nobody can call off with the rest', all === 'a1 p1 a2', `gave back ${all}`);
}
// The files that use it: nothing reaches the worker but through the line, there is one worker, and a plate says
// whether its work can be called off and, where it can, when it is no longer wanted and when it stands aside.
const exists = (file) => existsSync(path.join(root, file));
const sdf = read('src/metal/sdf.ts'), metal = read('src/metal/renderer.ts');
const room = read('src/atmosphere/atmosphere.ts');
const { top, down, up, side } = wallProbe;
check('only the handheld All Work wall has a fixed light',
  wallProbe.desktop === null && wallProbe.other === null && top && page.includes("data-work-wall={look === 'wall' ? '' : undefined}"), wallProbe);
check('scroll reversals and a moving browser bar leave that light still; turning the screen seats it again',
  top && same(top, down) && same(top, up) && top[2] === 0 && side[0] > top[0] && side[1] > top[1], wallProbe);
check('the plaster stays put and the wall and copper take one light, without changing the other rooms',
  room.includes('const steady = workLight(host)') && room.includes('const light = steady ?? lamp.get()')
  && room.includes('gl.uniform1f(U.scroll, steady ? 0 : scrollY)') && metal.includes('steady: workLight(entry.host)')
  && metal.includes('const L = p.steady ??'), 'the two lights or the offset differ');
const through = [
  ['the worker is handed its work by the line alone', /const line = lineOf<Job, Float32Array>\(\(id, \{ a, b, w, h \}\) => \{\s+try \{\s+if \(!worker\) throw new Error\('no worker'\);\s+worker\.postMessage\(\{ id, w, h, a, b, clamp: CLAMP \}\);\s+\} catch \{\s+fail\(\);\s+\}\s+\}, \(look\) => \{ setTimeout\(look, ASIDE\); \}\);/.test(sdf) && (sdf.match(/postMessage\(/g) ?? []).length === 1],
  ['its answer goes to the line', /worker\.onmessage = \(e: MessageEvent<\{ id: number; rg: Float32Array \}>\) => line\.answer\(e\.data\.id, e\.data\.rg\);/.test(sdf)],
  ['every piece of work joins the line', /return new Promise\(\(resolve\) => line\.add\(\{ work: \{ a, b, w, h \}, wanted, aside, done: resolve \}\)\);/.test(sdf)],
  ['a worker that fails leaves no piece waiting: what is still wanted is made on the page', /for \(const \{ work, wanted, done \} of line\.empty\(\)\) done\(!wanted \|\| wanted\(\) \? local\(work\.a, work\.b, work\.w, work\.h\) : null\);/.test(sdf)],
  ['there is one worker', (sdf.match(/new Worker\(/g) ?? []).length === 1 && !/new Worker\(/.test(metal) && exists('src/metal/sdf.worker.ts')],
  ['a piece stands aside for less long than a card takes to go', /const ASIDE = 100;/.test(sdf) && SWITCH.out > 100],
].filter(([, ok]) => !ok).map(([name]) => name);
check('nothing reaches the worker but through the line, and there is one worker (src/metal/sdf.ts)', through.length === 0, few(through));
const plate = [
  ['the work of a card that a press may take away is not wanted once the plate is taken away or measured again, or is put away again before its turn, and it stands aside while its card is inert; every other plate\'s work cannot be called off', /const rg = p\.host\.closest\('\[data-goes\]'\)\n      \? await distanceField\(mask\.glyphs, mask\.panel, mask\.w, mask\.h, \(\) => gen === p\.bakeGen && \(p\.shown \|\| !showing\), \(\) => !!p\.host\.closest\('article\[inert\]'\)\)\n      : await distanceField\(mask\.glyphs, mask\.panel, mask\.w, mask\.h\);\n/.test(metal) && (metal.match(/closest\('\[data-goes\]'\)/g) ?? []).length === 1],
  ['the page of all his work says that a press takes its cards away, on what they stand in, and the home page says no such thing', /<div className=\{styles\.cell\} aria-busy=\{change\.lit !== category\} data-goes="">\n        \{grids\.map\(/.test(page) && (page.match(/data-goes=/g) ?? []).length === 1 && !read('src/components/lab/WorkLab.tsx').includes('data-goes') && !read('src/components/WorkCard.tsx').includes('data-goes')],
  ['a plate that is taken away, lost or sent away is given a new number, which is what its work is asked by', (metal.match(/\n    p\.bakeGen\+\+;\n/g) ?? []).length >= 2 && /\n      p\.bakeGen\+\+;\n/.test(metal)],
  ['one put away before its turn is made when the page is idle, and is not left unmade', /if \(gen !== p\.bakeGen \|\| !this\.gl \|\| this\.broken\) return;\n(?:    \/\/[^\n]*\n)*    if \(!rg\) return this\.rebake\(p, gen\);\n/.test(metal)],
  ['a card that goes is inert from the press on, and one put back to rest is not (useSwitch.ts)', mover.includes("if (!flat) el.toggleAttribute('inert', role !== 'rest');") && mover.includes("if (role === 'rest' && due.delete(el)) { el.removeAttribute('inert'); return; }")],
].filter(([, ok]) => !ok).map(([name]) => name);
check('a plate says when its work can be called off, is no longer wanted and stands aside, and the page says which cards a press takes away and which are on their way out (src/metal/renderer.ts, AllWork.tsx, useSwitch.ts)', plate.length === 0, few(plate));

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
