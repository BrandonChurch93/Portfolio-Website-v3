// The change of category on the page of all his work (src/components/switch.ts, moved by useSwitch.ts), held to
// its rule. Until Dec 5 a change was one frame: the old cards were gone and the new ones stood there (his words:
// "it just happens instantly"). Then the cards that showed stepped back and stood dimmed until the next were made
// (his words of Dec 6: "the cards freeze and become transparent for a second and then the new cards come in").
// Now the cards that show go at the press, one after another, and the new ones come the same way when the last
// of them is gone. What goes, what comes and when is one rule that reads no page. This holds that rule against
// the list of categories as it stands:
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
//   behind the rest, and none before the pictures of the wall that shows have come.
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
let rule, catalog;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/components/switch.ts'), path.join(root, 'src/content/work.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const load = createRequire(path.join(plain, 'check.cjs'));
  const at = (name) => [`./${name}.js`, `./components/${name}.js`, `./content/${name}.js`].find((file) => existsSync(path.join(plain, file)));
  rule = load(at('switch'));
  ({ catalog } = load(at('work')));
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { SWITCH, POSE, REST, shownOn, partsOf, gapsOf, slotsOf, picking, plays, turnedOn, roleOf, frameOf, between } = rule;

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
check('the change is moved on the site\'s own curve, and none is written into it', /--ease-settle:\s*cubic-bezier\(/.test(read('src/styles/tokens.css')) && mover.includes("getPropertyValue('--ease-settle')") && !/cubic-bezier|steps\(/.test(mover + ruled), 'another curve');
check('every card of the next wall that is near the window comes in its turn, and the cards that showed are not read for it', mover.includes('const fresh = cardsOf(w).filter((el) => near(el.getBoundingClientRect()));') && !/stood\.cards|before\.cards/.test(mover), 'the mover reads the old cards');
check('the change writes no style and no class: the browser moves opacity and transform, and what ends at rest is taken off', !/\.style\b|setProperty|classList|className/.test(mover) && mover.includes('.animate(between(') && mover.includes('anim.cancel()'), 'something is written');
check('a motion begins at the moment the page names, not a frame or two after it is made: the next frame shows it on its way', (mover.match(/\.animate\(/g) ?? []).length === 3 && (mover.match(/begun\((?:el|line)\.animate\(between\(/g) ?? []).length === 3 && /try \{ anim\.startTime = at; \}/.test(mover) && /POSE\.out\.ms, '', Math\.max\(0, turn - now\), now\);/.test(mover), 'one is left to the browser');
check('nothing waits for a picture and no motion is stopped part way: a card comes when its plate is made, in its turn', !/new Image|\.decode\(|\.pause\(|playbackRate/.test(mover) && /if \(!made \|\| now < turn - frame \/ 2\) continue;/.test(mover) && /if \(commit && gone\(now\) <= SWITCH\.spare \+ frame \/ 2\) turn\(true\);/.test(mover), 'the mover waits');
// The card that is awake on a phone, which nothing hovers (WorkCard.tsx): the one nearest the middle of the screen.
const cards = read('src/components/WorkCard.tsx');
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

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
