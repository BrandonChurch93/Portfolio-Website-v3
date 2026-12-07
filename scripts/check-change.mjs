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
// It opens no browser: that the cards on a built page change so, that the stream strikes them and that nothing
// crosses it is measured on a built site.
//
//   node scripts/check-change.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// surge.ts is TypeScript, and not every Node the site builds on runs TypeScript as it stands. So the repository's
// own TypeScript first writes it out as a plain script, with the constants and the list of work it reads, into a
// folder of the machine's own that is taken away again (as scripts/check-switch.mjs does). It stands on the page's
// clock, the plates and the hooks, which need a browser: those are not written out, and here it is given a clock,
// plates and hooks that only keep what they are told: the clock whether it is held, and the plates how many cards
// they were told had come into view.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-change-'));
const world = { now: 0, still: false, blanks: false, frame: null, held: true, lit: 0 };
let mountSwap, STREAM, categories;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js'), src = path.join(root, 'src');
  const files = ['stream/surge', 'stream/config', 'config/site', 'config/palette', 'content/work'].map((file) => path.join(src, `${file}.ts`));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--noCheck', '--noResolve', '--module', 'commonjs', '--target', 'es2022', '--rootDir', src, '--outDir', plain, ...files], { stdio: 'inherit' });
  const write = (file, text) => { mkdirSync(path.dirname(path.join(plain, file)), { recursive: true }); writeFileSync(path.join(plain, file), text); };
  write('hooks/registry.js', 'exports.registry = { tool() {} };\n');
  write('metal/renderer.js', 'exports.plates = { setShown(host, on) { if (on && !host.shown) globalThis.checkChange.lit += 1; host.shown = on; } };\n');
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
const pageOf = () => ({
  bar: { style: { setProperty() {}, removeProperty() {} } },
  rows: [{}, {}],
  layers: [0, 1].map(() => counts.map((_, cat) => ({ dataset: { current: String(cat === 0) } }))),
  cards: counts.map((n) => Array.from({ length: n }, () => ({ style: { visibility: '', opacity: '', translate: '' }, querySelector: () => ({}) }))),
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

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
