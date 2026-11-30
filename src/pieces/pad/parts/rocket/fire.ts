import * as THREE from 'three';
import { hex } from '../../../../config/palette';
import { lin } from '../../../../world/surface';
import { ROCKET, TABLE } from '../../layout';
import { BELL } from './form';

// The engine's fire, drawn as light alone and added to what is behind it, so on the page's clear ground it lays its
// light on the page and leaves no shape of its own. Four sheets share one program: the plume, upright under the bell
// and facing the visitor; the jets the plume throws out to each side under the table and along the stone; the fire
// spread over the stone round the table; and the sand the blast blows off the stone, lit by the fire, in two layers,
// one behind the table and one in front of it. Each is worked out from the burn, the climb, the launch's age and the
// clock alone, and each is gone to nothing well inside its own edges, so it never ends in a line.
// What it is drawn from: photographs of kerosene engines at lift off and in flight (the list is in the package's
// note). Close under the bell the fire is narrow, orderly and its palest; further down it tears into rolling heads
// with darker, sooty pockets between them; it necks in under the bell on the ground and spreads as the air thins;
// it narrows down its length and ends in a point; and on the ground it turns sideways and rolls out as a low bank of
// lit dust that outlasts it.
// It is drawn in layers of the stream's colors, flame at its edge, hot inside it, pale only in its core. Ember is
// left out: added dimly over the dark ground it reads as brown smoke.

// The plume: how long it is at full thrust and at the first light, in units under the mouth, its half width at the
// mouth and how it widens, and how far its sheet reaches across and down.
// On the ground it necks in under the bell by `neck` units; `thin` is the climb over which its widening doubles, as
// the air thins, and `bulge` how far it swells out under the bell for each such doubling. `flicker` is the share by
// which its brightness and its length waver.
// Nothing of it is drawn further than `long` under the mouth: at the launch's end the mouth stands 316 units over the
// top of his MacBook's screen, and the pad hides the rocket once its mouth is `long` and 30 more over what the host shows.
export const PLUME = { full: 280, first: 60, r0: 16.5, widen: 0.07, neck: 2.5, bulge: 8, thin: 900, half: 126, long: 316, flicker: 0.07 } as const;
// Its end. It narrows to a point: its outline closes in down its length to nothing at its end, and nothing of it is
// drawn past its end or outside its outline. `point` is how late the narrowing comes: at 1 its width falls away
// evenly from the bell to its end, a long thin point; at 2 it keeps its body past the middle and closes in over its
// last part, a shorter point. `body` is the share of its fire it keeps to its very end, so its point is closed by
// its width and is not torn open.
export const TAIL = { point: 2, body: 0.15 } as const;
// How it tears: the share of its length where the rolling begins and where it is whole, how far the rolling moves its
// edge, how dark the sooty pockets are, how much it deepens by its tail, and how much of the stir is let work on its
// last part, where little of it is left.
export const TEAR = { from: 0.1, whole: 0.6, edge: 0.5, soot: 0.75, deep: 0.5, loose: 0.4 } as const;
// The plume's core: its half width at the mouth, how far down its first shock diamond stands and how far apart they
// are, in units from where the plume begins inside the bell, how long the core is as a share of the plume, and the
// share of the plume by which its diamonds are gone.
export const CORE = { half: 9, first: 17, every: 27.3, long: 0.55, diamonds: 0.5 } as const;
// The first light: while the rocket stands, the fire comes back up through the table's hole round the bell, and is
// drawn down into it as the thrust builds. The hole's radius and how high its collar stands over the deck (as
// ../table/model.ts builds them: read there and not brought in from there, which would load the table's whole model
// with the rocket's), how far down into the hole the fire is drawn, how high it licks over the collar, how far it
// leans out and spreads for each unit it rises, and the seconds of the launch by which it is up, it begins to be
// drawn down, and it is gone. A `tall` of 0 leaves it out.
export const LICK = { hole: 30, collar: 1.6, deep: 10, tall: 13, lean: 0.4, spread: 0.3, up: 0.1, hold: 0.45, over: 0.92 } as const;
// The jets along the stone: how far out to each side they reach at full thrust, how high they lick, and how far their
// sheet reaches. They stay lower than the stone's far edge is drawn, or their tips stand in the air over it.
export const JETS = { reach: 200, tall: 11, half: 260, high: 40 } as const;
// The fire over the stone: how far it has rolled out at full thrust, and how far its sheet reaches.
export const SPREAD = { reach: 150, half: 250 } as const;
// How long the fire takes to roll out from under the table, in seconds of the launch, how fast what is on the stone
// dies as the rocket leaves, and the climb by which it is gone.
export const ROLL = { out: 0.55, fade: 90, gone: 240 } as const;
// The sand blown off the stone: how far out it rolls, how far to the visitor's left it may go (the
// stone is no wider where its layers stand) and how far to the right (it stops short of where the stream lands, at
// 236), how high its bank stands at first and how much higher
// when it is full, how far its sheet reaches across and up, where its two layers stand behind and in front of the
// stone's middle, how brightly it shows by the stone's own light and by the fire's, how much each layer hides of what is behind
// it, and the
// seconds of the launch between which it thins to nothing. It is gone before the launch ends: nothing of it is left
// at rest.
export const DUST = { reach: 330, left: 290, right: 212, first: 40, tall: 80, half: 400, high: 190, back: -110, front: 110, base: 0.42, lit: 2, hides: [0.85, 0.5], thins: [3.6, 4.8] } as const;
// The time the fire and the engine's flicker are held at when nothing may move.
export const STILL_T = 0.37;

