// The gates (src/config/gates.ts): how the whole page is laid out on a screen under 800 px wide held upright. The
// stream is drawn at three places there and nowhere between them: at Work's head, where it strikes the word and
// each side ends on a Sun stone; at the smelter under the button, where the two sides come in on the channels,
// meet over the bowl and one stream falls to the desk lamp; and at the launch, where it comes out from under the
// form's lower edge and comes down onto the pad's stone. Between them it is planned and not drawn, and what
// stands there are the cards, the list and the form at the screen's width, over painted places that pass at
// paces of their own (src/components/Places.tsx). From 800 px wide, and on a phone held on its side, none of it
// is used. Nothing in the page turns red when a stretch between two gates is drawn after all, when a wider
// screen is given the gates' plan, or when a sheet's rule and the config's part ways. This turns red then:
//
//   the rule is anything but under 480 px wide whichever way the window lies, or under 800 px wide and upright;
//   a style sheet writes a rule of the gates that is not the config's, word for word, or its narrower half for two
//   cards to a row; one of the four sheets that lay the gates out has none;
//   Work is planned by the gates' route anywhere but on a screen of the gates that has what the route needs: off
//   it the stream is handed Work's own route for the same plan, by the one line that always made it;
//   the gates' route lands on a card or on the bar, or on anything but the word, a stone and a channel a side, the
//   meeting and the lamp; a place the leading end hits there is not struck in full, or the meeting is;
//   anything of it is drawn between a stone and its channel: its core, a shard riding it, or a spark; or it is
//   drawn on the screen there, where the core is let go inside the stone and taken up past the screen's edge;
//   with reduced motion the still's leading end keeps its crackle of arc where it runs unseen;
//   one side is not the other's mirror at the stones and at the channels;
//   its leading end has a pace of its own where it is drawn, or none where it is not; a height on the page gives
//   two distances along it;
//   it does not end on the lamp, where the page says the lamp is;
//   Contact's route is drawn anywhere above the form's lower edge under the gates, or beside the form, or comes
//   down to the stone anywhere but straight under that edge; or the stage plans it so anywhere else;
//   the painted places are drawn by anything but the browser as plain pictures, are moved by anything but a
//   transform, move for a visitor who asked for less motion, are in the page off the gates, before the first
//   scroll or with no WebGL, or a picture is asked for before its place is within a screen of the window or is
//   kept when its place is far off;
//   a picture's files are not the six pictures as AVIFs at both cuts and as a WebP at the smaller, of the pixels
//   the config says, or are not the set the config names;
//   a picture is not dark and warm: it leans blue or green, is yellow, or is lighter than pale gold.
//
// It opens no browser: how the gates look is judged on stills of a built site.
//
//   node scripts/check-gates.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// The stream's own steps and the config are TypeScript: the repository's own TypeScript first writes them out as
// plain scripts, into a folder of the machine's own that is taken away again (as scripts/check-strikes.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-gates-'));
let G, routes, config, gates, contact;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['src/stream/route-gates.ts', 'src/stream/route-contact.ts', 'src/config/gates.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  G = need('./config/gates.js');
  routes = need('./stream/route.js');
  config = need('./stream/config.js');
  gates = need('./stream/route-gates.js');
  contact = need('./stream/route-contact.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const S = config.STREAM;

const read = (file) => readFileSync(path.join(root, file), 'utf8');
const under = (dir, kinds = /\.(ts|tsx|css)$/) => readdirSync(path.join(root, dir)).flatMap((name) => {
  const file = `${dir}/${name}`;
  return statSync(path.join(root, file)).isDirectory() ? under(file, kinds) : kinds.test(name) ? [file] : [];
});
const count = (text, what) => text.split(what).length - 1;
const n1 = (v) => (Math.round(v * 10) / 10).toLocaleString('en-US');

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};

// ---- the rule
// What a window of this size is, by the rule's own words: its parts are joined by commas, any of which may hold,
// and each part's own by `and`, all of which must.
const holds = (rule, w, h) => rule.split(',').some((part) => part.trim().split(/\s+and\s+/).every((term) => {
  const max = /^\(max-width: ([\d.]+)px\)$/.exec(term), min = /^\(min-width: ([\d.]+)px\)$/.exec(term);
  if (max) return w <= Number(max[1]);
  if (min) return w >= Number(min[1]);
  if (term === '(orientation: portrait)') return h >= w;
  if (term === '(orientation: landscape)') return w > h;
  throw new Error(`a term this check cannot read: ${term}`);
}));
// Phones upright, a small phone and a phone with its keyboard up, an iPad mini and older iPads upright.
const ON = [[320, 568], [360, 780], [375, 667], [390, 844], [393, 852], [430, 932], [479, 300], [390, 320], [600, 960], [744, 1133], [768, 1024], [799, 1200], [799.5, 1200]];
// From 800 wide, and a phone on its side: an iPad Air and larger upright, every iPad on its side, phones on their sides, and computers.
const OFF = [[800, 1280], [810, 1080], [820, 1180], [834, 1194], [1024, 1366], [1133, 744], [1024, 768], [1180, 820], [480, 320], [568, 320], [667, 375], [844, 390], [932, 430], [799, 700], [1100, 800], [1440, 900], [1728, 1117], [2560, 1440]];
let reads = true, wrongOn = [], wrongOff = [];
try { wrongOn = ON.filter(([w, h]) => !holds(G.GATES, w, h)); wrongOff = OFF.filter(([w, h]) => holds(G.GATES, w, h)); } catch { reads = false; }
check('the gates are a screen under 480 px wide whichever way it lies, or under 800 px wide and upright: every phone upright, an iPad mini and an older iPad upright; never a screen 800 px wide or wider, and never a phone on its side',
  reads && G.GATES === '(max-width: 479.98px), (max-width: 799.98px) and (orientation: portrait)' && !wrongOn.length && !wrongOff.length,
  `the rule is ${G.GATES}; it leaves out ${wrongOn.map((s) => s.join(' by ')).join(', ') || 'none it should hold'} and takes in ${wrongOff.map((s) => s.join(' by ')).join(', ') || 'none it should not'}`);

// Every style sheet that lays the gates out writes the rule itself: a sheet cannot read the config. Any rule in
// any sheet that speaks of the gates' own width (under 800 px) is the rule, word for word, or its narrower half for
// two cards to a row (an iPad mini upright, and any screen of the gates from 742 px wide).
const MINI = '(min-width: 742px) and (max-width: 799.98px) and (orientation: portrait)';
const SHEETS = ['src/components/lab/WorkLab.module.css', 'src/components/lab/SkillsLab.module.css', 'src/components/lab/ContactLab.module.css', 'src/components/Crucible.module.css'];
const sheets = under('src', /\.css$/).map((file) => ({ file, rules: [...read(file).matchAll(/^\s*@media ([^{]*?)\s*\{/gm)].map((m) => m[1]).filter((rule) => /max-width: 799\.98px/.test(rule)) })).filter((s) => s.rules.length);
const stray = sheets.flatMap((s) => s.rules.filter((rule) => rule !== G.GATES && rule !== MINI).map((rule) => `${s.file}: ${rule}`));
let miniIn = true;
try { miniIn = [[742, 1100], [744, 1133], [768, 1024], [799, 1200]].every(([w, h]) => holds(MINI, w, h) && holds(G.GATES, w, h)) && ![[741, 1100], [800, 1280], [744, 700]].some(([w, h]) => holds(MINI, w, h)); } catch { miniIn = false; }
check('each style sheet that lays the gates out writes the config\'s rule, word for word, and no sheet writes another for that width but the rule for two cards to a row, which holds only inside the gates',
  !stray.length && miniIn && SHEETS.every((file) => sheets.some((s) => s.file === file && s.rules.includes(G.GATES))) && sheets.filter((s) => s.rules.includes(MINI)).map((s) => s.file).join() === SHEETS[0]
    && sheets.every((s) => SHEETS.includes(s.file)),
  `${stray.join('; ') || 'no stray rule'}; the rule is written in ${sheets.map((s) => s.file).join(', ') || 'no sheet'}`);

// ---- who is given the gates' plan
const HUB = 'src/whole/hub.ts', STREAM = 'src/stream/stream.ts', ROUTE = 'src/stream/route.ts', GATES = 'src/stream/route-gates.ts', STAGE = 'src/contact/stage.ts';
const hub = read(HUB), stream = read(STREAM), route = read(ROUTE), planner = read(GATES), stage = read(STAGE);
const askers = under('src').filter((file) => /\bgated\(\)/.test(read(file))).sort();
const takers = under('src').filter((file) => /\b(routeThroughGates|fromUnder)\b/.test(read(file)) && file !== GATES).sort();
check('Work is planned by the gates\' route only on a screen of the gates whose Work has what the route needs and whose desk is in the page: anywhere else the stream is handed Work\'s own route for the same plan, made by the one line that always made it',
  stream.includes('      route = opts.through ? opts.through(asked, (el) => boxOf(el as HTMLElement)) : routeThroughWork(asked);\n') && count(stream, 'opts.through') === 2 && count(stream, 'routeThroughWork(') === 1
    && stream.includes('  through?: (P: WorkPlan, box: (el: Element) => Box) => Route;\n')
    && hub.includes("        const desk = gated() && gatesFit(P) ? host.querySelector('[data-still=\"desk\"] img') : null, top = desk?.closest('section');\n")
    && hub.includes('        if (!d || !top || !(d.r - d.l > 1 && d.b - d.t > 1)) return routeThroughWork(P);\n')
    && hub.includes('        return hidden(routeThroughGates(P, {') && count(hub, 'routeThroughGates(') === 1 && count(hub, 'through') === 4 && count(hub, 'gated()') === 1
    && takers.join() === [STAGE, HUB].join() && askers.join() === ['src/components/Crucible.tsx', STAGE, HUB].join()
    && planner.includes('export const gatesFit = (P: WorkPlan): boolean => P.posts.length === 2 && !!P.rail && !!P.button && P.cards.length >= 4;'),
  `the gates' route is taken by ${takers.join(', ') || 'no file'}; gated() is asked in ${askers.join(', ') || 'no file'}; the stream names opts.through ${count(stream, 'opts.through')} times and routeThroughWork ${count(stream, 'routeThroughWork(')} times; or one of the lines has changed`);
// A stretch that is quiet on both sides is the gates' own: Work's route, the hero's, Skills' and Contact's make none,
// so no spark of theirs is held back that was not before.
const both = under('src/stream').filter((file) => /\bboth: true\b/.test(read(file)));
check('a stretch that is quiet on both sides is made by the gates\' route alone, and the stream holds a spark back on the second side only for such a stretch: every other route throws what it threw, but inside a bowl hung on its way, where nothing is thrown',
  both.join() === GATES && count(route, 'both?:') === 1 && route.includes('quiet?: boolean; both?: boolean }')
    && stream.includes("    if (hush.length || opts.bowl) sim.mute = (side, s) => hush.some((d) => (d.both || route!.branches[side] === whole) && s >= d.from && s < d.to) || (route!.branches[side] === whole && !!gate && s >= gate.enter && s < gate.to);\n"),
  `both: true is written in ${both.join(', ') || 'no file'}; or the stream's line has changed`);
// With reduced motion the stream is a still that follows the scroll (rest() in sim.ts), and its leading end keeps a
// crackle of arc. Between two gates that end runs unseen: no crackle is drawn there, as none is thrown in motion.
const sim = read('src/stream/sim.ts'), still = sim.slice(sim.indexOf('  rest(line: number): void {'), sim.indexOf('  // How often each emitter fires'));
check('a still draws no arc at a leading end that runs unseen: with reduced motion nothing of the stream shows between two gates either',
  count(still, 'this.headFork(') === 1
    && still.includes('      if (this.mute?.(b, this.head[b])) continue;\n      for (let k = 0; k < 7; k++) this.headFork(b, 7 + b, k);\n'),
  `rest() names headFork ${count(still, 'this.headFork(')} times; or the line that holds it back where the stream is unseen has changed`);

// ---- the gates' route, on pages laid out as the sheets lay them
// A page of the gates at a width, in CSS pixels as the sheets make it at the usual size of type: the word, the bar,
// four cards (two to a row from 742 px), a stone at each side of the word, the rail's box across the screen with
// the bowl's mouth at its foot, and under it Skills with the desk's picture, the lamp on it.
const page = (W, H) => {
  const u = config.unitFor(W, 16), vw = W / 100, top = 1400 + 0.44 * H;
  const size = Math.max(51.2, Math.min(99.2, 6.4 * vw)), tw = size * 4.84;
  const title = { l: W / 2 - tw / 2, t: top + size * 0.14, r: W / 2 + tw / 2, b: top + size * 0.86 };
  const grid = W >= 742 ? W - 40 : Math.min(640, W - 40), barW = Math.min(grid + 38.4, W - 20);
  const barT = top + size + Math.max(57.6, Math.min(89.6, 6.6 * vw)), bar = { l: W / 2 - barW / 2, t: barT, r: W / 2 + barW / 2, b: barT + (W >= 700 ? 107 : 56) };
  const room = Math.max(136, Math.min(168, 40 * vw)), gap = Math.max(20, Math.min(40, 2.8 * vw)), tall = 520, cards = [];
  let y = bar.b + Math.max(70.4, Math.min(105.6, 8 * vw));
  if (W >= 742) { const cw = (grid - gap) / 2; for (let r = 0; r < 2; r++) { for (let c = 0; c < 2; c++) cards.push({ l: 20 + c * (cw + gap), t: y, r: 20 + c * (cw + gap) + cw, b: y + tall }); y += tall + (r ? 0 : gap); } }
  else for (let r = 0; r < 4; r++) { cards.push({ l: W / 2 - grid / 2, t: y, r: W / 2 + grid / 2, b: y + tall }); y += tall + (r < 3 ? room : 0); }
  const drop = 7 * vw, rail = { l: 0, t: y + 152, r: W, b: y + 152 + drop }, button = { l: W / 2 - 8.5 * vw, t: rail.b - 1, r: W / 2 + 8.5 * vw, b: rail.b };
  const stone = Math.max(Math.max(46.4, Math.min(72, 5.2 * vw)) * 1.15, 9 * vw), sy = top + 51.2 * 0.86 + 4 + Math.max(0, (360 - W) * 0.6);
  const posts = [{ x: 7.4 * vw, y: sy, r: stone / 2 }, { x: W - 7.4 * vw, y: sy, r: stone / 2 }];
  const ground = rail.b + 34 * vw + 24, wide = Math.max(430, W), d = { l: W / 2 - wide / 2, t: ground, r: W / 2 + wide / 2, b: ground + (wide * 744) / 968 };
  const lamp = { x: d.l + G.LAMP.x * (d.r - d.l), y: d.t + G.LAMP.y * (d.b - d.t), face: G.LAMP.face };
  return { W, H, u, P: { title, bar, cards, posts, rail, button, width: W, bottom: button.b + 26, unit: u, from: top - 160, at: W / 2 }, plan: { lamp, board: (d.r - d.l) / G.LAMP.wide, ground } };
};
const SCREENS = [[320, 568], [360, 780], [390, 844], [430, 932], [479, 300], [600, 960], [744, 1133], [768, 1024], [799, 1200]];
const made = SCREENS.map(([W, H]) => { const p = page(W, H); let got = null, why = ''; try { got = gates.unseen(gates.routeThroughGates(p.P, p.plan)); } catch (e) { why = String(e?.message ?? e); } return { ...p, route: got, why }; });
const name = (m) => `${m.W} by ${m.H}`;
const planned = made.every((m) => m.route);
check(`the gates' route is planned on a page of every width of the gates (${SCREENS.map((s) => s[0]).join(', ')} px)`, planned && made.every((m) => gates.gatesFit(m.P)), made.filter((m) => !m.route).map((m) => `${name(m)}: ${m.why}`).join('; '));

// Where on the desk's picture the stream lands (Dec 14): the top of the lamp's shade, as on a wide screen. On the
// picture's own file (public/media/desk-still.webp, 1936 by 1488) the shade's cap begins 286 down and lies 318 to
// 372 across; the dome is under it, and the open mouth, where the bulb is, begins 348 down. A mark under the cap's
// foot is on the dome or in the mouth, and the stream's end then lies over the lamp.
const mark = { x: G.LAMP.x * 1936, y: G.LAMP.y * 1488 };
check('the stream lands on the top of the desk lamp\'s shade, as on a wide screen: its mark on the desk\'s picture is on the shade\'s cap, above the dome and the open mouth where the bulb is',
  mark.y >= 286 && mark.y <= 318 && mark.x >= 318 && mark.x <= 372, `${Math.round(mark.x)} across and ${Math.round(mark.y)} down`);

if (planned) {
  // What it lands on, in the order it is made: the word; on each side the stone and then the channel; the meeting;
  // the lamp. No landing is on a card or on the bar.
  const KINDS = 'strike 0,post 0,rail 0,post 1,rail 1,meet 0,side 0';
  const inBox = (L, b, by) => L.x >= b.l - by && L.x <= b.r + by && L.y >= b.t - by && L.y <= b.b + by;
  const lands = made.filter((m) => m.route.landings.map((L) => `${L.kind} ${L.side}`).join() !== KINDS || m.route.landings.at(-1).name !== 'lamp'
    || m.route.landings.slice(1).some((L) => [m.P.bar, ...m.P.cards].some((b) => inBox(L, b, 2 * m.u))));
  check('it lands on the word, then on each side on a stone and on a channel, then the two meet and one stream lands on the lamp: seven landings, none on a card and none on the bar', !lands.length,
    lands.map((m) => `${name(m)}: ${m.route.landings.map((L) => `${L.kind} ${L.side}`).join()}`).join('; '));
  const top = S.work.contact.card[0] * S.work.bolt.force;
  const struck = made.filter((m) => m.route.landings.some((L) => (L.kind === 'meet') === !!L.full || (L.full && !(L.force >= top && L.plain > 0))));
  check(`each place the leading end hits is struck in full, as hard as a card's top on the bolt (${top}) or harder, with its own contact's strength kept beside it: the word, the two stones, the two channels and the lamp; the meeting, where the stream hits nothing, is as it was`, !struck.length,
    struck.map((m) => `${name(m)}: ${m.route.landings.map((L) => `${L.kind} ${L.full ? `full ${L.force}` : `plain ${L.force}`}`).join()}`).join('; '));

  // Between a stone and its channel nothing is drawn. How much of the core is drawn a distance along the route
  // is the stream's own sum (shownAt in src/stream/stream.ts), written out here: nothing inside a dark stretch
  // of the core's, let go over ease[0] before it and taken up over ease[1] after it.
  const shown = (R, s) => { let k = 1; for (const d of R.dark) { if (!d.core) continue; const before = s < (d.from + d.to) / 2, over = d.ease?.[before ? 0 : 1] ?? 3 * R.unit, into = Math.min(s - d.from, d.to - s); if (into >= -over) k = Math.min(k, over > 0 ? Math.max(0, -into / over) : 0); } return k; };
  const RIM = 4;
  const between = made.map((m) => {
    const R = m.route, hid = R.dark.filter((d) => d.core && d.quiet && d.both), d = hid[0];
    if (hid.length !== 1 || R.dark.filter((x) => x.core).length !== 1) return { m, why: `${hid.length} stretches of the kind, ${R.dark.filter((x) => x.core).length} of the core's` };
    let drawn = 0, loose = 0, rides = 0, hasty = 0, slow = 0;
    R.branches.forEach((br, b) => {
      const post = R.landings.find((L) => L.kind === 'post' && L.side === b), rail = R.landings.find((L) => L.kind === 'rail' && L.side === b), stone = [...m.P.posts].sort((p, q) => p.x - q.x)[b];
      if (!(d.from > post.s && d.from < post.s + 12 * m.u && d.to < rail.s && d.to > post.s)) loose += 1;
      // From the first place past where it lands on the stone to where it lands on the channel.
      for (let i = Math.round(post.s / br.step) + 1; i * br.step < rail.s && i < br.n; i++) {
        const s = i * br.step, x = br.x[i], y = br.y[i];
        // Drawn, and on the screen, and neither on the stone (its round, and the rim the route lands on) nor at
        // the channel's own height.
        if (shown(R, s) > 0 && x > 0 && x < m.W && Math.hypot(x - stone.x, y - stone.y) > stone.r + RIM * m.u && y < m.P.rail.t - 30 * m.u) drawn += 1;
      }
      const i0 = Math.ceil(d.from / br.step), i1 = Math.floor(d.to / br.step);
      if (br.ride[i1] !== br.ride[i0]) rides += 1;
      for (let i = 0; i < br.n; i++) { const fast = br.haste?.[i] ?? 0; if (i >= i0 && i <= i1 ? !(fast >= 5000 * m.u) && (slow += 1) : fast > 0 && (hasty += 1)) continue; }
    });
    return { m, drawn, loose, rides, hasty, slow, far: (d.to - d.from) / R.branches[0].len };
  });
  const seen = between.filter((b) => b.why || b.drawn || b.loose);
  check(`between a stone and its channel nothing of it is drawn on the screen, on either side: its core is let go on the stone (no further than ${RIM} units from its round), is not drawn from there down the page, and is taken up again at the channel's own height; the one stretch of the kind begins inside each stone and ends before each channel's landing`,
    !seen.length && between.every((b) => b.far > 0.4), seen.map((b) => `${name(b.m)}: ${b.why ?? `${b.drawn} points drawn on the screen between the two; ${b.loose} sides whose stretch is not from stone to channel`}`).join('; ') || 'the stretch is under four tenths of the route');
  const quiet = made.filter((m) => { const d = m.route.dark.find((x) => x.core); return !d?.quiet || !d.both; }), ridden = between.filter((b) => b.rides);
  check('and nothing rides it there and no spark is thrown there, on either side: the stretch is quiet on both sides, and no shard is given a place along it', !quiet.length && !ridden.length,
    `${quiet.map(name).join(', ') || 'none'} not quiet on both sides; ${ridden.map((b) => name(b.m)).join(', ') || 'none'} with shards riding the stretch`);
  // The leading end. Where the route is drawn a height on the page gives one distance along it and the end has no
  // pace of its own: it is where the scroll has it. Where it is not drawn the end may go as fast as the scroll
  // asks, so it is never left behind up the page when the route comes back into sight.
  const paced = between.filter((b) => b.hasty || b.slow), back = made.filter((m) => m.route.branches.some((br) => { for (let i = 1; i < br.n; i++) if (br.floor[i] < br.floor[i - 1]) return true; return false; }));
  check('its leading end has no pace of its own where it is drawn, and where it is not drawn it may go as fast as the scroll asks; a height on the page gives one distance along the route, all the way down', !paced.length && !back.length,
    `${paced.map((b) => `${name(b.m)}: ${b.hasty} drawn points with a pace of their own, ${b.slow} undrawn without`).join('; ') || 'the paces are right'}; ${back.map(name).join(', ') || 'none'} with a height that gives two distances`);
  // One side is the other's mirror where they are seen: about the middle of the two stones at the stones, and about
  // the bowl's mouth at the channels.
  const lopsided = made.filter((m) => {
    const L = m.route.landings, among = (m.P.posts[0].x + m.P.posts[1].x) / 2, mid = (m.P.button.l + m.P.button.r) / 2;
    const pair = (kind, about) => { const [a, b] = L.filter((x) => x.kind === kind); return Math.abs(a.x + b.x - 2 * about) > 0.5 || Math.abs(a.y - b.y) > 0.5 || Math.abs(a.s - b.s) > m.route.branches[0].step; };
    return pair('post', among) || pair('rail', mid);
  });
  check('one side is the other\'s mirror where they are seen: the two stones are struck at the same moment and at mirrored places, and so are the two channels', !lopsided.length, lopsided.map(name).join(', '));
  const astray = made.filter((m) => { const R = m.route, br = R.branches[0], L = R.landings.at(-1); return Math.hypot(L.x - m.plan.lamp.x, L.y - m.plan.lamp.y) > 0.01 || Math.hypot(br.x[br.n - 1] - L.x, br.y[br.n - 1] - L.y) > 2 * br.step || R.branches[1].len !== br.len || !(R.join[0] < br.len); });
  check('the two sides go on as one from the meeting and the route ends on the lamp, where the page says the lamp is', !astray.length, astray.map(name).join(', '));
}

// ---- gate 3
// Contact's route under the gates, as the stage plans it: from where the route above ends (the lamp), unseen to a
// place under the plate over where it lands, and from the plate's lower edge down onto the stone.
const launches = made.map((m) => {
  const k = (Math.min(416, Math.min(640, m.W - 2 * Math.max(22, Math.min(72, 0.05 * m.W)))) * 1.143) / 800, u = m.u;
  const edge = m.plan.ground + 2600, land = { x: m.W / 2 + 118 * k, y: edge + 420 };
  const via = [{ x: land.x, y: edge - (G.LAUNCH.under + G.LAUNCH.turn) * u - S.pad.turn * k * 0.5 }];
  let R = null, why = '';
  try { R = gates.fromUnder(contact.routeThroughContact({ width: m.W, unit: u, view: m.H, board: k, from: { x: m.plan.lamp.x, y: m.plan.lamp.y }, joined: true, via, hidden: true, land, inward: -1, seat: land.y + 0.2 * m.H, rests: [] }), edge, G.LAUNCH.under * u, G.LAUNCH.ease * u); } catch (e) { why = String(e?.message ?? e); }
  return { m, R, why, edge, land, k };
});
const launched = launches.every((l) => l.R);
check('Contact\'s route is planned under the gates on a page of every width of the gates', launched, launches.filter((l) => !l.R).map((l) => `${name(l.m)}: ${l.why}`).join('; '));
if (launched) {
  // How far a fall of the stream sways to a side where it is free to, in units, on a screen 600 px wide or wider;
  // a narrower one has four tenths of it (roam in src/stream/route.ts). Measured Dec 14: 19.5 and 6.6.
  const SWAY = 22;
  const wrong = launches.flatMap((l) => {
    const R = l.R, br = R.branches[0], d = R.dark[0], u = l.m.u, out = [];
    if (!(d.core && d.quiet && d.from < 0 && d.ease?.[0] === 0 && Math.abs(d.ease[1] - G.LAUNCH.ease * u) < 1e-6)) out.push('its first stretch is not the unseen one');
    let above = 0, beside = 0, rides = 0, slow = 0, hasty = 0, sway = 0;
    const i1 = Math.floor(d.to / br.step);
    for (let i = 0; i < br.n; i++) {
      const s = i * br.step, inside = s >= d.from && s < d.to;
      // Drawn above the plate's lower edge, less the little the plate itself lies over.
      if (!inside && br.y[i] < l.edge - G.LAUNCH.under * u - br.step) above += 1;
      // From the edge down it falls over where it lands, swaying as a fall of the stream does: never beside the form.
      if (br.y[i] >= l.edge - G.LAUNCH.under * u && Math.abs(br.x[i] - l.land.x) > SWAY * routes.roam(l.m.W) * u) beside += 1;
      if (br.y[i] >= l.edge - G.LAUNCH.under * u) sway = Math.max(sway, Math.abs(br.x[i] - l.land.x) / u);
      const fast = br.haste?.[i] ?? 0;
      if (i <= i1 ? !(fast >= 5000 * u) && (slow += 1) : fast > 0 && (hasty += 1)) continue;
    }
    if (br.ride[i1] !== br.ride[0]) rides += 1;
    if (above) out.push(`${above} points drawn above the edge`);
    if (beside) out.push(`${beside} points further than ${n1(SWAY * routes.roam(l.m.W))} units from the line down to the stone (the furthest ${n1(sway)})`);
    if (process.env.GATES_SAY) console.log(`  ${name(l.m)}: the fall sways ${n1(sway)} units at most`);
    if (rides) out.push('shards ride the unseen stretch');
    if (slow || hasty) out.push(`${slow} unseen points without a pace, ${hasty} drawn ones with one`);
    if (!(br.y[i1] <= l.edge && br.y[i1] >= l.edge - (G.LAUNCH.under + 4) * u)) out.push(`the unseen stretch ends ${n1(l.edge - br.y[i1])} px above the edge`);
    const stone = R.landings.at(-1);
    if (!(R.landings.length === 1 && stone.name === 'stone' && stone.full && Math.hypot(stone.x - l.land.x, stone.y - l.land.y) < 0.01)) out.push('it does not land on the stone, struck in full');
    return out.length ? [`${name(l.m)}: ${out.join(', ')}`] : [];
  });
  check(`at the launch nothing of it is drawn above the form's lower edge: it is unseen from where the route above ends to ${G.LAUNCH.under} units over that edge, with nothing riding it and no spark, is whole ${G.LAUNCH.ease} units on, and falls from the edge down over where it lands, swaying as every fall of the stream does and no further (${n1(SWAY * routes.roam(390))} units to a side on a phone, ${SWAY} on an iPad mini), onto the stone, which is struck in full`, !wrong.length, wrong.join('; '));
}
check('the stage plans Contact that way on the whole page on a screen of the gates and nowhere else: off the gates a narrow screen keeps the lane beside the plate it had',
  stage.includes('    const gates = narrow && !!c.from && gated();\n')
    && stage.includes('    const via = !narrow ? undefined : gates ? [{ x: land.x, y: pb.b - (GATE.under + GATE.turn) * c.unit - STREAM.pad.turn * k * 0.5 }] : [{ x: lane, y: c.box(title).t - L[0] * c.unit }, { x: lane, y: pb.b + L[1] * c.unit }];\n')
    && stage.includes('    if (gates) fromUnder(way, pb.b, GATE.under * c.unit, GATE.ease * c.unit);\n') && count(stage, 'gates') === 7 && count(stage, 'fromUnder(') === 1
    && stage.includes("hidden: narrow && !!c.from, land, inward: -1, seat, rests });"),
  `gates is named ${count(stage, 'gates')} times and fromUnder ${count(stage, 'fromUnder(')}; or one of the lines has changed`);

// ---- the painted places
const PLACES = 'src/components/Places.tsx', part = read(PLACES), look = read('src/components/Places.module.css'), whole = read('src/components/lab/WholeLab.tsx');
const moves = [...look.matchAll(/@keyframes [\w-]+ \{([\s\S]*?\})\s*\}/g)].map((m) => m[1]);
check('the painted places are plain pictures the browser draws: no canvas and no drawing of its own, nothing written to a picture in a frame; they are moved by a transform alone, tied to the scroll by the browser where it can be',
  !/getContext|<canvas|createElement\(|requestAnimationFrame|drawImage|ImageData/.test(part) && !/\b(filter|backdrop-filter|mask|mask-image|mix-blend-mode)\s*:/.test(look)
    && moves.length === 1 && [...moves[0].matchAll(/([\w-]+)\s*:/g)].every((m) => m[1] === 'translate') && look.includes('animation-timeline: view(block -30%);')
    && count(look, 'will-change') === 1 && look.includes('  translate: 0 calc(var(--pass, 0px) * var(--gain, 1));\n  will-change: translate;') && part.includes('return follow(el, { reach: REACH, mark: true });')
    && !/\b(top|left|height|width|background-position)\s*:[^;]*var\(--pass/.test(look),
  `${moves.length} sets of keyframes; or a line of the pass has changed`);
check('nothing of them moves for a visitor who asked for less motion: no pass is begun, a picture stands where it is laid from the moment it is read, and the seats are lit from the start',
  part.includes('    if (!el || !here || calm) return;\n    return follow(el, { reach: REACH, mark: true });') && part.includes("    if (calm) { for (const s of seats) s.dataset.lit = ''; return () => { for (const s of seats) delete s.dataset.lit; }; }")
    && /@media \(prefers-reduced-motion: reduce\) \{\s*\.moved \{\s*animation: none !important;\s*translate: none !important;\s*\}\s*\.picture img,\s*\.lit \{\s*transition: none;\s*\}\s*\}/.test(look),
  'the pass, the seats or the sheet\'s rule for less motion has changed');
check('nothing of them is in the page off the gates, with no WebGL, before the visitor\'s first scroll or while the page is covered; each picture is asked for only once its place is within a screen of the window and is let go again when its place is far off, so the page never holds all six; they lie under everything the page says',
  part.includes('    const is = () => { setGates(narrow.matches && webgl()); setCalm(less.matches); };') && part.includes('    const narrow = matchMedia(GATES), less = matchMedia(CALM);')
    && part.includes('    if (shown || !gates) return;') && part.includes('    const look = () => { if (scrolled && !loading.covered()) setShown(true); };') && part.includes('  const want = gates && shown;')
    && part.includes("    if (!host || !up) { last.current = ''; setPlan(null); return; }") && part.includes('{near.includes(z.name) && Array.from({ length: z.copies }')
    && part.includes('    }, { rootMargin: `${AHEAD * 100}% 0px` });') && G.AHEAD > 0 && G.AHEAD <= 1 && count(part, '__html') === 3
    && part.includes('    }, { rootMargin: `${AWAY * 100}% 0px` });') && part.includes('      const lost = all.flatMap((e) => (e.isIntersecting ? [] : [named(e)]));') && G.AWAY > G.AHEAD + 1 && G.AWAY <= 3 && count(part, 'dangerouslySetInnerHTML={PAINTED[z.name]}') === 1
    && /<Hung page=\{at\} part="back" \/>\s*\{\/\*[^*]*\*\/\}\s*<Places page=\{at\} hub=\{hub\} \/>\s*\{\/\*[^*]*\*\/\}\s*<Walls /.test(whole) && !/z-index/.test(look)
    && /:global\(html\[data-plain\]\) \.places \{\s*display: none;\s*\}/.test(look),
  'one of the lines has changed');
check('nothing in them is lit by the stream but the two seats under the Sun stones, which are the quarry\'s own pier and are lit as their stone is; the page is told where the stream is and writes one mark',
  count(part, 'told.') === 2 && part.includes('      if (stale && runs) { at = told.nearest(first.at[0], first.at[1]) - first.round; stale = !(at > 0); }') && part.includes('      const lit = runs && !stale && told.head() >= at;')
    && part.includes("const SEATS = { stone: pier('pier-front'), lit: pier('pier-front-lit') };") && count(part, 'dataset.lit') === 6 && !/\.style\./.test(part),
  'the seats\' lines have changed');

// ---- the pictures' files
const PACKER = read('scripts/gates-pictures.mjs').replace(/^\s*\/\/.*$/gm, '');
const names = Object.keys(G.PICTURES), dir = path.join(root, 'public', G.DIR), LAST = G.CUTS[G.CUTS.length - 1];
// Each picture as an AVIF at every cut, and as a WebP at the last and smallest alone (for a browser with no AVIF).
const files = (p) => [...G.CUTS.map((c) => ({ file: `${p}-${c.name}.avif`, by: c.by })), { file: `${p}-${LAST.name}.webp`, by: LAST.by }];
const wanted = names.flatMap((p) => files(p).map((f) => f.file)).sort();
const there = existsSync(dir) ? readdirSync(dir).sort() : [];
check('each of the six places has its picture as an AVIF at both cuts and as a WebP at the smaller, for a browser that reads no AVIF: eighteen files, and nothing else lies in the folder',
  there.join(' ') === wanted.join(' ') && wanted.length === 18 && names.join() === 'head,ruins,wall,edges,sky,ground' && G.CUTS.map((c) => `${c.name} ${c.by}`).join() === 'full 1,slim 2' && LAST.when === '' && G.DIR === '/media/gates',
  `the folder has ${there.length} files${there.length ? `: ${there.filter((f) => !wanted.includes(f)).join(', ') || 'none too many'}; missing ${wanted.filter((f) => !there.includes(f)).join(', ') || 'none'}` : ''}`);
const set = there.reduce((sum, file) => sum.update(readFileSync(path.join(dir, file))), createHash('sha256')).digest('hex').slice(0, 10);
check('the pictures are the set the config names, by which each is asked for: the first ten characters of the SHA-256 of all the files, one after another in the order of their names (scripts/gates-pictures.mjs says it when it makes them)',
  set === G.VERSION && /^[0-9a-f]{10}$/.test(G.VERSION) && PACKER.includes(".digest('hex').slice(0, 10);") && PACKER.includes("const OUT = 'public/media/gates';")
    && part.includes('srcset="${DIR}/${name}-${c.name}.avif?v=${VERSION}">`);') && part.includes("plain = `${DIR}/${name}-${CUTS[CUTS.length - 1].name}.webp?v=${VERSION}`;") && part.includes('<img src="${plain}" alt=""'),
  `the files are ${set} and src/config/gates.ts says ${G.VERSION}`);
const pixels = async (file) => { const { data, info } = await sharp(path.join(dir, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
const pictures = {}, wrong = [];
for (const p of names) for (const { file, by } of files(p)) {
  if (!there.includes(file)) continue;
  const im = await pixels(file);
  pictures[file] = im;
  if (im.w !== G.PICTURES[p].w / by || im.h !== G.PICTURES[p].h / by) wrong.push(`${file} is ${im.w} by ${im.h} for ${G.PICTURES[p].w / by} by ${G.PICTURES[p].h / by}`);
}
check('each picture has the pixels the config says: a full one as it was painted, a slim one half that each way', !wrong.length && Object.keys(pictures).length === wanted.length, wrong.join('; ') || 'a picture is missing');
// What a screen is sent: the AVIFs of one cut, all six together, each only as its place comes near.
const sent = G.CUTS.map((c) => [c.name, names.reduce((sum, p) => { const f = path.join(dir, `${p}-${c.name}.avif`); return sum + (existsSync(f) ? statSync(f).size : Infinity); }, 0)]);
// On Dec 14: 1,594,642 bytes full and 434,220 slim.
const LIMIT = { full: 1650000, slim: 450000 };
check(`a screen is sent no more than ${LIMIT.slim.toLocaleString('en-US')} bytes of them on a phone and ${LIMIT.full.toLocaleString('en-US')} on an iPad (the AVIFs of one cut, all six together, each fetched as its place comes near)`,
  sent.every(([cut, bytes]) => bytes <= LIMIT[cut]), sent.map(([cut, bytes]) => `${cut} ${bytes.toLocaleString('en-US')}`).join(', '));

// Dark and warm: copper, bronze and gold, never yellow, and no blue, green or white. A picture is paint over the
// page's ground, so what is counted is what a screen shows: each pixel over the ground by its own alpha.
const hex = (name) => { const m = new RegExp(`\\b'?${name}'?: '#([0-9a-f]{6})'`).exec(read('src/config/palette.ts')); return m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : [0, 0, 0]; };
const ground = hex('bg'), pale = hex('pale'), luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b, TOP = luma(...pale);
const looks = [], rests = [];
// How light each may be over the ground, in 255: on the whole, and at its lightest but for one pixel in a thousand.
const REST = { head: { mean: 26, peak: 162 }, ruins: { mean: 33, peak: 110 }, wall: { mean: 19, peak: 143 }, edges: { mean: 17, peak: 104 }, sky: { mean: 20, peak: 135 }, ground: { mean: 22, peak: 100 } };
for (const [file, im] of Object.entries(pictures)) {
  const place = file.split('-')[0], { data, w, h } = im;
  let lit = 0, cold = 0, yellow = 0, white = 0, sum = 0, over = 0;
  const light = new Uint32Array(256);
  for (let i = 0; i < w * h; i++) {
    const a = data[i * 4 + 3] / 255, r = ground[0] + (data[i * 4] - ground[0]) * a, g = ground[1] + (data[i * 4 + 1] - ground[1]) * a, b = ground[2] + (data[i * 4 + 2] - ground[2]) * a;
    const v = Math.max(r, g, b);
    sum += v; light[Math.round(v)] += 1;
    if (luma(r, g, b) > TOP + 6) over += 1;
    if (v <= 48) continue;
    lit += 1;
    if (b > g + 6 || g > r + 6) cold += 1;
    if (g > 0.9 * r && b < 0.7 * g) yellow += 1;
    if (b > 0.85 * r && v > 150) white += 1;
  }
  let top = 255;
  for (let k = (w * h) / 1000; top > 0; top--) { k -= light[top]; if (k < 0) break; }
  // The pictures are stored with loss, and a coder tilts a lit pixel here and there where light meets dark: fewer
  // than one lit pixel in a thousand, and that is as far as this lets it go. More is a colour.
  const few = Math.max(4, lit / 1000);
  if (cold > few) looks.push(`${file}: ${cold} px of ${lit} lit lean blue or green`);
  if (yellow > few) looks.push(`${file}: ${yellow} px of ${lit} lit are yellow`);
  if (white > few) looks.push(`${file}: ${white} px of ${lit} lit are white`);
  if (over > (w * h) / 100000) looks.push(`${file}: ${over} px lighter than pale gold`);
  const dim = G.DIM[place], mean = (sum / (w * h)) * dim, peak = top * dim;
  if (mean > REST[place].mean || peak > REST[place].peak) rests.push(`${file}: ${n1(mean)} of 255 on the whole and ${n1(peak)} at its lightest`);
}
check('every picture is warm over the page\'s ground: of its lit pixels under one in a thousand leans blue or green, is yellow or is white, and none is lighter than pale gold', Object.keys(pictures).length === wanted.length && !looks.length, looks.join('; ') || 'a picture is missing');
check('every picture is dark over the page\'s ground, as it is shown (each at its own share of its light): on the whole and at its lightest it is no lighter than it was when the gates were built', Object.keys(pictures).length === wanted.length && !rests.length, rests.join('; ') || 'a picture is missing');

console.log(failed ? `\n${failed} FAILED` : '\nall passed');
process.exit(failed ? 1 : 0);
