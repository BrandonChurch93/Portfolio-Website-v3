// The change of category in the home page's Work section (src/stream/surge.ts), held to its rule. Until Dec 6 a
// card changed when the surge reached its row: the first row's at once, the second row's some 470 ms after, and a
// card the stream was not on by a fade in its row's turn (his words: "the second row of cards change after the
// first"). Now every card changes at the press, each in its place, and the surge strikes the cards it comes to
// as it did. When each card shows and when each strike lands is worked out from the presses and a time, and
// reads no page. This holds that against the list of categories as it stands, and three short ones beside it:
//
//   the cross is over no later than the first strike can come;
//   a press starts every card at once, whether the stream is on its row or not: none waits for the surge;
//   every card changes in its place and with the others: none drops, none rises, and all are whole together;
//   all through it the old card and the new are one whole card between them, so no place is empty or dim, and
//   the one that is more there is the card on the place: the stream always has one to stand on;
//   the stream is never asked to sag: under it no place is without a card;
//   the strikes are where they were: the bar at the press, a card seat after the surge reaches its row, the
//   stone and the rail as the surge passes them, and they are told in the order they land;
//   a card the stream is not on is not struck, and with the blanks on it changes with nothing to see;
//   a place the category has no card for is not struck;
//   presses that come inside a change end on the last one pressed with every card whole, and no strike finds a
//   card that is not whole yet or a place with no card: a strike that would is held back by less than one change;
//   where no stream runs the cards change as they did, by a drop and a rise at the press, and for a visitor who
//   asked for less motion at once: nothing strikes either;
//   a category picked before the stream had come, as the browser's Back and a reload pick the one that was kept
//   (src/components/lab/WorkLab.tsx), changes as where no stream runs, whenever the stream comes;
//   on the page a change under the stream writes how much of a card shows and moves none: the card that lies
//   beneath stays whole and the one over it comes or goes, so what shows of each is its amount, and a card with
//   no other to cross with comes or goes by its own; at its end the cards of the category picked show whole and
//   every other is put away;
//   a card that comes into view has its plate lit there and then, and with the clock running a change lights no
//   more of them between one frame and the next than it did when each row's two cards came in the row's turn,
//   a press's own counted to the frame after it: a place whose new card waits is left whole as it stands, no
//   new card waits longer than the frames that takes, and from then on the page shows of each card its amount;
//   so the four are still whole together, inside the 300 ms a change is given, and none is moved; and the two
//   that wait are not seen to come after the others: at 60 and 120 frames a second they miss one frame, in which
//   the others show less than a twentieth of themselves, and all four first show above a tenth in one frame;
//   a held clock shows every new card in its frame, and so do a page with no stream and a visitor who asked for
//   less motion, as they did.
//
// That is the change with the surge sent, and STREAM.change.surge says whether it is sent. As the constant stands
// it is not: the stream strikes at the press, in its places, as the cards begin to cross. So the rules above are
// held with the surge sent, whatever the constant says: the way back is one line, and it is known to work. And
// with none sent:
//
//   the cards change as they do with the surge sent, to the number: one press or several, the blanks off or on,
//   in the change's own telling and on the page frame by frame, with as many plates lit by each frame;
//   every strike is at the press and in its place: each end of the bar, the first row's card, the stone, the
//   second row's card and the rail, the two sides together and told from the top down, each card's no weaker
//   than it was; nothing runs along the stream and nothing meets;
//   a card the stream is not on is not struck, nor a place the category has no card for, nor a place that holds
//   no card at the press;
//   a press that comes while the cards are crossing strikes the bar at once, and the rest of its strikes come as
//   that cross ends and its own sets out, no more than fade after the press, on cards that stand whole; a press
//   that another passes over in that time strikes the bar and nothing else;
//   where no stream runs the change is the drop and the rise it was, and for a visitor who asked for less motion
//   it is at once, with nothing struck: the same whichever way is set;
//   a card keeps the light it has, its plate not lit again (src/metal/renderer.ts), only while a card crosses on
//   its place: the one that goes for as long as the place crosses, with another or alone, and the one that comes
//   only in a frame that lights a plate for the first time, so the knock never lights two cards of one place
//   again; a plate keeps nothing unless told, nothing but the change tells it, and never with the surge sent;
//   none keeps anything once its cross is over or the page's part is taken down, and what a card was spared is
//   lit as it is let go.
//
// It opens no browser: that the cards on a built page change so, that the stream strikes them and that nothing
// crosses it is measured on a built site.
//
//   node scripts/check-change.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// surge.ts is TypeScript, and not every Node the site builds on runs TypeScript as it stands. So the repository's
// own TypeScript first writes it out as a plain script, with the constants and the list of work it reads, into a
// folder of the machine's own that is taken away again (as scripts/check-switch.mjs does). It stands on the page's
// clock, the plates and the hooks, which need a browser: those are not written out, and here it is given a clock,
// plates and hooks that only keep what they are told: the clock whether it is held, and the plates how many cards
// they were told had come into view, what each was lit for as it came, and which were told to keep the light they
// have.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-change-'));
const world = { now: 0, still: false, blanks: false, frame: null, held: true, lit: 0, scene: () => 'at rest' };
let mountSwap, STREAM, categories;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js'), src = path.join(root, 'src');
  const files = ['stream/surge', 'stream/config', 'config/site', 'config/palette', 'content/work-links', 'content/work'].map((file) => path.join(src, `${file}.ts`));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--noCheck', '--noResolve', '--module', 'commonjs', '--target', 'es2022', '--rootDir', src, '--outDir', plain, ...files], { stdio: 'inherit' });
  const write = (file, text) => { mkdirSync(path.dirname(path.join(plain, file)), { recursive: true }); writeFileSync(path.join(plain, file), text); };
  write('hooks/registry.js', 'exports.registry = { tool() {} };\n');
  write('metal/renderer.js', 'const w = globalThis.checkChange;\nexports.plates = { setShown(host, on) { if (on && !host.shown) { w.lit += 1; host.lit = w.scene(); } if (!on) host.lit = \'\'; host.shown = on; }, setKept(host, on) { host.kept = on; host.told = (host.told ?? 0) + 1; } };\n');
  write('metal/wake.js', 'exports.blanksOn = () => globalThis.checkChange.blanks;\n');
  write('world/clock.js', 'const w = globalThis.checkChange;\nexports.clock = { now: () => w.now, isFrozen: () => w.held, onFrame: (fn) => { w.frame = fn; return () => {}; } };\n');
  write('package.json', '{ "type": "commonjs" }\n');
  globalThis.checkChange = world;
  globalThis.matchMedia = () => ({ matches: world.still });
  const load = createRequire(path.join(plain, 'check.cjs'));
  ({ mountSwap } = load('./stream/surge.js'));
  ({ STREAM } = load('./stream/config.js'));
  ({ categories } = load('./content/work.js'));
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const C = STREAM.change;
// The rules that follow are the surge's, and are held with it sent. Those of a change with none come after them.
C.surge = true;

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const few = (list, n = 3) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;
const ms = (t) => Math.round(t * 1e6) / 1e3;

