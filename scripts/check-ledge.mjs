// The ledge the desk stands on in Skills (src/pieces/desk/parts/ledge.ts), held to what it may cost, to when it
// is drawn, to what it follows and to where it lies. Until Dec 8 the desk stood on a pool of light and nothing
// else. Since then a floor of cut slabs, a kerb of blocks and the drop past the kerb are laid over that pool,
// inside the desk's own picture, on a wide screen. Nothing in the page turns red when the place grows heavy, when
// it begins to move, when it comes to lie behind the stream or when a block of it comes to stand in front of the
// desk. This turns red then:
//
//   it is more than one part of the desk's picture may be: over 8,000 triangles, 6 draws, 4 programs or 2 MB of
//   textures made in the page, or it asks for a file, or it takes a canvas, a listener, a timer or the page;
//   anything of it is made again after it is built: a call of update() that changes a vertex, a texture or its
//   material, or that asks for a frame of its own;
//   it reads anything of the desk's state but the lamp's dial and the PC's: the clock, the pointer, the cursor's
//   light, the stream or the swing;
//   it lights with the lamp and the PC out, or brings a light, a shadow or a fog of its own;
//   the glow its kerb takes is not the PC's own: it does not ride the PC's dial, or its place, its fall, its reach
//   or its color is not what the PC's part lays on the floor (src/pieces/desk/parts/pc.ts and pc/look.ts), or the
//   floor's slabs take it, on which the PC's own already lies;
//   anything of it grows darker as the desk lights: what it takes away of what lies behind it has a dial in it;
//   it is drawn on a screen under 1100 px wide, on a handheld or at ?place=0, or one of the desk's two kept
//   pictures is taken with it;
//   it is not in the scene when the desk's programs are compiled, before the first frame;
//   anything of it lies behind the stream: a light or a cover of it is not held by the one line that keeps the
//   place out of the stream, or that line leaves anything of the place within the stream's own light of the line
//   the stream's corners draw across the desk's picture, worked out from the page's plan, the stream's own turns
//   and the view;
//   a joint of its floor lies under the word, a foot of the desk or the PC, or a face of it stands between the
//   eye and one of them;
//   a triangle of it is left out where anything of it is kept: the triangles that lie whole where that line keeps
//   nothing are not drawn, so that no pixel is paid for where nothing shows, and one is left out that does not lie
//   whole there, or its three corners are not told the same three places, or none is left out any more;
//   the drop, which writes no light, is drawn by the stone's program again, so that every pixel of it pays for
//   the stone's work, or its own program reads a texture or a dial, or the kerb, the drop and the floor are no
//   longer drawn in that order, nearest first, or the two programs do not begin alike: by the same corners and the
//   same line for what is kept;
//   the drop ends short of where the plain floor ends, so a strip of that floor would be lit past the kerb;
//   its light does not go to nothing before the picture's edges;
//   anything of the stream's names it.
//
// It opens no browser: how the stone looks, what a frame costs with it, what the page keeps, and what lies under
// the stream on the page as it is drawn, are measured on a built site.
//
//   node scripts/check-ledge.mjs
//
// Prints PASS or FAIL for each rule and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as THREE from 'three';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LEDGE = 'src/pieces/desk/parts/ledge.ts', DESK_FILE = 'src/pieces/desk/index.ts', BENCH = 'src/pieces/desk/parts/bench.ts', STAGE = 'src/skills/stage.ts';

