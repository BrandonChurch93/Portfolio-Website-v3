// A press on one of About's tabs leaves the stream alone (Dec 7). Until then a pulse ran down the stream from the
// pressed tab to him and the words changed as it reached him. Now the old words go and the new ones come in, and
// nothing travels. The pulse is kept in the code behind one word (TAB.pulse in src/skills/stage.ts), so that it can
// come back as it was. This reads the files that say so and turns red:
//
//   when the pulse is on again, or the word that turns it on is gone;
//   when a press no longer returns before the stream is asked for anything;
//   when the words no longer wait for the old ones to go, or wait another time than the sheet takes to fade them;
//   when the way back is no longer whole: the pulse's call, its length and the moment the words change in it;
//   when another place in the stage asks the stream for a pulse.
//
// It opens no browser: that nothing runs down the stream at a press is looked at on a built site.
//
//   node scripts/check-tab.mjs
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

// The stage with what is said about it left out, and the sheet likewise.
const stage = read('src/skills/stage.ts').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const sheet = read('src/components/lab/SkillsLab.module.css').replace(/\/\*[\s\S]*?\*\//g, '');

// The one line that holds the tab's figures.
const said = stage.match(/const TAB = \{([^}]*)\};/);
const figures = {};
if (said) for (const part of said[1].split(',')) {
  const [name, value] = part.split(':').map((x) => x.trim());
  figures[name] = value;
}
check('the stage keeps the tab\'s figures in one place, TAB', Boolean(said), 'no line const TAB = { ... }; in src/skills/stage.ts');
check('the pulse down the stream is off', /^false\b/.test(figures.pulse ?? ''), `pulse is ${figures.pulse ?? 'not there'}`);
check('the pulse can be told on by one word', figures.pulse === 'false as boolean', `pulse is written ${figures.pulse ?? 'nowhere'}, so the lines after the return would be dead to the compiler`);
check('the pulse keeps its length and the moment the words change in it', figures.run === '0.46' && figures.swap === '0.62', `run ${figures.run ?? 'gone'}, swap ${figures.swap ?? 'gone'}`);

// What a press does, in the order it does it.
const press = stage.match(/tab\(pressed, done\) \{([\s\S]*?)\n {4}\},/);
const body = press ? press[1] : '';
check('the stage still has the press', Boolean(press), 'no tab(pressed, done) in src/skills/stage.ts');
const quiet = body.indexOf("if (!TAB.pulse) { waiting.push({ at: clock.now() + TAB.fade, done }); return; }");
const nearest = body.indexOf('stream.nearest(');
const pulse = body.indexOf("stream.pulse(from, stream.reached('behind'), TAB.run);");
const late = body.indexOf('waiting.push({ at: clock.now() + TAB.run * TAB.swap, done });');
const first = body.indexOf('{ done(); return; }');
check('where no stream runs the words still change at once', first >= 0 && (quiet < 0 || first < quiet), 'the first line of the press no longer ends it with done()');
check('with the pulse off a press returns before the stream is asked for anything', quiet >= 0 && nearest > quiet && pulse > quiet, quiet < 0 ? 'the line that returns is gone or changed' : 'the stream is asked before the return');
check('the way back is whole: the pulse is called as it was', pulse >= 0 && late > pulse, pulse < 0 ? 'no stream.pulse(from, stream.reached(\'behind\'), TAB.run)' : 'the words no longer wait for the pulse');
check('nothing else in the stage asks the stream for a pulse', (stage.match(/\.pulse\(/g) ?? []).length === 1, `${(stage.match(/\.pulse\(/g) ?? []).length} calls of .pulse(`);
check('nothing in the stage names the old figures', !/\bPULSE\b/.test(stage), 'PULSE is still named');

// The old words take the sheet's own time to go, and the stage waits that long and no other.
const rule = sheet.match(/\.panel p \{([^}]*)\}/);
const fade = rule ? rule[1].match(/transition:\s*opacity\s+([\d.]+)s/) : null;
check('the sheet fades the old words', Boolean(fade), 'no .panel p { transition: opacity <n>s } in SkillsLab.module.css');
check('the stage waits as long as the sheet takes to fade the old words', Boolean(fade) && Number(figures.fade) === Number(fade[1]), `the stage waits ${figures.fade ?? 'nothing'}, the sheet takes ${fade ? fade[1] : 'nothing'}`);
check('the old words are told to go while the press waits', /\.panel\[data-swapping='true'\] p \{[^}]*opacity:\s*0/.test(sheet), 'no .panel[data-swapping=\'true\'] p { opacity: 0 } in SkillsLab.module.css');

if (failed) {
  console.log(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nAbout\'s tab: every check passed');