// How many cards each category has on the page: the list's own, four at most, and three short ones beside them,
// so a place with no card is held whatever the list holds today.
const PLACES = [0, 1, 2, 3];
const counts = [...categories.map((c) => Math.min(PLACES.length, c.items.length)), 3, 2, 1];
const named = (cat) => categories[cat]?.name ?? `a category of ${counts[cat]}`;
// The page as the change knows it: a bar, two rows, each category's set of cards for each row, and the cards.
// Each card's plate has a host, which keeps what the plates are told of it.
const cardOf = () => {
  const host = {};
  return { style: { visibility: '', opacity: '', translate: '' }, querySelector: () => host, host };
};
const pageOf = () => ({
  bar: { style: { setProperty() {}, removeProperty() {} } },
  rows: [{}, {}],
  layers: [0, 1].map(() => counts.map((_, cat) => ({ dataset: { current: String(cat === 0) } }))),
  cards: counts.map((n) => Array.from({ length: n }, cardOf)),
});
// Where the stops stand along each side, from the bar to the meeting: as measured on a wide screen, with the two
// sides of unequal length, and with the first row hard under the bar.
const WAYS = [
  [[0.104, 0.3657, 0.5286, 0.7348], [0.104, 0.3657, 0.5286, 0.7348]],
  [[0.09, 0.35, 0.5, 0.72], [0.13, 0.39, 0.56, 0.75]],
  [[0.004, 0.2, 0.31, 0.6], [0.004, 0.2, 0.31, 0.6]],
];
// How far down the stream has come: which places it is on, and whether it has reached the bar.
const REACH = [
  { name: 'on both rows', on: [true, true, true, true], bar: true },
  { name: 'on the first row', on: [true, true, false, false], bar: true },
  { name: 'at the bar', on: [false, false, false, false], bar: true },
  { name: 'above the bar', on: [false, false, false, false], bar: false },
];
const stopsOf = (at, reach) => ({ at, reached: () => reach.bar, on: (place) => reach.on[place] });
// A page at rest on a category, and presses on it: each a category and when, in seconds. The page has drawn a
// frame at rest before anything is pressed, and the plates are counted from there. The clock is held, as the
// proof scripts hold it, unless a check asks for it running.
const played = (presses, { stops = null, still = false, blanks = false, from = 0, held = true } = {}) => {
  world.still = still; world.blanks = blanks; world.now = 0; world.held = held;
  const page = pageOf(), swap = mountSwap(page, from);
  swap.bind(stops);
  world.frame(0);
  world.lit = 0;
  for (const [cat, t] of presses) { world.now = t; swap.press(cat); }
  return { page, swap, frame: world.frame };
};
const turnOf = (at, row) => C.length * (at[0][row ? 2 : 0] + at[1][row ? 2 : 0]) / 2;
const placeOf = (strike) => (strike.stop === 'top' ? strike.side : strike.stop === 'side' ? 2 + strike.side : -1);
const onPlace = (z, place) => z.cards.filter((c) => c.slot === place);
// Whole to a thousandth, so that a time that is a sum of others is not held to its last binary digit.
const whole = (z, place, cat) => { const cs = onPlace(z, place).filter((c) => c.alpha > 0.001); return cs.length === 1 && cs[0].cat === cat && cs[0].alpha > 0.999 && Math.abs(cs[0].dy) < 0.01 && !cs[0].leaving; };
const showing = (z, place) => onPlace(z, place).map((c) => `${named(c.cat)} ${c.alpha.toFixed(3)}`).join(' and ');
const pairs = counts.flatMap((_, from) => counts.map((_, to) => [from, to])).filter(([from, to]) => from !== to);
const each = (run) => { for (const [from, to] of pairs) for (const at of WAYS) for (const reach of REACH) run(from, to, at, reach, `${named(from)} to ${named(to)}, the stream ${reach.name}`); };

// The cross itself.
const done = C.fade;
check('the cross is over no later than the first strike can come',
  done > 0 && done <= C.seat && done <= 0.3,
  `the new card is whole ${ms(done)} ms after the press; a card is struck ${ms(C.seat)} ms after the surge reaches its row`);

// One press, from every category to every other, wherever the stream has come to.
const waits = [], moved = [], apart = [], late = [], sagged = [], torn = [], unstood = [];
each((from, to, at, reach, said) => {
  const { swap } = played([[to, 1]], { stops: stopsOf(at, reach), from });
  const both = (place) => place < counts[from] && place < counts[to];
  for (let u = 1; u <= Math.round(done * 1000) + 40; u++) {
    const z = swap.at(1 + u / 1000), told = (place) => onPlace(z, place).map((c) => `${c.cat === to ? 'new' : 'old'} ${c.alpha.toFixed(4)}`).join(' ');
    for (const place of PLACES) {
      if (u < Math.round(done * 1000) && place < counts[from] && !onPlace(z, place).some((c) => c.cat === from && c.alpha < 1)) waits.push(`${said}: place ${place} has not begun ${u} ms after the press`);
      // The old card and the new are one whole card between them, and one of them is the card on the place: the
      // one that is more there.
      const here = onPlace(z, place), on = here.filter((c) => !c.leaving);
      if (Math.abs(here.reduce((sum, c) => sum + c.alpha, 0) - 1) > 1e-9) torn.push(`${said}: ${u} ms after the press place ${place} shows ${told(place)}`);
      if (on.length !== 1 || here.some((c) => c.alpha > on[0].alpha)) unstood.push(`${said}: ${u} ms after the press place ${place} has ${on.length} cards on it, of ${told(place)}`);
      if (onPlace(z, place).some((c) => c.dy !== 0) || z.below[place] !== 0) moved.push(`${said}: place ${place} is moved ${u} ms after the press`);
      if (z.give[place] > 0 || z.clear[place] !== 0 || z.gone[place] !== Infinity) sagged.push(`${said}: at place ${place}, ${u} ms after the press`);
      // Every place that holds a card of both categories stands as the first place does.
      if (both(place) && told(place) !== told(0)) apart.push(`${said}: ${u} ms after the press place ${place} shows ${told(place)} and place 0 ${told(0)}`);
      if (u >= Math.round(done * 1000) && !whole(z, place, to)) late.push(`${said}: ${u} ms after the press place ${place} shows ${showing(z, place)}`);
    }
  }
});
check(`a press starts every card at once, whether the stream is on its row or not: none waits for the surge (${pairs.length} changes, ${WAYS.length} sets of stops, the stream at ${REACH.length} heights)`, waits.length === 0, few(waits));
check('every card changes in its place: none drops and none rises', moved.length === 0, few(moved));
check('the cards change together: at every ms each place shows as much of the old card and of the new as the others', apart.length === 0, few(apart));
check(`every card is whole ${ms(done)} ms after the press`, late.length === 0, few(late));
check('all through the cross the old card and the new are one whole card between them: no place is empty or dim', torn.length === 0, few(torn));
check('the one that is more there is the card on the place: the stream always has one to stand on', unstood.length === 0, few(unstood));
check('the stream is never asked to sag: under it no place is without a card', sagged.length === 0, few(sagged));

// The strikes of one press.
const told = (list) => list.map((s) => `${s.stop} ${s.side} at ${ms(s.t - 1)} ms, ${s.hard} hard, ${s.loose} loose`).join(', ');
const sorted = (list) => [...list].sort((a, b) => a.t - b.t || (a.stop + a.side < b.stop + b.side ? -1 : 1));
const wrong = [], order = [], stray = [];
each((from, to, at, reach, said) => {
  const { swap } = played([[to, 1]], { stops: stopsOf(at, reach), from });
  const due = [];
  if (reach.bar) for (const side of [0, 1]) {
    due.push({ t: 1, stop: 'bar', side, hard: C.knock, loose: C.loose });
    for (const place of [side, 2 + side]) if (reach.on[place] && place < counts[to]) due.push({ t: 1 + turnOf(at, place > 1) + C.seat, stop: place > 1 ? 'side' : 'top', side, hard: C.hard[place > 1 ? 1 : 0], loose: 1 });
    due.push({ t: 1 + C.length * at[side][1], stop: 'stone', side, hard: C.hard[2], loose: 1 });
    due.push({ t: 1 + C.length * at[side][3], stop: 'rail', side, hard: C.light, loose: C.loose });
  }
  const got = swap.strikes();
  if (told(sorted(got)) !== told(sorted(due))) wrong.push(`${said}: ${told(got) || 'none'}`);
  if (got.some((s, i) => i && s.t < got[i - 1].t)) order.push(said);
  for (const s of got) { const place = placeOf(s); if (place >= 0 && (!reach.on[place] || place >= counts[to])) stray.push(`${said}: place ${place} is struck`); }
});
check('the strikes are where they were: the bar at the press, a card seat after the surge reaches its row, the stone and the rail as it passes them', wrong.length === 0, few(wrong, 1));
check('they are told in the order they land', order.length === 0, few(order));
check('a card the stream is not on is not struck, and neither is a place the category has no card for', stray.length === 0 && counts.some((n) => n < PLACES.length), few(stray));

// The blanks on: a card the stream is not on is a blank, and what it will be changes with nothing to see.
const seen = [];
for (const [from, to] of pairs) {
  const { swap } = played([[to, 1]], { stops: stopsOf(WAYS[0], REACH[1]), blanks: true, from });
  for (let u = 0; u <= 400; u += 5) for (const place of [2, 3]) if (!whole(swap.at(1 + u / 1000), place, to)) seen.push(`${named(from)} to ${named(to)}: place ${place}, ${u} ms after the press`);
}
check('with the blanks on, a card the stream is not on changes with nothing to see', seen.length === 0, few(seen));

