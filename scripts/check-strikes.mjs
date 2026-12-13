// The strikes in Work's two columns, which were made stronger on Dec 6, held to Work, and every other strike held
// to what it was. The stream strikes whatever it lands on: the hero's title, the category bar, Work's cards and
// stones, the rail, and what stands in Skills, About and Contact. One function throws for all of them (burst, in
// src/stream/sim.ts) and one draws the flash of all of them (fillStreaks, in src/stream/stream.ts). What is new is
// for a landing the bolt strikes and for no other (work.strike in src/stream/config.ts): a wider flash under the
// hot point with rays shot out of it, what is thrown leaving faster, a strike the visitor scrolled to slowly
// counting for no less than a floor, a ring of light along the struck card's rim, a low light for what stands
// near, a card the surge strikes knocked a little and back, and the page told of each strike by an event from
// Work's own section. The bolt is the route through Work on a screen wide enough for two columns, from the first
// row's cards to the second row's. Nothing in the page turns red when one of these comes to be read for a landing
// that is not the bolt's, when the event is sent from inside the stream's own frame, or when a light is left
// burning. This turns red then:
//
//   route.ts marks a landing as the bolt's in one place, and three kinds take it: a card's top, a stone and a
//   card's side; the hero's, Skills', About's and Contact's routes and the joined page's never name it;
//   the new numbers are read in sim.ts and stream.ts alone, each time for a landing the bolt strikes;
//   the hot point of every strike, what a strike throws and how hard it counts are written as they were, and no
//   grade may keep more in the air than it did;
//   run as the page runs them, every strike that is not the bolt's is the numbers it was on Dec 6 before the
//   change: the test shot's, the hero's, the title's, the bar's, the rail's and the meeting's in Work, a phone's
//   whole Work, Skills' and About's, and Contact's;
//   the bolt strikes six landings on the home page and none on a phone or anywhere else;
//   on the bolt a slow strike counts as the floor and throws no more than a full one did, and a full one counts
//   and throws what it did, with what it throws leaving faster by the one number;
//   with no surge sent a press tells all its strikes at once, as ones that yield: with the stream on both rows and
//   the rail, every spark and shard the stream asks for itself through a press is made, at the top grade and the
//   middle one, a strike's spark giving up its place where the pool is full;
//   every new light is under what is drawn within half a second of the hardest strike, and a knocked card is back
//   in less, moved by the surge alone and never for a visitor who asked for less motion;
//   the knock is written on the page in one place, when the frame's picture has been drawn, and never as the cards
//   are stepped, where their styles are read;
//   with no surge sent the two cards of a place that is crossing are knocked as one, and with it only the card on
//   the place, as it was;
//   the event is streamstrike, from Work's section and nowhere else; it does not bubble and cannot be cancelled;
//   it carries a plain object; a frame's strikes are gathered as the stream steps and sent as the last thing the
//   frame does, after its picture is drawn; none is gathered from a frame held still or where nothing steps; a
//   side tells the page no more often than its number says, and the strike is not thinned;
//   the stream writes no mark and no property on the page for a strike.
//
// It opens no browser: how a strike looks, and how many events a fast scroll sends, are measured on a built site.
//
//   node scripts/check-strikes.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The stream's own steps are TypeScript, and not every Node the site builds on runs TypeScript as it stands. So
// the repository's own TypeScript first writes them out as plain scripts, into a folder of the machine's own that
// is taken away again, and the check runs those (as scripts/check-sides.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-strikes-'));
let StreamSim, LOOSE, SPARK, routes, config, routeThroughHero, routeThroughSkills, routeThroughContact, join;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['sim', 'route-hero', 'route-skills', 'route-contact', 'join'].map((name) => path.join(root, `src/stream/${name}.ts`));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  ({ StreamSim, LOOSE_FLOATS: LOOSE, SPARK_FLOATS: SPARK } = need('./stream/sim.js'));
  routes = need('./stream/route.js');
  config = need('./stream/config.js');
  ({ routeThroughHero } = need('./stream/route-hero.js'));
  ({ routeThroughSkills } = need('./stream/route-skills.js'));
  ({ routeThroughContact } = need('./stream/route-contact.js'));
  ({ join } = need('./stream/join.js'));
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const S = config.STREAM, STEP = config.STREAM_STEP, K = S.work.strike ?? {};

const read = (file) => readFileSync(path.join(root, file), 'utf8');
const under = (dir) => readdirSync(path.join(root, dir)).flatMap((name) => {
  const file = `${dir}/${name}`;
  return statSync(path.join(root, file)).isDirectory() ? under(file) : /\.(ts|tsx|css)$/.test(name) ? [file] : [];
});
const count = (text, what) => text.split(what).length - 1;

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};

