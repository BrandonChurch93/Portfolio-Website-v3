import * as THREE from 'three';
import { CHROME, DRAWN, SCREEN_PX, SHEET, STEPS, screenTextures } from './screen';

// The picture behind the tablet's glass, drawn by one shader. It is not a flat picture: the tool's ground, the sheet
// with the drawing on it, the stroke being drawn and the tool's panels each stand at their own depth behind the glass,
// so the line of sight finds each at its own place, and each throws a soft shadow on what is behind it. The display's
// surface is in the tablet's own millimetres, its uv from the picture's lower left.
//
// As the tablet lights the drawing draws itself in, pass by pass in the order it was made (DRAW), and then holds.
// Once it is whole, and wherever nothing plays, every line below gives the picture it gave before there was a DRAW.

export const AREA = [264.8, 198.6] as const;
// How far behind the glass each layer stands, in millimetres. Deeper than a real panel's, so the depth reads at the
// page's size.
const DEPTH = { chrome: 2.6, sheet: 1.6, now: 0.8, ui: 0.3 } as const;
// The way the shadows fall across the picture, per millimetre between a layer and what is behind it: away from the
// desk's lamp, toward the lower right.
const SUN: [number, number] = [-0.55, 1.15];

// The drawing drawing itself in: when each pass starts and when it is whole, in seconds from when the tablet lights.
// The construction lines run out from the stone's middle, the sketch goes round it from the top, the wash is laid
// from the left as far as he has got, the ink goes up the left side from the foot to the top, the notes are written
// from the left, and the stroke being drawn runs out last, along its own way. After `over` the picture is whole.
export const DRAW = { guides: [0, 0.5], sketch: [0.3, 1], wash: [0.85, 1.3], ink: [1.15, 1.65], notes: [1.35, 1.75], stroke: [1.6, 1.8], over: 1.8 } as const;

const f = (n: number) => n.toFixed(3);
const span = ([a, b]: readonly [number, number]) => `vec2(${f(a)}, ${f(b)})`;
const mm = AREA[0] / SCREEN_PX.w;
const SH = [SHEET.x * mm, (SCREEN_PX.h - SHEET.y - SHEET.h) * mm, (SHEET.x + SHEET.w) * mm, (SCREEN_PX.h - SHEET.y) * mm].map(f).join(', ');

const vertexShader = /* glsl */ `
uniform vec3 uAx, uAy, uAn;
varying vec2 vS;
varying vec3 vV;
void main(){
  vS = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vec3 L = transpose(mat3(modelMatrix)) * (cameraPosition - w.xyz);
  vV = vec3(dot(L, uAx), dot(L, uAy), dot(L, uAn));
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const fragmentShader = /* glsl */ `
uniform sampler2D tSheet, tNow, tUi, tSteps;
uniform float uK, uDraw;
uniform vec2 uSun;
uniform vec3 uChrome;
varying vec2 vS;
varying vec3 vV;
const vec2 AREA = vec2(${f(AREA[0])}, ${f(AREA[1])});
const vec4 SH = vec4(${SH});

float sdBox(vec2 p, vec4 r, float rad){
  vec2 c = 0.5 * (r.xy + r.zw), h = 0.5 * (r.zw - r.xy) - rad;
  vec2 q = abs(p - c) - h;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
}
float cover(float sd){ float w = max(fwidth(sd), 1e-3) * 0.7; return 1.0 - smoothstep(-w, w, sd); }
float inside01(vec2 u){ return step(0.0, u.x) * step(u.x, 1.0) * step(0.0, u.y) * step(u.y, 1.0); }
// Where the line of sight through this point of the glass meets a layer d millimetres behind it.
vec2 at(float d){ return vS - vV.xy / max(vV.z, 1e-3) * d; }
vec2 onSheet(vec2 p){ return (p - SH.xy) / (SH.zw - SH.xy); }

// The drawing drawing itself in. A place on the sheet is u, from its lower left, and q in the sheet's own pixels
// from its top left, as the drawing was made.
const vec2 SHEET_PX = vec2(${f(SHEET.w)}, ${f(SHEET.h)});
const vec2 STONE = vec2(${f(DRAWN.stone[0])}, ${f(DRAWN.stone[1])});
const vec2 STEPS = vec2(${f(STEPS.across)}, ${f(STEPS.down)});
// A step is read a texel and a half inside its own edge, so its neighbour never shows along it.
const vec2 PAD = vec2(${(1.5 / STEPS.w).toFixed(5)}, ${(1.5 / STEPS.h).toFixed(5)});
const float HALF_TURN = 3.14159265, FULL_TURN = 6.2831853;
vec2 px(vec2 u){ return vec2(u.x, 1.0 - u.y) * SHEET_PX; }
// The sheet as it stood after pass i.
vec3 stepAt(float i, vec2 u){
  vec2 c = clamp(u, PAD, 1.0 - PAD);
  float row = floor(i / STEPS.x);
  return texture2D(tSteps, vec2(i - row * STEPS.x + c.x, STEPS.y - 1.0 - row + c.y) / STEPS).rgb;
}
// How far a pass has got by now, 0 to 1.
float got(vec2 s){ return clamp((uDraw - s.x) / (s.y - s.x), 0.0, 1.0); }
// Whether a pass has gone by a place: the place is this far along the pass's way, which is reach long, and the
// pass's front is soft wide.
float by(float along, float reach, float soft, float g){ return 1.0 - smoothstep(-soft, 0.0, along - g * (reach + soft)); }
// How much of the stroke being drawn is there at a place: it runs out along its own way, the brush's ring with it.
float stroke(vec2 u){
  float along = dot(px(u) - vec2(${f(DRAWN.from[0])}, ${f(DRAWN.from[1])}), vec2(${DRAWN.way[0].toFixed(5)}, ${DRAWN.way[1].toFixed(5)}));
  return by(clamp(along, 0.0, ${f(DRAWN.reach)}), ${f(DRAWN.reach)}, 20.0, got(${span(DRAW.stroke)}));
}
vec3 drawing(vec2 u, vec3 whole){
  vec2 q = px(u), d = q - STONE;
  // Round the stone from straight up, the way a clock's hand goes, and round it from straight down.
  float up = atan(d.x, 1e-4 - d.y);
  float round0 = up < 0.0 ? up + FULL_TURN : up, round1 = round0 < HALF_TURN ? round0 + HALF_TURN : round0 - HALF_TURN;
  vec3 c = stepAt(0.0, u);
  c = mix(c, stepAt(1.0, u), by(min(length(d), 760.0), 760.0, 90.0, got(${span(DRAW.guides)})));
  c = mix(c, stepAt(2.0, u), by(round0, FULL_TURN, 0.5, got(${span(DRAW.sketch)})));
  c = mix(c, stepAt(3.0, u), by(clamp(q.x - 40.0, 0.0, 720.0), 720.0, 110.0, got(${span(DRAW.wash)})));
  // The ink is on the stone's left half, and round the boss: the rest of the way round comes in a moment.
  c = mix(c, stepAt(4.0, u), by(min(round1, HALF_TURN + 0.4), HALF_TURN + 0.4, 0.35, got(${span(DRAW.ink)})));
  return mix(c, whole, by(q.x, SHEET_PX.x, 160.0, got(${span(DRAW.notes)})));
}

