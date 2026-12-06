// The change of category on the page of all his work (src/components/switch.ts, moved by useSwitch.ts), held to
// its rule. Until Dec 5 a change was one frame: the old cards were gone and the new ones stood there (his words:
// "it just happens instantly"). Now the cards that show step back at the press, go when the next are whole, and
// the new ones come one after another. What goes, what stays, what comes and when is one rule that reads no page.
// This holds that rule against the list of categories as it stands:
//
//   for every change of wall, what goes and what stays is what showed, and what stays and what comes is what
//   will show. A card stays only within its category;
//   a card that goes is gone at the end, one that steps back still shows and does not fall, and one at rest has
//   nothing left on it: whole, with no transform;
//   a pose is told as opacity and transform, and nothing else;
//   a motion tells the browser all that is not at rest at both its ends, so nothing shows whole while it moves;
//   the new cards come in the order they are read, and however many come the last is whole within 700 ms;
//   a card that stays but stood too far from the window to take part comes as a new one does;
//   nothing goes before the next are whole, a pick taken back puts every card to rest, and the last press is the
//   one that counts;
//   only a press plays the change: a page that wakes with what the visitor left (Back, Forward, a reload) has
//   nothing in hand;
//   the curve is the site's own, the change writes no style, and the page sends its presses through the rule.
//
// It opens no browser: that the cards on a built page go and come so, that a visitor who asked for less motion
// gets the change at once and that Back shows the kept category with nothing moved is measured on a built site.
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
const { SWITCH, POSE, REST, shownOn, partsOf, slotsOf, making, picking, going, plays, turnedOn, roleOf, frameOf, between } = rule;

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const few = (list, n = 4) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;

// Every wall the page can show: each category whole, and each of its sub categories.
const walls = catalog.flatMap((c, category) => [null, ...(c.subs ?? [])].map((sub) => ({ category, sub })));
const said = (w) => `${catalog[w.category].name}${w.sub ? `, ${w.sub}` : ''}`;
const changes = walls.flatMap((from) => walls.filter((to) => to !== from).map((to) => [from, to]));
const told = ([from, to]) => `${said(from)} to ${said(to)}`;
const divided = walls.find((w) => w.sub && shownOn(catalog, w).length < catalog[w.category].items.length);
const rolesOn = (shown, hand) => shownOn(catalog, shown).map((slug) => roleOf(catalog, shown, hand, slug));
const all = (shown, hand, role) => rolesOn(shown, hand).every((r) => r === role);

check('the list holds two categories, and a sub category that shows a part of its category', catalog.length > 1 && !!divided, `found ${catalog.length} and ${divided ? 'one' : 'none'}`);

// What a change does with the cards.
const lost = changes.filter(([from, to]) => {
  const { goes, stays, comes } = partsOf(catalog, from, to), was = shownOn(catalog, from), will = shownOn(catalog, to);
  return !same(was.filter((slug) => goes.includes(slug) !== stays.includes(slug)), was) || goes.length + stays.length !== was.length
    || !same(will.filter((slug) => stays.includes(slug) !== comes.includes(slug)), will) || stays.length + comes.length !== will.length;
}).map(told);
check(`for every change of wall, what goes and what stays is what showed, and what stays and what comes is what will show (${changes.length} changes)`, lost.length === 0, few(lost));
const strayed = changes.filter(([from, to]) => {
  const { stays } = partsOf(catalog, from, to), will = shownOn(catalog, to);
  return from.category === to.category ? !same(stays, shownOn(catalog, from).filter((slug) => will.includes(slug))) : stays.length > 0;
}).map(told);
check('a card stays only within its category, and there every card both walls show stays, in its order', strayed.length === 0, few(strayed));
const stirred = walls.filter((w) => { const p = partsOf(catalog, w, w); return p.goes.length || p.comes.length || !same(p.stays, shownOn(catalog, w)); }).map(said);
check('a change to what already shows moves nothing', stirred.length === 0, few(stirred));