// Presses that come inside a change: two and three of them, from a few ms apart to more than a whole change, over
// the first two categories and one of each shorter length.
const GAPS = [0.004, 0.02, 0.066, 0.075, 0.1, 0.149, 0.151, 0.18, 0.206, 0.25, 0.301, 0.4, 0.62, 0.9];
const some = [...new Set([0, 1, ...[3, 2, 1].map((n) => counts.indexOf(n))])];
const runs = [];
for (const a of some) for (const b of some) for (const g1 of GAPS) {
  if (a === 0 || b === a) continue;
  runs.push([[a, 1], [b, 1 + g1]]);
  for (const c of some) for (const g2 of GAPS) if (c !== b) runs.push([[a, 1], [b, 1 + g1], [c, 1 + g1 + g2]]);
}
const lost = [], dim = [], bare = [], early = [], held = [], sunk = [], faint = [];
// With the first row hard under the bar its strike is due while a card pressed for a moment later is still coming.
for (const presses of runs) for (const [at, reach] of [[WAYS[1], REACH[0]], [WAYS[1], REACH[1]], [WAYS[2], REACH[0]]]) {
  const { swap } = played(presses, { stops: stopsOf(at, reach) });
  const said = `${presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', ')}, the stream ${reach.name}`;
  const last = presses[presses.length - 1], end = swap.at(last[1] + 3);
  for (const place of PLACES) if (!whole(end, place, last[0])) lost.push(`${said}: place ${place} ends on ${showing(end, place)}`);
  for (const s of swap.strikes()) {
    const place = placeOf(s);
    if (place < 0) continue;
    // The press a strike is of is the last one before it: a later press cuts off what an earlier one had not struck.
    const of = [...presses].reverse().find(([, t]) => t <= s.t), z = swap.at(s.t), first = of[1] + turnOf(at, place > 1) + C.seat;
    if (place >= counts[of[0]]) bare.push(`${said}: place ${place} is struck at ${ms(s.t - 1)} ms`);
    else if (!whole(z, place, of[0])) dim.push(`${said}: place ${place} is struck at ${ms(s.t - 1)} ms showing ${showing(z, place)}`);
    if (s.t < first - 1e-9) early.push(`${said}: place ${place} is struck ${ms(first - s.t)} ms early`);
    if (s.t - first >= done) held.push(`${said}: place ${place} is struck ${ms(s.t - first)} ms late`);
  }
  for (let u = 0; u <= 1500; u += 29) { const z = swap.at(1 + u / 1000); if (z.give.some((g) => g > 0) || z.clear.some((c) => c !== 0)) { sunk.push(`${said}: ${u} ms after the first press`); break; } }
  // Whatever the presses, a place holds one whole card between the cards on it, one of them is the card on the
  // place, and no card is crossed with itself.
  for (let u = 0; u <= Math.round((last[1] - 1) * 1000) + 320; u += 17) {
    const z = swap.at(1 + u / 1000);
    const off = PLACES.find((place) => { const here = onPlace(z, place); return Math.abs(here.reduce((sum, c) => sum + c.alpha, 0) - 1) > 1e-9 || here.filter((c) => !c.leaving).length !== 1 || new Set(here.map((c) => c.cat)).size !== here.length; });
    if (off !== undefined) { faint.push(`${said}: ${u} ms after the first press place ${off} shows ${showing(z, off)}`); break; }
  }
}
check(`presses inside a change end on the last one pressed, with every card whole (${runs.length} runs of two and three presses)`, lost.length === 0, few(lost, 2));
check('no strike finds a card that is not whole yet', dim.length === 0, few(dim, 2));
check('no strike lands on a place with no card', bare.length === 0, few(bare, 2));
check('a strike is never early, and is held back for a card still coming on by less than one change', early.length === 0 && held.length === 0, few([...early, ...held], 2));
check('however the presses come, the stream is never asked to sag', sunk.length === 0, few(sunk, 2));
check('however the presses come, a place holds one whole card between the cards on it, and no card is crossed with itself', faint.length === 0, few(faint, 2));

// Where no stream runs, and for a visitor who asked for less motion.
const plainly = [], atOnce = [];
for (const [from, to] of pairs) {
  const none = played([[to, 1]], { from });
  const mid = none.swap.at(1 + C.in + (C.seat - C.in) * 0.8), end = none.swap.at(1 + C.seat);
  const rising = PLACES.filter((place) => place < counts[from] && place < counts[to]).every((place) => onPlace(mid, place).some((c) => c.cat === to && c.dy > 0));
  if (!rising || none.swap.strikes().length || !PLACES.every((place) => whole(end, place, to))) plainly.push(`${named(from)} to ${named(to)}`);
  for (const stops of [null, stopsOf(WAYS[0], REACH[0])]) {
    const calm = played([[to, 1]], { stops, still: true, from });
    if (calm.swap.strikes().length || !PLACES.every((place) => whole(calm.swap.at(1), place, to))) atOnce.push(`${named(from)} to ${named(to)}${stops ? ', with the stream' : ''}`);
  }
}
check('where no stream runs the cards change as they did: at the press, by a drop and a rise, whole after seat, and nothing strikes', plainly.length === 0, few(plainly));
check('for a visitor who asked for less motion the change is at once, and nothing strikes', atOnce.length === 0, few(atOnce));

// A category picked before the stream had come: the change that began with no stream ends as it began.
const turned = [];
for (const [from, to] of pairs) {
  const none = played([[to, 1]], { from }), then = played([[to, 1]], { from });
  then.swap.bind(stopsOf(WAYS[0], REACH[0]));
  for (let u = 0; u <= 260; u += 4) {
    if (JSON.stringify(then.swap.at(1 + u / 1000).cards) === JSON.stringify(none.swap.at(1 + u / 1000).cards)) continue;
    turned.push(`${named(from)} to ${named(to)}: ${u} ms after the press the cards are not as with no stream`);
    break;
  }
  if (then.swap.strikes().length) turned.push(`${named(from)} to ${named(to)}: ${told(then.swap.strikes())}`);
}
check('a category picked before the stream had come changes as where no stream runs, whenever the stream comes', turned.length === 0, few(turned));

// The page's part, frame by frame at 120 a second: what a change under the stream writes on the cards.
const shifted = [], left = [], shares = [];
// How much of a card the page shows as it is written: none of one that is put away, all of one with no amount set.
const drawn = (card) => (card.style.visibility !== 'visible' ? 0 : card.style.opacity === '' ? 1 : Number(card.style.opacity));
for (const [from, to] of pairs) {
  const { page, frame, swap } = played([[to, 1]], { stops: stopsOf(WAYS[0], REACH[1]), from }), said = `${named(from)} to ${named(to)}`;
  let part = 0;
  for (let n = 0; n <= 480; n++) {
    world.now = 1 + n / 120;
    frame(world.now);
    // The sets lie in the categories' order, a later one over an earlier. Of the card that lies over the other the
    // page shows what is drawn of it, and of the one beneath what the one over it leaves. Each is to be the
    // card's amount, to the thousandth the page is written in.
    const z = swap.at(world.now);
    for (const place of PLACES) {
      const here = onPlace(z, place).filter((c) => place < counts[c.cat]).sort((a, b) => b.cat - a.cat);
      if (onPlace(z, place).length < 2) continue;
      let over = 1;
      for (const c of here) {
        const share = over * drawn(page.cards[c.cat][place]);
        if (Math.abs(share - c.alpha) > 0.00051) shares.push(`${said}: ${ms(n / 120)} ms after the press place ${place} shows ${share.toFixed(3)} of ${named(c.cat)}, which is ${c.alpha.toFixed(3)} there`);
        over -= share;
      }
    }
    for (const set of page.cards) for (const card of set) {
      if (!['', '0 0.00px'].includes(card.style.translate)) shifted.push(`${said}: a card is moved ${card.style.translate}, ${ms(n / 120)} ms after the press`);
      if (card.style.opacity !== '') part += 1;
    }
  }
  if (!part) shifted.push(`${said}: no card was ever part shown, so nothing crossed`);
  page.cards.forEach((set, cat) => set.forEach((card, place) => {
    if (card.style.visibility !== (cat === to ? 'visible' : 'hidden') || card.style.opacity !== '' || card.style.translate !== '') left.push(`${said}: place ${place} of ${named(cat)} is left ${card.style.visibility}, opacity ${card.style.opacity || 'unset'}`);
  }));
  page.layers.forEach((row, r) => row.forEach((layer, cat) => { if ((layer.dataset.current === 'true') !== (cat === to)) left.push(`${said}: row ${r} is left with ${named(cat)} ${layer.dataset.current === 'true' ? 'in' : 'out of'} its layout`); }));
}
check('on the page a change under the stream writes how much of a card shows, and moves none', shifted.length === 0, few(shifted, 2));
check('what the page shows of each card in a cross is its amount: the one beneath whole, the one over it coming or going, and a card with no other by its own', shares.length === 0, few(shares, 2));
check('at its end the cards of the category picked show whole, every other is put away, and each row is laid out by it', left.length === 0, few(left, 2));

