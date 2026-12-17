// The lift of the preloader where his name is on the screen (src/components/Preloader.module.css, its foot, moved
// by Preloader.tsx), held to its one cause. Until Dec 6 the home page come back to in one load of the site (the
// top bar's link, from Work) arrived in an order: the ground went, the city came, then his line and his paragraph,
// then the buttons, each by a step of its own and at a time of its own (his words of Dec 6: "one cohesive
// animation instead of like multiple different things happening, timed"). Now every lift where his name is on the
// screen has one cause, the first of a page's load and every one after it: the ground gives way, and his line,
// his paragraph and the buttons stand whole under it from the first frame. Nothing in the page turns red when a
// rule gives one of them a step again, or when the preloader comes to wait for a step that no longer plays: his
// words only come one after another again, or the preloader stays in the page until its timer. This turns red
// then:
//
//   where his name is on the screen nothing of the rest of his words plays at the lift, in the opening or after
//   it, and no rule there sets anything else on them: they are as the page has them;
//   the page gives his line, his paragraph and the buttons that one class, and no class the stylesheet has not;
//   the ground that gives way after the opening is his heading's own, as large as the screen, under his name's
//   letters and so over the rest of his words, and the preloader's own is taken off as it begins;
//   it goes as fast as the preloader's own did, his words stand over the page until it has gone, and the line
//   under his name has gone before his paragraph, which stands where the line stood, is half uncovered;
//   the city alone has an arrival of its own in the short order, and has arrived sooner than the order's last did;
//   on a page opened part way down the rest of his words alone have one, as they had;
//   the preloader leaves the page when that arrival ends, and in the opening when its own picture does;
//   a timer set at the lift stands behind each, no shorter than what it stands behind;
//   his heading is told where the screen is at every lift where his name is, and a visitor's hand ends the
//   short order as it ends the opening;
//   the opening still plays, at the first lift of a page's load and once, and a still holds either;
//   a visitor who asks for less motion has none of it.
//
// It opens no browser: that his line, his paragraph and the buttons stand whole in the first frame of a second
// arrival, that the preloader then leaves the page and that the first arrival plays the opening is measured on a
// built site.
//
//   node scripts/check-lift.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHEET = 'src/components/Preloader.module.css', MOVER = 'src/components/Preloader.tsx', PAGE = 'src/components/lab/HeroLab.tsx';
const TOKENS = 'src/styles/tokens.css';
const read = (file) => readFileSync(path.join(root, file), 'utf8');

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const few = (list, n = 4) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;