// How a card stands: going, stepped back, and at rest.
check('a card that goes is gone at the end, within about a fifth of a second, and falls only a little', POSE.out.shows === 0 && POSE.out.ms === SWITCH.out && SWITCH.out >= 150 && SWITCH.out <= 220 && SWITCH.drop > 0 && SWITCH.drop <= 16, JSON.stringify(POSE.out));
check('a card that steps back still shows, a hair smaller, in about a tenth of a second, and does not fall', POSE.back.shows >= 0.5 && POSE.back.shows <= 0.75 && POSE.back.size >= 0.97 && POSE.back.size < 1 && POSE.back.down === 0 && POSE.back.ms >= 80 && POSE.back.ms <= 120, JSON.stringify(POSE.back));
check('a card at rest has nothing left on it: whole, with no transform', same(frameOf(POSE.rest.shows, POSE.rest.down, POSE.rest.size), { opacity: 1, transform: 'none' }) && same(frameOf(1), { opacity: 1, transform: 'none' }), JSON.stringify(frameOf(POSE.rest.shows, POSE.rest.down, POSE.rest.size)));
const frames = [...Object.values(POSE).map((p) => frameOf(p.shows, p.down, p.size)), frameOf(0, SWITCH.rise)];
const odd = frames.filter((f) => !same(Object.keys(f).sort(), ['opacity', 'transform']) || !/^(none|translateY\(-?[\d.]+px\) scale\([\d.]+\))$/.test(f.transform)).map((f) => JSON.stringify(f));
check('a pose is told as opacity and transform, and nothing else: nothing is laid out again for it', odd.length === 0, few(odd));
check('a card that comes rises a little into its place and is not made smaller or larger', frameOf(0, SWITCH.rise).transform === `translateY(${SWITCH.rise}px) scale(1)` && SWITCH.rise > 0 && SWITCH.rise <= 24 && SWITCH.in >= 180 && SWITCH.in <= 260, JSON.stringify(frameOf(0, SWITCH.rise)));
// What the browser is told of a motion. A card caught half way is read as the browser has it: a matrix.
const back = frameOf(POSE.back.shows, POSE.back.down, POSE.back.size), out = frameOf(POSE.out.shows, POSE.out.down, POSE.out.size);
const keys = (frames) => frames.map((f) => Object.keys(f).sort().join('+')).join(' ');
const motions = [
  ['a card that had only begun to go and steps back again stays dimmed', same(between({ opacity: back.opacity, transform: 'matrix(0.985, 0, 0, 0.985, 0, 0)' }, back).map((f) => f.opacity), [back.opacity, back.opacity])],
  ['a card that had not yet come and is sent off stays out of sight', same(between({ opacity: 0, transform: `matrix(1, 0, 0, 1, 0, ${SWITCH.rise})` }, out).map((f) => f.opacity), [0, 0])],
  ['a card that steps back, goes or comes is told whole', [between(frameOf(1), back), between(back, out), between(frameOf(0, SWITCH.rise), frameOf(1))].every((m) => keys(m) === 'opacity+transform opacity+transform')],
  ['a line that only fades is not moved', keys(between(frameOf(1), frameOf(0))) === 'opacity opacity' && keys(between(frameOf(0), frameOf(1))) === 'opacity opacity'],
  ['a card that only goes to its new place is not faded', keys(between({ opacity: 1, transform: 'translate(40px, -80px)' }, frameOf(1))) === 'transform transform'],
].filter(([, ok]) => !ok).map(([name]) => name);
check('a motion tells the browser all that is not at rest at both its ends: nothing shows whole while it moves', motions.length === 0, few(motions));

// When the new cards come.
const uneven = walls.filter((w) => {
  const slots = slotsOf(shownOn(catalog, w).length);
  return slots.some((at, i) => Math.abs(at - i * SWITCH.step) > 1e-9);
}).map(said);
check(`the new cards come in the order they are read, ${SWITCH.step} ms apart, for every wall as it stands`, uneven.length === 0 && SWITCH.step >= 30 && SWITCH.step <= 60, few(uneven));
const late = Array.from({ length: 60 }, (_, i) => i + 1).filter((n) => {
  const slots = slotsOf(n);
  return slots.length !== n || slots[0] !== 0 || slots.some((at, i) => i > 0 && at <= slots[i - 1]) || slots[n - 1] + SWITCH.in > SWITCH.most + 1e-9;
});
check('however many cards come, each comes after the one before it and the last is whole within 700 ms of the change', late.length === 0 && SWITCH.most <= 700, `not for ${few(late.map(String))}`);
check('six cards, a laptop\'s two rows, are whole within 600 ms of the old ones beginning to go', SWITCH.out + slotsOf(6)[5] + SWITCH.in <= 600, `${SWITCH.out + slotsOf(6)[5] + SWITCH.in} ms`);

