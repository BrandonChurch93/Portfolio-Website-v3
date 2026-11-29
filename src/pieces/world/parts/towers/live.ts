import * as THREE from 'three';
import { pixelRatioFor } from '../../../../world/tier-choice';
import type { PartContext, PartState } from '../../part';

// A city that lives: with no pointer, a few rooms somewhere in the skyline go on or off each second, in both looks.
// A share of the rooms (`share`, by a room's own place in its map, in runs of `run` along a floor, as a floor's
// lights go) each keep a time of their own: once every `every` seconds, each run its own, a lit one is off and a
// dark one is on for `away` of that time, going over in `eases` seconds. A dark room comes on to between `level` of
// the brightest room's level as the map stores it, as a room the pointer wakes does (WAKE in ./materials.ts). Every
// other room is as its map has it, so the city holds its own shape.
// The rooms follow the clock only while it runs and the city is drawn live. A visitor who asks for less motion, the
// static tier, a held frame (a still, a film's frame, the pictures a phone and an iPad are shown) and a screen with
// more pixels than the canvas, where the city's bays are drawn once and kept as a picture (../../sharp.ts, whose own
// test this repeats), get the map as it is: a city simply lit. There the bays' programs are made without LIVES, and
// what is left of their text is today's to the letter, so the world at rest is today's to the pixel.
// ?rooms=clock is for measuring only: a held frame then follows the held clock, so a moment can be drawn twice.
// It asks for no frame of its own: the world already draws every frame while the city is on the screen.
export const LIVE = { share: 0.008, run: [1, 3], every: [40, 110], away: [0.3, 0.6], eases: 0.5, level: [0.55, 0.9] } as const;

const f = (n: number): string => n.toFixed(4);
// For a shader of the city that has tHash, where LIVES is defined: a room's level, as its map stores it, at this
// moment. `off` is the least a room is stored as. uLive is the clock in seconds.
export const LIVED = /* glsl */ `
#ifdef LIVES
uniform float uLive;
float tLived( vec2 id, float stored, float off ) {
	float len = floor( mix( ${f(LIVE.run[0])}, ${f(LIVE.run[1] + 1)}, tHash( vec2( id.y, 43.0 ) ) ) );
	vec2 run = vec2( floor( ( id.x + len * tHash( vec2( id.y, 61.0 ) ) ) / len ), id.y );
	if ( tHash( run + vec2( 31.0, 83.0 ) ) > ${f(LIVE.share)} ) return stored;
	float every = mix( ${f(LIVE.every[0])}, ${f(LIVE.every[1])}, tHash( run + vec2( 3.0, 9.0 ) ) );
	float at = fract( uLive / every + tHash( run + vec2( 57.0, 11.0 ) ) ), ease = ${f(LIVE.eases)} / every;
	float away = mix( ${f(LIVE.away[0])}, ${f(LIVE.away[1])}, tHash( run + vec2( 19.0, 77.0 ) ) );
	float gone = smoothstep( 0.0, ease, at ) - smoothstep( away, away + ease, at );
	float other = stored > 0.3 ? off : mix( ${f(LIVE.level[0])}, ${f(LIVE.level[1])}, tHash( id + vec2( 71.0, 29.0 ) ) );
	return mix( stored, other, gone );
}
#endif`;
// Where such a shader has read a room from its map into `room`, at its place `id`: the room as it is at this moment.
export const lived = (room: string, id: string): string => `\n#ifdef LIVES\n${room}.r = tLived( ${id}, ${room}.r, 0.0 );\n#endif\n`;

// One clock for every part of the city that has windows, so they agree: each such part tells it the time before a
// frame, and says whether its bays' material is made with LIVES. A change of that makes the material's program
// again, once each way: when a clock is held, or the grade or the zoom changes.
export const uLive = { value: 0 };
export function live({ renderer, query, tier }: Pick<PartContext, 'renderer' | 'query' | 'tier'>, bay: THREE.Material): (s: PartState) => void {
  const driven = query.get('rooms') === 'clock', kept = query.get('sharp') !== '0';
  const once = (): boolean => kept && (devicePixelRatio || 1) > renderer.getPixelRatio() * 1.02;
  const set = (on: boolean): void => {
    const d = (bay.defines ??= {});
    if ('LIVES' in d === on) return;
    if (on) d.LIVES = '';
    else delete d.LIVES;
    bay.needsUpdate = true;
  };
  // The likeliest answer, before the city's programs are first made, so a visitor's are made once. The canvas has
  // no pixel ratio of its own yet, so this asks what its tier will give it (src/world/stage.ts, resize).
  const dpr = devicePixelRatio || 1, less = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  set(tier !== 'static' && !less && !(kept && dpr > pixelRatioFor(tier, dpr) * 1.02));
  return (s) => {
    uLive.value = s.t;
    set(!once() && (s.still ? s.held && driven : true));
  };
}