// The stylesheet without its comments, as its blocks: a block for a visitor's motion holds rules, and a rule holds
// what it names and what it sets (as scripts/check-stone.mjs reads its own).
const sheet = read(SHEET).replace(/\/\*[\s\S]*?\*\//g, '');
const blocks = (text) => {
  const found = [];
  for (let at = 0, open = text.indexOf('{'); open >= 0; open = text.indexOf('{', at)) {
    let end = open + 1;
    for (let deep = 1; end < text.length && deep > 0; end += 1) deep += text[end] === '{' ? 1 : text[end] === '}' ? -1 : 0;
    found.push({ head: text.slice(at, open).trim().replace(/\s+/g, ' '), body: text.slice(open + 1, end - 1) });
    at = end;
  }
  return found;
};
// What a rule sets, split where no bracket is open: a picture's own commas and colons stay in its value.
const split = (text, by) => {
  const parts = [];
  let deep = 0, from = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '(') deep += 1;
    else if (text[i] === ')') deep -= 1;
    else if (text[i] === by && deep === 0) { parts.push(text.slice(from, i)); from = i + 1; }
  }
  return [...parts, text.slice(from)].map((part) => part.trim()).filter(Boolean);
};
const MOTION = '@media (prefers-reduced-motion: no-preference)', LESS = '@media (prefers-reduced-motion: reduce)';
// Every name of every rule that goes by the preloader: what the preloader has to carry for it to hold, what it
// names from there (nothing: the preloader itself), and what the rule sets. A rule that reads the bar at the top of
// the screen holds only once a visitor has scrolled, and is left out, as the keyframes are.
const CARRIES = /^\.loader((?:\[[^\]]*\]|:not\(\[[^\]]*\]\))*)(.*)$/;
const rules = blocks(sheet).flatMap((b) => (b.head.startsWith('@media') ? blocks(b.body).map((r) => ({ ...r, within: b.head })) : b.head.startsWith('@') ? [] : [{ ...b, within: '' }]))
  .flatMap((r, order) => split(r.head, ',').map((name) => ({ name, order, within: r.within, sets: split(r.body, ';').map((line) => [line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim()]) })))
  .map((r) => {
    const [, carried, rest] = r.name.match(CARRIES) ?? [];
    if (carried === undefined) return null;
    const asks = [...carried.matchAll(/(:not\()?\[([\w-]+)(?:='([^']*)')?\]\)?/g)].map(([, not, mark, value]) => ({ mark, value, not: Boolean(not) }));
    return { ...r, asks, names: rest.replace(/^ ~ \* /, '').trim() };
  })
  .filter(Boolean);

// A lift as the preloader carries it: where his name is on the screen it is the opening or the short order, and a
// page opened part way down has neither. A visitor who asks for less motion has none of the three.
const lift = (marks) => ({ 'data-state': 'lift', 'data-name': '', ...marks });
const LIFTS = { opening: lift({ 'data-opens': '' }), short: lift({}), away: lift({ 'data-away': '' }) };
const holds = (rule, carried, less = false) => rule.within === (less ? LESS : MOTION) || rule.within === ''
  ? rule.asks.every((a) => (a.mark in carried && (a.value === undefined || carried[a.mark] === a.value)) !== a.not) : false;
// What the rules that hold set on one thing, as the browser decides between them: the rule that asks more of the
// preloader wins, and of two that ask as much the later one.
const set = (names, carried) => {
  const all = {};
  for (const r of rules.filter((rule) => rule.names === names && holds(rule, carried)).sort((a, b) => a.asks.length - b.asks.length || a.order - b.order)) for (const [k, v] of r.sets) all[k] = v;
  return all;
};
// The step a thing plays, of what is set on it: its name, and its length and its wait in seconds. `animation`
// sets all three, and a length or a wait set after it stands in its place.
const seconds = (text) => Number((text ?? '').match(/(-?[\d.]+)s\b/)?.[1] ?? 0);
const step = (names, carried) => {
  let now = { name: 'none', length: 0, wait: 0 };
  const ruled = rules.filter((rule) => rule.names === names && holds(rule, carried)).sort((a, b) => a.asks.length - b.asks.length || a.order - b.order);
  for (const r of ruled) for (const [k, v] of r.sets) {
    if (k === 'animation') {
      const [first, ...others] = split(v, ' ');
      const times = others.filter((word) => /^(calc\()?-?[\d.]+s\b/.test(word));
      now = first === 'none' ? { name: 'none', length: 0, wait: 0 } : { name: first, length: seconds(times[0]), wait: seconds(times[1]) };
    } else if (k === 'animation-duration') now = { ...now, length: seconds(v) };
    else if (k === 'animation-delay') now = { ...now, wait: seconds(v) };
  }
  return { ...now, ends: Math.round((now.wait + now.length) * 1000) };
};
const things = [...new Set(rules.map((r) => r.names))];
const plays = (name, carried) => things.filter((names) => step(names, carried).name === name);
const said = (s) => (s.name === 'none' ? 'nothing' : `${s.name} for ${s.length} s after ${s.wait} s`);

// The page's own lines: what it gives the rest of his words, and the classes the preloader hands it.
const page = read(PAGE), mover = read(MOVER);
const handed = Object.fromEntries([...(mover.match(/\nexport const opens = \{([^}]*)\} as const;/)?.[1] ?? '').matchAll(/(\w+): styles\.(\w+)/g)].map(([, key, name]) => [key, name]));
const within = page.match(/<header ref=\{words\}[\s\S]*?<\/header>/)?.[0] ?? '';
const worn = (line) => [...line.matchAll(/\$\{opens\.(\w+)\}/g)].map(([, key]) => key);
const rest = within.split('\n').filter((line) => /<p className=|<MetalButton /.test(line)).map(worn);
const REST = handed.late ? `.${handed.late}` : '';

// The rest of his words at the lift.
const stirred = ['opening', 'short'].flatMap((kind) => { const s = step(REST, LIFTS[kind]); return s.name === 'none' ? [] : [`in the ${kind === 'short' ? 'short order' : kind} they play ${said(s)}`]; });
check('where his name is on the screen nothing of the rest of his words plays at the lift, in the opening or after it',
  !!REST && stirred.length === 0, REST ? few(stirred) : 'the class the page gives them was not found');
const other = Object.keys(LIFTS).flatMap((kind) => Object.keys(set(REST, LIFTS[kind])).filter((k) => !k.startsWith('animation')).map((k) => `${k} (${kind})`));
const waits = set(REST, { 'data-state': 'wait' });
check('no rule sets anything else on them at a lift: they are as the page has them, and only the wait hides them',
  !!REST && other.length === 0 && waits.visibility === 'hidden' && waits.opacity === '0', other.length ? `set at a lift: ${few(other)}` : 'the wait does not hide them');
const strange = [...new Set([...page.matchAll(/\bopens\.(\w+)/g)].map(([, key]) => key))].filter((key) => !(key in handed));
const drawn = Object.values(handed).filter((name) => !new RegExp(`\\.${name}(?![\\w-])`).test(sheet));
check('the page gives his line, his paragraph and the two buttons that one class, and no class the stylesheet has not',
  rest.length === 4 && rest.every((keys) => keys.length === 1 && keys[0] === 'late') && strange.length === 0 && drawn.length === 0,
  strange.length || drawn.length ? `not handed or not in the stylesheet: ${few([...strange, ...drawn])}` : `they carry: ${rest.map((keys) => keys.join('+') || 'none').join(', ')}`);

// The ground.
const NAME = handed.name ? `.${handed.name}` : '', WORDS = handed.words ? `.${handed.words}` : '', CITY = handed.city ? `.${handed.city}` : '';
const ground = set(`${NAME}::after`, LIFTS.short), heading = set(NAME, LIFTS.short);
const gives = step(`${NAME}::after`, LIFTS.short), over = step(WORDS, LIFTS.short), line = step('.under', LIFTS.short);
const laid = { content: '\'\'', position: 'absolute', left: 'var(--open-left)', top: 'var(--open-top)', width: 'var(--open-wide)', height: 'var(--open-tall)', 'pointer-events': 'none', background: 'var(--bg)' };
const amiss = Object.entries(laid).filter(([k, v]) => ground[k] !== v).map(([k]) => `${k}: ${ground[k] ?? 'not set'}`);
check('in the short order the ground that gives way is his heading\'s own: as large as the screen and where the screen is, and it takes no press',
  !!NAME && amiss.length === 0 && gives.name === 'leave', amiss.length ? few(amiss) : `it plays ${said(gives)}`);
check('it lies under his name\'s letters and over the rest of his words: his heading stacks what is in it, and they stand beside it in his words',
  heading.position === 'relative' && heading['z-index'] === '1' && ground['z-index'] === '-1' && !('z-index' in set(REST, LIFTS.short)) && /<h1 className=\{`[^`]*\$\{opens\.name\}`\}/.test(within),
  `his heading: position ${heading.position ?? 'not set'}, z-index ${heading['z-index'] ?? 'not set'}; the ground: z-index ${ground['z-index'] ?? 'not set'}`);
const own = { here: set('', LIFTS.short), away: set('', LIFTS.away) };
check('the preloader\'s own ground is taken off as his heading\'s begins, so one ground gives way and not two; on a page opened part way down it is the one that goes, as it did',
  own.here.background === 'none' && step('', LIFTS.short).name === 'none' && own.away.background === 'var(--bg)' && step('', LIFTS.away).name === 'leave' && step('', LIFTS.away).length === 0.7,
  `where his name is: background ${own.here.background}, and it plays ${said(step('', LIFTS.short))}; part way down: background ${own.away.background}, and it plays ${said(step('', LIFTS.away))}`);
check('it goes as fast as the preloader\'s own did (0.45 second, from the lift), on the site\'s own curve',
  gives.length === 0.45 && gives.wait === 0 && /^leave 0\.45s var\(--ease-settle\) /.test(ground.animation ?? ''), said(gives));
check('his words stand over the page until the ground has gone, and the line under his name has gone before it',
  over.name === 'over' && over.ends > gives.ends && line.name === 'leave' && line.ends < gives.ends, `his words: ${said(over)}; the line: ${said(line)}; the ground: ${said(gives)}`);
// How much of the ground has gone when the line has: his paragraph stands where the line stood, and the two are
// not to be read through each other. The short order's ground goes on the site's curve (its four numbers, solved
// here by halving), and the whole ground of the opening's first 0.3 second on a straight line.
const CURVE = (read(TOKENS).match(/--ease-settle: cubic-bezier\(([^)]*)\)/)?.[1] ?? '').split(',').map(Number);
const bend = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
const along = (part) => {
  let low = 0, high = 1;
  for (let i = 0; i < 40; i += 1) { const mid = (low + high) / 2; if (bend(mid, CURVE[0], CURVE[2]) < part) low = mid; else high = mid; }
  return bend((low + high) / 2, CURVE[1], CURVE[3]);
};
const whole = step(`${NAME}::after`, LIFTS.opening), first = step('.under', LIFTS.opening);
const bared = { short: gives.name === 'leave' ? along(line.ends / gives.ends) : NaN, opening: whole.name === 'leave' ? first.ends / whole.ends : NaN };
const parts = (n) => (Number.isFinite(n) ? `${Math.round(n * 100)} parts in a hundred of the ground have gone` : 'no ground of his heading\'s gives way');
check('the line has gone before his paragraph, which stands where it stood, is half uncovered: in the short order as in the opening',
  CURVE.length === 4 && CURVE.every(Number.isFinite) && gives.wait === 0 && line.wait === 0 && bared.short < 0.5
    && /^leave 0\.3s linear /.test(set(`${NAME}::after`, LIFTS.opening).animation ?? '') && first.wait === 0 && bared.opening < 0.5,
  `when the line has gone, in the short order ${parts(bared.short)}, and in the opening ${parts(bared.opening)}`);

// What arrives by a step of its own, and when the preloader leaves the page. Until Dec 6 the last of the order,
// the buttons, had arrived 1200 ms after the lift.
const WAIT = Object.fromEntries([...(mover.match(/\nconst WAIT = \{([^}]*)\} as const;/)?.[1] ?? '').matchAll(/(\w+): (\d+)/g)].map(([, key, ms]) => [key, Number(ms)]));
const WAS = 1200;
const comes = Object.fromEntries(Object.keys(LIFTS).map((kind) => [kind, plays('arrive', LIFTS[kind])]));
const city = step(CITY, LIFTS.short), words = step(REST, LIFTS.away), picture = step(`${NAME}::before`, LIFTS.opening);
check('the city alone has an arrival of its own in the short order, and it has arrived sooner than the last of the order did',
  !!CITY && comes.short.length === 1 && comes.short[0] === CITY && city.ends > gives.wait && city.ends < WAS, `arrive is played by: ${few(comes.short) || 'nothing'}; the city has arrived at ${city.ends} ms`);
check('on a page opened part way down the rest of his words alone have one, as they had: 0.7 second, 0.12 after the lift',
  comes.away.length === 1 && comes.away[0] === REST && words.length === 0.7 && words.wait === 0.12, `arrive is played by: ${few(comes.away) || 'nothing'}; ${said(words)}`);
check('in the opening nothing arrives by a step of its own: its picture plays for the whole of its length',
  comes.opening.length === 0 && picture.name === 'open' && picture.wait === 0 && picture.ends === WAIT.opens, `arrive is played by: ${few(comes.opening) || 'nothing'}; the picture plays ${said(picture)}, and the opening is ${WAIT.opens} ms`);
check('the preloader leaves the page when that arrival ends, and in the opening when its picture does (Preloader.tsx, arrived)',
  /\n    const arrived = \(e\?: AnimationEvent\): void => \{\n      if \(e && e\.animationName !== \(playing \? styles\.open : styles\.arrive\)\) return;\n      removeEventListener\('animationend', arrived\);\n      clearTimeout\(timer\);\n      unwatch\(\);\n      done\(\);\n    \};/.test(mover),
  'arrived is not written so');
check('a timer set at the lift stands behind each, no shorter than what it stands behind, and the short order\'s no longer than the order was',
  /\n      addEventListener\('animationend', arrived\);\n      timer = window\.setTimeout\(arrived, \(root\.current\?\.hasAttribute\('data-away'\) \? WAIT\.lift : playing \? WAIT\.opens : WAIT\.order\) \+ WAIT\.late\);/.test(mover)
    && WAIT.order >= city.ends && WAIT.order <= WAS && WAIT.lift >= words.ends && WAIT.opens >= picture.ends && WAIT.late > 0,
  `the short order ${WAIT.order} ms for ${city.ends}, part way down ${WAIT.lift} for ${words.ends}, the opening ${WAIT.opens} for ${picture.ends}, and ${WAIT.late} more`);

// Preloader.tsx: his heading is told, a hand ends it, the opening plays at every lift, and a still holds either.
check('his heading is told where the screen is at every lift where his name is on the screen, and what it was told is taken off when the lift is over',
  /\n      centred = !still && !root\.current\?\.hasAttribute\('data-away'\) && centre\(\);\n/.test(mover) && /\n      if \(host && centred\) \{\n        centred = false;\n        for \(const k of TOLD\) host\.style\.removeProperty\(`--open-\$\{k\}`\);/.test(mover)
    && ['left', 'top', 'wide', 'tall'].every((k) => new RegExp(`\\nconst TOLD = \\[[^\\]]*'${k}'`).test(mover)),
  'the lift or unwatch is not written so');
check('a visitor\'s hand ends the short order as it ends the opening: a scroll, a turn of the wheel, a key or a press takes the preloader out in that frame',
  /\n      if \(centred\) watch\(\);\n    \};\n    const tick = /.test(mover) && /\nconst HAND = \['wheel', 'keydown', 'pointerdown', 'scroll'\] as const;/.test(mover)
    && /\n      for \(const n of HAND\) addEventListener\(n, end, \{ capture: true, passive: true \}\);/.test(mover) && /\n      unwatch\(\);\n      loading\.opened\(\);\n      flushSync\(done\);\n    \};/.test(mover),
  'the lift, watch or end is not written so');
// He asked for it on Dec 14: the home page come back to from Contact's page or from All Work opened in the short
// order, which he took for the old opening. Nothing keeps count of the openings played.
check('the opening plays at every lift where his name is on the screen and the browser has WebGL2: the home page come back to has it as the first load has',
  /\n      playing = centred && webgl\(\);\n/.test(mover) && /\n      if \(playing\) pace\(\);\n/.test(mover) && !/\bopened\s*=[^=]/.test(mover) && !/!opened\b/.test(mover) && /flushSync\(\(\) => \{ setPlays\(playing\); setState\('lift'\); \}\);/.test(mover)
    && /data-opens=\{plays \? '' : undefined\}/.test(mover) && picture.name === 'open' && step(`${NAME}::before`, LIFTS.short).name === 'none',
  `the lift is not written so, or the picture plays ${said(picture)} in the opening and ${said(step(`${NAME}::before`, LIFTS.short))} after it`);
check('a still holds the short order as it holds the opening (the opening tool)',
  /\n      centred = on && centre\(\);\n      playing = centred && !short && webgl\(\);\n/.test(mover) && /\n      if \(centred\) watch\(\);\n      return loading\.opening\(\);/.test(mover), 'hold is not written so');
// A visitor who asks for less motion: the preloader stands, and then the page is there.
const loose = rules.filter((r) => r.within !== MOTION && (r.asks.some((a) => a.mark === 'data-opens') || r.names.startsWith(`${NAME}::`) || r.names.startsWith(CITY))).map((r) => r.name);
check('a visitor who asks for less motion has none of it: the ground\'s, the city\'s and the opening\'s rules are for a visitor who did not ask, and for one who did the preloader is gone at the lift',
  !!NAME && !!CITY && loose.length === 0 && /\n      if \(still\) \{ done\(\); return; \}\n/.test(mover), loose.length ? `outside that block: ${few(loose)}` : 'the lift is not written so');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