// The picks in hand, and what each card that shows does.
const other = (w) => (w.category + 1) % catalog.length;
check('with nothing picked every card is at rest', walls.every((w) => all(w, REST, 'rest')), 'a card moves');
const early = walls.filter((w) => !all(w, making(REST, other(w)), 'back')).map(said);
check('a category that is being made steps every card that shows back, and none goes before the next are whole', early.length === 0, few(early));
const stays = walls.filter((w) => !all(w, going(making(REST, other(w))), 'out')).map(said);
check('when the next category is whole every card that shows goes', stays.length === 0 && going(REST) === REST, few(stays));
const left = walls.filter((w) => !all(w, making(making(REST, other(w)), null), 'rest') || !all(w, making(going(making(REST, other(w))), null), 'rest')).map(said);
check('a pick taken back puts every card to rest, before the next are whole and after', left.length === 0, few(left));
const within = changes.filter(([from, to]) => from.category === to.category);
const wrong = within.filter(([from, to]) => {
  const { goes, stays: kept } = partsOf(catalog, from, to), hand = picking(REST, from, to);
  return shownOn(catalog, from).some((slug) => roleOf(catalog, from, hand, slug) !== (goes.includes(slug) ? 'out' : 'rest')) || goes.some((slug) => kept.includes(slug));
}).map(told);
check(`a sub category that is picked takes the cards it does not show, and no other (${within.length} changes)`, wrong.length === 0, few(wrong));
const [a, b] = [walls[0], walls.find((w) => w.category !== walls[0].category)], whole = { category: divided.category, sub: null };
const second = [
  ['a second category takes the first one\'s place, and its cards are not whole yet', same(making(going(making(REST, 1)), 2), { made: 2, whole: false, picked: null })],
  ['a category takes back a pick that waited for its cards to go', making(picking(REST, a, b), 1).picked === null],
  ['a second pick takes the first one\'s place', same(picking(picking(REST, a, b), a, divided).picked, divided)],
  ['a pick for what already shows takes back the pick that waited', picking(picking(REST, a, b), a, { ...a }).picked === null],
  ['a sub category picked while a category is made is the one the cards follow', same(rolesOn(whole, picking(making(REST, other(whole)), whole, divided)), rolesOn(whole, picking(REST, whole, divided)))],
].filter(([, ok]) => !ok).map(([name]) => name);
check('the last press is the one that counts', second.length === 0, few(second));

// A press and a wake.
const woken = [
  ['a page that wakes has nothing in hand, and plays nothing', !plays(REST) && !plays(making(REST, null))],
  ['a category that is only being made has not turned the page yet', !plays(making(REST, 1))],
  ['a category whose cards have been sent off plays', plays(going(making(REST, 1)))],
  ['a pick that waited for its cards plays', plays(picking(REST, a, b))],
  ['a pick taken back plays nothing', !plays(making(going(making(REST, 1)), null)) && !plays(picking(picking(REST, a, b), a, { ...a }))],
  ['once the page has turned nothing is in hand', !plays(turnedOn(going(making(REST, 1)))) && !plays(turnedOn(picking(REST, a, b)))],
].filter(([, ok]) => !ok).map(([name]) => name);
check('only a press plays the change: a page that wakes with what the visitor left (Back, Forward, a reload) plays nothing', woken.length === 0, few(woken));

// The files themselves: the curve, what is written to the page, and the page's own lines.
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const mover = read('src/components/useSwitch.ts'), ruled = read('src/components/switch.ts'), page = read('src/components/AllWork.tsx');
check('the change is moved on the site\'s own curve, and none is written into it', /--ease-settle:\s*cubic-bezier\(/.test(read('src/styles/tokens.css')) && mover.includes("getPropertyValue('--ease-settle')") && !/cubic-bezier|steps\(/.test(mover + ruled), 'another curve');
check('a card that stays but stood too far from the window to take part comes as a new one does, in its turn: it does not cross the page', /if \(!old \|\| \(!old\.near && !moving\.has\(el\)\)\) \{ if \(near\(r\)\) fresh\.push\(\[el, /.test(mover) && /if \(moving\.has\(el\) \|\| \(moved && \(old\.near \|\| near\(r\)\)\)\) go\(el, 'rest', frameOf\(1\), SWITCH\.glide,/.test(mover), 'the mover sends it across');
check('the change writes no style and no class: the browser moves opacity and transform, and what ends at rest is taken off', !/\.style\b|setProperty|classList|className/.test(mover) && mover.includes('.animate(between(') && mover.includes('anim.cancel()'), 'something is written');
const doors = [/const change = useSwitch\(page, category, sub, next\);/, /if \(!change\.leave\(\)\) return;\s*\n\s*over = true;/, /if \(handheld\(\)\) \{ change\.after\(index, null,/, /change\.after\(category, null, \(\) => setSub\(null\)\)/, /change\.after\(category, name, \(\) => setSub\(name\)\)/].filter((line) => !line.test(page)).map(String);
check('the page sends every press and its own change through the rule (AllWork.tsx)', doors.length === 0 && (page.match(/change\.after\(/g) ?? []).length === 3, few(doors));

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