// ---- whose strikes they are
const ROUTE = 'src/stream/route.ts', SIM = 'src/stream/sim.ts', STREAM = 'src/stream/stream.ts';
const route = read(ROUTE), sim = read(SIM), stream = read(STREAM);
check("route.ts marks a landing as the bolt's in one place, and a card's top, a stone and a card's side take it",
  count(route, 'bolt: true') === 1 && route.includes('const struckFull = (m: Mark): Mark => ({ ...m, landing: { ...m.landing, bolt: true } });') && count(route, 'struckFull(') === 3
    && ['land', 'post', 'side'].every((kind) => count(route, `marks.push(struckFull(mark('${kind}',`) === 1),
  `${count(route, 'bolt: true')} marks, struckFull named ${count(route, 'struckFull(')} times`);
const others = ['src/stream/route-hero.ts', 'src/stream/route-skills.ts', 'src/stream/route-contact.ts', 'src/stream/join.ts'];
check("the hero's, Skills', About's and Contact's routes and the joined page's never name the bolt", others.every((file) => !/\bbolt\b/.test(read(file))), others.filter((file) => /\bbolt\b/.test(read(file))).join(', '));
const readers = under('src').filter((file) => file !== 'src/stream/config.ts' && /\bwork\.strike\b/.test(read(file)));
check('the new numbers are read in sim.ts and stream.ts and nowhere else under src', readers.sort().join() === [SIM, STREAM].join(), readers.join(', ') || 'nowhere');
check('in sim.ts each is read for a landing the bolt strikes: the floor of a strike by the scroll, and how fast what is thrown leaves',
  count(sim, 'S.work.strike') === 2 && sim.includes('this.burst(i, Math.max(L.bolt ? S.work.strike.floor : 0, Math.min(1, this.speed[b] / (H.pace * u)) ** 0.6));') && sim.includes('(0.35 + hard) * L.force, 0, L.bolt ? S.work.strike.fling : 1);'),
  `read ${count(sim, 'S.work.strike')} times`);
