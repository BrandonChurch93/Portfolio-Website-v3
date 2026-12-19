// Run the actual pre-paint script with separate small, large and visible viewports. A browser
// bar can change all three in an embedded browser, or just the last one in a regular browser.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { transformSync } from 'esbuild';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const { code } = transformSync(read('src/config/page-height.ts'), { loader: 'ts', format: 'esm' });
const { MEASURE_PAGE } = await import('data:text/javascript,' + encodeURIComponent(code));
function page({ touch = true, ipad = false, query = '' } = {}) {
  const props = {}, listeners = {};
  let min = 710, max = 820, count = 0;
  const document = {
    documentElement: { style: { setProperty(k, v) { props[k] = v; } } },
    createElement: () => ({ style: {}, remove() {}, getBoundingClientRect() { count++; return { height: min, width: max }; } }),
    body: { appendChild() {} },
  };
  const ctx = {
    document, URLSearchParams, location: { search: query }, innerWidth: 390, innerHeight: 740,
    navigator: { platform: ipad ? 'MacIntel' : 'Linux', maxTouchPoints: touch || ipad ? 5 : 0 },
    matchMedia: () => ({ matches: touch }), addEventListener(k, cb) { listeners[k] = cb; },
  };
  ctx.window = ctx;
  runInNewContext(MEASURE_PAGE, ctx);
  assert.ok(!listeners.scroll && !listeners.touchmove, 'native scroll stays in charge');
  return (w, h, input = false, event = 'resize') => {
    if (w) {
      min = max = ctx.innerHeight = h;
      ctx.innerWidth = w;
      document.activeElement = { matches: () => input };
      listeners[event]?.();
    }
    return [ctx.__pageHeight, props['--page-h'], props['--page-min'], props['--page-max'], count];
  };
}

for (const options of [{}, { touch: false, ipad: true }, { touch: false, query: '?handheld=1' }]) {
  const resize = page(options), initial = [740, '740px', '710px', '820px', 1];
  assert.deepEqual(resize(), initial);
  for (const h of [741, 758, 782, 815, 793, 763, 740, 650, 620, 740, 900, 740]) {
    assert.deepEqual(resize(390, h), initial, 'no layout measurement or change while a bar moves');
  }
  assert.deepEqual(resize(390, 370, true), initial, 'keyboard');
  assert.deepEqual(resize(390, 741, false, 'pageshow'), initial, 'history');
  assert.deepEqual(resize(844, 390), [390, '390px', '390px', '390px', 2], 'rotation');
  assert.deepEqual(resize(844, 455), [390, '390px', '390px', '390px', 2], 'sideways phone');
  assert.deepEqual(resize(844, 768), [768, '768px', '768px', '768px', 3], 'large resizes');
  assert.deepEqual(resize(742, 755, false, 'pageshow'), [755, '755px', '755px', '755px', 4], 'split view');
}
for (const options of [{ touch: false }, { query: '?handheld=0' }]) {
  assert.deepEqual(page(options)(390, 815), [undefined, undefined, undefined, undefined, 0]);
}
console.log('PASS  Native scroll, toolbar, keyboard, rotation, split view, history and desktop window sizing');

const css = read('src/styles/global.css');
assert.ok(css.includes('container: page / size;') && css.includes('height: var(--page-h, 100%);'));
for (const reach of [20, 30, 100]) {
  const k = reach / 100;
  assert.ok(css.includes(`--pass-${reach}: view(block calc(-${k} * var(--page-h)) calc(100% - ${1 + k} * var(--page-h)));`));
}
for (const name of ['SiteFoot', 'lab/ContactLab']) {
  const rules = read('src/components/' + name + '.module.css');
  assert.ok(rules.includes('var(--page-max)') && !/\b100vh\s*-\s*\d/.test(rules), 'the cut and its stone must share the same length');
}
// .page sizes the wide hero before its child .board defines --screen. A reference to the
// child's variable invalidates the entire width, including the space reserved above Work.
assert.match(read('src/components/lab/HeroLab.module.css'), /\.page\[data-fit\] \{\s*--fit-most: max\(calc\(var\(--page-min\) \* var\(--fit\)\)/);
assert.ok(read('src/components/BarMark.tsx').includes('MEASURE_PAGE'));
assert.ok(read('src/config/compact-made.ts').includes('MEASURE_PAGE'));
assert.ok(read('src/stream/stream.ts').includes('height:calc(var(--page-max) +'));
console.log('PASS  The app and standalone film pages measure early; the pass, stream and foot share those lengths');

// No height units here, but without reserved space the first scroll can land between two lazy stills.
const processPage = read('public/how-its-made/galactic-war/index.html');
assert.ok(processPage.includes('.step .pic img { aspect-ratio: auto 16 / 9; }'));
assert.ok(processPage.includes('.step .pair img { aspect-ratio: auto 1200 / 676; }'));
console.log('PASS  Galactic War reserves the two image shapes before its process stills load on scroll');
