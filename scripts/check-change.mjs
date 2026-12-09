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
// it is not: the stream strikes at the press, in its places, and from the strike a band of light crosses each card
// once and prints the new one. So the rules above are held with the surge sent, whatever the constant says: the
// way back is one line, and it is known to work. And with none sent, the band's own:
//
//   a press sets a band out across every card at once, whether the stream is on its row or not, and all land
//   together; all through it the old card and the new are one whole card between them, the new from the band's
//   edge as far as the band and the old beyond it, and one of them is the card on the place; none drops, rises
//   or sags;
//   a band sets out a frame after the strike at its quickest and only slows, so the last tenth of its way takes
//   no longer than the tenth before it, and its first step is short enough for its line to stay by its falloff;
//   its light is whole for most of the way, dies over the last of it and is out as it lands, and on a card the
//   stream is not on it is about half from the first;
//   every strike is at the press and in its place: each end of the bar, the first row's card, the stone, the
//   second row's card and the rail, the two sides together and told from the top down, each card's no weaker
//   than it was; nothing runs along the stream and nothing meets;
//   a card the stream is not on is not struck, nor a place the category has no card for, nor a place that holds
//   no card at the press; with the blanks on a card the stream is not on changes with nothing to see;
//   a press that comes while a band is crossing gives it C.cut to land, and the newest pick's band sets out as
//   it lands, with its strikes; a press that comes while one waits only changes what it will print, so two never
//   wait for one place and a pick that was passed over is never shown; however the presses come the cards end
//   whole on the last one pressed, C.cut and one band after it at the latest, every place holds one whole card
//   between the cards on it, and no strike finds a place without a whole card or is more than C.cut late;
//   where no stream runs the change is the drop and the rise it was, and for a visitor who asked for less motion
//   it is at once, with nothing moved, lit or struck: the same whichever way is set;
//   on the page a band writes no amount and moves no card: the card that lies over the other is cut at the band
//   by its holder, its back keeps it where it is, the left column's band runs to the right and the right
//   column's to the left, both cards carry the same light at the cut, and a card with no other in its place is
//   cut the same; at its end nothing is left written on a holder, a back or a light;
//   with the clock running no more plates are lit between two frames than before, and while a place's new card
//   waits every band waits with it at its start, unlit: at 120, 60, 30 and 20 frames a second, wherever the
//   press falls between two frames, all four set out in one frame and land in one frame;
//   a card keeps the light it has, its plate not lit again (src/metal/renderer.ts), only under a band: the one
//   the band is taking away for as long as the band is on its place, and the one that comes only in a frame that
//   lights a plate, never with the clock held; a plate keeps nothing unless told, nothing but the change tells
//   it, and none keeps anything once the band has landed or the page's part is taken down;
//   a held clock shows the same frame every time, whatever was shown before it;
//   the light's falloff is drawn out until its bright part is as long as the band's step in one frame of a screen
//   that draws 60 a second, and never to less than its own length; the sheet works that out from how far the band
//   has come (src/components/lab/WorkLab.module.css): a frame writes a light where it stands and how bright it
//   is, and nothing for the falloff.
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
let mountSwap, STREAM, categories, CARD;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js'), src = path.join(root, 'src');
  const files = ['stream/surge', 'stream/config', 'config/site', 'config/palette', 'content/work', 'metal/mask'].map((file) => path.join(src, `${file}.ts`));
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
  ({ CARD } = load('./metal/mask.js'));
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const C = STREAM.change;
// The rules that follow are the surge's, and are held with it sent. The band's own come after them, with none.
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
// Each card stands in a holder, on a back, with a light beside it (src/components/lab/WorkLab.tsx), and each of
// those keeps what is written on it. Its plate's host keeps what the plates are told of it.
const partOf = () => ({ dataset: {}, style: { transform: '', translate: '', set: {}, setProperty(name, value) { this.set[name] = value; }, removeProperty(name) { delete this.set[name]; } } });
const cardOf = () => {
  const back = partOf(), glow = partOf(), holder = { ...partOf(), querySelector: (what) => (what.includes('"back"') ? back : what.includes('"glow"') ? glow : null) };
  const host = {};
  return { style: { visibility: '', opacity: '', translate: '' }, querySelector: () => host, closest: () => holder, holder, back, glow, host };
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

// ---- with the surge sent, the band's parts of the page are left alone
// What is written on a card's holder, its back and its light.
const written = (page) => page.cards.flatMap((set, cat) => set.flatMap((card, place) => {
  const found = [];
  if (card.holder.dataset.crossing !== undefined) found.push(`its holder is marked ${card.holder.dataset.crossing}`);
  if (card.holder.style.transform !== '') found.push(`its holder is moved ${card.holder.style.transform}`);
  if (card.back.style.transform !== '') found.push(`its back is moved ${card.back.style.transform}`);
  if (card.glow.dataset.lit !== undefined) found.push('its light is lit');
  for (const name of Object.keys(card.glow.style.set)) found.push(`its light is given ${name}`);
  return found.map((what) => `place ${place} of ${named(cat)}: ${what}`);
}));
const touched = [];
for (const [from, to] of pairs) for (const running of [false, true]) {
  const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], REACH[0]), from, held: !running });
  world.now = 1;
  swap.press(to);
  for (let n = 0; n <= 150; n++) {
    world.now = 1 + n / 60;
    frame(world.now);
    const found = written(page);
    if (!found.length) continue;
    touched.push(`${named(from)} to ${named(to)}${running ? ', the clock running' : ''}, ${ms(n / 60)} ms after the press: ${found[0]}`);
    break;
  }
}
check('with the surge sent nothing is written on a holder, a back or a light: the page is written as it was', touched.length === 0, few(touched, 2));

