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
// It is drawn in the stream's colors by how hot it is at each place (HEAT): flame at its edge, hot inside that and
// pale in its heart, one running into the next, so it has a middle and a skin and is not one flat orange. Ember is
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
// edge, how dark the creases between its rolling heads are, how much it deepens by its tail, and how much of the stir
// is let work on its last part, where little of it is left. The creases and the deepening are slight: a dim orange
// over the dark ground is brown, and its tail read as dirty.
export const TEAR = { from: 0.1, whole: 0.6, edge: 0.5, soot: 0.22, deep: 0.15, loose: 0.4 } as const;
// The plume's heart: the half width of its first shock diamond, how far down it stands and how far apart they are,
// in units from where the plume begins inside the bell, how long the heart is as a share of the plume, and the share
// of the plume by which its diamonds are gone. The diamonds are a chain of lozenges, each as long as they are apart,
// joined tip to tip by a thread `link` of a lozenge wide, and smaller down the chain.
export const CORE = { half: 9.5, first: 17, every: 27.3, long: 0.62, diamonds: 0.5, link: 0.16 } as const;
// How hot the fire is, 0 at its edge to 1 in its heart, and what it is drawn in: flame (how bright at its edge and
// inside it), hot from `hot` and pale from `pale`, each over the next stretch of heat and each as bright as its last
// number; past the top of pale it is brighter by `over` for each unit of heat, which is a shock diamond's middle.
// Down the plume's middle under the bell the heat is `heart`, a shock diamond adds `node`, and `streak` is how much
// the fine streaks move it. Its edge is deep and its heart pale, so it is seen to be round. Where it rolls it is no
// cooler than `tail`, so its tongues are bright to their tips and none of it is a dim brown.
export const HEAT = { flame: [0.42, 1.05], hot: [0.14, 0.46, 1.5], pale: [0.5, 0.92, 2.5], over: 2.5, heart: 0.56, node: 0.6, streak: 0.14, tail: 0.22 } as const;
// The light the plume lays on the air round it: how bright, in flame, and over how many units it falls away. It is
// there for the plume's first part, where the fire is whole, and gone where it tears.
export const HALO = { power: 0.075, wide: 17 } as const;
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
// stone's middle, how brightly it shows by the stone's own light and by the fire's, over how many units from the
// fire the fire's light on it falls away, how soft its edge is (the share of its thickness over which it thins to
// nothing), how much each layer hides of what is behind
// it, and the
// seconds of the launch between which it thins to nothing. It is gone before the launch ends: nothing of it is left
// at rest. It is drawn in copper, the color of the stone it is blown off, and not in the fire's own orange, in
// which it read as a glowing fog.
export const DUST = { reach: 330, left: 290, right: 212, first: 40, tall: 80, half: 400, high: 190, back: -110, front: 110, base: 0.5, lit: 6, falls: 105, soft: 0.42, hides: [0.85, 0.5], thins: [3.6, 4.8] } as const;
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
const vec3 SAND = ${lin(hex('copper'))};
float sq(float x){ return x * x; }
// The fire's color by how hot it is: flame at its edge, hot inside that and pale in its heart.
vec3 fire(float h){
  vec3 c = FLAME * mix(${n(HEAT.flame[0])}, ${n(HEAT.flame[1])}, smoothstep(0.0, ${n(HEAT.hot[0])}, h));
  c = mix(c, HOT * ${n(HEAT.hot[2])}, smoothstep(${n(HEAT.hot[0])}, ${n(HEAT.hot[1])}, h));
  return mix(c, PALE * (${n(HEAT.pale[2])} + ${n(HEAT.over)} * max(h - ${n(HEAT.pale[1])}, 0.0)), smoothstep(${n(HEAT.pale[0])}, ${n(HEAT.pale[1])}, h));
}
// Rounded heads with creases between them. Each finer layer is turned from the one before, so the heads do not
// stand in the rows and columns the noise is made on.
const mat2 TURN = mat2(0.8, 0.6, -0.6, 0.8);
float bil(vec2 p){
  float a = 0.5 * abs(2.0 * fn(p) - 1.0);
  p = TURN * p * 2.3 + 4.0; a += 0.28 * abs(2.0 * fn(p) - 1.0);
  p = TURN * p * 2.2 + 9.0; a += 0.15 * abs(2.0 * fn(p) - 1.0);
  p = TURN * p * 2.2 + 2.0; return a + 0.07 * abs(2.0 * fn(p) - 1.0);
}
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
      float nb = ff(vec2(u * 0.045 + 17.0, s * 0.03 - uTime * 4.5));
      // Fine streaks down its length, plain where it is orderly and lost where it rolls.
      float st = ff(vec2(x * 9.0 + 1.3, s * 0.009 - uTime * 15.0));
      // Inside its outline the fire thins toward its tail. Outside its outline there is none, and past its end none.
      float inside = 1.0 - x * x;
      float shape = (inside > 0.0 ? inside * (1.0 - ${n(1 - TAIL.body)} * pow(t, 1.5)) : inside) - 2.0 * smoothstep(0.97, 1.03, s / L);
      // The stir is held to the body, so a tongue stays joined to the flame; in its last part more of it is let work.
      float held = mix(clamp(shape * 3.0, 0.0, 1.0), 1.0, ${n(TEAR.loose)} * smoothstep(0.6, 0.95, t)) * (1.0 - 0.35 * smoothstep(0.75, 1.0, t));
      float field = shape + (0.42 * (n1 - 0.5) * smoothstep(0.0, 60.0, s) + 0.18 * (n2 - 0.5) + roll * (${n(TEAR.edge)} * (nb - 0.5) + 0.12 * (fn(vec2(u * 0.23 + 5.0, s * 0.17 - uTime * 7.0)) - 0.5))) * held;
      // Its edge is soft where it is orderly and sharper where it rolls.
      float flame = smoothstep(0.03, mix(0.3, 0.1, roll), field);
      // The creases between its rolling heads are a little darker, and it deepens a little down its length.
      float crease = 1.0 - ${n(TEAR.soot)} * roll * (1.0 - smoothstep(0.32, 0.56, nb)), deep = 1.0 - ${n(TEAR.deep)} * smoothstep(0.2, 1.0, t);
      // Its heart: shock diamonds down its first part, the first just under the mouth, where it shows between the bell
      // and the table while the rocket stands. Each is a lozenge, palest at its middle; they are smaller down the
      // chain, which wavers a little toward its tip.
      float ct = clamp(s / (${n(CORE.long)} * L), 0.0, 1.0);
      float uu = abs(u + (n2 - 0.5) * 3.0 * ct), hx = uu / w;
      float along = abs(fract((s - ${n(CORE.first)}) / ${n(CORE.every)} + 0.5) - 0.5) * ${n(2 * (1 - CORE.link))};
      float node = smoothstep(0.0, 0.75, 1.0 - uu / max(${n(CORE.half)} * pow(1.0 - ct, 0.6), 0.001) - along) * (1.0 - smoothstep(0.1, ${n(CORE.diamonds)}, t));
      // How hot it is: the most down its middle under the bell, less toward its edge and down its length, and the fine
      // streaks run through it. Where it rolls, the heads are the hotter and the creases the cooler.
      float heat = max(1.0 - hx * hx, 0.0) * (1.0 - 0.7 * ct) * ${n(HEAT.heart)} + ${n(HEAT.node)} * node + ${n(HEAT.streak)} * (st - 0.5) * (1.0 - roll);
      heat = max(heat, roll * (${n(HEAT.tail)} + 0.3 * (nb - 0.5)));
      // One body, its color by its heat. The fine grain is plain in the flame and lost in the heart.
      vec3 body = fire(heat) * flame * mix(0.7 + 0.3 * n2, 1.0, smoothstep(0.35, 0.8, heat)) * crease * deep;
      // Its light on the air round it.
      body += FLAME * ${n(HALO.power)} * exp(-sq(max(abs(u) - w, 0.0) / ${n(HALO.wide)})) * smoothstep(0.0, 45.0, s) * (1.0 - smoothstep(0.2, 0.75, t));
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
    float flame = smoothstep(0.06, 0.22, field);
    // Hot and pale inside: over the lit stone, flame alone does not show.
    col = fire(field * 1.25 - 0.1) * flame * (0.7 + 0.3 * n2) * smoothstep(0.0, 0.12, k) * smoothstep(0.0, 1.5, y);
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
    // carry its edge a little way and nothing of it stands off by itself in the air. Its front is rounded over: it
    // thins toward its top and toward its front together, and does not end in a wall.
    float up = y / top, out3 = away * away * away;
    float bank = up < 1.0 && out3 < 1.0 ? (1.0 - up) * (1.0 - out3) : 1.0 - max(up, out3);
    float field = bank + 0.6 * (heads - 0.45) * smoothstep(-0.16, 0.1, bank) - 1.6 * smoothstep(${n(DUST.thins[0])}, ${n(DUST.thins[1])}, uAge);
    // It is thick low down and thin toward its top, where the heads stand out of it one by one.
    float dens = smoothstep(0.0, ${n(DUST.soft)}, field) * smoothstep(0.0, 0.12, uAge) * mix(1.0, smoothstep(0.12, 0.42, away), front);
    float k = uBurn * smoothstep(0.0, 0.25, uAge) * exp(-uClimb / 220.0);
    // Lit by the fire from the middle and from below, and by the lit stone under it at its foot alone: a head's face
    // toward the fire and its foot are the brightest, its top and the creases between heads are dark, and far from
    // the fire it is all but dark. So it has a near and a far, and once the rocket has left it is seen by its foot.
    float face = clamp(0.5 + 3.0 * (heads - toward), 0.0, 1.0), low = exp(-y / 45.0);
    float byStone = ${n(DUST.base)} * low * (0.35 + 0.65 * heads);
    float byFire = ${n(DUST.lit)} * k * exp(-ax / ${n(DUST.falls)}) * (0.45 + 0.55 * low) * (0.9 + 0.2 * fn(vec2(uTime * 19.0, 4.3)));
    col = SAND * (byStone + byFire * (0.1 + 0.3 * heads + 0.95 * face)) + HOT * byFire * exp(-ax / 70.0) * exp(-y / 28.0) * 0.3 * face;
    // It hides what stands behind it, the layer in front less than the one behind.
    veil = dens * mix(${n(DUST.hides[0])}, ${n(DUST.hides[1])}, front);
    col *= veil;
    float ends = (1.0 - smoothstep(0.8, 0.97, ax / ${n(DUST.half)})) * (1.0 - smoothstep(0.7, 0.96, y / ${n(DUST.high)})) * smoothstep(0.0, 2.0, y);
    col *= ends; veil *= ends;
  } else {
    // The fire over the stone round the table, seen from in front and a little above: tongues running out from under it.
    vec2 q = vec2(vP.x, -vP.y);
    // The angle is counted from the side toward the visitor, so where it wraps is behind the table.
    float r = length(q), a = atan(q.x, q.y + 1e-4);
    float reach = (30.0 + ${n(SPREAD.reach)} * smoothstep(0.0, ${n(ROLL.out)}, uAge)) * (0.6 + 0.4 * uBurn);
    float n1 = ff(vec2(a * 7.0, r * 0.02 - uTime * 3.0)), n2 = ff(vec2(a * 16.0 + 5.0, r * 0.05 - uTime * 5.0));
    float k = onStone();
    float field = (1.0 - r / reach) * (0.4 + 0.6 * k) + 0.45 * (n1 - 0.5) + 0.2 * (n2 - 0.5) - 0.4 * (1.0 - k);
    float flame = smoothstep(0.05, 0.22, field);
    // Pale where the plume strikes the stone, under the table, hot round that, and flame out to its tongues.
    col = fire(field * 1.2 - 0.12) * flame * (0.7 + 0.3 * n2) * smoothstep(0.0, 0.12, k);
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