// The plates a change lights, with the clock running: the press, and the frames after it at 120, 60 and 20 a
// second. What a press lights is counted to the frame after it.
const RATES = [120, 60, 20];
// How much of a place is covered by the cards the page shows on it, a later category's lying over an earlier's.
const cover = (page, place) => {
  let over = 1;
  for (let cat = counts.length - 1; cat >= 0; cat--) if (place < counts[cat]) over *= 1 - drawn(page.cards[cat][place]);
  return 1 - over;
};
// What a change is given: every card whole 300 ms after the press, or sooner.
const GIVEN = 0.3;
const many = [], thin = [], waited = [], amiss = [], astray = [], tardy = [], borne = [];
for (const [from, to] of pairs) for (const reach of [REACH[0], REACH[1]]) for (const blanks of [false, true]) for (const rate of RATES) {
  const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], reach), blanks, from, held: false });
  const said = `${named(from)} to ${named(to)}, the stream ${reach.name}${blanks ? ', the blanks on' : ''}, at ${rate} frames a second`;
  // The press lights the first of the new cards, and each frame from the second on as many more.
  const by = Math.ceil(counts[to] / C.plates);
  world.now = 1;
  swap.press(to);
  let since = world.lit, all = 0;
  for (let n = 1; n <= rate / 2; n++) {
    world.now = 1 + n / rate;
    const before = world.lit;
    frame(world.now);
    since += world.lit - before;
    if (since > C.plates) many.push(`${said}: ${since} plates are lit by frame ${n}`);
    all += since; since = 0;
    const z = swap.at(world.now);
    page.cards.forEach((set, cat) => set.forEach((card, place) => {
      if (!['', '0 0.00px'].includes(card.style.translate)) borne.push(`${said}: at frame ${n} place ${place} of ${named(cat)} is moved ${card.style.translate}`);
      // Once the cross is over, the cards of the category picked are whole and every other is put away.
      if (n / rate < done + 1e-9) return;
      if (card.style.visibility !== (cat === to ? 'visible' : 'hidden') || card.style.opacity !== '') tardy.push(`${said}: at frame ${n}, ${ms(n / rate)} ms after the press, place ${place} of ${named(cat)} is ${card.style.visibility}, opacity ${card.style.opacity || 'unset'}`);
    }));
    for (const place of PLACES) {
      const fresh = place < counts[to] ? page.cards[to][place] : null;
      // No place that holds a card of both categories is empty or dim, whether its new card has come or waits.
      if (fresh && place < counts[from] && Math.abs(cover(page, place) - 1) > 0.00051) thin.push(`${said}: at frame ${n} place ${place} is ${cover(page, place).toFixed(3)} covered`);
      if (fresh && n >= by && fresh.style.visibility !== 'visible') waited.push(`${said}: at frame ${n} the new card of place ${place} is not in view`);
      // From then on the page shows of each card its amount, as under a held clock.
      if (n < by || onPlace(z, place).length < 2) continue;
      let over = 1;
      for (const c of onPlace(z, place).filter((k) => place < counts[k.cat]).sort((a, b) => b.cat - a.cat)) {
        const share = over * drawn(page.cards[c.cat][place]);
        if (Math.abs(share - c.alpha) > 0.00051) amiss.push(`${said}: at frame ${n} place ${place} shows ${share.toFixed(3)} of ${named(c.cat)}, which is ${c.alpha.toFixed(3)} there`);
        over -= share;
      }
    }
  }
  if (all !== counts[to]) many.push(`${said}: ${all} plates are lit in all, for ${counts[to]} new cards`);
  page.cards.forEach((set, cat) => set.forEach((card, place) => {
    if (card.style.visibility !== (cat === to ? 'visible' : 'hidden') || card.style.opacity !== '' || card.style.translate !== '') astray.push(`${said}: place ${place} of ${named(cat)} is left ${card.style.visibility}, opacity ${card.style.opacity || 'unset'}`);
  }));
}
check(`with the clock running a change lights no more than ${C.plates} plates between one frame and the next, a press's own counted to the frame after it, and each new card's once`, many.length === 0 && C.plates >= 1 && C.plates <= 2, few(many, 2) || `${C.plates} plates a frame, where a row's turn lit two`);
check('a place whose new card waits is left whole as it stands: no place is empty or dim', thin.length === 0, few(thin, 2));
check(`no new card waits longer than that takes: four are in view ${Math.ceil(PLACES.length / C.plates)} frames after the press`, waited.length === 0, few(waited, 2));
check('from then on the page shows of each card its amount, and at the end the cards of the category picked whole and every other put away', amiss.length === 0 && astray.length === 0, few([...amiss, ...astray], 2));
check(`so with the clock running every card is whole from the first frame after the cross's ${ms(done)} ms, at ${RATES.join(', ')} frames a second: inside the ${ms(GIVEN)} ms a change is given, and none is moved`, tardy.length === 0 && borne.length === 0 && done + 1 / Math.min(...RATES) <= GIVEN, few([...tardy, ...borne], 2) || `the cross takes ${ms(done)} ms and a frame ${ms(1 / Math.min(...RATES))} ms`);

// The rows together, as a screen shows them: at 120 and 60 frames a second, with the press made at five moments
// between two frames. How much of the new card the page shows on each place, frame by frame.
const seenOf = (page, place, cat) => {
  let over = 1;
  for (let k = counts.length - 1; k > cat; k--) if (place < counts[k]) over *= 1 - drawn(page.cards[k][place]);
  return over * drawn(page.cards[cat][place]);
};
const behind = [];
for (const [from, to] of pairs) for (const rate of [120, 60]) for (const lead of [0.02, 0.25, 0.5, 0.75, 1]) {
  const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], REACH[0]), from, held: false });
  const said = `${named(from)} to ${named(to)}, at ${rate} frames a second, the press ${ms(lead / rate)} ms before a frame`;
  world.now = 1;
  swap.press(to);
  const fresh = PLACES.filter((place) => place < counts[to]);
  const first = fresh.map(() => 0), tenth = fresh.map(() => 0), full = fresh.map(() => 0);
  for (let n = 1; n <= rate / 2; n++) {
    world.now = 1 + (n - 1 + lead) / rate;
    frame(world.now);
    const seen = fresh.map((place) => seenOf(page, place, to));
    const most = Math.max(...seen);
    fresh.forEach((place, i) => {
      if (!first[i] && page.cards[to][place].style.visibility === 'visible') first[i] = n;
      if (!tenth[i] && seen[i] > 0.1) tenth[i] = n;
      if (!full[i] && seen[i] > 0.999) full[i] = n;
      // A card that waits misses no more than next to nothing of what the others show.
      if (!first[i] && most >= 0.05) behind.push(`${said}: at frame ${n} place ${place} waits while another shows ${most.toFixed(3)} of its new card`);
    });
  }
  if (first.some((n) => n < 1 || n > 2)) behind.push(`${said}: the new cards come into view at frames ${first.join(', ')}`);
  if (tenth.some((n) => n !== tenth[0]) || !tenth[0]) behind.push(`${said}: the new cards first show above a tenth of themselves at frames ${tenth.join(', ')}`);
  if (full.some((n) => n !== full[0]) || !full[0]) behind.push(`${said}: the new cards are whole at frames ${full.join(', ')}`);
}
check('the cards that wait are not seen to come after the others: at 120 and 60 frames a second, wherever the press falls between two frames, they miss one frame in which the others show less than a twentieth of themselves, and the four first show above a tenth in one frame and are whole in one frame', behind.length === 0, few(behind, 2));