const n = (x: number) => x.toFixed(2);

const FRAG = /* glsl */ `
uniform float uMode, uBurn, uClimb, uAge, uTime, uLen;
varying vec2 vP;
varying float vZ;
float fh(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(fh(i), fh(i + vec2(1.0, 0.0)), f.x), mix(fh(i + vec2(0.0, 1.0)), fh(i + vec2(1.0, 1.0)), f.x), f.y); }
float ff(vec2 p){ return fn(p) * 0.55 + fn(p * 2.03 + 7.1) * 0.3 + fn(p * 4.1 + 3.3) * 0.15; }
const vec3 FLAME = ${lin(hex('flame'))};
const vec3 HOT = ${lin(hex('hot'))};
const vec3 PALE = ${lin(hex('pale'))};
float sq(float x){ return x * x; }
// Rounded heads with creases between them.
float bil(vec2 p){ return 0.5 * abs(2.0 * fn(p) - 1.0) + 0.28 * abs(2.0 * fn(p * 2.3 + 4.0) - 1.0) + 0.15 * abs(2.0 * fn(p * 5.1 + 9.0) - 1.0) + 0.07 * abs(2.0 * fn(p * 11.3 + 2.0) - 1.0); }
// How much of the fire is on the stone: it rolls out from under the table and dies as the rocket climbs away. It dies
// by shrinking into its tongues and not by dimming, which would turn it brown.
float onStone(){ return uBurn * smoothstep(0.0, 0.25, uAge) * exp(-uClimb / ${n(ROLL.fade)}) * (1.0 - smoothstep(0.0, ${n(ROLL.gone)}, uClimb)); }
void main(){
  vec3 col = vec3(0.0);
  float veil = 0.0;
  if (uMode < 0.5) {
    // The plume. s runs down from just inside the bell, u across.
    float u = vP.x, s = ${n(BELL[BELL.length - 1][1] - 6)} - vP.y;
    float ground = ${n(ROCKET.mouth)} + uClimb + vP.y;
    // The first light, over the collar of the table's hole and only while the rocket stands.
    float h = vP.y - ${n(TABLE.top + LICK.collar - ROCKET.mouth)};
    float lit = ${n(LICK.tall)} * smoothstep(0.0, ${n(LICK.up)}, uAge) * (1.0 - smoothstep(${n(LICK.hold)}, ${n(LICK.over)}, uAge)) * step(uClimb, 0.5);
    if (ground < 0.0 || (s < 0.0 && lit <= 0.0)) discard;
    if (lit > 0.0 && h > -${n(LICK.deep)}) {
      float a = abs(u), hh = max(h, 0.0);
      float l1 = ff(vec2(u * 0.3, h * 0.07 - uTime * 7.0)), l2 = ff(vec2(u * 0.6 + 5.0, h * 0.2 - uTime * 12.0));
      // It fills the hole, comes up out of it no wider than the hole is, and leans out as it rises. The bell and the
      // table's near side stand in front of it, so it shows to each side of the bell and over the collar.
      float past = max(a - ${n(LICK.hole - 4)} - ${n(LICK.lean)} * hh + 5.0 * (l2 - 0.5) * smoothstep(0.0, 4.0, hh), 0.0) / (4.0 + ${n(LICK.spread)} * hh);
      float shape = max(1.0 - past * past, 0.0) * max(1.0 - hh / (lit * (0.3 + 1.3 * l1)), 0.0);
      float lf = shape + 0.45 * (l2 - 0.5) * clamp(shape * 3.0, 0.0, 1.0) * smoothstep(-2.0, 4.0, h);
      lf *= 1.0 - smoothstep(${n(BELL[BELL.length - 1][1] - 8)}, ${n(BELL[BELL.length - 1][1] - 2)}, vP.y);
      // Flame to the tips of its tongues and hot low down. No pale: pale is the core's alone.
      col = FLAME * smoothstep(0.04, 0.2, lf) * (0.62 + 0.38 * l2) + HOT * smoothstep(0.4, 0.85, lf) * smoothstep(0.42, 0.7, l1) * 0.9;
    }
    if (s >= 0.0) {
      // It wavers, in brightness and in length.
      float fl = ${n(1 - PLUME.flicker)} + ${n(2 * PLUME.flicker)} * fn(vec2(uTime * 23.0, 1.7));
      float L = max(uLen, 1.0) * (${n(1 - PLUME.flicker * 0.6)} + ${n(PLUME.flicker * 1.2)} * fn(vec2(uTime * 13.0, 9.2))), t = clamp(s / L, 0.0, 1.0);
      // On the ground it necks in just under the bell. As the rocket climbs and the air thins it swells out there
      // and widens faster down its length.
      float open = uClimb / ${n(PLUME.thin)};
      float w = (${n(PLUME.r0)} + ${n(PLUME.widen)} * (1.0 + open) * s + (${n(PLUME.bulge)} * open - ${n(PLUME.neck)}) * (1.0 - exp(-s / 22.0))) * (0.75 + 0.25 * uBurn);
      // A field of how much fire is at each place: full down its middle, thinning to its edge and its tail. Close
      // under the bell it is stirred only by fine streaks that run down it fast, so it is orderly there. Further down
      // it is rolled by slower, larger heads, which carry its edge in and out, and the fire is where the field is over
      // a threshold, so it ends in crisp tongues and stays bright to its edge.
      // It narrows to a point at its end.
      w = max(w * (1.0 - pow(t, ${n(TAIL.point)})), 0.25);
      float x = u / w, roll = smoothstep(${n(TEAR.from)}, ${n(TEAR.whole)}, t);
      float n1 = ff(vec2(x * 2.4, s * 0.016 - uTime * 11.0)), n2 = ff(vec2(x * 6.0 + 3.0, s * 0.045 - uTime * 19.0));
      float nb = ff(vec2(u * 0.045 + 17.0, s * 0.03 - uTime * 4.5)), ns = ff(vec2(u * 0.075 + 31.0, s * 0.024 - uTime * 3.6));
      // Fine streaks down its length, plain where it is orderly and lost where it rolls.
      float st = ff(vec2(x * 9.0 + 1.3, s * 0.009 - uTime * 15.0));
      // Inside its outline the fire thins toward its tail. Outside its outline there is none, and past its end none.
      float inside = 1.0 - x * x;
      float shape = (inside > 0.0 ? inside * (1.0 - ${n(1 - TAIL.body)} * pow(t, 1.5)) : inside) - 2.0 * smoothstep(0.97, 1.03, s / L);
      // The stir is held to the body, so a tongue stays joined to the flame; in its last part more of it is let work.
      float held = mix(clamp(shape * 3.0, 0.0, 1.0), 1.0, ${n(TEAR.loose)} * smoothstep(0.6, 0.95, t)) * (1.0 - 0.35 * smoothstep(0.75, 1.0, t));
      float field = shape + (0.42 * (n1 - 0.5) * smoothstep(0.0, 60.0, s) + 0.18 * (n2 - 0.5) + roll * (${n(TEAR.edge)} * (nb - 0.5) + 0.12 * (fn(vec2(u * 0.23 + 5.0, s * 0.17 - uTime * 7.0)) - 0.5))) * held;
      // Its edge is soft where it is orderly and sharper where it rolls.
      float flame = smoothstep(0.04, mix(0.2, 0.1, roll), field), heat = smoothstep(0.5, 0.95, field) * (1.0 - 0.6 * t);
      // Soot: pockets between the heads where the fire is dark, more of them toward its edge and its tail.
      float soot = ${n(TEAR.soot)} * roll * smoothstep(0.42, 0.62, ns) * (0.35 + 0.65 * min(x * x, 1.0));
      // It is hottest under the bell and deepens down its length.
      float upper = (1.0 - smoothstep(0.0, 0.5, t)) * max(1.0 - x * x, 0.0), deep = 1.0 - ${n(TEAR.deep)} * smoothstep(0.2, 1.0, t);
      // The core: narrow and pale, pinched into shock diamonds down its first part. The first diamond stands just under
      // the mouth, where it shows between the bell and the table while the rocket stands.
      float dm = pow(max(0.5 + 0.5 * cos((s - ${n(CORE.first)}) * ${(2 * Math.PI / CORE.every).toFixed(4)}), 0.0), 4.0) * (1.0 - smoothstep(0.1, ${n(CORE.diamonds)}, t));
      // It tapers to a point down its length, swells at each diamond, and wavers a little toward its tip.
      float ct = clamp(s / (${n(CORE.long)} * L), 0.0, 1.0);
      float cw = max(${n(CORE.half)} * pow(1.0 - ct, 0.6) * (0.5 + 0.6 * dm), 0.001);
      float cu = abs(u + (n2 - 0.5) * 3.0 * ct);
      float core = (1.0 - smoothstep(0.45, 1.0, cu / cw)) * (0.75 + 0.5 * dm) * flame;
      // A hot sheath round the core, soft, so the pale does not sit straight on the flame.
      float sheath = exp(-sq(cu / (cw * 1.5 + 4.0))) * (1.0 - ct) * flame;
      // Three layers, each plain beside the next: flame out to the edge of its tongues, hot inside that, and pale in the
      // core alone. Pale over the whole middle, as it was, made one flat column and the core could not be told from it.
      // The fire deepens down its length, and is dark in its soot.
      vec3 body = FLAME * flame * (0.62 + 0.38 * n2) * (1.0 - soot) * deep * (1.0 + (0.5 * st - 0.25) * (1.0 - roll)) + HOT * (heat * (0.12 + 0.3 * smoothstep(0.4, 0.7, n1)) * (1.0 - soot) + sheath * 0.7 + flame * upper * (0.25 + 0.3 * st)) + PALE * core * 1.9;
      body *= fl;
      // Where it meets the stone it burns brighter, while the rocket is close.
      body *= smoothstep(0.0, 4.0, ground) + exp(-ground / 8.0) * exp(-uClimb / 60.0) * 1.5;
      col += body * (1.0 - smoothstep(0.4, 0.9, abs(u) / ${n(PLUME.half)})) * (1.0 - smoothstep(${n(PLUME.long * 0.9)}, ${n(PLUME.long * 0.99)}, s));
    }
    col *= smoothstep(0.0, 0.25, uBurn);
  } else if (uMode < 1.5) {
    // The jets thrown out to each side along the stone: low, fast, in streaks along their way, licking up a little.
    float ax = abs(vP.x), y = vP.y, side = sign(vP.x);
    float reach = (40.0 + ${n(JETS.reach)} * smoothstep(0.0, ${n(ROLL.out)}, uAge)) * (0.6 + 0.4 * uBurn);
    float away = ax / reach;
    float n1 = ff(vec2(ax * 0.012 - uTime * 3.2, y * 0.22 + side * 5.0)), n2 = ff(vec2(ax * 0.04 - uTime * 6.0, y * 0.5 + side * 9.0));
    float tall = ${n(JETS.tall)} * (0.6 + 0.8 * n1) * (1.0 - 0.55 * min(away, 1.0)) + 3.0;
    float k = onStone();
    float field = max(1.0 - away, 0.0) * max(1.0 - y / tall, 0.0) * (0.4 + 0.6 * k) + 0.4 * (n1 - 0.5) + 0.2 * (n2 - 0.5) - 0.4 * (1.0 - k);
    float flame = smoothstep(0.06, 0.22, field), heat = smoothstep(0.35, 0.8, field);
    // Hot and pale inside: over the lit stone, flame alone does not show.
    col = (FLAME * flame * (0.6 + 0.4 * n2) + HOT * heat * 1.3 + PALE * heat * heat * 0.9) * smoothstep(0.0, 0.12, k) * smoothstep(0.0, 1.5, y);
    col *= (1.0 - smoothstep(0.75, 0.95, ax / ${n(JETS.half)})) * (1.0 - smoothstep(0.6, 0.95, y / ${n(JETS.high)}));
  } else if (uMode > 2.5) {
    // The sand blown off the stone. Each layer is a low bank that shoots out along the stone as the engine lights,
    // piles into rolling heads as the thrust builds, and goes on rolling out and rising, thinner, after the rocket has
    // left. It gives no light of its own: it shows by the fire's light, strongly near the fire and low down, and
    // faintly by the lit stone under it.
    float front = step(0.0, vZ), ax = abs(vP.x), y = vP.y, side = sign(vP.x);
    float reach = min(30.0 + ${n(DUST.reach)} * (1.0 - exp(-2.6 * uAge)) + 14.0 * max(uAge - 1.0, 0.0), ${n(DUST.left)});
    // To the visitor's right it stops short of where the stream lands.
    float lim = vP.x > 0.0 ? min(reach, ${n(DUST.right)}) : reach;
    float away = ax / lim;
    float tall = (${n(DUST.first)} + ${n(DUST.tall)} * smoothstep(0.1, 1.8, uAge) + 7.0 * max(uAge - 1.8, 0.0)) * (1.0 - 0.2 * front);
    // The heads roll outward and rise slowly. They are rounded, with creases between them.
    vec2 p = vec2(ax * 0.019 - uTime * 0.4 - uAge * 0.3 + side * 7.0 + front * 13.0, y * 0.021 - uTime * 0.1 + front * 5.0);
    float heads = bil(p), toward = bil(p - vec2(0.12, 0.08));
    // The two sides roll their own ways, so at the middle each is blended with the other and no seam stands there.
    if (ax < 28.0) {
      vec2 q = p - vec2(side * 14.0, 0.0); float m = 0.5 + ax / 56.0;
      heads = mix(bil(q), heads, m); toward = mix(bil(q - vec2(0.12, 0.08)), toward, m);
    }
    // Highest at its rolling front, lower toward the middle, where the blast keeps it down. The layer in front stays
    // out of the middle altogether, so the table and the engine are seen.
    float top = tall * (0.6 + 0.4 * smoothstep(0.15, 0.8, away));
    // Inside the bank the field is over nothing; outside it, it is under, by more the further out, so the heads can
    // carry its edge a little way and nothing of it stands off by itself in the air.
    float bank = min(1.0 - y / top, 1.0 - away * away * away);
    float field = bank + 0.55 * (heads - 0.45) * smoothstep(-0.16, 0.1, bank) - 1.6 * smoothstep(${n(DUST.thins[0])}, ${n(DUST.thins[1])}, uAge);
    float dens = smoothstep(0.0, 0.26, field) * smoothstep(0.0, 0.12, uAge) * mix(1.0, smoothstep(0.12, 0.42, away), front);
    float k = uBurn * smoothstep(0.0, 0.25, uAge) * exp(-uClimb / 220.0);
    // Lit by the fire from the middle and from below, and faintly by the lit stone under it: a head's face toward
    // the fire and its foot are the brightest, its top and the creases between heads are dark.
    float face = clamp(0.5 + 3.0 * (heads - toward), 0.0, 1.0), low = exp(-y / 45.0);
    float light = ${n(DUST.base)} * (0.45 + 0.55 * low) + ${n(DUST.lit)} * k * exp(-ax / 120.0) * low * (0.9 + 0.2 * fn(vec2(uTime * 19.0, 4.3)));
    col = FLAME * light * (0.2 + 0.4 * heads + 0.75 * face) + HOT * ${n(DUST.lit)} * k * exp(-ax / 70.0) * exp(-y / 28.0) * 0.35 * face;
    // It hides what stands behind it, the layer in front less than the one behind.
    veil = dens * mix(${n(DUST.hides[0])}, ${n(DUST.hides[1])}, front);
    col *= veil;
    float ends = (1.0 - smoothstep(0.8, 0.97, ax / ${n(DUST.half)})) * (1.0 - smoothstep(0.7, 0.96, y / ${n(DUST.high)})) * smoothstep(0.0, 2.0, y);
    col *= ends; veil *= ends;
  } else {
    // The fire over the stone round the table, seen from in front and a little above: tongues running out from under it.
    vec2 q = vec2(vP.x, -vP.y);
    float r = length(q), a = atan(q.y, q.x + 1e-4);
    float reach = (30.0 + ${n(SPREAD.reach)} * smoothstep(0.0, ${n(ROLL.out)}, uAge)) * (0.6 + 0.4 * uBurn);
    float n1 = ff(vec2(a * 7.0, r * 0.02 - uTime * 3.0)), n2 = ff(vec2(a * 16.0 + 5.0, r * 0.05 - uTime * 5.0));
    float k = onStone();
    float field = (1.0 - r / reach) * (0.4 + 0.6 * k) + 0.45 * (n1 - 0.5) + 0.2 * (n2 - 0.5) - 0.4 * (1.0 - k);
    float flame = smoothstep(0.05, 0.22, field), heat = smoothstep(0.4, 0.85, field);
    col = (FLAME * flame * (0.55 + 0.45 * n2) + HOT * heat * 1.1 + PALE * heat * heat * 0.7) * smoothstep(0.0, 0.12, k);
    col *= 1.0 - smoothstep(0.6, 0.95, r / ${n(SPREAD.half)});
  }
  gl_FragColor = vec4(max(col, vec3(0.0)), veil);
}`;

