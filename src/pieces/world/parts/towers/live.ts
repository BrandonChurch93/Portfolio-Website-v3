import * as THREE from 'three';
import { loading } from '../../../../world/loading';
import { SCALE } from '../../layout';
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
// test this repeats), get the map as it is: a city simply lit. There the bays' programs are made without LIVES, which
// is today's text to the letter, so the world at rest is today's to the pixel.
// ?rooms=clock is for measuring only: a held frame then follows the held clock, so a moment can be drawn twice.
// It asks for no frame of its own: the world already draws every frame while the city is on the screen.
export const LIVE = { share: 0.008, run: [1, 3], every: [40, 110], away: [0.3, 0.6], eases: 0.5, level: [0.55, 0.9] } as const;

// The opening (src/world/loading.ts, opening): the city stands dark while the page is covered and for a beat after
// the preloader begins to lift, then its rooms come on in a wave out from the spire, which stands at the world's
// middle. A room's turn is by how far it stands from there over the ground, as a share of `reach` units, with `own`
// of the wave's length its own so the front is a scatter of rooms and not a line: the first come on `waits` seconds
// after the lift begins, each over `eases` seconds, and the last is fully on at `done`. After that, and wherever no
// opening plays (no preloader, reduced motion, the static tier, a city kept as a picture), the rooms are as they
// are at rest.
export const OPENS = { waits: 0.7, done: 2.4, eases: 0.35, reach: 480, own: 0.3 } as const;

const f = (n: number): string => n.toFixed(4);
// For a shader of the city that has tHash and vWPos, where LIVES is defined: a room's level, as its map stores it, at
// this moment. `off` is the least a room is stored as. uLive is the clock in seconds, whether the rooms follow it (1)
// or stay as stored (0), and how far into the opening the page is in seconds, or less than 0 where none plays.
export const LIVED = /* glsl */ `
#ifdef LIVES
uniform vec3 uLive;
float tLived( vec2 id, float stored, float off ) {
	float level = stored;
	if ( uLive.y > 0.5 ) {
		float len = floor( mix( ${f(LIVE.run[0])}, ${f(LIVE.run[1] + 1)}, tHash( vec2( id.y, 43.0 ) ) ) );
		vec2 run = vec2( floor( ( id.x + len * tHash( vec2( id.y, 61.0 ) ) ) / len ), id.y );
		if ( tHash( run + vec2( 31.0, 83.0 ) ) <= ${f(LIVE.share)} ) {
			float every = mix( ${f(LIVE.every[0])}, ${f(LIVE.every[1])}, tHash( run + vec2( 3.0, 9.0 ) ) );
			float at = fract( uLive.x / every + tHash( run + vec2( 57.0, 11.0 ) ) ), ease = ${f(LIVE.eases)} / every;
			float away = mix( ${f(LIVE.away[0])}, ${f(LIVE.away[1])}, tHash( run + vec2( 19.0, 77.0 ) ) );
			float gone = smoothstep( 0.0, ease, at ) - smoothstep( away, away + ease, at );
			float other = stored > 0.3 ? off : mix( ${f(LIVE.level[0])}, ${f(LIVE.level[1])}, tHash( id + vec2( 71.0, 29.0 ) ) );
			level = mix( stored, other, gone );
		}
	}
	if ( uLive.z < 0.0 ) return level;
	float turn = clamp( ${f(1 - OPENS.own)} * length( vWPos.xz ) / ${f(OPENS.reach * SCALE)} + ${f(OPENS.own)} * tHash( id + vec2( 13.0, 47.0 ) ), 0.0, 1.0 );
	float on = ${f(OPENS.waits)} + ${f(OPENS.done - OPENS.waits - OPENS.eases)} * turn;
	return mix( off, level, smoothstep( on, on + ${f(OPENS.eases)}, uLive.z ) );
}
#endif`;
// Where such a shader has read a room from its map into `room`, at its place `id`: the room as it is at this moment.
export const lived = (room: string, id: string): string => `\n#ifdef LIVES\n${room}.r = tLived( ${id}, ${room}.r, 0.0 );\n#endif\n`;

// One clock for every part of the city that has windows, so they agree: each such part tells it the time before a
// frame, and says whether its bays' material is made with LIVES: while the rooms follow the clock or the opening
// plays. A change of that makes the material's program again, once each way: when a clock is held, or the grade or
// the zoom changes. A visitor's opening plays in the program his rooms then live in. It answers whether the opening
// is playing, which asks for the next frame.
export const uLive = { value: new THREE.Vector3() };
export function live({ renderer, query, tier }: Pick<PartContext, 'renderer' | 'query' | 'tier'>, bay: THREE.Material): (s: PartState) => boolean {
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
    const drawnOnce = once(), follows = !drawnOnce && (s.still ? s.held && driven : true);
    const o = drawnOnce || (s.still && !s.held) ? null : loading.opening(s.t), opens = o !== null && o < OPENS.done;
    uLive.value.set(s.t, follows ? 1 : 0, opens ? o : -1);
    set(follows || opens);
    return opens;
  };
}