// Presses inside a change with the clock running, at 60 frames a second: each press is made at its own time,
// between two frames.
const crowd = [], gap = [], adrift = [];
for (const presses of runs.filter((_, i) => i % 7 === 0)) {
  const { page, frame, swap } = played([], { stops: stopsOf(WAYS[1], REACH[0]), held: false });
  const said = `${presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', ')}`;
  const last = presses[presses.length - 1], shared = Math.min(counts[0], ...presses.map(([cat]) => counts[cat]));
  let since = 0, next = 0;
  for (let n = 1; n <= (last[1] - 1 + 0.6) * 60; n++) {
    const now = 1 + n / 60;
    while (next < presses.length && presses[next][1] <= now) { const before = world.lit; world.now = presses[next][1]; swap.press(presses[next][0]); since += world.lit - before; next++; }
    world.now = now;
    const before = world.lit;
    frame(now);
    since += world.lit - before;
    if (since > C.plates) crowd.push(`${said}: ${since} plates are lit by frame ${n}`);
    since = 0;
    for (let place = 0; place < shared; place++) if (Math.abs(cover(page, place) - 1) > 0.00051) gap.push(`${said}: at frame ${n} place ${place} is ${cover(page, place).toFixed(3)} covered`);
  }
  page.cards.forEach((set, cat) => set.forEach((card, place) => {
    if (card.style.visibility !== (cat === last[0] ? 'visible' : 'hidden') || card.style.opacity !== '') adrift.push(`${said}: place ${place} of ${named(cat)} is left ${card.style.visibility}, opacity ${card.style.opacity || 'unset'}`);
  }));
}
check('however the presses come with the clock running, no more plates are lit between two frames, no place is empty or dim, and the cards end whole on the last one pressed', crowd.length === 0 && gap.length === 0 && adrift.length === 0, few([...crowd, ...gap, ...adrift], 2));

// Where nothing is spread: a held clock, a page with no stream, a visitor who asked for less motion.
const spread = [];
for (const [from, to] of pairs) {
  const said = `${named(from)} to ${named(to)}`;
  played([[to, 1]], { stops: stopsOf(WAYS[0], REACH[0]), from });
  if (world.lit !== counts[to]) spread.push(`${said}: under a held clock the press lights ${world.lit} of ${counts[to]}`);
  // A clock that is held just after a press, at the press's own time, shows that frame whole as well.
  const caught = played([], { stops: stopsOf(WAYS[0], REACH[0]), from, held: false });
  world.now = 1; caught.swap.press(to); world.held = true; caught.frame(1);
  if (world.lit !== counts[to]) spread.push(`${said}: a clock held just after the press shows ${world.lit} of ${counts[to]} new cards`);
  played([[to, 1]], { stops: stopsOf(WAYS[0], REACH[0]), still: true, from, held: false });
  if (world.lit !== counts[to]) spread.push(`${said}: with less motion asked for the press lights ${world.lit} of ${counts[to]}`);
  const none = played([[to, 1]], { from, held: false });
  let came = 0;
  for (let n = 1; n <= 30 && !came; n++) { world.now = 1 + n / 60; none.frame(world.now); came = world.lit; }
  if (came !== counts[to]) spread.push(`${said}: with no stream the first frame to show a new card shows ${came} of ${counts[to]}`);
}
check('a held clock shows every new card in its frame, and so do a page with no stream and a visitor who asked for less motion, as they did', spread.length === 0, few(spread));