// What it may cost (the plan's ruling of Dec 7, not a word of his).
const MOST = { triangles: 8000, draws: 6, programs: 4, bytes: 2 * 1024 * 1024 };
// The narrowest screen it is drawn on, in CSS pixels.
const WIDE = 1100;
// The stream's light on the ground beside it, measured on the page at 1728 by 1117 on Dec 8: about 80 of 255 on
// its route, 15 at 120 px from it, 4 at 185 px and 2 at 230 px. 185 px there is `wide` of the board's units. Its
// route leaves the line its corners draw by up to `off` units, where it rounds a turn and where it sways.
const PATH = { wide: 156, off: 26 };
// ledge.ts and what it is laid out by are TypeScript, and not every Node the site builds on runs TypeScript as it
// stands. So the repository's own TypeScript first writes them out as plain modules, into a folder of the
// machine's own that is taken away again, and the check reads those (as scripts/check-walls.mjs does). The part is
// built there as the page builds it. For that the folder is lent the repository's packages by a link, and each
// module is told the others' names in full, as Node asks.
const plain = mkdtempSync(path.join(tmpdir(), 'check-ledge-'));
let ledge, layout, plan, stream, stills, palette;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = [LEDGE, 'src/skills/plan.ts', 'src/stream/config.ts', 'src/config/stills.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--noCheck', '--module', 'esnext', '--moduleResolution', 'bundler', '--target', 'es2022', '--rootDir', path.join(root, 'src'), '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "module" }\n');
  const written = (dir) => readdirSync(dir).flatMap((name) => { const file = path.join(dir, name); return statSync(file).isDirectory() ? written(file) : name.endsWith('.js') ? [file] : []; });
  for (const file of written(plain)) writeFileSync(file, readFileSync(file, 'utf8').replace(/(\bfrom\s+['"])(\.{1,2}\/[^'"]+)(['"])/g, (all, a, to, b) => (to.endsWith('.js') ? all : `${a}${to}.js${b}`)));
  symlinkSync(path.join(root, 'node_modules'), path.join(plain, 'node_modules'), 'junction');
  const open = (file) => import(pathToFileURL(path.join(plain, file)).href);
  ledge = await open('pieces/desk/parts/ledge.js');
  layout = await open('pieces/desk/layout.js');
  plan = await open('skills/plan.js');
  stream = await open('stream/config.js');
  stills = await open('config/stills.js');
  palette = await open('config/palette.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { DESK, VIEW, SHADE, WORD, BAY, PC_TURN } = layout, { CX, SKILLS } = plan;

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const under = (dir) => readdirSync(path.join(root, dir)).flatMap((name) => {
  const file = `${dir}/${name}`;
  return statSync(path.join(root, file)).isDirectory() ? under(file) : /\.(ts|tsx|css)$/.test(name) ? [file] : [];
});
const mm = (v) => `${Math.round(v)} mm`;
// The part and the desk as written, with what they say in words taken out, so a word in a comment is not read as
// code.
const code = read(LEDGE).replace(/^\s*\/\/.*$/gm, ''), desk = read(DESK_FILE).replace(/^\s*\/\/.*$/gm, '');

// ---- what it is made of
const part = await ledge.build({ tier: 'high' });
const meshes = [];
part.group.traverse((o) => { if (o.isMesh || o.isLine || o.isPoints || o.isSprite) meshes.push(o); });
const materials = [...new Set(meshes.flatMap((m) => m.material))];
const textures = [...new Set(materials.flatMap((m) => [...Object.values(m), ...Object.values(m.uniforms ?? {}).map((u) => u.value)].filter((v) => v?.isTexture)))];
const triangles = meshes.reduce((n, m) => n + (m.geometry.index ?? m.geometry.attributes.position).count / 3, 0);
// A texture made in the page is its own numbers, and a third more where it is kept at every smaller size too.
const bytes = textures.reduce((n, t) => n + (t.image?.data?.byteLength ?? Infinity) * (t.generateMipmaps ? 4 / 3 : 1), 0);
// One draw for each thing in it: none of it throws a shadow or is drawn for the occlusion, which are the passes
// that draw a thing again.
const again = meshes.filter((m) => m.castShadow || !m.userData.noAO);
check(`it is no more than ${MOST.triangles} triangles`, triangles > 0 && triangles <= MOST.triangles, `${triangles}`);
check(`it is no more than ${MOST.draws} draws, each drawn once a frame`, meshes.length > 0 && meshes.length <= MOST.draws && !again.length, `${meshes.length} things, ${again.length} of them drawn again for a shadow or the occlusion`);
check(`it is no more than ${MOST.programs} programs`, materials.length > 0 && materials.length <= MOST.programs, `${materials.length}`);
check(`it makes no more than ${MOST.bytes / 1024 / 1024} MB of textures, all of them from numbers`, bytes <= MOST.bytes, Number.isFinite(bytes) ? `${Math.round(bytes)} bytes` : 'a texture that is not made from numbers');
const asks = code.match(/\bfetch\(|XMLHttpRequest|Loader\b|\.load\(|new Image\b|new URL\b|\bimport\(|\.(png|jpe?g|webp|avif|ktx2|glb|gltf|hdr|exr|bin|svg|mp4|webm)\b/g) ?? [];
check('it asks for no file', !asks.length, asks.join(', '));
const takes = code.match(/\b(document|window|navigator|location|matchMedia|createElement|canvas|OffscreenCanvas|CanvasTexture|WebGLRenderer|WebGL\w*RenderTarget|addEventListener|requestAnimationFrame|setTimeout|setInterval|performance|Date)\b/gi) ?? [];
check('it takes no canvas, no listener, no timer and nothing of the page', !takes.length, [...new Set(takes)].join(', '));
const from = [...code.matchAll(/^import .* from '([^']+)';$/gm)].map((m) => m[1]);
check('it is laid out by three, the palette, the desk and the seeded numbers, and by nothing else', from.join() === ['three', '../../../config/palette', '../../../world/build', '../layout', '../part'].join(), from.join(', '));
const lights = [];
part.group.traverse((o) => { if (o.isLight) lights.push(o.type); });
const brings = code.match(/Light\(|castShadow|receiveShadow|\bshadow|\bFog/g) ?? [];
check('it brings no light, no shadow and no fog of its own', !lights.length && !brings.length && meshes.every((m) => !m.castShadow && !m.receiveShadow), [...lights, ...brings].join(', ') || 'a thing of it throws or takes a shadow');

// ---- what it follows
// The desk tells a part the clock, the pointer, the cursor's light, the stream and the swing (../part.ts). This
// one is handed a state that says what was read of it.
const asked = [];
const state = (lamp, pc) => new Proxy({}, { get: (_, key) => {
  if (key !== 'lights') { asked.push(String(key)); return undefined; }
  return new Proxy({}, { get: (__, light) => { if (light !== 'lamp' && light !== 'pc') asked.push(`lights.${String(light)}`); return light === 'lamp' ? lamp : light === 'pc' ? pc : 0; } });
} });
const versions = () => [...meshes.flatMap((m) => [m.geometry.uuid, m.material.uuid, ...Object.values(m.geometry.attributes).map((a) => a.version)]), ...textures.map((t) => t.version), ...materials.map((m) => m.version)].join();
// What a program writes: the light it adds, and how much of what lies behind it it takes away. A write is one of
// two: no light and a cover, or the stone's two lights and its cover.
const split = (text) => { const out = ['']; let deep = 0; for (const c of text) { if (c === '(') deep++; if (c === ')') deep--; if (c === ',' && !deep) out.push(''); else out[out.length - 1] += c; } return out.map((v) => v.trim()); };
const written = (text) => [...(text ?? '').matchAll(/gl_FragColor = vec4\((.*)\);/g)].map((m) => split(m[1]));
const none = (w) => w.length === 4 && w.slice(0, 3).every((v) => Number(v) === 0);
// A program that writes no light at all is the drop's, and has no dial. Every other has both.
const bare = (m) => written(m.fragmentShader).length > 0 && written(m.fragmentShader).every(none);
const lights_ = materials.filter((m) => !bare(m));
const before = versions(), dial = lights_.map((m) => m.uniforms?.uLamp), dialPc = lights_.map((m) => m.uniforms?.uPc), wants = [];
// The PC's dial as the PC's own part reads it: never under nothing, never over whole.
for (const [lamp, pc] of [[0, 0], [0.6, 0], [1, 0.4], [1, 1], [0, 1], [1, 1.5], [0.3, -1], [0, 0]]) {
  wants.push(part.update?.(state(lamp, pc)));
  if (dial.some((u) => u?.value !== lamp)) wants.push(`the lamp's dial at ${dial.map((u) => u?.value)} for a lamp at ${lamp}`);
  if (dialPc.some((u) => u?.value !== Math.max(0, Math.min(1, pc)))) wants.push(`the PC's dial at ${dialPc.map((u) => u?.value)} for a PC at ${pc}`);
}
check("it reads the lamp's dial and the PC's and nothing else of the desk's state", !asked.length && dial.length > 0 && dial.every(Boolean) && dialPc.every(Boolean), asked.length ? `it read ${[...new Set(asked)].join(', ')}` : 'a program of it that writes light has no dial');
check('it follows the two dials and asks for no frame of its own', wants.every((w) => w === false), wants.join(', '));
check('nothing of it is made again after it is built', versions() === before && meshes.every((m) => Object.values(m.geometry.attributes).every((a) => a.usage === THREE.StaticDrawUsage)), 'a call of update() changed a vertex, a texture or a material, or a vertex is marked as one that changes');
// What its programs write, the two read as one text.
const main = materials.map((m) => m.fragmentShader ?? '').join('\n');
const writes = written(main);
const LIGHTS = /^vec3\(([^()]*)\) \* lamp \+ vec3\(([^()]*)\) \* glow$/;
const stone = (w) => w.length === 2 && w[1] === 'cover' && LIGHTS.test(w[0]);
// A product, and so nothing when one of its terms is nothing: no sum in it, but inside a term of its own.
const product = (text) => { let was; do { was = text; text = text.replace(/\b(?:smoothstep|vec[23]|texture2D|exp|max|mix|pool)\([^()]*\)/g, '1').replace(/\( [^()]* \)/g, '1'); } while (text !== was); return !/[+-]/.test(text); };
// A line of the program by the name it gives a number, wherever it stands.
const lineIn = (text, name) => new RegExp(`\\n\\t+float ${name} = ([^;]+);`).exec(text ?? '')?.[1] ?? '';
const line = (name) => lineIn(main, name);
const lampLine = line('lamp'), glowLine = line('glow');
// Each light is one product that begins with its own dial, and neither dial stands anywhere else in the program.
// After that line a light is only ever multiplied, or put out.
const times = (name) => (main.match(new RegExp(`\\b${name}\\b`, 'g')) ?? []).length;
const after = (name) => [...main.replace(`float ${name} = `, '').matchAll(new RegExp(`\\b${name}\\s*(\\+=|-=|\\/=|=(?!=))\\s*([^;]*);`, 'g'))].filter((m) => !(m[1] === '=' && Number(m[2]) === 0));
const dialled = /^uLamp \* /.test(lampLine) && product(lampLine.replace(/\bstone\b|\blook\b|\breach\b|\bedge\b|\bkeep\b/g, '1')) && /^uPc \* /.test(glowLine) && product(glowLine.replace(/\bstone\b|\bedge\b|\bkeep\b/g, '1')) && times('uLamp') === 2 && times('uPc') === 2;
const lit = writes.filter((w) => !none(w) && !stone(w));
check('with the lamp and the PC out it adds no light: every light it writes is a product with its own dial in it', writes.length >= 3 && !lit.length && dialled && !after('lamp').length && !after('glow').length, lit.map((w) => w.join(' | ')).join('; ') || "the stone's light or the glow it takes is no longer one product that has its own dial in it");

// The glow the kerb takes is the PC's own, as the PC's part lays it on the floor: where the PC stands and how it
// is turned, the fall, the reach and the color, each read from the PC's files and from the program.
const pc = read('src/pieces/desk/parts/pc.ts'), look = read('src/pieces/desk/parts/pc/look.ts');
const nums = (m) => m?.slice(1).map(Number) ?? [];
const laid = nums(/FX\.pool, ([\d.]+), ([\d.]+), ([\d.]+)\), L\.fx, at\(0, [\d.]+, 0, \[-Q, 0, 0\]\)/.exec(pc));
const stands = pc.includes('const cx = (BAY.l + BAY.r) / 2, cz = (BAY.back + BAY.front) / 2;') && pc.includes('kase.position.set(cx, -DESK.H, cz);') && pc.includes('kase.rotation.y = PC_TURN * D2R;') && pc.includes('const k = Math.max(0, Math.min(1, s.lights.pc));');
const halfOf = nums(/uHalf: \{ value: new THREE\.Vector2\(([\d.]+), ([\d.]+)\) \}/.exec(look));
const sidesOf = nums(/float side = smoothstep\(-uHalf\.y, uHalf\.y, vP\.z\) \* ([\d.]+) \+ smoothstep\(-uHalf\.x, uHalf\.x, vP\.x\) \* ([\d.]+) \+ ([\d.]+);/.exec(look));
const fallOf = nums(/a = \(exp\(-d \/ ([\d.]+)\) \* ([\d.]+) \+ exp\(-d \/ ([\d.]+)\) \* ([\d.]+)\) \* smoothstep\(0\.0, ([\d.]+), d\) \* \(1\.0 - smoothstep\(([\d.]+), ([\d.]+), d \/ vCell\.z\)\) \* side;/.exec(look));
const rampOf = nums(/t < ([\d.]+) \? mix\(\$\{lin\(hex\('ember'\)\)\} \* ([\d.]+), \$\{lin\(hex\('flame'\)\)\}, t \/ ([\d.]+)\)/.exec(look));
const N = '(-?[\\d.]+)';
const mine = {
  at: nums(new RegExp(`vec2 c = at - vec2\\( ${N}, ${N} \\), h = vec2\\( ${N}, ${N} \\);`).exec(main)),
  turn: nums(new RegExp(`vec2 v = vec2\\( ${N} \\* c\\.x - ${N} \\* c\\.y, ${N} \\* c\\.x \\+ ${N} \\* c\\.y \\);`).exec(main)),
  d: main.includes('float d = length( max( abs( v ) - h, 0.0 ) );'),
  sides: nums(new RegExp(`float sides = ${N} \\* smoothstep\\( - h\\.y, h\\.y, v\\.y \\) \\+ ${N} \\* smoothstep\\( - h\\.x, h\\.x, v\\.x \\) \\+ ${N};`).exec(main)),
  fall: nums(new RegExp(`return \\( ${N} \\* exp\\( - d / ${N} \\) \\+ ${N} \\* exp\\( - d / ${N} \\) \\) \\* smoothstep\\( 0\\.0, ${N}, d \\) \\* \\( 1\\.0 - smoothstep\\( ${N}, ${N}, d / ${N} \\) \\) \\* sides;`).exec(main)),
  tone: (LIGHTS.exec(writes.find(stone)?.[0] ?? '')?.[2] ?? '').split(',').map(Number),
};
const near = (a, b, by = 1e-3) => a.length > 0 && a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= by);
const turned = PC_TURN * (Math.PI / 180);
const ember = new THREE.Color(palette.hex('ember')), flame = new THREE.Color(palette.hex('flame'));
const toneOf = laid.length === 3 && rampOf.length === 3 && laid[0] < rampOf[0] ? ember.multiplyScalar(rampOf[1]).lerp(flame, laid[0] / rampOf[2]).multiplyScalar(laid[1]).toArray() : [];
const own = [
  !stands && "the PC no longer stands, turns or reads its dial as this reads it in pc.ts",
  !near(mine.at, [(BAY.l + BAY.r) / 2, (BAY.back + BAY.front) / 2, ...halfOf]) && `it lies at ${mine.at.join(', ')} and the PC's at ${[(BAY.l + BAY.r) / 2, (BAY.back + BAY.front) / 2, ...halfOf].join(', ')}`,
  !near(mine.turn, [Math.cos(turned), Math.sin(turned), Math.sin(turned), Math.cos(turned)]) && `it is turned by ${mine.turn.join(', ')} and the PC by ${PC_TURN} degrees`,
  !mine.d && 'it is no longer measured from the case as the PC measures it',
  !near(mine.sides, sidesOf) && `its sides give ${mine.sides.join(', ')} and the PC's ${sidesOf.join(', ')}`,
  !near(mine.fall, [fallOf[1], fallOf[0], fallOf[3], fallOf[2], fallOf[4], fallOf[5], fallOf[6], laid[2]]) && `its fall is ${mine.fall.join(', ')} and the PC's ${[fallOf[1], fallOf[0], fallOf[3], fallOf[2], fallOf[4], fallOf[5], fallOf[6], laid[2]].join(', ')}`,
  !near(mine.tone, toneOf, 2e-4) && `its color is ${mine.tone.join(', ')} and the PC's ${toneOf.map((v) => v.toFixed(4)).join(', ')}`,
  !/\n\t+glow = 0\.0;\n\t+\} else if \( kind < 1\.5 \) \{/.test(main) && "the floor's slabs take it too",
  !(/\n\t+glow \*= pool\( behind \) \* /.test(main) && /\n\t+glow \*= vLook\.w \* pool\( p \);/.test(main) && times('pool') === 3) && 'a block no longer takes it where this reads it: a top by the floor behind it, a side by the floor at its foot',
].filter(Boolean);
check("the glow its kerb takes is the PC's own: its dial, its place, its fall, its reach and its color, and the floor's slabs take none of it", !own.length, own.join('; '));

// What it takes away of what lies behind it: the covers the stone's write is given, and the ones written with no
// light. None has the dial in it, so the place is as dark with the lamp out as with it lit, and never darker lit.
const covers = [...[...main.matchAll(/\bcover \+?= ([^;]+);/g)].map((m) => m[1]), ...writes.filter(none).map((w) => w[3])];
const dimmed = covers.filter((c) => /\buLamp\b|\buPc\b|\blamp\b|\bglow\b/.test(c));
check('nothing of it grows darker as the desk lights: what it takes away has no dial in it', covers.length >= 4 && !dimmed.length && !/\bcover\s*(-=|\*=)/.test(main), dimmed.join('; ') || 'the covers are no longer where this reads them');

// ---- when it is drawn
const least = Number(/const PLACE = \{ wide: (\d+) \};/.exec(desk)?.[1]);
check(`it is drawn on a screen ${WIDE} px wide or wider, never on a handheld and never at ?place=0`,
  least >= WIDE && desk.includes("const placed = q.get('place') !== '0' && !handheld() && innerWidth >= PLACE.wide;") && desk.includes("const names = only ? [only] : PARTS.filter((name) => name !== 'ledge' || placed);") && /ledge: \(\) => import\('\.\/parts\/ledge'\)\.then\(\(m\) => m\.build\),/.test(desk),
  `the least width is ${least}, or the desk no longer leaves it out as it did`);
const taken = ['desk', 'deskDark'].filter((name) => new URLSearchParams(stills.STILLS[name]?.route.split('?')[1] ?? '').get('place') !== '0');
check("the desk's two kept pictures are taken without it", !taken.length, `${taken.join(', ')} in src/config/stills.ts`);
const added = desk.indexOf('for (const { part } of parts) root.add(part.group);'), warmed = desk.indexOf('await stage.warm(');
check("it is in the scene when the desk's programs are compiled, before the first frame", added > 0 && warmed > added && meshes.every((m) => m.visible && m.material.isMaterial), 'the parts are no longer added before the desk is warmed, or a thing of it is hidden or has no program yet');

// ---- where it lies
// The view, as the desk's own camera has it (place() and where() in the desk's index.ts), and a place of the desk,
// in millimetres, as a place on the board: in the board's units, from the left of the board and the top of Skills.
const D2R = Math.PI / 180, S = DESK.SCALE, B = SKILLS.desk, FL = -DESK.H;
const back = VIEW.tall / 2 / Math.tan((VIEW.fov / 2) * D2R), az = VIEW.az * D2R, el = VIEW.el * D2R;
const camera = new THREE.PerspectiveCamera(VIEW.fov, B.w / B.h, 0.05, 40);
camera.position.set(VIEW.aim[0] + back * Math.cos(el) * Math.sin(az), VIEW.aim[1] + back * Math.sin(el), VIEW.aim[2] + back * Math.cos(el) * Math.cos(az));
camera.lookAt(new THREE.Vector3(...VIEW.aim));
camera.updateMatrixWorld(true);
const eye = camera.position.clone().divideScalar(S), seen = new THREE.Vector3();
// Across the picture and down it, 0 to 1.
const share = (x, y, z) => { seen.set(x * S, y * S, z * S).project(camera); return [(seen.x + 1) / 2, (1 - seen.y) / 2]; };
const onBoard = (x, y, z) => { const [u, v] = share(x, y, z); return [B.x + u * B.w, B.y + v * B.h]; };

// Every triangle of it, with what it is (the kinds in ledge.ts: a slab 0, a block's top 1, a block's side 2, the
// drop 3, a broken place 4).
const SLAB_KIND = 0, DROP = 3;
const faces = meshes.flatMap((m) => {
  const p = m.geometry.attributes.position, f = m.geometry.attributes.aFace, look = m.geometry.attributes.aLook, out = [];
  for (let i = 0; i < p.count; i += 3) out.push({ at: [0, 1, 2].map((k) => [p.getX(i + k), p.getY(i + k), p.getZ(i + k)]), kind: f ? Math.round(f.getW(i)) : -1, joint: f ? f.getY(i) : 0, tone: look ? look.getY(i) : 1 });
  return out;
});

// The line the stream's corners draw across the desk's picture (routeThroughSkills in src/stream/route-skills.ts
// and the plan it is given in src/skills/stage.ts): from the middle of the page above Skills to the lamp's shade,
// out to the left of the shade, across to the line it falls down, and down that line.
const K = stream.STREAM.skills.lamp, shade = onBoard(...SHADE);
const corners = [[CX, -SKILLS.lead], [shade[0] + K.from[0], shade[1] - K.from[1]], shade, [shade[0] - K.out[0], shade[1] + K.out[1]], [SKILLS.spine, shade[1] + K.off], [SKILLS.spine, B.y + B.h + PATH.wide]];
const fromLine = ([x, y]) => Math.min(...corners.slice(1).map((b, i) => {
  const a = corners[i], ux = b[0] - a[0], uy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy)));
  return Math.hypot(x - a[0] - t * ux, y - a[1] - t * uy);
}));
// What is kept of the place at a place in the picture, and how much of its light is left there near an edge: each
// by the program's own line for it, read as it is written.
const terms = { smoothstep: (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, mix: (a, b, t) => a + (b - a) * t, max: Math.max, min: Math.min, sq: (v) => v * v };
const told = (text, name) => { try { return text ? new Function(...Object.keys(terms), name, `return ${text};`).bind(null, ...Object.values(terms)) : null; } catch { return null; } };
const keep = told(line('keep'), 'q'), edge = told(line('edge'), 'q');
// Every light and every cover is a product with what is kept in it, so where nothing is kept nothing is drawn.
// Each program reads what is kept by the same line, at the same place of the picture.
const WHERE = '\n\tvec2 q = vec2( vClip.x, - vClip.y ) / vClip.z * 0.5 + 0.5;\n';
const begins = materials.every((m) => lineIn(m.fragmentShader, 'keep') === line('keep') && (m.fragmentShader ?? '').includes(WHERE) && (m.fragmentShader ?? '').split('float keep = ').length === 2);
const held = Boolean(keep && edge) && begins && /^uLamp \* reach \* edge \* keep \* /.test(lampLine) && /^uPc \* edge \* keep \* /.test(glowLine) && covers.every((c) => /^keep( \* |$)/.test(c) && product(c)) && writes.every((w) => none(w) || stone(w));
// Every place of the picture, a five hundredth of it apart: within the stream's own light of the line, nothing is
// kept. And how near to the line the nearest place is where anything is.
const STEP = 500;
let nearest = Infinity, kept = null;
if (held) for (let i = 0; i <= STEP; i++) for (let j = 0; j <= STEP; j++) {
  const u = i / STEP, v = j / STEP, left = keep({ x: u, y: v });
  if (!(left > 0)) continue;
  const d = fromLine([B.x + u * B.w, B.y + v * B.h]);
  if (d < nearest) { nearest = d; kept = { u, v, left }; }
}
check(`nothing of it lies behind the stream: every light and every cover of it is held by one line, and that line keeps nothing within ${PATH.wide + PATH.off} of the board's units of the line the stream's corners draw`, held && nearest >= PATH.wide + PATH.off,
  held ? `${kept.left.toFixed(4)} of it is kept ${nearest.toFixed(0)} units from the line, ${kept.u.toFixed(3)} across the picture and ${kept.v.toFixed(3)} down it` : 'the program no longer keeps every light and every cover out of the stream by one line');

// A triangle that lies whole where nothing of the place is kept is not drawn, so no pixel is paid for there: the
// program of its corners puts it outside the picture (ledge.ts), and both programs of the place have that one
// program of the corners. Each corner is told the other two, so the three decide alike. What a corner decides is
// read from the program's own lines, as they are written. A triangle may be
// left out only if nothing of the place is kept anywhere on it: else a piece of the place would be missing, with
// straight sides.
const cornersOf = [...new Set(materials.map((m) => m.vertexShader ?? ''))], corner = cornersOf.length === 1 ? cornersOf[0] : '';
const lines = ['float right', 'float lean', 'bool gone'].map((name) => new RegExp(`\\n\\t+${name} = ([^;]+);`).exec(corner)?.[0].trim().replace(/^(float|bool) /, 'const ') ?? '');
const decides = (() => { try { return lines.every(Boolean) ? new Function('max', 'min', 'a', 'b', 'c', `${lines.join(' ')} return gone;`).bind(null, Math.max, Math.min) : null; } catch { return null; } })();
const put = /vec3 a = seen\( position \), b = seen\( aNext \), c = seen\( aLast \);/.test(corner) && /if \( gone && min\( a\.z, min\( b\.z, c\.z \) \) > 0\.0 \) gl_Position = vec4\( 0\.0, 0\.0, 2\.0, 1\.0 \);/.test(corner)
  && /vec4 c = projectionMatrix \* modelViewMatrix \* vec4\( at, 1\.0 \);\s*return vec3\( vec2\( c\.x, - c\.y \) \/ c\.w \* 0\.5 \+ 0\.5, c\.w \);/.test(corner);
// Every corner is told the two other corners of its own triangle, in their order.
const alike = meshes.every((m) => {
  const p = m.geometry.attributes.position, next = m.geometry.attributes.aNext, last = m.geometry.attributes.aLast;
  if (!next || !last || next.count !== p.count || last.count !== p.count) return false;
  for (let i = 0; i < p.count; i++) {
    const t = i - (i % 3), b = t + ((i + 1) % 3), c = t + ((i + 2) % 3);
    if (next.getX(i) !== p.getX(b) || next.getY(i) !== p.getY(b) || next.getZ(i) !== p.getZ(b) || last.getX(i) !== p.getX(c) || last.getY(i) !== p.getY(c) || last.getZ(i) !== p.getZ(c)) return false;
  }
  return true;
});
// A corner as the program sees it: across the picture, down it, and how far before the eye.
const sees = ([x, y, z]) => { const [u, v] = share(x, y, z); return { x: u, y: v, z: -new THREE.Vector3(x * S, y * S, z * S).applyMatrix4(camera.matrixWorldInverse).z }; };
const out = decides && keep ? faces.filter((f) => { const [a, b, c] = f.at.map(sees); return decides(a, b, c) && Math.min(a.z, b.z, c.z) > 0; }) : [];
// What is kept on a triangle that is left out: at its corners, along its sides and across it.
const ACROSS = 24;
const shown = out.map((f) => {
  const [a, b, c] = f.at.map(sees);
  let most = 0;
  for (let i = 0; i <= ACROSS; i++) for (let j = 0; i + j <= ACROSS; j++) {
    const s = i / ACROSS, t = j / ACROSS, left = keep({ x: a.x + (b.x - a.x) * s + (c.x - a.x) * t, y: a.y + (b.y - a.y) * s + (c.y - a.y) * t });
    if (!(left <= most)) most = left;
  }
  return most;
}).filter((most) => !(most === 0));
check('the triangles of it that lie whole where nothing of it is kept are not drawn, and no other is left out', Boolean(decides) && put && alike && out.length > 0 && !shown.length,
  shown.length ? `${shown.length} triangles are left out on which up to ${Math.max(...shown).toFixed(4)} of the place is kept` : !alike ? 'a corner is not told the two other corners of its own triangle' : out.length ? 'the program no longer leaves them out by the lines this reads' : 'no triangle is left out');

// The drop writes no light, and it is a fourteenth of the picture. So it is drawn by a program of its own, which
// reads no texture and no dial, and the stone's program draws none of it. The three things are drawn nearest first,
// each after the one before it and all of them between the plain floor (-1) and what is drawn in its turn (0): the
// kerb, then the drop, then the floor. Each hides what lies behind it only in that order.
const KINDS = [[1, 2], [DROP], [SLAB_KIND, 4]];
const things_ = meshes.map((m) => { const f = m.geometry.attributes.aFace, kinds = new Set(); for (let i = 0; f && i < f.count; i++) kinds.add(Math.round(f.getW(i))); return { m, kinds: [...kinds].sort() }; });
const inTurn = [...things_].sort((a, b) => a.m.renderOrder - b.m.renderOrder);
const ordered = things_.length === KINDS.length && inTurn.every((t, i) => t === things_[i] && t.kinds.every((k) => KINDS[i].includes(k)) && t.m.renderOrder > -1 && t.m.renderOrder < 0 && (i === 0 || t.m.renderOrder > inTurn[i - 1].m.renderOrder));
const dropOf = things_.filter((t) => t.kinds.includes(DROP)), plainOnes = dropOf.filter((t) => t.kinds.length === 1 && bare(t.m.material) && !/texture2D|sampler2D|\buniform\b|\bexp\b/.test(t.m.material.fragmentShader) && !Object.keys(t.m.material.uniforms ?? {}).length);
const alikeDrawn = (a, b) => ['transparent', 'depthWrite', 'depthTest', 'side', 'blending', 'blendEquation', 'blendSrc', 'blendDst', 'blendSrcAlpha', 'blendDstAlpha', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits', 'forceSinglePass'].every((k) => a[k] === b[k]);
check("the drop has a program of its own that reads no texture and no dial, the stone's program draws none of it, and the kerb, the drop and the floor are drawn in that order", dropOf.length === 1 && plainOnes.length === 1 && ordered && things_.every((t) => t.kinds.includes(DROP) || !bare(t.m.material)) && materials.every((m) => alikeDrawn(m, materials[0])),
  !ordered ? `they are drawn ${inTurn.map((t) => `kinds ${t.kinds.join('+')} at ${t.m.renderOrder}`).join(', ')}` : dropOf.length !== 1 || plainOnes.length !== 1 ? "the drop is drawn with the stone, or its program reads a texture or a dial" : 'the two programs are not drawn alike, or a thing of stone has the program that writes no light');

// Its light has gone to nothing a fiftieth of the picture in from each edge.
const RIM = 0.02, along = [0.1, 0.3, 0.5, 0.7, 0.9];
const no = (v) => v < 1e-9;
const gone = Boolean(edge) && /\bedge\b/.test(lampLine) && /\bedge\b/.test(glowLine) && along.every((t) => no(edge({ x: RIM, y: t })) && no(edge({ x: 1 - RIM, y: t })) && no(edge({ x: t, y: RIM })) && no(edge({ x: t, y: 1 - RIM })));
check("its light has gone before the picture's edges: at its left, its right, its foot and its head", gone, "a fiftieth of the picture in from an edge some of it is left, or a light is no longer multiplied by the fade");

// The desk's things on the floor: the word with the room the stream gives it, the two feet of the trestles, and
// the bay the PC stands in. Each as a box on the floor, in millimetres.
const half = /const WORD_HALF = \[WORD\.cap \* ([\d.]+), WORD\.cap \* ([\d.]+)\];/.exec(read(STAGE)), bench = read(BENCH);
const TX = Number(/\bTX = (\d+)/.exec(bench)?.[1]), FOOT = /FOOT = \{ w: (\d+), h: (\d+) \}/.exec(bench), toe = Number(/outline\(\[\[-(\d+), FLOOR\]/.exec(bench)?.[1]);
const things = half && TX && FOOT && toe ? [
  { name: 'the word', l: WORD.x - WORD.cap * half[1], r: WORD.x + WORD.cap * half[1], back: WORD.z - WORD.cap * half[2], front: WORD.z + WORD.cap * half[2], h: 1 },
  { name: 'the left foot', l: -TX - FOOT[1] / 2, r: -TX + FOOT[1] / 2, back: -toe, front: toe, h: +FOOT[2] },
  { name: 'the right foot', l: TX - FOOT[1] / 2, r: TX + FOOT[1] / 2, back: -toe, front: toe, h: +FOOT[2] },
  { name: 'the PC', l: BAY.l, r: BAY.r, back: BAY.back, front: BAY.front, h: BAY.h },
] : [];
// A joint is a side of a slab that carries a width. At its widest it is half as wide again as that.
const joints = faces.filter((f) => f.kind === SLAB_KIND && f.joint > 0).map((f) => ({ a: f.at[0], b: f.at[1], half: f.joint * 1.5 }));
const crosses = (j, t) => { const n = Math.ceil(Math.hypot(j.b[0] - j.a[0], j.b[2] - j.a[2])); for (let i = 0; i <= n; i++) { const x = j.a[0] + ((j.b[0] - j.a[0]) * i) / n, z = j.a[2] + ((j.b[2] - j.a[2]) * i) / n; if (x > t.l - j.half && x < t.r + j.half && z > t.back - j.half && z < t.front + j.half) return true; } return false; };
const crossed = things.filter((t) => joints.some((j) => crosses(j, t)));
check('no joint of its floor lies under the word, a foot of the desk or the PC', things.length === 4 && joints.length > 20 && !crossed.length, things.length ? `a joint runs under ${crossed.map((t) => t.name).join(', ')}` : 'the word, the feet or the bay are no longer where this reads them');
// From the eye to each corner of each of them, low and high: no face of the place is in the way.
const ray = new THREE.Ray(), tri = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], hit = new THREE.Vector3(), to = new THREE.Vector3();
const hidden = things.filter((t) => [t.l, t.r].some((x) => [t.back, t.front].some((z) => [1, t.h].some((y) => {
  to.set(x, FL + y, z);
  const long = to.distanceTo(eye);
  ray.set(eye, to.clone().sub(eye).normalize());
  return faces.some((f) => { f.at.forEach((v, i) => tri[i].set(...v)); return ray.intersectTriangle(tri[0], tri[1], tri[2], false, hit) !== null && hit.distanceTo(eye) < long - 0.5; });
}))));
check('no face of it stands between the eye and the word, a foot of the desk or the PC', things.length === 4 && !hidden.length, hidden.map((t) => t.name).join(', ') || 'the word, the feet or the bay are no longer where this reads them');
// The kerb stands clear of the desk: every block is past the desk's front edge or past its right end.
const blocks = faces.filter((f) => f.kind === 1 || f.kind === 2), close = blocks.filter((f) => f.at.some((v) => v[2] < DESK.D / 2 + 100 && v[0] < DESK.W / 2 + 100));
check("its kerb stands clear of the desk: every block is 100 mm or more past the desk's front edge or its right end", blocks.length > 0 && !close.length, `${close.length} faces of a block are nearer`);

// The plain floor under it (FLOOR in the desk's index.ts) is lit as far as it reaches. Past the kerb the drop
// hides it, so the drop must reach as far.
const floor = /const FLOOR = \{ at: \[(-?[\d.]+), (-?[\d.]+)\] as \[number, number\], reach: \[([\d.]+), ([\d.]+)\]/.exec(desk)?.slice(1).map(Number);
const drops = faces.filter((f) => f.kind === DROP && f.at.every((v) => Math.abs(v[1] - FL) < 10)).flatMap((f) => f.at);
const span = (k) => [Math.min(...drops.map((v) => v[k])), Math.max(...drops.map((v) => v[k]))];
const short = floor && drops.length ? [
  span(0)[0] > floor[0] - floor[2] && `it begins ${mm(span(0)[0])} along and the floor at ${mm(floor[0] - floor[2])}`,
  span(0)[1] < floor[0] + floor[2] && `it ends ${mm(span(0)[1])} along and the floor at ${mm(floor[0] + floor[2])}`,
  span(2)[1] < floor[1] + floor[3] && `it ends ${mm(span(2)[1])} forward and the floor at ${mm(floor[1] + floor[3])}`,
  span(2)[0] > floor[1] - floor[3] && `it begins ${mm(span(2)[0])} back and the floor at ${mm(floor[1] - floor[3])}`,
].filter(Boolean) : ['the plain floor or the drop is no longer where this reads it'];
check('past the kerb the drop reaches as far as the plain floor does', !short.length, short.join('; '));

// ---- what knows of it
const knows = under('src/stream').filter((file) => /\bledge\b|desk-ledge|parts\/ledge|[?&]place=/i.test(read(file)));
check("nothing of the stream's names it", !knows.length, knows.join(', '));

part.dispose?.();
console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