void main(){
  float dC = ${f(DEPTH.chrome)}, dS = ${f(DEPTH.sheet)}, dN = ${f(DEPTH.now)}, dU = ${f(DEPTH.ui)};
  vec2 pc = at(dC), ps = at(dS), pn = at(dN), pu = at(dU);

  // The tool's ground, a little lighter toward the top.
  vec3 col = uChrome * (0.85 + 0.3 * smoothstep(0.0, AREA.y, pc.y));
  // The sheet over it, and the soft shadow it throws.
  float gapS = dC - dS, blurS = 0.6 + gapS * 1.8;
  float sdS = sdBox(pc + uSun * gapS, SH, 0.6);
  col *= 1.0 - (1.0 - smoothstep(-blurS, blurS * 1.5, sdS)) * 0.8;
  float inS = cover(sdBox(ps, SH, 0.3));
  vec2 us = onSheet(ps), su = onSheet(ps + uSun * (dS - dN)), nu = onSheet(pn);
  vec3 sheet = texture2D(tSheet, us).rgb;
  // How much of the stroke being drawn is there yet, where its shadow falls and where it is: all of it, but while
  // the drawing draws itself in.
  float shade = 1.0, drawn = 1.0;
  if (uDraw < ${(DRAW.over - 0.0005).toFixed(4)}) { sheet = drawing(us, sheet); shade = stroke(su); drawn = stroke(nu); }
  col = mix(col, sheet, inS);
  // The stroke being drawn, nearer the glass, with its shadow on the sheet.
  col *= 1.0 - texture2D(tNow, su, 3.0).a * inside01(su) * 0.6 * inS * shade;
  vec4 nw = texture2D(tNow, nu);
  col = mix(col, nw.rgb, nw.a * inside01(nu) * drawn);
  // The panels, nearest, with their shadows on the sheet or the ground, whichever is behind them.
  vec2 behind = mix(pc, ps, inS);
  float gapU = mix(dC, dS, inS) - dU;
  vec2 uu = (behind + uSun * gapU) / AREA;
  col *= 1.0 - texture2D(tUi, uu, 2.0 + gapU * 1.2).a * inside01(uu) * 0.75;
  vec2 pu01 = pu / AREA;
  vec4 ui = texture2D(tUi, pu01);
  col = mix(col, ui.rgb, ui.a * inside01(pu01));

  float edge = cover(sdBox(vS, vec4(0.0, 0.0, AREA), 10.0));
  gl_FragColor = vec4(col * uK * edge, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Display { material: THREE.ShaderMaterial; geometry: THREE.BufferGeometry; dispose(): void }

// The display's surface and its material. axes are the tablet's own x, y and out of the screen, in the frame the
// surface is built in.
export function makeDisplay(z: number, axes: [THREE.Vector3, THREE.Vector3, THREE.Vector3]): Display {
  const t = screenTextures(16);
  const geometry = new THREE.PlaneGeometry(AREA[0], AREA[1]);
  geometry.translate(0, 0, z);
  const p = geometry.getAttribute('position'), uv = geometry.getAttribute('uv');
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + AREA[0] / 2, p.getY(i) + AREA[1] / 2);
  const material = new THREE.ShaderMaterial({
    name: 'tablet-display',
    uniforms: {
      tSheet: { value: t.sheet }, tNow: { value: t.now }, tUi: { value: t.ui }, tSteps: { value: t.steps },
      // Seconds since the tablet lit, for the drawing drawing itself in. At DRAW.over and after it is whole.
      uK: { value: 0 }, uDraw: { value: DRAW.over }, uSun: { value: new THREE.Vector2(...SUN) }, uChrome: { value: new THREE.Color(CHROME) },
      uAx: { value: axes[0] }, uAy: { value: axes[1] }, uAn: { value: axes[2] },
    },
    vertexShader,
    fragmentShader,
  });
  return { material, geometry, dispose: () => { t.sheet.dispose(); t.now.dispose(); t.ui.dispose(); t.steps.dispose(); } };
}