export interface Fire { group: THREE.Group; set(s: { burn: number; climb: number; launch: number; t: number; still: boolean }): void; dispose(): void }

export function makeFire(): Fire {
  const make = (mode: number) => new THREE.ShaderMaterial({
    name: 'rocketFire',
    uniforms: { uMode: { value: mode }, uBurn: { value: 0 }, uClimb: { value: 0 }, uAge: { value: 0 }, uTime: { value: 0 }, uLen: { value: PLUME.first } },
    vertexShader: 'varying vec2 vP; varying float vZ; void main(){ vP = position.xy; vZ = position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: FRAG,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, premultipliedAlpha: true, side: THREE.DoubleSide,
  });
  // The sand is laid over what is behind it and hides it by its own thickness. It leaves the picture's own cover as
  // it was, so on the page's clear ground it is light alone, as the fire is.
  const over = (m: THREE.ShaderMaterial) => {
    m.blending = THREE.CustomBlending;
    m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor;
    m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor;
    return m;
  };
  const top = BELL[BELL.length - 1][1], tall = PLUME.long + 6;
  const pg = new THREE.PlaneGeometry(2 * PLUME.half, tall).translate(0, top - tall / 2, 0);
  const plume = new THREE.Mesh(pg, make(0));
  const jg = new THREE.PlaneGeometry(2 * JETS.half, JETS.high).translate(0, JETS.high / 2, 0);
  const jets = new THREE.Mesh(jg, make(1));
  // The sheet over the stone is drawn in its own plane and laid flat: its y is then toward the visitor, turned.
  const sg = new THREE.PlaneGeometry(2 * SPREAD.half, 2 * SPREAD.half);
  const spread = new THREE.Mesh(sg, make(2));
  spread.rotation.x = -Math.PI / 2;
  // The sand's two layers are one mesh, drawn once: two upright sheets, one behind the stone's middle and one in
  // front of it, each told from its place.
  const dg = new THREE.BufferGeometry();
  // Each sheet is no wider than the sand reaches, with a little spare, so no point is filled where there is none.
  const l = -DUST.left * 1.06, r = DUST.right * 1.06;
  const quad = (z: number) => [l, 0, z, r, 0, z, r, DUST.high, z, l, DUST.high, z];
  dg.setAttribute('position', new THREE.Float32BufferAttribute([...quad(DUST.back), ...quad(DUST.front)], 3));
  // It carries what the other sheets' geometry carries, though nothing reads it, so that it is drawn with their
  // program and not one of its own.
  dg.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: 8 }, () => [0, 0, 1]).flat(), 3));
  dg.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1], 2));
  dg.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  const dust = new THREE.Mesh(dg, over(make(3)));
  // What is on the stone stays on the stone while the rocket climbs.
  const low = new THREE.Group();
  jets.position.y = 0.5;
  spread.position.y = 0.8;
  low.add(jets, spread);
  const group = new THREE.Group();
  group.add(plume, low, dust);
  // The sand is drawn before the fire, so the fire shines through it.
  dust.renderOrder = 5;
  for (const m of [plume, jets, spread, dust]) { m.frustumCulled = false; m.renderOrder ||= 6; m.userData.noAO = true; m.userData.noWire = true; }
  const mats = [plume, jets, spread, dust].map((m) => m.material as THREE.ShaderMaterial);
  return {
    group,
    set({ burn, climb, launch, t, still }) {
      const len = burn > 0 ? PLUME.first + (PLUME.full - PLUME.first) * Math.pow(burn, 1.6) : 0;
      for (const m of mats) {
        const u = m.uniforms;
        u.uBurn.value = burn; u.uClimb.value = climb; u.uAge.value = Math.max(0, launch); u.uTime.value = still ? STILL_T : t; u.uLen.value = len;
      }
      plume.visible = burn > 0;
      low.visible = burn > 0 && climb < ROLL.gone;
      low.position.y = -ROCKET.mouth - climb;
      dust.visible = burn > 0 && launch < DUST.thins[1];
      dust.position.y = -ROCKET.mouth - climb;
    },
    dispose() { pg.dispose(); jg.dispose(); sg.dispose(); dg.dispose(); for (const m of mats) m.dispose(); },
  };
}