// ---- with no surge sent: the strikes at the press, and the band of light
C.surge = false;
{
  // How long a band takes to land, how far across its light begins to die, and how long after the strike it sets out.
  const [LAND, , , DIES, WAIT] = C.band;
  const bandOn = (z, place) => onPlace(z, place).find((c) => c.band)?.band ?? null;
  const landed = Math.round(LAND * 1000);

  // One press, from every category to every other, wherever the stream has come to.
  const unset = [], apart = [], torn = [], unstood = [], moved = [], sagged = [], late = [], back = [], dimmed = [];
  each((from, to, at, reach, said) => {
    const { swap } = played([[to, 1]], { stops: stopsOf(at, reach), from });
    let before = 0;
    const lights = PLACES.map(() => Infinity);
    for (let u = 1; u <= landed + 40; u++) {
      const z = swap.at(1 + u / 1000), crossing = u < landed;
      const told = (place) => onPlace(z, place).map((c) => `${c.cat === to ? 'new' : 'old'} ${c.alpha.toFixed(4)}${c.band ? `, ${c.band.fresh ? 'printed' : 'taken away'} as far as ${c.band.across.toFixed(4)}` : ''}`).join('; ');
      for (const place of PLACES) {
        const here = onPlace(z, place), on = here.filter((c) => !c.leaving), old = here.find((c) => c.cat === from), fresh = here.find((c) => c.cat === to);
        // While it crosses, the place holds the old card ahead of the band and the new one behind it, and each
        // has the share of the place the band has left it or given it.
        if (crossing && (here.length !== 2 || !old?.band || !fresh?.band || old.band.fresh || !fresh.band.fresh || old.band.across !== fresh.band.across || old.band.light !== fresh.band.light || fresh.alpha !== fresh.band.across)) unset.push(`${said}: ${u} ms after the press place ${place} shows ${told(place) || 'nothing'}`);
        if (Math.abs(here.reduce((sum, c) => sum + c.alpha, 0) - 1) > 1e-9) torn.push(`${said}: ${u} ms after the press place ${place} shows ${told(place)}`);
        if (on.length !== 1 || here.some((c) => c.alpha > on[0].alpha)) unstood.push(`${said}: ${u} ms after the press place ${place} has ${on.length} cards on it, of ${told(place)}`);
        if (here.some((c) => c.dy !== 0) || z.below[place] !== 0) moved.push(`${said}: place ${place} is moved ${u} ms after the press`);
        if (z.give[place] > 0 || z.clear[place] !== 0 || z.gone[place] !== Infinity) sagged.push(`${said}: at place ${place}, ${u} ms after the press`);
        if (told(place) !== told(0)) apart.push(`${said}: ${u} ms after the press place ${place} shows ${told(place)} and place 0 ${told(0)}`);
        if (!crossing && !whole(z, place, to)) late.push(`${said}: ${u} ms after the press place ${place} shows ${showing(z, place)}`);
        // Its light: whole on a card the stream is on and C.faint of that on one it is not on, until the band is
        // C.band[3] of the way across; from there it only dies, and it is out as the band lands.
        const band = bandOn(z, place), most = reach.on[place] ? 1 : C.faint;
        if (band && (band.light > most || band.light < 0 || (band.across <= DIES && band.light !== most) || band.light > lights[place] || (u === landed - 1 && band.light > 0.01 * most))) dimmed.push(`${said}: ${u} ms after the press, ${band.across.toFixed(3)} of the way, the light of place ${place} is ${band.light.toFixed(3)}, where ${most} is whole`);
        if (band) lights[place] = band.light;
      }
      const k = bandOn(z, 0)?.across ?? 1;
      if (k < before) back.push(`${said}: ${u} ms after the press the band is ${k.toFixed(4)} of the way, and was ${before.toFixed(4)} a ms before`);
      before = k;
    }
  });
  check(`with no surge sent a press sets a band of light out across every card at once, whether the stream is on its row or not: the old card ahead of it and the new one behind (${pairs.length} changes, ${WAYS.length} sets of stops, the stream at ${REACH.length} heights)`, unset.length === 0, few(unset));
  check('the bands cross together: at every ms each place has as much of the old card and of the new as the others, and no band goes back', apart.length === 0 && back.length === 0, few([...apart, ...back]));
  check(`all land together: every card is whole ${ms(LAND)} ms after the press`, late.length === 0, few(late));
  check('all through a band the old card and the new are one whole card between them: no place is empty or dim', torn.length === 0, few(torn));
  check('under a band the one that has more of the place is the card on it: the stream always has one to stand on', unstood.length === 0, few(unstood));
  check('under a band no card drops or rises, and the stream is never asked to sag', moved.length === 0 && sagged.length === 0, few([...moved, ...sagged]));
  check(`a band's light is whole until it is ${DIES} of the way across, then only dies, and is out as it lands; on a card the stream is not on it is ${C.faint} of that from the first, which is about half`,
    dimmed.length === 0 && DIES >= 0.8 && DIES <= 0.95 && C.faint >= 0.4 && C.faint <= 0.6, few(dimmed, 2) || `it dies from ${DIES} of the way; a card the stream is not on has ${C.faint} of it`);

  // The way of one band, read from a change: how far across it is at a time after the strike.
  const lone = played([[1, 1]], { stops: stopsOf(WAYS[0], REACH[0]) }).swap;
  const farAt = (t) => bandOn(lone.at(1 + t), 0)?.across ?? (t < LAND ? 0 : 1);
  const when = (share) => { let a = 0, b = LAND; for (let i = 0; i < 44; i++) { const m = (a + b) / 2; if (farAt(m) < share) a = m; else b = m; } return b; };
  const tenths = [0.8, 0.9, 1].map(when), lastTenth = tenths[2] - tenths[1], tenthBefore = tenths[1] - tenths[0];
  // Step by step, half a ms at a time from the first whole step it moves in: a step is never longer than the one before.
  let quickens = 0, pace = Infinity;
  for (let n = Math.ceil(WAIT * 2000) + 1; n <= landed * 2; n++) { const step = farAt(n / 2000) - farAt((n - 1) / 2000); if (step > pace + 1e-12) quickens += 1; pace = step; }
  check(`a band sets out ${ms(WAIT)} ms after the strike, which is no more than a frame at 60 a second, at its quickest, and only slows: it lands ${ms(LAND)} ms after the strike, which is no later than 400 ms, and the last tenth of its way takes no longer than the tenth before it; its first step in a frame at 60 a second is no more than 7 % of the way, so that its line does not part far from its falloff`,
    WAIT > 0 && WAIT <= 1 / 60 + 1e-12 && farAt(WAIT) === 0 && farAt(WAIT + 0.0005) > 0 && LAND <= 0.4 + 1e-9 && farAt(LAND - 1e-6) > 0.999 && farAt(LAND) === 1 && quickens === 0 && lastTenth <= tenthBefore + 1e-6 && farAt(WAIT + 1 / 60) <= 0.07 + 1e-9,
    `it is ${farAt(WAIT).toFixed(4)} of the way ${ms(WAIT)} ms after the strike and ${farAt(LAND - 1e-6).toFixed(4)} as it lands, ${ms(LAND)} ms after it; it quickens at ${quickens} steps; the last tenth of its way takes ${ms(lastTenth)} ms and the tenth before it ${ms(tenthBefore)} ms; its first step is ${(farAt(WAIT + 1 / 60) * 100).toFixed(2)} % of the way`);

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

  // The blanks on: a card the stream is not on is a blank, and what it will be changes with nothing to see.
  const seenBlank = [];
  for (const [from, to] of pairs) {
    const { swap, page, frame } = played([[to, 1]], { stops: stopsOf(WAYS[0], REACH[1]), blanks: true, from });
    for (let u = 0; u <= landed + 40; u += 5) for (const place of [2, 3]) if (!whole(swap.at(1 + u / 1000), place, to)) seenBlank.push(`${named(from)} to ${named(to)}: place ${place}, ${u} ms after the press`);
    for (let n = 0; n <= 30; n++) {
      world.now = 1 + n / 60;
      frame(world.now);
      const found = written(page).filter((line) => /^place [23] /.test(line));
      if (found.length) { seenBlank.push(`${named(from)} to ${named(to)}, ${ms(n / 60)} ms after the press: ${found[0]}`); break; }
    }
  }
  check('with the blanks on, a card the stream is not on changes with nothing to see: no band crosses it', seenBlank.length === 0, few(seenBlank));

  // A screen too narrow for the stones and the rail: the stream strikes nothing there and no card sleeps under it
  // (src/stream/stream.ts), and the band crosses every card with its light whole.
  const narrow = [];
  for (const [from, to] of pairs) {
    const { swap } = played([[to, 1]], { stops: { at: [[], []], reached: () => false, on: () => true }, from });
    const z = swap.at(1 + LAND / 2);
    if (swap.strikes().length || swap.at(1).knock !== 0 || PLACES.some((place) => { const band = bandOn(z, place); return !band || band.light !== 1; }) || !PLACES.every((place) => whole(swap.at(1 + LAND), place, to))) narrow.push(`${named(from)} to ${named(to)}: ${swap.strikes().length} strikes, the bar knocked ${swap.at(1).knock}, lights ${PLACES.map((place) => bandOn(z, place)?.light ?? 'none').join(' ')}`);
  }
  check('on a screen too narrow for the stones and the rail the band crosses every card with its light whole, and nothing is struck or knocked', narrow.length === 0, few(narrow));

  // Two presses, the second from a few ms after the first to more than a whole band after it.
  const SPANS = [...new Set([...GAPS, 0.2, LAND - C.cut - 0.001, LAND - C.cut + 0.001, 0.35, LAND - 0.001, LAND + 0.001])].sort((a, b) => a - b);
  const rank = (s) => ['bar', 'top', 'side', 'stone', 'rail'].indexOf(s.stop);
  const hung = [], lost = [], mistold = [];
  let latest = 0, hurried = 0;
  for (const a of some) for (const b of some) for (const g of SPANS) for (const reach of [REACH[0], REACH[1]]) {
    if (a === 0 || b === a) continue;
    const { swap } = played([[a, 1], [b, 1 + g]], { stops: stopsOf(WAYS[0], reach) });
    const said = `${named(a)}, then ${named(b)} ${ms(g)} ms after it, the stream ${reach.name}`;
    // When the first band lands: as it would, or C.cut after the second press if that is sooner. The second
    // band sets out then, or at its own press if the first had landed.
    const first = g < LAND ? Math.min(1 + LAND, 1 + g + C.cut) : 1 + LAND, out = g < LAND ? first : 1 + g;
    if (g < LAND && 1 + g + C.cut < 1 + LAND) hurried += 1;
    latest = Math.max(latest, out - (1 + g));
    for (const place of PLACES) {
      const just = onPlace(swap.at(first - 0.0005), place), then = onPlace(swap.at(out), place), far = bandOn(swap.at(first - 0.0005), place)?.across ?? 0;
      // Up to its landing the first band is still crossing, and nearly across. As the second sets out the card
      // the first printed is whole, and nothing of the second's shows yet.
      if (!just.some((c) => c.cat === a && c.band?.fresh) || far < 0.99 || far >= 1) hung.push(`${said}: half a ms before ${ms(first - 1)} ms place ${place} shows ${showing(swap.at(first - 0.0005), place)}, the band ${far.toFixed(4)} of the way`);
      if (!then.some((c) => c.cat === a && c.alpha === 1 && c.band && !c.band.fresh) || !then.some((c) => c.cat === b && c.alpha === 0 && c.band?.fresh)) hung.push(`${said}: at ${ms(out - 1)} ms place ${place} shows ${showing(swap.at(out), place)}`);
      if (!whole(swap.at(out + LAND + 1e-9), place, b) || whole(swap.at(out + LAND - 0.002), place, b)) lost.push(`${said}: place ${place} shows ${showing(swap.at(out + LAND + 1e-9), place)} at ${ms(out + LAND - 1)} ms, and ${showing(swap.at(out + LAND - 0.002), place)} 2 ms before`);
    }
    let before = 0;
    for (let t = 1; t < first; t += 0.001) { const k = bandOn(swap.at(t), 0)?.across ?? 0; if (k < before) { hung.push(`${said}: the first band goes back at ${ms(t - 1)} ms`); break; } before = k; }
    // The strikes: the first press's at the press, the bar's of the second at its press and the rest of the
    // second's as its band sets out, on the cards the first printed.
    const due = [];
    for (const [cat, was, at, others] of [[a, 0, 1, 1], [b, a, 1 + g, out]]) {
      for (const side of [0, 1]) due.push({ t: at, stop: 'bar', side, hard: C.knock, loose: C.loose });
      for (const row of [0, 1]) for (const side of [0, 1]) { const place = 2 * row + side; if (reach.on[place] && place < counts[cat] && place < counts[was]) due.push({ t: others, stop: row ? 'side' : 'top', side, hard: C.hard[row], loose: 1 }); }
      for (const side of [0, 1]) due.push({ t: others, stop: 'stone', side, hard: C.hard[2], loose: 1 }, { t: others, stop: 'rail', side, hard: C.light, loose: C.loose });
    }
    due.sort((x, y) => x.t - y.t || rank(x) - rank(y) || x.side - y.side);
    if (toldOf(swap.strikes()) !== toldOf(due)) mistold.push(`${said}: ${toldOf(swap.strikes())}, where it is to be ${toldOf(due)}`);
  }
  check(`a press that comes while a band is crossing gives it ${ms(C.cut)} ms to land, and the newest pick's band sets out as it lands, from the card the first one printed, whole: so with a second press 200 ms after the first (${hurried} of the runs cut a band short)`, hung.length === 0 && hurried > 0 && SPANS.includes(0.2) && C.cut > 0 && C.cut <= 0.12 + 1e-9, few(hung, 2));
  check(`two presses end on the second, every card whole, one band after the second's has set out and no sooner`, lost.length === 0, few(lost, 2));
  check(`the bar is struck at each press, and the rest of a second press's strikes come as its band sets out, on the cards the first one printed: no more than ${ms(C.cut)} ms after the press (the latest of these ${ms(latest)} ms)`, mistold.length === 0 && latest <= C.cut + 1e-9, few(mistold, 1));

  // Two and three presses, however they come.
  const astray = [], faint = [], passed = [], amiss = [], sunk = [];
  let slowest = 0, skipped = 0;
  for (const presses of runs) for (const [at, reach] of [[WAYS[1], REACH[0]], [WAYS[1], REACH[1]], [WAYS[2], REACH[0]]]) {
    const { swap } = played(presses, { stops: stopsOf(at, reach) });
    const said = `${presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', ')}, the stream ${reach.name}`;
    const last = presses[presses.length - 1], over = last[1] + C.cut + LAND + 1e-9;
    for (const place of PLACES) if (!whole(swap.at(over), place, last[0])) astray.push(`${said}: ${ms(C.cut + LAND)} ms after the last press place ${place} shows ${showing(swap.at(over), place)}`);
    // Whatever the presses, a place holds one whole card between the cards on it, never more than two, one of
    // them is the card on the place, no card is crossed with itself, and none is moved or sagged under.
    for (let u = 0; u <= Math.round((over - 1) * 1000) + 20; u += 7) {
      const z = swap.at(1 + u / 1000);
      const off = PLACES.find((place) => { const here = onPlace(z, place); return here.length > 2 || Math.abs(here.reduce((sum, c) => sum + c.alpha, 0) - 1) > 1e-9 || here.filter((c) => !c.leaving).length !== 1 || new Set(here.map((c) => c.cat)).size !== here.length || here.some((c) => c.dy !== 0); });
      if (off !== undefined) { faint.push(`${said}: ${u} ms after the first press place ${off} shows ${showing(z, off)}`); break; }
      if (z.give.some((g) => g > 0) || z.clear.some((c) => c !== 0)) { sunk.push(`${said}: ${u} ms after the first press`); break; }
    }
    // A pick that was passed over: the second of three, where the third came before the second's band had set
    // out. From then on nothing of it is shown.
    if (presses.length === 3) {
      const [[, t1], [b, t2], [, t3]] = presses, g = t2 - t1, out = g < LAND ? Math.min(t1 + LAND, t2 + C.cut) : t2;
      if (t3 <= out) {
        skipped += 1;
        for (let t = out; t <= over; t += 0.007) {
          const shown = PLACES.find((place) => onPlace(swap.at(t), place).some((c) => c.cat === b && c.alpha > 0));
          if (shown !== undefined) { passed.push(`${said}: ${named(b)} was passed over and shows on place ${shown} at ${ms(t - 1)} ms`); break; }
        }
      }
    }
    // The strikes. The bar's are at the presses. Each of the others is of the last press before it, comes no more
    // than C.cut after that press with every other of the same press, and finds a whole card on its place.
    const got = swap.strikes(), bars = got.filter((s) => s.stop === 'bar');
    if (bars.length !== 2 * presses.length || presses.some(([, t]) => bars.filter((s) => s.t === t).length !== 2)) amiss.push(`${said}: the bar is struck at ${bars.map((s) => ms(s.t - 1)).join(', ')} ms`);
    for (const s of got) {
      if (s.stop === 'bar') continue;
      const of = [...presses].reverse().find(([, t]) => t <= s.t), place = placeOf(s), wait = s.t - of[1];
      slowest = Math.max(slowest, wait);
      if (wait > C.cut + 1e-9) amiss.push(`${said}: the ${s.stop} is struck ${ms(wait)} ms after its press`);
      if (got.some((o) => o.stop !== 'bar' && o.t !== s.t && [...presses].reverse().find(([, t]) => t <= o.t) === of)) amiss.push(`${said}: the strikes of the press at ${ms(of[1] - 1)} ms do not come together`);
      if (place < 0) continue;
      const stood = onPlace(swap.at(s.t), place).find((c) => c.alpha > 0.999);
      if (!reach.on[place] || place >= counts[of[0]] || !stood || place >= counts[stood.cat]) amiss.push(`${said}: place ${place} is struck at ${ms(s.t - 1)} ms showing ${showing(swap.at(s.t), place)}`);
    }
  }
  check(`however the presses come the cards end whole on the last one pressed, no later than ${ms(C.cut + LAND)} ms after it: two bands never wait for one place (${runs.length} runs of two and three presses)`, astray.length === 0, few(astray, 2));
  check('however the presses come under a band, a place holds one whole card between the cards on it and never more than two, no card is crossed with itself, none is moved, and the stream is never asked to sag', faint.length === 0 && sunk.length === 0, few([...faint, ...sunk], 2));
  check(`a press that comes while a band waits only changes what it will print: a pick that was passed over is never shown (${skipped} of the runs pass one over)`, passed.length === 0 && skipped > 0, few(passed, 2));
  check(`however the presses come the bar is struck at each press, and every other strike comes with the rest of its press's, no more than ${ms(C.cut)} ms after it (the latest ${ms(slowest)} ms), on a place that holds a whole card and that the stream is on`, amiss.length === 0 && slowest <= C.cut + 1e-9, few(amiss, 2));

  // Where no stream runs, and for a visitor who asked for less motion: the same change whichever way is set,
  // with nothing struck and nothing written on a holder, a back or a light. With less motion it is at once.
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
        if (written(page).length || swap.strikes().length || z.cards.some((c) => c.band) || z.knock !== 0) { differs.push(`${said}: ${u} ms after the press ${written(page)[0] ?? `${swap.strikes().length} strikes, the bar knocked ${z.knock}`}`); break; }
        seen.push(JSON.stringify([z.cards, z.give, z.below, z.shown, page.cards.map((set) => set.map((card) => card.style))]));
      }
      return seen.join('\n');
    };
    if (one(true) !== one(false)) differs.push(`${said}: the change is not the same with the surge sent and with none`);
  }
  C.surge = false;
  check('where no stream runs the change is the drop and the rise it was, and for a visitor who asked for less motion it is at once: the same whichever way is set, with nothing struck, nothing lit and no band', differs.length === 0, few(differs, 2));

  // ---- the page's part under a band
  // How far a holder or a back is moved, in shares of its width, as the page writes it. And what a card shows
  // of its place, 0 at the left edge to 1 at the right: a holder that is moved shows of its card what is still
  // inside it, since its back moves the card as far the other way.
  const shift = (text) => (text === '' ? 0 : Number(/^translateX\((-?\d+(?:\.\d+)?)%\)$/.exec(text)?.[1] ?? NaN) / 100);
  const stretch = (card) => { const v = shift(card.holder.style.transform); return v >= 0 ? [v, 1] : [0, 1 + v]; };
  const inView = (card) => !!card && card.style.visibility === 'visible';
  // The stretch of a place the page shows the new card on. The sets lie in the categories' order, a later one
  // over an earlier: of the card that lies over, its own stretch; of the one beneath, what the one over it
  // leaves. Nothing where the new card is not in view.
  const printed = (page, place, from, to) => {
    const fresh = page.cards[to][place], old = page.cards[from][place];
    if (!inView(fresh)) return [0, 0];
    if (!inView(old) || to > from) return stretch(fresh);
    const [a, b] = stretch(old);
    return a > 0 ? [0, a] : [b, 1];
  };
  const near = (a, b) => Math.abs(a - b) < 5.1e-5;
  // The page as it is written: every card, its holder, its back and its light. Not which layer a row is laid
  // out by, which moves nothing.
  const snap = (page) => JSON.stringify(page.cards.map((set) => set.map((card) => [card.style, card.holder.dataset, card.holder.style, card.back.style, card.glow.dataset, card.glow.style])));

  // Frame by frame at 120 a second with the clock held, the stream on the first row: what a band writes.
  const miscut = [], mislit = [], shifted = [], left = [];
  for (const [from, to] of pairs) {
    const { page, frame, swap } = played([[to, 1]], { stops: stopsOf(WAYS[0], REACH[1]), from }), said = `${named(from)} to ${named(to)}`;
    let cuts = 0;
    for (let n = 0; n <= Math.round(LAND * 120) + 6; n++) {
      world.now = 1 + n / 120;
      frame(world.now);
      const z = swap.at(world.now), at = `${ms(n / 120)} ms after the press`;
      for (const place of PLACES) {
        const band = bandOn(z, place), old = page.cards[from][place], fresh = page.cards[to][place], pair = [old, fresh].filter(Boolean);
        if (!band) {
          const found = written(page).filter((line) => line.startsWith(`place ${place} `));
          if (found.length) left.push(`${said}, ${at}, no band on the place: ${found[0]}`);
          continue;
        }
        // The left column's band runs to the right and the right column's to the left. The cut stands where
        // the band is, to the hundredth of a hundredth the page is written in, and stops just short of all and
        // of nothing.
        const way = place % 2 ? -1 : 1, k = Math.round(Math.max(0.002, Math.min(0.998, band.across)) * 10000) / 10000;
        const over = pair.length === 2 ? (to > from ? fresh : old) : pair[0];
        for (const card of pair) {
          if (!inView(card) || card.style.opacity !== '' || card.style.translate !== '') shifted.push(`${said}, ${at}: a card of place ${place} is ${card.style.visibility}, opacity ${card.style.opacity || 'unset'}, moved ${card.style.translate || 'nowhere'}`);
          if (card.holder.dataset.crossing !== (card === over ? 'cut' : 'whole') || (card !== over && card.holder.style.transform !== '') || !near(shift(card.back.style.transform), -shift(card.holder.style.transform))) miscut.push(`${said}, ${at}, place ${place}: a holder is marked ${card.holder.dataset.crossing}, moved ${card.holder.style.transform || 'nowhere'}, its back ${card.back.style.transform || 'nowhere'}`);
          // Both cards carry the same light, the middle of its line at the cut.
          const lit = band.light > 0.001, light = card.glow;
          if ((light.dataset.lit === 'on') !== lit || (lit ? light.style.set['--at'] !== ((way > 0 ? k : 1 - k) * 100).toFixed(2) || light.style.set['--lit'] !== band.light.toFixed(3) : Object.keys(light.style.set).length > 0)) mislit.push(`${said}, ${at}, place ${place}: a light is ${light.dataset.lit ?? 'out'} at ${light.style.set['--at'] ?? 'no place'}, ${light.style.set['--lit'] ?? 'unset'} bright, where the band is ${k} of the way and ${band.light.toFixed(3)} bright`);
        }
        if (over) cuts += 1;
        // Behind the band the new card, from the edge the band set out from; ahead of it the old one.
        const want = way > 0 ? [0, k] : [1 - k, 1];
        if (fresh) { const got = printed(page, place, from, to); if (!near(got[0], want[0]) || !near(got[1], want[1])) miscut.push(`${said}, ${at}: place ${place} shows the new card from ${got[0].toFixed(4)} to ${got[1].toFixed(4)} of its width, where the band has come ${k} of the way from the ${way > 0 ? 'left' : 'right'}`); }
        else if (old) { const got = stretch(old), keep = way > 0 ? [k, 1] : [0, 1 - k]; if (!near(got[0], keep[0]) || !near(got[1], keep[1])) miscut.push(`${said}, ${at}: place ${place} shows the old card from ${got[0].toFixed(4)} to ${got[1].toFixed(4)} of its width, with no new one, where the band has come ${k} of the way from the ${way > 0 ? 'left' : 'right'}`); }
      }
    }
    if (!cuts) miscut.push(`${said}: no card was ever cut, so no band crossed`);
    // At its end: the cards of the category picked in view and whole, every other put away, each row laid out
    // by it, and nothing left written on a holder, a back or a light.
    for (const line of written(page)) left.push(`${said}, at the end: ${line}`);
    page.cards.forEach((set, cat) => set.forEach((card, place) => {
      if (card.style.visibility !== (cat === to ? 'visible' : 'hidden') || card.style.opacity !== '' || card.style.translate !== '') left.push(`${said}: place ${place} of ${named(cat)} is left ${card.style.visibility}, opacity ${card.style.opacity || 'unset'}`);
    }));
    page.layers.forEach((row, r) => row.forEach((layer, cat) => { if ((layer.dataset.current === 'true') !== (cat === to)) left.push(`${said}: row ${r} is left with ${named(cat)} ${layer.dataset.current === 'true' ? 'in' : 'out of'} its layout`); }));
  }
  check('on the page a band writes no amount and moves no card: both cards of the place are in view, the one that lies over the other is cut at the band by its holder, and its back keeps it where it is', shifted.length === 0 && miscut.length === 0, few([...shifted, ...miscut], 2));
  check("the new card shows from the edge the band set out from as far as the band, and the old one beyond it: the left column's band runs to the right and the right column's to the left, and a card with no other in its place is cut the same", miscut.length === 0, few(miscut, 2));
  check('both cards of a place carry the same light, at the cut, as bright as the band says, and no light is lit where no band is', mislit.length === 0, few(mislit, 2));
  check('at the end of a band the cards of the category picked show whole, every other is put away, each row is laid out by it, and nothing is left written on a holder, a back or a light', left.length === 0, few(left, 2));

  // With the clock running, at 120, 60, 30 and 20 frames a second, the press made at five moments between two
  // frames: the plates a change lights, and the four bands as a screen shows them. How much of a place shows the
  // new card, or with no new card how much no longer shows the old one.
  const SPEEDS = [120, 60, 30, 20];
  const gone = (page, place, from, to) => {
    if (place < counts[to]) { const [a, b] = printed(page, place, from, to); return b - a; }
    if (!inView(page.cards[from][place])) return 1;
    const [a, b] = stretch(page.cards[from][place]);
    return 1 - (b - a);
  };
  const many = [], ahead = [], halfLit = [], adrift = [], slow = [];
  const lightOn = (page, place, from, to) => [page.cards[from][place], page.cards[to][place]].some((card) => card?.glow.dataset.lit === 'on');
  for (const [from, to] of pairs) for (const reach of [REACH[0], REACH[1]]) for (const rate of SPEEDS) for (const lead of [0.02, 0.25, 0.5, 0.75, 1]) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], reach), from, held: false });
    const said = `${named(from)} to ${named(to)}, the stream ${reach.name}, at ${rate} frames a second, the press ${ms(lead / rate)} ms before a frame`;
    world.now = 1;
    swap.press(to);
    const places = PLACES.filter((place) => place < counts[to] || place < counts[from]), fresh = PLACES.filter((place) => place < counts[to]);
    const set = places.map(() => 0), came = fresh.map(() => 0), down = places.map(() => 0), lamp = places.map(() => 0);
    let since = world.lit, all = 0;
    for (let n = 1; n <= Math.ceil((LAND + 0.1) * rate) + 2; n++) {
      world.now = 1 + (n - 1 + lead) / rate;
      const before = world.lit;
      frame(world.now);
      since += world.lit - before;
      if (since > C.plates) many.push(`${said}: ${since} plates are lit by frame ${n}`);
      all += since; since = 0;
      const far = places.map((place) => gone(page, place, from, to)), most = Math.max(...far), least = Math.min(...far);
      // No band leads another by more than the sliver each starts from.
      if (most - least > 0.002 + 5.1e-5) ahead.push(`${said}: at frame ${n} one band is ${most.toFixed(4)} of the way and another ${least.toFixed(4)}`);
      // No light is lit while a new card is still to come into view.
      const waiting = fresh.some((place) => !inView(page.cards[to][place]));
      if (waiting && places.some((place) => lightOn(page, place, from, to))) halfLit.push(`${said}: at frame ${n} a light is lit while a new card waits`);
      const marks = places.map((place) => [page.cards[from][place], page.cards[to][place]].some((card) => card && card.holder.dataset.crossing !== undefined));
      places.forEach((place, i) => {
        if (!set[i] && far[i] > 0.002 + 5.1e-5) set[i] = n;
        if (!lamp[i] && lightOn(page, place, from, to)) lamp[i] = n;
        if (!down[i] && world.now >= 1 + LAND && !marks[i]) down[i] = n;
      });
      fresh.forEach((place, i) => { if (!came[i] && inView(page.cards[to][place])) came[i] = n; });
      for (const cards of page.cards) for (const card of cards) if (card.style.opacity !== '' || !['', '0 0.00px'].includes(card.style.translate)) adrift.push(`${said}: at frame ${n} a card has opacity ${card.style.opacity || 'unset'} and is moved ${card.style.translate || 'nowhere'}`);
    }
    if (all !== counts[to]) many.push(`${said}: ${all} plates are lit in all, for ${counts[to]} new cards`);
    if (came.some((n) => n < 1 || n > Math.ceil(PLACES.length / C.plates))) slow.push(`${said}: the new cards come into view at frames ${came.join(', ')}`);
    if (set.some((n) => n !== set[0]) || !set[0]) ahead.push(`${said}: the bands set out at frames ${set.join(', ')}`);
    if (lamp.some((n) => n !== lamp[0]) || !lamp[0]) halfLit.push(`${said}: the lights are lit at frames ${lamp.join(', ')}`);
    // The first frame at or after the landing shows every card landed.
    const due = Math.max(1, Math.ceil(LAND * rate - lead + 1 - 1e-9));
    if (down.some((n) => n !== due)) slow.push(`${said}: the bands have landed at frames ${down.join(', ')}, where the first frame after ${ms(LAND)} ms is ${due}`);
    for (const line of written(page)) slow.push(`${said}, at the end: ${line}`);
  }
  check(`with the clock running a band lights no more than ${C.plates} plates between one frame and the next, a press's own counted to the frame after it, each new card's once, and every new card is in view ${Math.ceil(PLACES.length / C.plates)} frames after the press`, many.length === 0 && C.plates >= 1 && C.plates <= 2, few(many, 2));
  check(`all four bands set out in one frame, at ${SPEEDS.join(', ')} frames a second and wherever the press falls between two frames: while a place's new card waits the others wait with it at their start, and no band is ever ahead of another by more than the sliver it starts from`, ahead.length === 0, few(ahead, 2));
  check('the four lights are lit in one frame, and none while a new card is still to come into view', halfLit.length === 0, few(halfLit, 2));
  check(`all four land in one frame, the first at or after ${ms(LAND)} ms, with nothing left written, and no card is given an amount or moved on the way`, slow.length === 0 && adrift.length === 0, few([...slow, ...adrift], 2));

  // Presses inside a band with the clock running, at 60 frames a second: each press at its own time, between
  // two frames. A place that holds a card of every category pressed always shows a whole card beneath the cut.
  const crowd = [], bare = [], stuck = [];
  for (const presses of runs.filter((_, i) => i % 7 === 0)) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[1], REACH[0]), held: false });
    const said = `${presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', ')}`;
    const last = presses[presses.length - 1], shared = Math.min(counts[0], ...presses.map(([cat]) => counts[cat]));
    let since = 0, next = 0;
    for (let n = 1; n <= (last[1] - 1 + C.cut + LAND + 0.1) * 60; n++) {
      const now = 1 + n / 60;
      while (next < presses.length && presses[next][1] <= now) { const before = world.lit; world.now = presses[next][1]; swap.press(presses[next][0]); since += world.lit - before; next++; }
      world.now = now;
      const before = world.lit;
      frame(now);
      since += world.lit - before;
      if (since > C.plates) crowd.push(`${said}: ${since} plates are lit by frame ${n}`);
      since = 0;
      for (let place = 0; place < shared; place++) {
        const seen = page.cards.map((set) => set[place]).filter(inView);
        if (!seen.some((card) => card.holder.style.transform === '' && card.style.opacity === '') || seen.filter((card) => card.holder.dataset.crossing === 'cut').length > 1) bare.push(`${said}: at frame ${n} place ${place} has ${seen.length} cards in view and none whole, or two cut`);
      }
    }
    for (const line of written(page)) stuck.push(`${said}, at the end: ${line}`);
    page.cards.forEach((set, cat) => set.forEach((card, place) => {
      if (card.style.visibility !== (cat === last[0] ? 'visible' : 'hidden') || card.style.opacity !== '' || card.style.translate !== '') stuck.push(`${said}: place ${place} of ${named(cat)} is left ${card.style.visibility}, opacity ${card.style.opacity || 'unset'}`);
    }));
  }
  check('however the presses come with the clock running, no more plates are lit between two frames, every place keeps a whole card beneath the cut, and at the end the cards are whole on the last one pressed with nothing left written on a holder, a back or a light', crowd.length === 0 && bare.length === 0 && stuck.length === 0, few([...crowd, ...bare, ...stuck], 2));

  // A held clock shows the same frame every time: the same moments shown in order, backwards, and each alone on
  // a page that has shown nothing else, after one press and after a second 200 ms on.
  const MOMENTS = [0, 0.004, 0.017, 0.05, 0.1, 0.2, 0.21, 0.3, 0.32, 0.33, 0.39, 0.4, 0.41, 0.5, 0.71, 0.72, 0.73, 0.9];
  const unlike = [];
  for (const presses of [[[1, 1]], [[1, 1], [2, 1.2]], [[4, 1], [0, 1.2]], [[counts.indexOf(2), 1], [1, 1.05], [0, 1.1]]]) {
    const said = presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', ');
    const shown = (order) => { const { page, frame, swap } = played(presses, { stops: stopsOf(WAYS[0], REACH[1]) }), out = {}; for (const m of order) { world.now = 1 + m; frame(world.now); out[m] = `${snap(page)} ${JSON.stringify(swap.at(world.now))}`; } return out; };
    const forth = shown(MOMENTS), backwards = shown([...MOMENTS].reverse()), again = shown([...MOMENTS, ...MOMENTS]);
    for (const m of MOMENTS) {
      const alone = shown([m]);
      if (forth[m] !== backwards[m] || forth[m] !== alone[m] || forth[m] !== again[m]) unlike.push(`${said}: the frame ${ms(m)} ms after the first press is not the same every time`);
    }
  }
  check('a held clock shows the same frame every time: the same whether the moments before it were shown, the ones after it, or none', unlike.length === 0, few(unlike, 2));

  // The light's falloff is drawn out while a frame's step is longer than its bright part
  // (src/components/lab/WorkLab.module.css), and nothing more is written for that: the sheet works out how quick
  // the band is from how far it has come, which is written already, and from three numbers WorkLab.tsx tells it of
  // the band. They are held together here: the numbers are the band's own, the sheet's sum is the one below, and
  // what it comes to at every moment of a band is the band's step in a frame at 60 a second over the length of
  // the falloff's bright part, or once where that is less.
  const sheet = readFileSync(path.join(root, 'src/components/lab/WorkLab.module.css'), 'utf8').replace(/\s+/g, ' ');
  const lab = readFileSync(path.join(root, 'src/components/lab/WorkLab.tsx'), 'utf8');
  const SUM = 'scaleX(sqrt(max(1, var(--step, 0) / var(--bright) * var(--step, 0) / var(--bright) * max(1, var(--quick, 1) * var(--quick, 1) - (var(--quick, 1) * var(--quick, 1) - 1) * var(--gone) / var(--slowed, 1)))))';
  const TOLD = [
    'const [LONG, QUICK, SETTLE, , LATE] = STREAM.change.band;',
    'const LANDING = 1 / (SETTLE * (QUICK + 1) / 2 + 1 - SETTLE);',
    "const PACE = { '--quick': QUICK, '--slowed': Number((LANDING * SETTLE * (QUICK + 1) / 2).toFixed(4)), '--step': Number((LANDING / 60 / (LONG - LATE) * CARD.width).toFixed(4)) } as CSSProperties;",
  ];
  const BRIGHT = Number(/ --bright: ([0-9.]+);/.exec(sheet)?.[1]);
  const pinned = [
    [sheet.includes(SUM), 'the sheet draws the falloff out by the root of the square of the band\'s step over its bright part, never less than once'],
    [sheet.includes('--gone: calc(var(--at, 0) / 100);') && sheet.includes('--gone: calc(1 - var(--at, 100) / 100);'), 'how far the band has come is told from --at, and from the other edge in the right column'],
    [sheet.includes('transform-origin: var(--pin) 50%;'), 'the falloff is drawn out from where it joins the line'],
    [BRIGHT > 0 && sheet.includes('var(--far) calc(var(--u) * (var(--behind) - var(--bright))),') && sheet.includes('var(--far-g) calc(var(--u) * (var(--behind) - var(--bright))),'), 'the length of the falloff\'s bright part is one number, which the falloff is drawn by'],
    [TOLD.every((line) => lab.includes(line)) && lab.includes('style={PACE}'), 'WorkLab.tsx tells the grid the three numbers from the band\'s own constants'],
  ].filter(([ok]) => !ok).map(([, what]) => `not found: ${what}`);
  const [LONG, QUICK, SETTLE, , LATE] = C.band, LANDING = 1 / (SETTLE * (QUICK + 1) / 2 + 1 - SETTLE);
  const SLOWED = Number((LANDING * SETTLE * (QUICK + 1) / 2).toFixed(4)), STEP = Number((LANDING / 60 / (LONG - LATE) * CARD.width).toFixed(4));
  const drawn = (gone) => Math.sqrt(Math.max(1, STEP / BRIGHT * STEP / BRIGHT * Math.max(1, QUICK * QUICK - (QUICK * QUICK - 1) * gone / SLOWED)));
  const offPace = [], more = [];
  {
    const { swap, page, frame } = played([[1, 1]], { stops: stopsOf(WAYS[0], REACH[0]) });
    const across = (t) => onPlace(swap.at(t), 0).find((c) => c.band)?.band.across ?? (t < 1 + C.band[0] / 2 ? 0 : 1);
    // The band's step in one frame of a screen that draws 60 a second, in the card's units, from its pace then.
    const h = 1e-5, step = (t) => (across(t + h) - across(t - h)) / (2 * h) / 60 * CARD.width;
    for (let u = Math.ceil(C.band[4] * 1000) + 1; u < Math.round(C.band[0] * 1000); u++) {
      const t = 1 + u / 1000, k = across(t), due = Math.max(1, step(t) / BRIGHT);
      if (!(Math.abs(drawn(k) - due) <= 0.01)) offPace.push(`${u} ms after the press the band is ${k.toFixed(4)} of the way across and its step is ${step(t).toFixed(2)} units, ${due.toFixed(3)} times the falloff's bright part, and the sheet draws the falloff out ${drawn(k).toFixed(3)} times`);
    }
    const first = Math.max(1, STEP * QUICK / BRIGHT), last = Math.max(1, STEP / BRIGHT);
    if (!(Math.abs(drawn(0) - first) <= 1e-9 && Math.abs(drawn(SLOWED) - last) <= 1e-9 && Math.abs(drawn(1) - last) <= 1e-9 && drawn(0) >= drawn(SLOWED))) offPace.push(`the falloff is drawn out ${drawn(0)} times as the band sets out, ${drawn(SLOWED)} at ${SLOWED} of the way and ${drawn(1)} at its end`);
    // What a frame writes on a light is where it stands and how bright it is, as before: nothing for the falloff.
    for (let u = 0; u <= Math.round(C.band[0] * 1000) + 20; u++) {
      world.now = 1 + u / 1000; frame(world.now);
      for (const set of page.cards) for (const card of set) for (const name of Object.keys(card.glow.style.set)) if (name !== '--at' && name !== '--lit') more.push(`${u} ms after the press a light is written ${name}`);
    }
  }
  check(`the light's falloff is drawn out to the length of the band's step, and nothing more is written for it: the sheet works it out from how far the band has come and the three numbers WorkLab.tsx tells it, which are the band's own (${QUICK}, ${SLOWED} and ${STEP}); at every ms of a band that is the band's step in a frame at 60 a second over the ${BRIGHT} units of the falloff's bright part, ${drawn(0).toFixed(3)} times as it sets out and ${drawn(1).toFixed(3)} from ${SLOWED} of the way, and never less than once; and a frame writes a light where it stands and how bright it is, and nothing else`, pinned.length === 0 && offPace.length === 0 && more.length === 0, few([...pinned, ...offPace, ...more], 3));
  // A card a band is taking away keeps the light it has: its plate is not lit again in the time it has left
  // (setKept in src/metal/renderer.ts), so a place that shows two cards while its band crosses lights one. The
  // card that comes keeps its own in a frame that lights a plate, the press's and the one after it. The plates
  // here only keep what they are told. First the renderer's own lines: a plate is made keeping nothing, one line
  // says otherwise, one reads it, and nothing but the change asks.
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
  // Where no band crosses no card is ever told: no stream, less motion asked for, or the surge sent.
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
  check('a plate keeps its light only when told, and only the band tells it: it is made keeping nothing, one line says otherwise and one reads it, to pass over a plate that has been lit once, and nothing but the change asks; where no stream runs, for a visitor who asked for less motion and with the surge sent no card is ever told', unkept.length === 0, few(unkept, 2));

  // One press with the clock running, wherever the stream has come to, and with the clock held: at the press and
  // at every frame, which cards keep their light. Then presses inside a band, at 60 frames a second.
  const miskept = [], clung = [];
  let kept = 0;
  for (const [from, to] of pairs) for (const reach of REACH) for (const rate of [120, 60, 20, 0]) for (const lead of rate ? [0.02, 0.5, 1] : [1]) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], reach), from, held: !rate });
    const said = `${named(from)} to ${named(to)}, the stream ${reach.name}, ${rate ? `at ${rate} frames a second, the press ${ms(lead / rate)} ms before a frame` : 'the clock held'}`;
    world.now = 1;
    swap.press(to);
    let since = world.lit, most = 0;
    // The old card of every place a band is on, and the new one where a plate was lit since the last frame.
    const look = (when) => {
      const want = swap.at(world.now).cards.filter((c) => c.band && c.slot < counts[c.cat] && (c.cat !== to || (rate > 0 && since > 0))).map((c) => `place ${c.slot} of ${named(c.cat)}`).sort();
      const got = keeping(page);
      most = Math.max(most, got.length);
      if (got.join() !== want.join()) miskept.push(`${said}: ${when} ${got.join(', ') || 'no card'} keeps its light, where a band is taking away or a frame has lit ${want.join(', ') || 'none'}`);
      return got;
    };
    look('at the press');
    const per = rate || 120;
    for (let n = 1; n <= Math.ceil((LAND + 0.1) * per) + 2; n++) {
      world.now = 1 + (n - 1 + lead) / per;
      const before = world.lit;
      frame(world.now);
      since += world.lit - before;
      const got = look(`at frame ${n}`);
      since = 0;
      if (world.now >= 1 + LAND && got.length) clung.push(`${said}: at frame ${n}, ${ms(world.now - 1)} ms after the press, ${got.join(', ')} still keeps its light`);
    }
    kept += most;
    if (!most) miskept.push(`${said}: no card ever kept its light, so no band took one away`);
  }
  for (const presses of runs.filter((_, i) => i % 7 === 0)) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[1], REACH[0]), held: false });
    const said = `${presses.map(([cat, t]) => `${named(cat)} at ${ms(t - 1)} ms`).join(', ')}`;
    const last = presses[presses.length - 1];
    let since = 0, next = 0;
    for (let n = 1; n <= (last[1] - 1 + C.cut + LAND + 0.1) * 60; n++) {
      const now = 1 + n / 60;
      while (next < presses.length && presses[next][1] <= now) { const before = world.lit; world.now = presses[next][1]; swap.press(presses[next][0]); since += world.lit - before; next++; }
      world.now = now;
      const before = world.lit;
      frame(now);
      since += world.lit - before;
      const want = swap.at(now).cards.filter((c) => c.band && c.slot < counts[c.cat] && (!c.band.fresh || since > 0)).map((c) => `place ${c.slot} of ${named(c.cat)}`).sort();
      const got = keeping(page);
      if (got.join() !== want.join()) miskept.push(`${said}: at frame ${n} ${got.join(', ') || 'no card'} keeps its light, where a band is taking away or a frame has lit ${want.join(', ') || 'none'}`);
      since = 0;
    }
    const got = keeping(page);
    if (got.length) clung.push(`${said}, at the end: ${got.join(', ')} still keeps its light`);
  }
  check('a card keeps its light only under a band: the one the band is taking away for as long as the band is on its place, and the one that comes only in a frame that lights a plate, the press\'s and the one after it, never with the clock held; no card with no band on its place keeps anything, wherever the stream has come to and however the presses come', miskept.length === 0 && kept > 0, few(miskept, 2));
  // The page's part taken down while a band crosses: no card is left keeping its light.
  for (const [from, to] of pairs) for (const held of [true, false]) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], REACH[1]), from, held });
    world.now = 1;
    swap.press(to);
    world.now = 1 + LAND / 2;
    frame(world.now);
    const before = keeping(page);
    swap.dispose();
    const after = keeping(page);
    if (!before.length || after.length) clung.push(`${named(from)} to ${named(to)}${held ? ', the clock held' : ''}: ${before.length} cards kept their light half way through a band, and ${after.length} still do once the page's part is taken down`);
  }
  check(`when a band has landed no card keeps anything: none in the first frame at or after ${ms(LAND)} ms, none at the end however the presses came, and none once the page's part is taken down while a band crosses`, clung.length === 0, few(clung, 2));

  // No band, no card told. Presses inside a band, the stream's stops given anew or taken away while a band crosses,
  // as a resize does (src/stream/stream.ts), and frames that stop and come back, as a hidden tab's do: at every
  // frame a card keeps its light only while a band is on its place, and none does once no band is live.
  const stale = [];
  const NARROW = { at: [[], []], reached: () => false, on: () => true };
  const TURNS = [
    ['a second press before the band lands', [[1, 1], [2, 1.2]], null],
    ['a press back to the first category', [[1, 1], [0, 1.1]], null],
    ['a press back as the band lands', [[1, 1], [0, 1 + LAND - 0.001]], null],
    ['three presses', [[1, 1], [2, 1.05], [0, 1.1]], null],
    ['the stops given anew while a band crosses', [[1, 1]], (swap) => swap.bind(stopsOf(WAYS[1], REACH[1]))],
    ['the stream taken away while a band crosses', [[1, 1]], (swap) => swap.bind(null)],
    ["a narrow screen's stops given while a band crosses", [[1, 1]], (swap) => swap.bind(NARROW)],
    ['the frames stopped while a band crosses and back one step of the clock on', [[1, 1]], 0.05],
    ['the frames stopped while a band crosses and back five seconds on', [[1, 1]], 5],
  ];
  for (const [what, presses, turn] of TURNS) for (const rate of [60, 20]) {
    const { page, frame, swap } = played([], { stops: stopsOf(WAYS[0], REACH[0]), held: false });
    const said = `${what}, at ${rate} frames a second`;
    const last = presses[presses.length - 1];
    let next = 0, turned = false, now = 1, live = 0;
    while (now < last[1] + C.cut + LAND + 0.3 + (typeof turn === 'number' ? turn : 0)) {
      // The turn comes a third of the way through the first band: the frames stop there, or the stops change.
      if (!turned && turn !== null && now >= 1 + LAND / 3) { turned = true; if (typeof turn === 'number') now += turn; else turn(swap); }
      else now += 1 / rate;
      while (next < presses.length && presses[next][1] <= now) { world.now = presses[next][1]; swap.press(presses[next][0]); next++; }
      world.now = now;
      frame(now);
      const under = swap.at(now).cards.filter((c) => c.band && c.slot < counts[c.cat]).map((c) => `place ${c.slot} of ${named(c.cat)}`);
      const loose = keeping(page).filter((card) => !under.includes(card));
      live = Math.max(live, under.length);
      if (loose.length) { stale.push(`${said}: ${ms(now - 1)} ms after the first press ${loose.join(', ')} keeps its light with no band on its place`); break; }
    }
    if (!live || swap.at(now).cards.some((c) => c.band) || keeping(page).length) stale.push(`${said}: at the end ${keeping(page).length} cards keep their light, ${swap.at(now).cards.filter((c) => c.band).length} are under a band, and ${live} ever were`);
  }
  check('no band, no card told: after a second press before the band lands, a press back to the first category, the stops given anew or taken away while a band crosses, as a resize does, and frames that stop and come back, as a hidden tab\'s do, a card keeps its light only while a band is on its place, and none once no band is live', stale.length === 0, few(stale, 2));

  // A light kept is a light owed. The renderer looks at every plate in view at the end of every frame and lights
  // it when what it would be lit for now, its place on the screen among the rest, is not what it was last lit
  // for; a plate that keeps its light is passed over, and only if it has one (drawAll and draw in
  // src/metal/renderer.ts). So a plate that is let go is lit for where it then stands, whether or not anything
  // moves again. Those lines are held here, and the rule is played out on the plates this file gives the change:
  // the knock moves what a card is lit for, and so does a scroll made while the band crosses; nothing moves after.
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
    const said = `${named(from)} to ${named(to)}, the stream ${reach.name}, at ${rate} frames a second, the press ${ms(lead / rate)} ms before a frame${taken ? ', the graphics taken and given back while the band crosses' : ''}`;
    world.now = 1;
    swap.press(to);
    let rested = 0;
    for (let n = 1; n <= Math.ceil((Math.max(LAND, 0.5) + 0.1) * rate) + 3; n++) {
      world.now = 1 + (n - 1 + lead) / rate;
      // The page is scrolled while the band crosses, and not after.
      if (world.now < 1 + LAND) scroll += 7;
      // The graphics taken and given back: every plate's light is gone, and with it what it was lit for.
      const gone = taken && n === 2;
      if (gone) for (const set of page.cards) for (const card of set) card.host.lit = '';
      frame(world.now);
      spared += page.cards.flat().filter((card) => card.host.shown && card.host.kept && card.host.lit && card.host.lit !== world.scene()).length;
      drawAll(page);
      if (gone && page.cards.flat().some((card) => card.host.shown && card.host.lit !== world.scene())) owed.push(`${said}: at frame ${n} ${page.cards.flat().filter((card) => card.host.shown && card.host.lit !== world.scene()).length} cards in view are left with no light`);
      // From the first frame with the band landed and the knock over, every card in view is lit for where it rests.
      if (world.now < 1 + Math.max(LAND, 0.5)) continue;
      rested += 1;
      const dark = unpaid(page);
      if (dark.length) { owed.push(`${said}: at frame ${n}, ${ms(world.now - 1)} ms after the press, ${dark.join(', ')} is not lit for where it rests`); break; }
    }
    if (!rested) owed.push(`${said}: no frame came after the band had landed and the knock was over`);
  }
  world.scene = () => 'at rest';
  check('a light kept is a light owed: when the band has landed and the knock is over every card in view is lit for where it rests, with nothing moved after to help, at 120, 60, 20, 5 and 2 frames a second and with the page scrolled while the band crosses; the renderer lights a plate when what it would be lit for is not what it was last lit for, and a plate with no light is lit whether it is told to keep it or not', owed.length === 0 && spared > 0, few(owed, 2));
}

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
