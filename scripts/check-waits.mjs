// A card that is new to the wall waits its turn out of sight (data-waits: src/components/useSwitch.ts keeps it and
// src/components/AllWork.module.css hides it), held to its rule. A card fades in as its plate is made. One whose
// plate was made while it waited had that fade part way when its turn came, and the page ended it there, in the
// frame it took the waiting off. In Safari's engine as built for Linux the fade did not stay ended: the card rose
// with its metal and its words faint, and they came in after it (measured on Dec 6; Chrome's engine and Firefox's
// ended it as asked, so nothing showed there). Now nothing in a card fades while it waits, and nothing is left to
// end but a shade. This reads the files that say so and turns red:
//
//   when a card that waits is no longer kept out of sight by the page's own sheet;
//   when something in a card that waits may still change slowly: the sheet no longer says, over every other rule,
//   that nothing in it does;
//   when the page is no longer read while the card still waits. Read after the waiting is taken off, a plate made
//   in that very frame begins its fade, and so does whatever the reading ends;
//   when a card whose plate is not made in time no longer has its waiting taken off before it is made, which is
//   how it keeps the slow fade it always had;
//   when a card's fade as it is made is no longer a change the rule stops (WorkCard.module.css, Plate.module.css),
//   or one of them is written to outrank it.
//
// It opens no browser: that a card is whole in the frame it is first drawn is measured on a built site, in each
// engine.
//
//   node scripts/check-waits.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(path.join(root, file), 'utf8');

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const few = (list, n = 4) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;

// The sheets and the mover, with what is said about them left out.
const bare = (file) => read(file).replace(/\/\*[\s\S]*?\*\//g, '');
const sheet = bare('src/components/AllWork.module.css'), card = bare('src/components/WorkCard.module.css'), plate = bare('src/components/Plate.module.css');
const mover = read('src/components/useSwitch.ts').replace(/(^|\n)[ \t]*\/\/[^\n]*/g, '$1');

check('a card that waits its turn is out of sight (AllWork.module.css)', /\.grid > \[data-waits\] \{\s*visibility: hidden;\s*\}/.test(sheet), 'no rule hides it');
check('nothing in a card fades while it waits, whatever another rule says: it is whole when it is let go (AllWork.module.css)', /\.grid > \[data-waits\] \* \{\s*transition: none !important;\s*\}/.test(sheet), 'a card that waits may fade in out of sight, and be part way when its turn comes');

// The lines that let a card go, in the order they are written: the reading, the waiting taken off, the rise.
const steps = [
  ['the page is read', "el.getAnimations({ subtree: true })"],
  ['its waiting is taken off', "el.removeAttribute('data-waits');\n      moving.set(el, {"],
  ['it rises', 'begun(el.animate(between(frameOf(0, SWITCH.rise), frameOf(1)),'],
];
const from = mover.indexOf('const release = (now: number): void => {'), to = mover.indexOf('\n  };', from);
const letGo = from < 0 || to < 0 ? '' : mover.slice(from, to);
const places = steps.map(([, line]) => letGo.indexOf(line));
const order = places.every((at) => at >= 0) && places.every((at, i) => i === 0 || at > places[i - 1]);
const once = /held\.delete\(el\);\s*try \{ for \(const own of el\.getAnimations\(\{ subtree: true \}\)\) own\.finish\(\); \} catch \{[^{}]*\}\s*el\.removeAttribute\('data-waits'\);\s*moving\.set\(el, \{ anim: begun\(el\.animate\(/.test(letGo);
check('the page is read while the card still waits, then its waiting is taken off and it rises, all in one frame: a plate made in that very frame begins no fade, and what the reading ends stays ended (useSwitch.ts)', order && once && (letGo.match(/getAnimations\(/g) ?? []).length === 1 && !/requestAnimationFrame|await |setTimeout/.test(letGo), places.some((at) => at < 0) ? `not found: ${few(steps.filter((_, i) => places[i] < 0).map(([name]) => name))}` : !order ? `the order is ${steps.map(([name], i) => [places[i], name]).sort((a, b) => a[0] - b[0]).map(([, name]) => name).join(', then ')}` : 'something stands between them, or the page is read twice');

check('a card whose plate is not made in time has its waiting taken off before it is made, and so keeps its own slow fade (useSwitch.ts)', /if \(held\.delete\(el\)\) el\.removeAttribute\('data-waits'\);/.test(mover) && /if \(!made && now - at >= SWITCH\.late\) \{ drop\(el\); continue; \}\s*if \(!made \|\| now < turn - frame \/ 2\) continue;/.test(letGo) && (mover.match(/removeAttribute\('data-waits'\)/g) ?? []).length === 2 && (mover.match(/setAttribute\('data-waits', ''\)/g) ?? []).length === 1, 'the late card is let go another way, or the waiting is written somewhere else');

// What fades as a card is made: its words (the inner layer), its metal (the canvas) and the shadow under it.
const fades = [
  [/\.card:has\(\.plate\[data-state='loading'\]\) \.inner \{\s*opacity: 0;\s*\}/, card, 'the words wait for the plate'],
  [/\.inner \{[^}]*\btransition: opacity var\(--dur-3\) var\(--ease-settle\);/, card, 'the words fade in'],
  [/\.canvas \{[^}]*\bopacity: 0;\s*transition: opacity var\(--dur-3\) var\(--ease-settle\);/, plate, 'the metal fades in'],
  [/\.shadow \{[^}]*\bopacity: 0;\s*transition: opacity var\(--dur-3\) var\(--ease-settle\);/, plate, 'the shadow fades in'],
  [/\.plate\[data-state='ready'\] \.canvas,\s*\.plate\[data-state='ready'\] \.shadow \{\s*opacity: 1;\s*\}/, plate, 'the metal and the shadow show when the plate is made'],
].filter(([line, text]) => !line.test(text)).map(([, , name]) => name);
const outranks = [['WorkCard.module.css', card], ['Plate.module.css', plate]].filter(([, text]) => /\btransition(-[a-z]+)?\s*:[^;{}]*!important/.test(text) || /\banimation(-[a-z]+)?\s*:|@keyframes/.test(text)).map(([name]) => name);
check('a card\'s fade as it is made is a change the rule stops, and none is written to outrank it (WorkCard.module.css, Plate.module.css)', fades.length === 0 && outranks.length === 0, fades.length ? `no longer as it was read: ${few(fades)}` : `${few(outranks)} moves something another way, or over every other rule`);

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