// ---- with no surge sent: the cards as they are with it, and the strikes at the press
C.surge = false;
{
  // The same presses played with the surge sent and with none. What the cards do, as the change tells it at each
  // of the moments, in ms after the first press: every rule above is the surge's, and holds for both where the
  // two tell the same.
  const upTo = (end, step = 1) => Array.from({ length: Math.floor(end / step) + 1 }, (_, i) => i * step);
  const telling = (surge, presses, given, moments) => {
    C.surge = surge;
    const { swap } = played(presses, given);
    return moments.map((u) => { const z = swap.at(1 + u / 1000); return JSON.stringify([z.cards, z.below, z.shown, z.gone, z.clear]); });
  };
  const unlike = (said, presses, given, moments) => {
    const sent = telling(true, presses, given, moments), none = telling(false, presses, given, moments), at = sent.findIndex((line, i) => line !== none[i]);
    return at < 0 ? [] : [`${said}: ${moments[at]} ms after the first press the cards are not as with the surge sent`];
  };
  const apart = [], astray = [];
  each((from, to, at, reach, said) => { for (const blanks of [false, true]) apart.push(...unlike(`${said}${blanks ? ', the blanks on' : ''}`, [[to, 1]], { stops: stopsOf(at, reach), blanks, from }, upTo(Math.round(done * 1000) + 40))); });
  const sample = runs.filter((_, i) => i % 7 === 0);
  for (const presses of sample) for (const [at, reach] of [[WAYS[1], REACH[0]], [WAYS[1], REACH[1]], [WAYS[2], REACH[0]]]) {
    astray.push(...unlike(`${presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', ')}, the stream ${reach.name}`, presses, { stops: stopsOf(at, reach) }, upTo(Math.round((presses[presses.length - 1][1] - 1) * 1000) + 320, 7)));
  }
  check(`with no surge sent the cards change as they do with it sent, to the number: at every ms of one press, from every category to every other, wherever the stream has come to, the blanks off and on (${pairs.length} changes, ${WAYS.length} sets of stops, the stream at ${REACH.length} heights)`, apart.length === 0, few(apart, 2));
  check(`and so however two and three presses come (${sample.length} runs, the stream on both rows and on the first)`, astray.length === 0 && sample.some((presses) => presses.length === 3 && presses[2][1] - 1 < done), few(astray, 2));

  // On the page, with the clock running: what is written on every card and which set each row is laid out by,
  // frame by frame, and how many plates have been lit by then. The presses are made at their own times, between
  // two frames.
  const writing = (surge, presses, given, rate) => {
    C.surge = surge;
    const { page, frame, swap } = played([], { ...given, held: false }), seen = [];
    let next = 0;
    for (let n = 1; n <= Math.ceil((presses[presses.length - 1][1] - 1 + 0.5) * rate); n++) {
      const now = 1 + (n - 0.5) / rate;
      while (next < presses.length && presses[next][1] <= now) { world.now = presses[next][1]; swap.press(presses[next][0]); next++; }
      world.now = now;
      frame(now);
      seen.push(`${world.lit} ${page.cards.map((set) => set.map((card) => `${card.style.visibility}|${card.style.opacity}|${card.style.translate}`).join()).join(';')} ${page.layers.map((row) => row.map((layer) => layer.dataset.current).join()).join(';')}`);
    }
    return seen;
  };
  const unwritten = [];
  const written = (said, presses, given, rate) => {
    const sent = writing(true, presses, given, rate), none = writing(false, presses, given, rate), at = sent.findIndex((line, i) => line !== none[i]);
    if (at >= 0) unwritten.push(`${said}, at ${rate} frames a second: frame ${at + 1} is not written as with the surge sent`);
  };
  for (const [from, to] of pairs) for (const reach of [REACH[0], REACH[1]]) for (const blanks of [false, true]) for (const rate of RATES) written(`${named(from)} to ${named(to)}, the stream ${reach.name}${blanks ? ', the blanks on' : ''}`, [[to, 1]], { stops: stopsOf(WAYS[0], reach), blanks, from }, rate);
  for (const presses of sample) written(presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', '), presses, { stops: stopsOf(WAYS[1], REACH[0]) }, 60);
  C.surge = false;
  check(`and so on the page with the clock running: every frame writes on each card and each row what it writes with the surge sent, and has lit as many plates, at ${RATES.join(', ')} frames a second and with presses inside a change`, unwritten.length === 0, few(unwritten, 2));

  // The strikes of one press, as they are told: the bar, the first row's cards, the second row's, the stones and
  // the rail, and of each the left side first.
  const toldOf = (list) => list.map((s) => `${s.stop} ${s.side} at ${ms(s.t - 1)} ms, ${s.hard} hard, ${s.loose} loose`).join(', ');
  const wrong = [], stray = [], along = [], unlit = [];
  each((from, to, at, reach, said) => {
    const { swap } = played([[to, 1]], { stops: stopsOf(at, reach), from });
    const due = [];
    if (reach.bar) {
      for (const side of [0, 1]) due.push({ t: 1, stop: 'bar', side, hard: C.knock, loose: C.loose });
      for (const row of [0, 1]) for (const side of [0, 1]) { const place = 2 * row + side; if (reach.on[place] && place < counts[to] && place < counts[from]) due.push({ t: 1, stop: row ? 'side' : 'top', side, hard: C.hard[row], loose: 1 }); }
      for (const side of [0, 1]) due.push({ t: 1, stop: 'stone', side, hard: C.hard[2], loose: 1 });
      for (const side of [0, 1]) due.push({ t: 1, stop: 'rail', side, hard: C.light, loose: C.loose });
    }
    const got = swap.strikes();
    if (toldOf(got) !== toldOf(due)) wrong.push(`${said}: ${toldOf(got) || 'none'}`);
    for (const s of got) { const place = placeOf(s); if (place >= 0 && (!reach.on[place] || place >= counts[to] || place >= counts[from])) stray.push(`${said}: place ${place} is struck`); }
    if (swap.fronts().length) along.push(`${said}: ${swap.fronts().length} fronts are sent`);
    for (let u = 0; u <= 1500; u += 50) { const z = swap.at(1 + u / 1000); if (z.fronts.length || z.met !== 0) { along.push(`${said}: ${u} ms after the press a front runs or the meeting is lit`); break; } }
    // Where the stream has come down to the bar the bar is knocked and the stones flare, at the press.
    const z = swap.at(1);
    if (reach.bar ? z.knock !== C.jolt || z.stone.some((v) => v !== 1) : z.knock !== 0 || z.stone.some((v) => v !== 0)) unlit.push(`${said}: at the press the bar is knocked ${z.knock} and the stones flare ${z.stone.join(' and ')}`);
  });
  check("with no surge sent every strike is at the press and in its place: each end of the bar, the first row's cards, the second row's, the stones and the rail, the two sides together and told from the top down", wrong.length === 0, few(wrong, 1));
  check(`each card's strike is no weaker than it was: ${C.hard[0]} hard on the first row and ${C.hard[1]} on the second, no less than 0.87 and 0.81, with every shard thrown`, wrong.length === 0 && C.hard[0] >= 0.87 && C.hard[1] >= 0.81, `${C.hard[0]} and ${C.hard[1]}; or a card's strike is not as told`);
  check('a card the stream is not on is not struck, nor a place the category has no card for, nor a place that holds no card at the press', stray.length === 0 && counts.some((n) => n < PLACES.length), few(stray));
  check('nothing runs along the stream and nothing meets: no front is sent; the bar is knocked and the stones flare at the press, as they did', along.length === 0 && unlit.length === 0, few([...along, ...unlit], 2));

  // Two presses, the second from a few ms after the first to well after its cross. The second press's cross sets
  // out at the press, or as the first one's ends if that is still running: its strikes come then, on the cards the
  // first press brought, and the bar's at the press.
  const rank = (s) => ['bar', 'top', 'side', 'stone', 'rail'].indexOf(s.stop);
  const mistold = [];
  let latest = 0, waited = 0;
  for (const a of some) for (const b of some) for (const g of GAPS) for (const reach of [REACH[0], REACH[1]]) {
    if (a === 0 || b === a) continue;
    const { swap } = played([[a, 1], [b, 1 + g]], { stops: stopsOf(WAYS[0], reach) });
    const said = `${named(a)}, then ${named(b)} ${ms(g)} ms after it, the stream ${reach.name}`;
    const out = g < done ? 1 + done : 1 + g;
    if (out > 1 + g) waited += 1;
    latest = Math.max(latest, out - (1 + g));
    const due = [];
    for (const [cat, was, at, others] of [[a, 0, 1, 1], [b, a, 1 + g, out]]) {
      for (const side of [0, 1]) due.push({ t: at, stop: 'bar', side, hard: C.knock, loose: C.loose });
      for (const row of [0, 1]) for (const side of [0, 1]) { const place = 2 * row + side; if (reach.on[place] && place < counts[cat] && place < counts[was]) due.push({ t: others, stop: row ? 'side' : 'top', side, hard: C.hard[row], loose: 1 }); }
      for (const side of [0, 1]) due.push({ t: others, stop: 'stone', side, hard: C.hard[2], loose: 1 }, { t: others, stop: 'rail', side, hard: C.light, loose: C.loose });
    }
    due.sort((x, y) => x.t - y.t || rank(x) - rank(y) || x.side - y.side);
    if (toldOf(swap.strikes()) !== toldOf(due)) mistold.push(`${said}: ${toldOf(swap.strikes())}, where it is to be ${toldOf(due)}`);
  }
  check(`the bar is struck at each press, and the rest of a second press's strikes come as its cross sets out, on the cards the first press brought: at the press, or as the first cross ends if it was still running, no more than ${ms(done)} ms after the press (${waited} of the runs wait, the longest ${ms(latest)} ms)`, mistold.length === 0 && waited > 0 && latest > 0 && latest < done, few(mistold, 1));

  // Two and three presses, however they come. The bar's strikes are at the presses. Each of the others is of the
  // last press before it, comes no more than a cross after that press with every other of the same press, and
  // finds a whole card on its place. A press that another passes over before its strikes are due strikes the bar
  // and nothing else.
  const amiss = [];
  let slowest = 0, passed = 0;
  for (const presses of runs) for (const [at, reach] of [[WAYS[1], REACH[0]], [WAYS[1], REACH[1]], [WAYS[2], REACH[0]]]) {
    const { swap } = played(presses, { stops: stopsOf(at, reach) });
    const said = `${presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', ')}, the stream ${reach.name}`;
    const got = swap.strikes(), bars = got.filter((s) => s.stop === 'bar');
    if (bars.length !== 2 * presses.length || presses.some(([, t]) => bars.filter((s) => s.t === t).length !== 2)) amiss.push(`${said}: the bar is struck at ${bars.map((s) => ms(s.t - 1)).join(', ')} ms`);
    if (presses.some(([, t]) => !got.some((s) => s.stop !== 'bar' && [...presses].reverse().find(([, when]) => when <= s.t)[1] === t))) passed += 1;
    for (const s of got) {
      if (s.stop === 'bar') continue;
      const of = [...presses].reverse().find(([, t]) => t <= s.t), place = placeOf(s), wait = s.t - of[1];
      slowest = Math.max(slowest, wait);
      if (wait > done + 1e-9) amiss.push(`${said}: the ${s.stop} is struck ${ms(wait)} ms after its press`);
      if (got.some((o) => o.stop !== 'bar' && o.t !== s.t && [...presses].reverse().find(([, t]) => t <= o.t) === of)) amiss.push(`${said}: the strikes of the press at ${ms(of[1] - 1)} ms do not come together`);
      if (place < 0) continue;
      const stood = onPlace(swap.at(s.t), place).find((c) => c.alpha > 0.999);
      if (!reach.on[place] || place >= counts[of[0]] || !stood || place >= counts[stood.cat]) amiss.push(`${said}: place ${place} is struck at ${ms(s.t - 1)} ms showing ${showing(swap.at(s.t), place)}`);
    }
  }
  check(`however the presses come the bar is struck at each press, and every other strike comes with the rest of its press's, no more than ${ms(done)} ms after it (the latest ${ms(slowest)} ms), on a place that holds a whole card and that the stream is on (${runs.length} runs of two and three presses, ${passed} with a press that is passed over)`, amiss.length === 0 && slowest <= done + 1e-9 && passed > 0, few(amiss, 2));

  // Where no stream runs, and for a visitor who asked for less motion: the same change whichever way is set, on
  // the page as well, with nothing struck and the bar not knocked. With less motion it is at once.
  const differs = [];
  for (const [from, to] of pairs) for (const [stops, still] of [[null, false], [null, true], [stopsOf(WAYS[0], REACH[0]), true]]) {
    const said = `${named(from)} to ${named(to)}${stops ? ', with the stream' : ''}${still ? ', less motion asked for' : ''}`;
    const one = (surge) => {
      C.surge = surge;
      const { swap, page, frame } = played([[to, 1]], { stops, still, from }), seen = [];
      if (still && (!PLACES.every((place) => whole(swap.at(1), place, to)) || page.cards.some((set, cat) => set.some((card) => card.style.visibility !== (cat === to ? 'visible' : 'hidden') || card.style.opacity !== '' || card.style.translate !== '')))) differs.push(`${said}: the change is not at once`);
      for (let u = 0; u <= 300; u += 4) {
        world.now = 1 + u / 1000;
        frame(world.now);
        const z = swap.at(world.now);
        if (swap.strikes().length || z.knock !== 0) { differs.push(`${said}: ${u} ms after the press ${swap.strikes().length} strikes, the bar knocked ${z.knock}`); break; }
        seen.push(JSON.stringify([z.cards, z.give, z.below, z.shown, page.cards.map((set) => set.map((card) => card.style))]));
      }
      return seen.join('\n');
    };
    if (one(true) !== one(false)) differs.push(`${said}: the change is not the same with the surge sent and with none`);
  }
  C.surge = false;
  check('where no stream runs the change is the drop and the rise it was, and for a visitor who asked for less motion it is at once: the same whichever way is set, with nothing struck and the bar not knocked', differs.length === 0, few(differs, 2));

  // A card that goes keeps the light it has while its place crosses, and one that comes in a frame that lights
  // a plate for the first time: its plate is not lit again in that time (setKept in src/metal/renderer.ts). The
  // strike goes as the cross sets out and its knock moves both cards of the place, which lit again for where
  // they are would be two more plates in the frames that light the new cards. The plates here only keep what
  // they are told. First the renderer's own lines: a plate is made keeping nothing, one line says otherwise, one
  // reads it, and nothing but the change asks.
  const renderer = readFileSync(path.join(root, 'src/metal/renderer.ts'), 'utf8');
  const times = (text, what) => text.split(what).length - 1;
  const sources = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? sources(path.join(dir, entry.name)) : /\.tsx?$/.test(entry.name) ? [path.join(dir, entry.name)] : []));
  const askers = sources(path.join(root, 'src')).filter((file) => readFileSync(file, 'utf8').includes('setKept(')).map((file) => path.relative(root, file).split(path.sep).join('/')).sort();
  const unkept = [
    [times(renderer, 'kept: false') === 1 && times(renderer, 'kept: true') === 0, 'a plate is made keeping nothing'],
    [times(renderer, 'p.kept = on;') === 1 && (renderer.match(/\.kept\s*=(?!=)/g) ?? []).length === 1, 'setKept alone says whether a plate keeps its light'],
    [times(renderer, 'if (p.kept && p.sig) continue;') === 1 && (renderer.match(/\.kept\b/g) ?? []).length === 2, 'drawAll alone reads it, and passes over a plate that keeps its light once it has been lit'],
    [askers.join() === 'src/metal/renderer.ts,src/stream/surge.ts' && times(renderer, 'setKept(') === 1, 'src/stream/surge.ts alone asks a plate to keep its light'],
  ].filter(([ok]) => !ok).map(([, what]) => `not found: ${what}`);
  // Where no card crosses none is ever told: no stream, or less motion asked for. Nor with the surge sent, where
  // a strike finds its cross done.
  const keeping = (page) => page.cards.flatMap((set, cat) => set.flatMap((card, place) => (card.host.kept ? [`place ${place} of ${named(cat)}`] : []))).sort();
  for (const [from, to] of pairs) for (const [why, stops, still, surge] of [['with no stream', null, false, false], ['for a visitor who asked for less motion', stopsOf(WAYS[0], REACH[0]), true, false], ['with the surge sent', stopsOf(WAYS[0], REACH[0]), false, true]]) for (const held of [true, false]) {
    C.surge = surge;
    const { page, frame, swap } = played([], { stops, still, from, held });
    world.now = 1;
    swap.press(to);
    for (let n = 1; n <= 60; n++) { world.now = 1 + n / 60; frame(world.now); }
    if (page.cards.some((set) => set.some((card) => card.host.told))) unkept.push(`${named(from)} to ${named(to)} ${why}${held ? ', the clock held' : ''}: a card was told to keep its light`);
  }
  C.surge = false;
  check('a plate keeps its light only when told, and only the change tells it: it is made keeping nothing, one line says otherwise and one reads it, to pass over a plate that has been lit once, and nothing but the change asks; where no stream runs, for a visitor who asked for less motion and with the surge sent no card is ever told', unkept.length === 0, few(unkept, 2));

  // One press with the clock running, wherever the stream has come to, and with the clock held: at the press and
  // at every frame, which cards keep their light. Then presses inside a cross, at 60 frames a second. A card
  // crosses while it is less than whole on its place and has not moved from it. The card that goes from such a
  // place keeps its light for as long. The one that comes keeps its own only where a plate has been lit for the
  // first time since the last frame, and never with the clock held. Which of two is the one that comes is read
  // off the change's own numbers, not off the order it tells them in: it is there as much as the change says the
  // new card shows, and where the two are there alike it is the one there is more of a moment later. On the page
  // no place then has two cards in view that may be lit again.
  const here = (c) => c.slot < counts[c.cat];
  const placed = (c) => `place ${c.slot} of ${named(c.cat)}`;
  const crossers = (z) => z.cards.filter((c) => here(c) && z.cards.some((o) => o.slot === c.slot && here(o) && o.dy === 0 && o.alpha < 1)).map(placed).sort();
  const comes = (swap, t, z, c) => c.alpha === z.shown[c.slot] && (c.alpha !== 0.5 || swap.at(t + 1e-6).cards.some((o) => o.slot === c.slot && o.cat === c.cat && o.alpha > c.alpha));
  // The cards that are to keep their light at t, where since plates have been lit since the last frame.
  const keepers = (swap, t, since) => { const z = swap.at(t), under = crossers(z); return z.cards.filter((c) => under.includes(placed(c)) && (since > 0 || !comes(swap, t, z, c))).map(placed).sort(); };
  const twice = (page) => PLACES.filter((place) => page.cards.filter((set) => set[place] && set[place].style.visibility === 'visible' && !set[place].host.kept).length > 1);
  const inView = (page, place, on) => page.cards.filter((set) => set[place] && set[place].style.visibility === 'visible' && set[place].host.kept === on).length;
  const miskept = [], clung = [];
  let kept = 0, both = 0, freed = 0;
  for (const [from, to] of pairs) for (const reach of REACH) for (const rate of [120, 60, 20, 0]) for (const lead of rate ? [0.02, 0.5, 1] : [1]) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], reach), from, held: !rate });
    const said = `${named(from)} to ${named(to)}, the stream ${reach.name}, ${rate ? `at ${rate} frames a second, the press ${ms(lead / rate)} ms before a frame` : 'the clock held'}`;
    world.now = 1;
    const lit = world.lit;
    swap.press(to);
    // What the press itself lit counts toward the frame that follows it. A held clock counts nothing.
    let since = rate ? world.lit - lit : 0, most = 0;
    const look = (when) => {
      const want = keepers(swap, world.now, since), got = keeping(page);
      most = Math.max(most, got.length);
      if (got.join() !== want.join()) miskept.push(`${said}: ${when} ${got.join(', ') || 'no card'} keeps its light, where the cards to keep theirs are ${want.join(', ') || 'none'} (${since} plates lit since the last frame)`);
      if (twice(page).length) miskept.push(`${said}: ${when} place ${twice(page).join(', ')} has two cards in view that may be lit again`);
      // A place whose two cards both keep their light, and one whose coming card may be lit again while the other goes.
      if (PLACES.some((place) => inView(page, place, true) === 2)) both += 1;
      if (PLACES.some((place) => inView(page, place, true) === 1 && inView(page, place, false) === 1)) freed += 1;
      return got;
    };
    look('at the press');
    const per = rate || 120;
    for (let n = 1; n <= Math.ceil((done + 0.1) * per) + 2; n++) {
      world.now = 1 + (n - 1 + lead) / per;
      const before = world.lit;
      frame(world.now);
      if (rate) since += world.lit - before;
      const got = look(`at frame ${n}`);
      since = 0;
      // Since the press as the change itself measures it: the clock's time less the press's.
      if (world.now - 1 >= done && got.length) clung.push(`${said}: at frame ${n}, ${ms(world.now - 1)} ms after the press, ${got.join(', ')} still keeps its light`);
    }
    kept += most;
    if (!most) miskept.push(`${said}: no card ever kept its light, so none crossed`);
  }
  for (const presses of runs.filter((_, i) => i % 7 === 0)) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[1], REACH[0]), held: false });
    const said = `${presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', ')}`;
    const last = presses[presses.length - 1];
    let since = 0, next = 0;
    for (let n = 1; n <= (last[1] - 1 + 2 * done + 0.1) * 60; n++) {
      const now = 1 + n / 60;
      while (next < presses.length && presses[next][1] <= now) { const before = world.lit; world.now = presses[next][1]; swap.press(presses[next][0]); since += world.lit - before; next++; }
      world.now = now;
      const before = world.lit;
      frame(now);
      since += world.lit - before;
      const want = keepers(swap, now, since), got = keeping(page);
      if (got.join() !== want.join()) miskept.push(`${said}: at frame ${n} ${got.join(', ') || 'no card'} keeps its light, where the cards to keep theirs are ${want.join(', ') || 'none'} (${since} plates lit since the last frame)`);
      if (twice(page).length) miskept.push(`${said}: at frame ${n} place ${twice(page).join(', ')} has two cards in view that may be lit again`);
      since = 0;
    }
    const got = keeping(page);
    if (got.length) clung.push(`${said}, at the end: ${got.join(', ')} still keeps its light`);
  }
  check('a card keeps its light only while a card crosses on its place: the one that goes for as long as the place crosses, with another or alone and with the clock held or running, and the one that comes only in a frame that lights a plate for the first time, the press\'s and the one after it, never with the clock held; no place ever has two cards in view that may be lit again, wherever the stream has come to and however the presses come', miskept.length === 0 && kept > 0 && both > 0 && freed > 0, few(miskept, 2));
  // The page's part taken down while the cards cross: no card is left keeping its light.
  for (const [from, to] of pairs) for (const held of [true, false]) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], REACH[1]), from, held });
    world.now = 1;
    swap.press(to);
    world.now = 1 + done / 2;
    frame(world.now);
    const before = keeping(page);
    swap.dispose();
    const after = keeping(page);
    if (!before.length || after.length) clung.push(`${named(from)} to ${named(to)}${held ? ', the clock held' : ''}: ${before.length} cards kept their light half way through a cross, and ${after.length} still do once the page's part is taken down`);
  }
  check(`when a cross is over no card keeps anything: none in the first frame at or after ${ms(done)} ms, none at the end however the presses came, and none once the page's part is taken down while the cards cross`, clung.length === 0, few(clung, 2));

  // No cross, no card told. Presses inside a cross, the stream's stops given anew or taken away while the cards
  // cross, as a resize does (src/stream/stream.ts), and frames that stop and come back, as a hidden tab's do: at
  // every frame a card keeps its light only while a card crosses on its place, and none does once none crosses.
  const stale = [];
  const NARROW = { at: [[], []], reached: () => false, on: () => true };
  const TURNS = [
    ['a second press before the cross is over', [[1, 1], [2, 1.1]], null],
    ['a press back to the first category', [[1, 1], [0, 1.05]], null],
    ['a press back as the cross ends', [[1, 1], [0, 1 + done - 0.001]], null],
    ['three presses', [[1, 1], [2, 1.05], [0, 1.1]], null],
    ['the stops given anew while the cards cross', [[1, 1]], (swap) => swap.bind(stopsOf(WAYS[1], REACH[1]))],
    ['the stream taken away while the cards cross', [[1, 1]], (swap) => swap.bind(null)],
    ["a narrow screen's stops given while the cards cross", [[1, 1]], (swap) => swap.bind(NARROW)],
    ['the frames stopped while the cards cross and back one step of the clock on', [[1, 1]], 0.05],
    ['the frames stopped while the cards cross and back five seconds on', [[1, 1]], 5],
  ];
  for (const [what, presses, turn] of TURNS) for (const rate of [60, 20]) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], REACH[0]), held: false });
    const said = `${what}, at ${rate} frames a second`;
    const last = presses[presses.length - 1];
    let next = 0, turned = false, now = 1, live = 0;
    while (now < last[1] + 2 * done + 0.3 + (typeof turn === 'number' ? turn : 0)) {
      // The turn comes a third of the way through the first cross: the frames stop there, or the stops change.
      if (!turned && turn !== null && now >= 1 + done / 3) { turned = true; if (typeof turn === 'number') now += turn; else turn(swap); }
      else now += 1 / rate;
      while (next < presses.length && presses[next][1] <= now) { world.now = presses[next][1]; swap.press(presses[next][0]); next++; }
      world.now = now;
      frame(now);
      const under = crossers(swap.at(now));
      const loose = keeping(page).filter((card) => !under.includes(card));
      live = Math.max(live, under.length);
      if (loose.length) { stale.push(`${said}: ${ms(now - 1)} ms after the first press ${loose.join(', ')} keeps its light with no card crossing on its place`); break; }
    }
    if (!live || crossers(swap.at(now)).length || keeping(page).length) stale.push(`${said}: at the end ${keeping(page).length} cards keep their light, ${crossers(swap.at(now)).length} are on a place where one crosses, and ${live} ever were`);
  }
  check('no cross, no card told: after a second press before the cross is over, a press back to the first category, the stops given anew or taken away while the cards cross, as a resize does, and frames that stop and come back, as a hidden tab\'s do, a card keeps its light only while a card crosses on its place, and none once none crosses', stale.length === 0, few(stale, 2));

  // A light kept is a light owed. The renderer looks at every plate in view at the end of every frame and lights
  // it when what it would be lit for now, its place on the screen among the rest, is not what it was last lit
  // for; a plate that keeps its light is passed over, and only if it has one (drawAll and draw in
  // src/metal/renderer.ts). So a plate that is let go is lit for where it then stands, whether or not anything
  // moves again. Those lines are held here, and the rule is played out on the plates this file gives the change:
  // the knock moves what a card is lit for, and so does a scroll made while the cards cross; nothing moves after.
  const owed = [
    [times(renderer, 'for (const p of this.plates) if (p.visible && p.mask && p.shown) rects.set(p, p.host.getBoundingClientRect());') === 1, 'every plate in view is looked at in every frame'],
    [times(renderer, 'if (!force && sig === p.sig) return;') === 1 && times(renderer, 'p.sig = sig;') === 1, 'a plate is lit when what it would be lit for is not what it was last lit for'],
    [[...renderer.matchAll(/\.sig = ([^;]+);/g)].every(([, value]) => value === "''" || value === 'sig'), 'what a plate was last lit for is written where it is lit, and emptied where its picture is lost'],
    [renderer.indexOf('private drawAll(') > 0 && renderer.indexOf('if (p.kept && p.sig) continue;') > renderer.indexOf('private drawAll(') && renderer.indexOf('this.draw(p, false, r);') > renderer.indexOf('if (p.kept && p.sig) continue;'), 'a plate that keeps its light is passed over in drawAll, before it is lit, and only if it has a light'],
  ].filter(([ok]) => !ok).map(([, what]) => `not found: ${what}`);
  const drawAll = (page) => { for (const set of page.cards) for (const card of set) { const host = card.host; if (host.shown && !(host.kept && host.lit) && host.lit !== world.scene()) host.lit = world.scene(); } };
  const unpaid = (page) => page.cards.flatMap((set, cat) => set.flatMap((card, place) => (card.host.shown && card.host.lit !== world.scene() ? [`place ${place} of ${named(cat)}`] : [])));
  let spared = 0;
  for (const [from, to] of pairs) for (const reach of [REACH[0], REACH[1], REACH[3]]) for (const rate of [120, 60, 20, 5, 2]) for (const lead of [0.02, 0.5, 1]) for (const taken of [false, true]) {
    let scroll = 0, swap = null;
    world.scene = () => `${swap ? swap.at(world.now).knock.toFixed(2) : '0.00'}:${scroll}`;
    const run = played([], { stops: stopsOf(WAYS[0], reach), from, held: false }), { page, frame } = run;
    swap = run.swap;
    const said = `${named(from)} to ${named(to)}, the stream ${reach.name}, at ${rate} frames a second, the press ${ms(lead / rate)} ms before a frame${taken ? ', the graphics taken and given back while the cards cross' : ''}`;
    world.now = 1;
    swap.press(to);
    let rested = 0;
    for (let n = 1; n <= Math.ceil((Math.max(done, 0.5) + 0.1) * rate) + 3; n++) {
      world.now = 1 + (n - 1 + lead) / rate;
      // The page is scrolled while the cards cross, and not after.
      if (world.now < 1 + done) scroll += 7;
      // The graphics taken and given back: every plate's light is gone, and with it what it was lit for.
      const gone = taken && n === 2;
      if (gone) for (const set of page.cards) for (const card of set) card.host.lit = '';
      frame(world.now);
      spared += page.cards.flat().filter((card) => card.host.shown && card.host.kept && card.host.lit && card.host.lit !== world.scene()).length;
      drawAll(page);
      if (gone && page.cards.flat().some((card) => card.host.shown && card.host.lit !== world.scene())) owed.push(`${said}: at frame ${n} ${page.cards.flat().filter((card) => card.host.shown && card.host.lit !== world.scene()).length} cards in view are left with no light`);
      // From the first frame with the cross over and the knock over, every card in view is lit for where it rests.
      if (world.now < 1 + Math.max(done, 0.5)) continue;
      rested += 1;
      const dark = unpaid(page);
      if (dark.length) { owed.push(`${said}: at frame ${n}, ${ms(world.now - 1)} ms after the press, ${dark.join(', ')} is not lit for where it rests`); break; }
    }
    if (!rested) owed.push(`${said}: no frame came after the cross and the knock were over`);
  }
  world.scene = () => 'at rest';
  check('a light kept is a light owed: when the cross and the knock are over every card in view is lit for where it rests, with nothing moved after to help, at 120, 60, 20, 5 and 2 frames a second and with the page scrolled while the cards cross; the renderer lights a plate when what it would be lit for is not what it was last lit for, and a plate with no light is lit whether it is told to keep it or not', owed.length === 0 && spared > 0, few(owed, 2));
}

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
