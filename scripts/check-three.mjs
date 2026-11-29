// What the site rewrites of three's own text, held against the three that is installed. three is pinned, so this
// passes until someone moves the pin: then it says so here, by name, and not as a black picture on the page.
//
//   node scripts/check-three.mjs
//
// Prints PASS or FAIL for each and exits with 1 on any failure.
import { OutputShader } from 'three/addons/shaders/OutputShader.js';

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const count = (text, word) => text.split(word).length - 1;

// shown() in src/world/stage.ts renames the main() of three's output shader and calls it from its own, then scales
// gl_FragColor. Two main()s, or none, or a color written somewhere else, and the watch and the palette draw nothing.
const mains = count(OutputShader.fragmentShader, 'void main()');
check('three\'s output shader holds "void main()" exactly once, for shown() to rename', mains === 1, `found ${mains}`);
check('three\'s output shader writes its color to gl_FragColor, for shown() to scale', count(OutputShader.fragmentShader, 'gl_FragColor') > 0 && !/#version\s+300/.test(OutputShader.fragmentShader), 'not found, or the text is GLSL 3');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