check('in stream.ts each is read for a landing the bolt strikes: the wide flash, its rays and the low light, the room they are given, the ring, the knock, and what the page is told',
  count(stream, 'S.work.strike') === 6
    && /const hard = !!L\.bolt;[\s\S]{0,900}?if \(hard\) \{\s*const K = S\.work\.strike, since = /.test(stream)
    && stream.includes('route.landings.filter((L) => L.bolt).length * (12 + S.work.strike.rays[0] * 6)')
    && /const R = S\.work\.strike\.ring;\s*ring = route!\.landings\[i\]\.bolt \? R\[2\] \* hard \* Math\.exp\(-since \/ R\[3\]\) : 0;/.test(stream)
    && /ring: \[run, S\.work\.strike\.ring\[1\] \* unit, ring > 0\.02 \? ring : 0\]/.test(stream)
    && /const K = S\.work\.strike\.knock;[\s\S]{0,700}?\|\| !route\.landings\[i\]\.bolt \|\|/.test(stream)
    && /if \(route\.landings\[i\]\.bolt && sim\.hitAt\[i\] > since\) fresh\.push\(i\);/.test(stream)
    && /if \(gap >= 0 && gap < S\.work\.strike\.every\) continue;/.test(stream),
  `read ${count(stream, 'S.work.strike')} times, or one of them is not kept to the bolt`);

// ---- every strike's own numbers, as written
check('the hot point of every strike is as it was: its size, its strength and the 0.14 s it dies away over',
  stream.includes('const struck = sim.hit[i] * Math.exp(-(sim.time - sim.hitAt[i]) / 0.14);') && stream.includes('const flash = 3.2 * struck * (hard ? S.work.bolt.flash : 1), wide = (4 + 9 * struck) * u * (hard ? 1.25 : 1);') && S.work.bolt.flash === 1.7 && S.work.bolt.force === 1.2,
  'one of its two lines has changed, or the bolt strikes harder or flashes brighter than 1.2 and 1.7');
check('what a strike throws and how hard it counts are written as they were: the shards, the sparks, the forks of arc',
  sim.includes('Math.round((S.loose.burst[0] + S.loose.burst[1] * hard) * L.force * own * loose * share)') && sim.includes('Math.round((20 + 90 * hard) * L.force)') && sim.includes('Math.round(4 * L.force)') && sim.includes('this.hit[i] = (0.4 + 0.6 * hard) * L.force;')
    && sim.includes('* (0.45 + 0.5 * Math.min(1, hard)) * fling;') && /private throwShard\(i: number, k: number, hard: number, carried = 0, fling = 1\): void \{/.test(sim) && count(sim, 'this.throwShard(') === 2,
  'one of the lines of burst or throwShard has changed');
const grades = (B) => ['high', 'mid', 'low'].map((g) => `${B[g].loose}/${B[g].sparks}`).join(' ');
check('no grade may keep more in the air than it did: 400 shards and 1200 sparks, 120 and 300, 60 and 160, on a handheld too',
  grades(config.STREAM_BUDGET) === '400/1200 120/300 60/160' && grades(config.STREAM_BUDGET_HELD) === '400/1200 120/300 60/160',
  `${grades(config.STREAM_BUDGET)}, and held in the hand ${grades(config.STREAM_BUDGET_HELD)}`);

// ---- run as the page runs them
// Each route is made the way its page makes it, from places like the page's own on a screen 1728 wide (Work's
// are the home page's, measured there on Dec 6), and a phone's Work on one 390 wide. The leading end is taken
// down each at a steady pace, a slow one and a full one, with room in the air for everything, so each strike
// throws all it would. A strike is set down as: the landing, its side, 1 where the bolt strikes it, how hard it
// counted, the shards it threw, their speeds added up, its sparks and its forks of arc.
const unit = config.unitFor(1728, 16), narrow = config.unitFor(390, 16);
const WORK = {
  title: { l: 760, t: 3001, r: 968, b: 3080 }, bar: { l: 430, t: 3197.4, r: 1298, b: 3260 },
  cards: [{ l: 340.8, t: 3373.5, r: 842.2, b: 3925.3 }, { l: 885.8, t: 3373.5, r: 1387.2, b: 3925.3 }, { l: 340.8, t: 3961.7, r: 842.2, b: 4513.5 }, { l: 885.8, t: 3961.7, r: 1387.2, b: 4513.5 }],
  posts: [{ x: 202.3, y: 3890, r: 22 }, { x: 1525.7, y: 3890, r: 22 }], rail: { l: 560, t: 4600, r: 1168, b: 4680 }, button: { l: 790, t: 4690, r: 938, b: 4740 }, width: 1728, bottom: 5200, unit,
};
const MADE = {
  shot: () => routes.buildRoute({ l: 700, t: 300, r: 1028, b: 380 }, { l: 500, t: 700, r: 1228, b: 1100 }, 1728, 2000, unit),
  hero: () => routeThroughHero({ width: 1728, unit, board: 1.2, source: { x: 864, y: 560 }, bar: { x: 864, y: 1500 } }),
  // The home page: the hero's route handed on to Work's, as src/stream/stream.ts joins them.
  home: () => {
    const hero = routeThroughHero({ width: 1728, unit, board: 1.2, source: { x: 864, y: 560 }, bar: { x: 864, y: 3197.4 }, joined: true }), above = hero.branches[0];
    return join(hero, routes.routeThroughWork({ ...WORK, from: above.y[above.n - 1] }));
  },
  phone: () => routes.routeThroughWork({ title: { l: 120, t: 3001, r: 270, b: 3060 }, bar: { l: 20, t: 3140, r: 370, b: 3190 }, cards: [{ l: 20, t: 3260, r: 370, b: 3700 }, { l: 20, t: 3730, r: 370, b: 4170 }], posts: [], rail: null, button: null, width: 390, bottom: 4800, unit: narrow }),
  skills: () => routeThroughSkills({
    width: 1728, bottom: 8200, unit, view: 1117, board: 1.2, x: 864, leaves: 5200, title: 5300, lamp: { x: 408.8, y: 5529.6, face: -2.2 }, spine: 150,
    rows: [{ x: 212, y: 6399.7 }, { x: 212, y: 6636.2 }, { x: 212, y: 6849.2 }], rules: [6290, 6520, 6750, 6960].map((y) => ({ ax: 240, ay: y, bx: 1480, by: y, half: 1.4 })),
    reflector: { x: 146.8, y: 7055.1, face: -0.6 }, light: { strike: { x: 1567.9, y: 7142.2 }, face: 2.4, lens: { x: 1500, y: 7200 } }, enter: { x: 1180, y: 7330 }, shows: { x: 1060, y: 7700 }, out: { x: 1040, y: 7800 },
  }),
  contact: () => routeThroughContact({ width: 1728, unit, view: 1117, board: 1.2, from: { x: 864, y: 8300 }, land: { x: 811.9, y: 9521.6 }, seat: 9900, inward: -1, rests: [{ ax: 700, ay: 9540, bx: 900, by: 9540, half: unit }] }),
};
const ROOMY = { ...config.STREAM_BUDGET.high, loose: 4000, sparks: 20000 };
const strikesOf = (route, pace) => {
  const sim = new StreamSim(route, ROOMY, S.seed, S.sizes.facets), first = route.branches[0], out = [];
  const tally = { shards: 0, speed: 0, sparks: 0, forks: 0 };
  let live = false;
  const watch = (name, seen) => { const was = sim[name]; sim[name] = function (...given) { const n = this.looseCount; was.apply(this, given); if (live) seen(this, n); }; };
  watch('throwShard', (at, n) => { if (at.looseCount > n) { tally.shards += 1; tally.speed += Math.hypot(at.loose[n * LOOSE + 3], at.loose[n * LOOSE + 4]); } });
  watch('landSpark', () => { tally.sparks += 1; });
  watch('landFork', () => { tally.forks += 1; });
  const burst = sim.burst;
  sim.burst = function (i, hard, loose = 1) {
    Object.assign(tally, { shards: 0, speed: 0, sparks: 0, forks: 0 });
    live = true; burst.call(this, i, hard, loose); live = false;
    const L = route.landings[i];
    out.push({ name: L.name ?? L.kind, side: L.side, bolt: !!L.bolt, force: L.force, hit: this.hit[i], ...tally });
  };
  let line = first.y[0] - 40;
  sim.settle(line, 10);
  for (let k = 0, end = first.y[first.n - 1] + 400; k < 40000 && line < end; k++) { line += pace * STEP; sim.step(line, pace); }
  return out;
};
const said = (o) => `${o.name} ${o.side} ${o.bolt ? 1 : 0} ${+o.hit.toFixed(4)} ${o.shards} ${Math.round(o.speed)} ${o.sparks} ${o.forks}`;
const SLOW = 300, FULL = 2400;
// What each strike was on Dec 6, before the change, set down the same way.
const WAS = {
  'shot 300': ['strike 0 0 0.6415 25 8564 56 4', 'land 0 0 0.6227 24 7909 53 4'],
  'shot 2400': ['strike 0 0 1 57 21872 110 4', 'land 0 0 1 57 21354 110 4'],
  'hero 300': ['bar 0 0 0.5359 16 4804 40 4'],
  'hero 2400': ['bar 0 0 0.7883 38 14755 78 4'],
  'home 300': ['strike 0 0 0.6084 23 7620 51 4', 'land 0 0 0.1929 8 2065 17 1', 'land 1 0 0.1929 9 2103 17 1', 'land 0 1 0.7504 29 10047 65 5', 'land 1 1 0.7504 30 11427 65 5', 'post 0 1 0.8518 12 5444 73 6', 'post 1 1 0.8518 15 5710 73 6', 'side 0 1 0.9943 43 16384 87 6', 'side 1 1 0.9943 38 13669 87 6', 'rail 0 0 0.2567 11 2621 23 2', 'rail 1 0 0.2567 10 2670 23 2', 'meet 0 0 0.1396 5 948 13 1'],
  'home 2400': ['strike 0 0 1 57 21872 110 4', 'land 0 0 0.3 17 4872 33 1', 'land 1 0 0.3 20 4846 33 1', 'land 0 1 1.2 69 26327 132 5', 'land 1 1 1.2 70 27540 132 5', 'post 0 1 1.38 30 11425 152 6', 'post 1 1 1.38 36 14474 152 6', 'side 0 1 1.56 96 36815 172 6', 'side 1 1 1.56 86 33208 172 6', 'rail 0 0 0.4 25 6809 44 2', 'rail 1 0 0.4 23 7203 44 2', 'meet 0 0 0.2 10 2516 22 1'],
  'phone 300': ['strike 0 0 0.6781 29 7199 62 4', 'land 0 0 0.205 9 1647 19 1', 'land 1 0 0.2075 8 1667 19 1', 'side 0 0 0.6674 28 6731 60 4', 'side 1 0 0.6692 30 7356 60 4'],
  'phone 2400': ['strike 0 0 1 57 15748 110 4', 'land 0 0 0.3 17 3508 33 1', 'land 1 0 0.3 14 3031 33 1', 'side 0 0 1 57 15379 110 4', 'side 1 0 1 62 17211 110 4'],
  'skills 300': ['lamp 0 0 0.3429 13 3270 29 2', 'row0 0 0 0.5075 20 6293 44 3', 'row1 0 0 0.5148 21 6434 45 3', 'row2 0 0 0.5054 17 5691 44 3', 'reflector 0 0 0.9095 48 18439 90 5', 'light 0 0 1 62 22939 110 4'],
  'skills 2400': ['lamp 0 0 0.55 31 10438 61 2', 'row0 0 0 0.8 45 16513 88 3', 'row1 0 0 0.8 46 16704 88 3', 'row2 0 0 0.8 38 14251 88 3', 'reflector 0 0 1.15 71 27185 126 5', 'light 0 0 1 62 22939 110 4'],
  'contact 300': ['stone 0 0 0.4857 15 4282 37 4'],
  'contact 2400': ['stone 0 0 0.7177 35 12848 72 4'],
};
const ran = {};
for (const name of Object.keys(MADE)) for (const pace of [SLOW, FULL]) ran[`${name} ${pace}`] = strikesOf(MADE[name](), pace);
const few = (list, n = 3) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;
// Is the bolt's in the fourth place of a line of WAS.
const bolts = (line) => line.split(' ')[2] === '1';
const moved = Object.keys(WAS).flatMap((run) => {
  const now = ran[run].map(said);
  if (now.length !== WAS[run].length) return [`${run}: ${now.length} strikes, where there were ${WAS[run].length}`];
  return WAS[run].flatMap((was, n) => (bolts(was) || was === now[n] ? [] : [`${run}: ${now[n]}, where it was ${was}`]));
});
const rest = Object.values(WAS).flat().filter((line) => !bolts(line)).length;
check(`run as the page runs them, the ${rest} strikes that are not the bolt's are the numbers they were: the test shot's, the hero's, Work's title, bar, rail and meeting, a phone's Work, Skills' and About's, and Contact's`, moved.length === 0, few(moved));
const struckBy = Object.keys(ran).map((run) => `${run}: ${ran[run].filter((o) => o.bolt).map((o) => `${o.name} ${o.side}`).join(', ') || 'none'}`);
check('the bolt strikes six landings on the home page, the two tops, the two stones and the two sides, and none on a phone or on any other route',
  Object.keys(ran).every((run) => ran[run].filter((o) => o.bolt).map((o) => `${o.name} ${o.side}`).join() === (run.startsWith('home') ? 'land 0,land 1,post 0,post 1,side 0,side 1' : '')),
  few(struckBy.filter((line) => !line.startsWith('home')), 6));
const part = (line) => { const [, , , hit, shards, speed, sparks, forks] = line.split(' ').map(Number); return { hit, shards, speed, sparks, forks }; };
const slow = ran[`home ${SLOW}`].flatMap((o, n) => (o.bolt ? [{ o, was: part(WAS[`home ${SLOW}`][n]), full: part(WAS[`home ${FULL}`][n]) }] : []));
check(`on the bolt a strike the visitor came to slowly counts as the floor (${K.floor} of a full one), which is no more than a full one, and throws no fewer than it did and no more than a full one did`,
  K.floor > 0 && K.floor <= 1 && slow.length === 6 && slow.every(({ o, was, full }) => Math.abs(o.hit - (0.4 + 0.6 * K.floor) * o.force) < 1e-4 && o.shards >= was.shards && o.shards <= full.shards && o.sparks >= was.sparks && o.sparks <= full.sparks && o.forks === was.forks),
  few(slow.map(({ o, was, full }) => `${said(o)} (it was ${was.hit}, ${was.shards} shards; a full one ${full.shards})`), 6));
const full = ran[`home ${FULL}`].flatMap((o, n) => (o.bolt ? [{ o, was: part(WAS[`home ${FULL}`][n]) }] : []));
check(`a full strike on the bolt counts and throws what it did, and what it throws leaves ${K.fling} times as fast, which is no more than half as fast again`,
  K.fling >= 1 && K.fling <= 1.5 && full.length === 6 && full.every(({ o, was }) => +o.hit.toFixed(4) === was.hit && o.shards === was.shards && o.sparks === was.sparks && o.forks === was.forks && Math.abs(o.speed - was.speed * K.fling) <= 0.001 * was.speed * K.fling + 1),
  few(full.map(({ o, was }) => `${said(o)} (it was ${was.hit}, ${was.shards} shards at ${was.speed})`), 6));

// ---- a change of category takes nothing of the stream's own
// With no surge sent a press tells every strike of its change at once (src/stream/surge.ts). On a window tall
// enough for both rows and the rail that is ten strikes, and what they throw fills the pool of sparks at the top
// grade and the middle one. The stream's own comes first: a strike told as one that yields (setEvents, in sim.ts)
// gives the place of its spark or shard nearest its end to one of the stream's own that finds no room, and takes
// no place itself. Here the stream stands settled on the whole of the home page's route, the press's strikes are
// told as stream.ts tells a press's, and for three seconds every spark and shard that is asked for is counted.
// Whose each is is seen from outside: a strike's are asked inside its burst and carry a mark, a spark's in its
// heat and a shard's in how deep it lies, which a fine spark has from the one it came of and which nothing in a
// step reads. At the low grade the pool is too small for the stream's own alone, press or none, so nothing is
// said of it.
const pressed = (grade) => {
  const route = MADE.home(), at = new StreamSim(route, config.STREAM_BUDGET[grade], S.seed, S.sizes.facets), C = S.change ?? {}, MARK = 1e6;
  const out = { asked: 0, short: 0, given: 0, wrong: 0, taken: 0, astray: 0 }, room = at.room, burst = at.burst, spark = at.spark, shard = at.throwShard, move = at.moveSparks;
  if (!room) return { ...out, short: NaN };
  let strike = false, theirs = false, moving = false, last = -1;
  at.burst = function (...given) { strike = given.length > 2; burst.apply(this, given); strike = false; };
  at.spark = function (x, y, vx, vy, life, heat, ...more) { theirs = strike || heat > MARK / 2; spark.call(this, x, y, vx, vy, life, heat + (strike ? MARK : 0), ...more); theirs = false; };
  at.throwShard = function (...given) { last = -1; shard.apply(this, given); if (strike && last >= 0) this.loose[last * LOOSE + 2] += MARK; };
  at.moveSparks = function (...given) { moving = true; move.apply(this, given); moving = false; };
  at.room = function (what, told) {
    const n = what ? this.looseCount : this.sparkCount, place = last = room.call(this, what, told);
    const p = what ? this.loose : this.sparks, size = what ? LOOSE : SPARK, age = what ? 13 : 4, mark = what ? 2 : 6, left = (k) => p[k * size + age + 1] - p[k * size + age];
    if (what ? strike : theirs) { if (place >= 0 && place < n) out.taken += 1; return place; }
    out.asked += 1;
    if (place < 0) out.short += 1; else if (place < n) {
      out.given += 1;
      // A strike's it must be, and the one of them nearest its end: looked at wherever the sparks are not half moved.
      if (p[place * size + mark] < MARK / 2 || (!moving && Array.from({ length: n }, (_, k) => k).some((k) => p[k * size + mark] > MARK / 2 && left(k) < left(place)))) out.wrong += 1;
    }
    return place;
  };
  const first = route.branches[0], line = first.y[first.n - 1] + 400;
  at.settle(line, 10);
  at.setEvents([0, 1].flatMap((side) => {
    const own = route.landings.map((L, i) => ({ L, i })).filter(({ L }) => L.side === side), lands = own.filter(({ L }) => L.kind === 'land'), stop = (kind) => own.find(({ L }) => L.kind === kind).i;
    return [[lands[0].i, C.knock, C.loose], [lands[1].i, C.hard[0], 1], [stop('post'), C.hard[2], 1], [stop('side'), C.hard[1], 1], [stop('rail'), C.light, C.loose]].map(([i, hard, loose]) => ({ t: at.time + STEP, i, hard, loose, yields: true }));
  }));
  // After every step the stream's own mark beside each spark and shard in the air says what the mark from outside says.
  for (let k = 0; k < 3 / STEP; k++) {
    at.step(line, 0);
    for (let j = 0; j < at.sparkCount; j++) if (!!at.told[0][j] !== at.sparks[j * SPARK + 6] > MARK / 2) out.astray += 1;
    for (let j = 0; j < at.looseCount; j++) if (!!at.told[1][j] !== at.loose[j * LOOSE + 2] > MARK / 2) out.astray += 1;
  }
  return out;
};
const presses = ['high', 'mid'].map((grade) => ({ grade, ...pressed(grade) }));
check("a change of category takes nothing of the stream's own: with the stream on both rows and the rail and a press's ten strikes told at once as ones that yield, every spark and shard the stream asks for itself in the three seconds after is made, at the top grade and the middle one; each that found the pool full was given the place of a strike's spark or shard, the one nearest its end; what a strike throws takes no place; after every step the stream's own marks say whose each spark and shard in the air is; and stream.ts tells a press's strikes so wherever no surge is sent",
  presses.every((p) => p.asked > 0 && p.short === 0 && p.given > 0 && p.wrong === 0 && p.taken === 0 && p.astray === 0) && count(stream, 'loose: e.loose, yields: !S.change.surge }') === 1,
  `${presses.map((p) => `${p.grade}: ${p.short} of the ${p.asked} it asked for not made, ${p.given} given a place in a full pool (if none, the pool was never full and this proves nothing), ${p.wrong} of those places not a strike's or not the one nearest its end, ${p.taken} places taken by what a strike threw, ${p.astray} marks astray`).join('; ')}; stream.ts tells a strike as one that yields in ${count(stream, 'loose: e.loose, yields: !S.change.surge }')} places`);

// ---- every new light is gone, and a knocked card is back
// The hardest strike is a full one on the landing the bolt strikes hardest. Each light is drawn while it is over
// its own cut, which is written beside it in stream.ts.
const hardest = Math.max(...MADE.home().landings.filter((L) => L.bolt).map((L) => L.force));
const after = (seconds) => ({
  flash: 3.2 * S.work.bolt.flash * K.flash?.[1] * hardest * Math.exp(-seconds / K.flash?.[2]),
  rays: K.rays?.[3] * hardest * Math.exp(-seconds / K.rays?.[2]),
  reach: K.reach?.[1] * hardest * Math.exp(-seconds / K.reach?.[2]),
  ring: K.ring?.[2] * hardest * Math.exp(-seconds / K.ring?.[3]),
});
const CUT = { flash: 0.02, rays: 0.05, reach: 0.02, ring: 0.02 }, left = after(0.5);
check('every new light is under what is drawn within half a second of the hardest strike: the wide flash, its rays, the low light and the ring',
  hardest === 1.56 && Object.keys(CUT).every((name) => left[name] <= CUT[name])
    && stream.includes('const more = 3.2 * S.work.bolt.flash * K.flash[1] * sim.hit[i] * Math.exp(-since / K.flash[2]), low = K.reach[1] * sim.hit[i] * Math.exp(-since / K.reach[2]);')
    && stream.includes('if (more > 0.02) round(x, y, K.flash[0] * u, more);') && stream.includes('if (low > 0.02) round(x, y, K.reach[0] * u, low);')
    && stream.includes('const lit = K.rays[3] * sim.hit[i] * Math.exp(-since / K.rays[2]);') && stream.includes('if (lit > 0.05) for ('),
  `the hardest strike counts ${hardest}; left after half a second: ${Object.keys(CUT).map((name) => `${name} ${Number(left[name]).toFixed(4)} (drawn over ${CUT[name]})`).join(', ')}; or one of their lines has changed`);
// The knock as stream.ts writes it: out fast, back slowly, nothing left at the end. In units, for a strike at full.
const knock = (v) => K.knock[0] * (v / K.knock[1]) * Math.exp(1 - v / K.knock[1]) * Math.min(1, (K.knock[2] - v) / (0.2 * K.knock[2]));
const furthest = K.knock ? Math.max(...Array.from({ length: 301 }, (_, n) => knock((n / 300) * K.knock[2]))) : NaN;
check('a card the surge strikes is knocked no more than 6 units and is back within 0.3 s; a strike by the scroll moves nothing, and nothing moves for a visitor who asked for less motion',
  furthest <= 6 && furthest <= K.knock[0] + 1e-9 && K.knock[2] <= 0.3 && Math.abs(knock(K.knock[2])) < 1e-9
    && stream.includes('const d = K[0] * unit * e.hard * (v / K[1]) * Math.exp(1 - v / K[1]) * Math.min(1, (K[2] - v) / (0.2 * K[2]));') && stream.includes('if (v >= K[2]) break;')
    && stream.includes('if (there && sim && route && !still && opts.work) {') && /for \(let E = opts\.work\.swap\.strikes\(\), n = E\.length - 1; n >= 0; n--\) \{/.test(stream)
    && count(stream, '.style.translate = ') === 2 && count(stream, 'c.turned.style.translate = ') === 2,
  `furthest ${Number(furthest).toFixed(2)} units, back after ${K.knock?.[2]} s, written on the page in ${count(stream, '.style.translate = ')} places; or one of its lines has changed`);
// A style written as the cards are stepped is worked out again inside the stream's frame, where each card's style is
// read. So the knock is kept as the cards are stepped and written once the frame's picture is out.
const writtenAt = stream.indexOf('    writeKnocks();\n    tell();\n  };'), platesAt = stream.indexOf('const stood = platesNow();');
check("the knock is written on the page in one place, when the frame's picture has been drawn, and never as the cards are stepped, where their styles are read",
  stream.includes('const writeKnocks = (): void => { for (const c of unwritten) c.turned.style.translate = c.knock; unwritten.length = 0; };')
    && stream.includes('if (put !== c.knock) { c.knock = put; unwritten.push(c); }') && stream.includes("if (c.knock) { c.knock = ''; unwritten.push(c); }")
    && count(stream, 'unwritten.push(c);') === 2 && count(stream, 'writeKnocks();') === 1 && count(stream, 'const stood = platesNow();') === 1
    && platesAt > 0 && platesAt < stream.indexOf('renderer.draw(f);') && stream.indexOf('renderer.draw(f);') < writtenAt
    && stream.includes("const unknock = (): void => { for (const c of cards) if (c.knock) { c.knock = ''; c.turned.style.translate = ''; } };"),
  `the cards are stepped at ${platesAt}, the picture drawn at ${stream.indexOf('renderer.draw(f);')}, the knock written at ${writtenAt}; kept for writing in ${count(stream, 'unwritten.push(c);')} places`);
// With no surge sent a strike comes as the two cards of a place begin to cross (src/stream/surge.ts), and they are
// one whole card between them: knocked apart, the place would show two. With the surge a strike finds one card.
check('with no surge sent the two cards of a place that is crossing are knocked as one, and with the surge only the card on the place, as it was',
  count(stream, 'knockOf(c, ') === 1 && stream.includes('knockOf(c, !show.leaving || (!S.change.surge && show.dy === 0));'),
  `a card is knocked in ${count(stream, 'knockOf(c, ')} places; or the line that says which cards are has changed`);

// ---- what the page is told
const streamFiles = under('src/stream');
const senders = streamFiles.filter((file) => read(file).includes('dispatchEvent('));
const SENT = "section.dispatchEvent(new CustomEvent('streamstrike', { detail: { stop: L.kind === 'land' ? 'top' : L.kind === 'post' ? 'stone' : 'side', side: L.side, x: L.x - sectionAt[0], y: L.y - sectionAt[1], hard } }));";
check("the event is streamstrike, sent in one place, from Work's own section; it does not bubble and cannot be cancelled, and carries a plain object: the stop, the side, where, and how hard",
  senders.join() === STREAM && count(stream, 'dispatchEvent(') === 1 && stream.includes(SENT) && stream.includes("section = W ? W.bar.closest('section') : null;") && !/\b(bubbles|cancelable|composed)\b/.test(stream),
  `sent from ${senders.join(', ') || 'nowhere'}, ${count(stream, 'dispatchEvent(')} times; or its line has changed`);
const drawAt = stream.indexOf('renderer.draw(f);'), gatherAt = stream.indexOf('gather(before);'), tellAt = stream.indexOf('    tell();\n  };');
check("a frame's strikes are gathered as the stream steps and sent as the last thing the frame does, after its picture is drawn and its time is counted",
  count(stream, 'gather(before);') === 1 && count(stream, 'renderer.draw(f);') === 1 && count(stream, 'tell();') === 1 && gatherAt > 0 && gatherAt < drawAt && drawAt < tellAt
    && /stats\.streamLoose = sim\.looseCount;\s*writeKnocks\(\);\s*tell\(\);\s*\};/.test(stream),
  `gathered at ${gatherAt}, drawn at ${drawAt}, told at ${tellAt}, of ${stream.length} characters`);
check('strikes are gathered only where the stream steps on its own, so none is told from a frame held still or to a visitor who asked for less motion, where nothing steps',
  /const before = sim\.time;\s*for \(let k = 0; k < 12 && sim\.time \+ STREAM_STEP <= t \+ 1e-9; k\+\+\) \{[\s\S]{0,4000}?sim\.step\(line, pace\);\s*\}\s*gather\(before\);/.test(stream) && count(stream, 'gather(') === 1,
  `gather is called ${count(stream, 'gather(')} times, or not straight after the steps of a live frame`);
check(`a side tells the page no more often than once in ${K.every} s, which is no more than about 8 a second, and the strike itself is not thinned for it`,
  K.every >= 0.12 && stream.includes('if (gap >= 0 && gap < S.work.strike.every) continue;') && count(sim, 'S.work.strike.every') === 0,
  `every ${K.every} s; or its line has changed, or sim.ts reads it`);
const told = stream.slice(stream.indexOf('const tell = (): void => {'), tellAt > 0 ? stream.indexOf('\n  };', stream.indexOf('const tell = (): void => {')) : 0);
const marks = streamFiles.filter((file) => /data-struck|--struck/.test(read(file)));
check('the stream writes no mark and no property on the page for a strike',
  told.length > 0 && !/\.style\b|setAttribute|toggleAttribute|classList|dataset|setProperty/.test(told) && marks.length === 0,
  marks.length ? `named in ${marks.join(', ')}` : 'what tells the page of a strike writes on the page too');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
