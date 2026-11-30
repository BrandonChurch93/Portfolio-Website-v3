import * as THREE from 'three';
import type { PartState } from '../../part';
import { isDrawn, lampOf } from '../rock/drawn';
import { WAKE } from './materials';

// The cursor's light and the marks it leaves behind it, as the city's shaders take them (WOKEN in ./materials.ts), in
// picture 10's look alone. Each part that has windows keeps its own, fed the same light, so they agree.
export interface Wake { uniform: THREE.IUniform<THREE.Vector3[]>; update(s: PartState): boolean }
type Mark = { x: number; y: number; t: number; born: number; k: number };

// A pointer left resting on the city keeps the rooms round it lit. The page's lamp follows a pointer for a few
// seconds after its last move and then lets go and drifts (src/lamp/lamp.ts): the stream reads that too, and it is
// left as it is. Here the place where the lamp stood as it let go is kept as a mark that does not fade, for as long
// as the pointer is still there: until it moves, leaves the page, or the page moves under it.
// The lamp is taken to have let go once its light falls from `led` of the whole or more, and to have been taken up
// again once its light rises.
const REST = { led: 0.9 } as const;
const rests = { there: false, bound: false };
function watch(): void {
  if (rests.bound || typeof window === 'undefined') return;
  rests.bound = true;
  const gone = () => { rests.there = false; };
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') rests.there = true; }, { passive: true });
  document.documentElement.addEventListener('pointerleave', gone);
  addEventListener('scroll', gone, { passive: true });
}

export function wakes(query: URLSearchParams): Wake | undefined {
  if (!isDrawn(query)) return undefined;
  watch();
  const uniform = { value: Array.from({ length: WAKE.marks }, () => new THREE.Vector3()) };
  const marks: Mark[] = [];
  // The mark of a resting pointer, and the lamp as the frame before had it.
  let rest: Mark | null = null;
  const was = new THREE.Vector3();
  return {
    uniform,
    update(s) {
      const lamp = lampOf(s, uniform.value[0]);
      if ((s.still && !s.held) || s.t < (rest ?? marks[0])?.t) { marks.length = 0; rest = null; }
      else {
        if (rest && (!rests.there || lamp.z > was.z)) { marks.unshift(rest); rest = null; }
        else if (!rest && rests.there && was.z >= REST.led && lamp.z < was.z) rest = { x: was.x, y: was.y, t: s.t, born: s.t, k: was.z };
        if (rest) rest.t = s.t;
        const head = marks[0];
        if (lamp.z > 0.02) {
          if (head && Math.hypot(lamp.x - head.x, lamp.y - head.y) < WAKE.step) { head.t = s.t; head.k = Math.max(lamp.z, head.k); }
          else if (!head || s.t - head.born >= WAKE.lasts / (WAKE.marks - 2)) marks.unshift({ x: lamp.x, y: lamp.y, t: s.t, born: s.t, k: lamp.z });
        }
      }
      was.copy(lamp);
      const room = WAKE.marks - (rest ? 2 : 1);
      while (marks.length && (marks.length > room || s.t - marks[marks.length - 1].t > WAKE.lasts)) marks.pop();
      for (let i = 1; i < WAKE.marks; i++) {
        const k = rest ? (i === 1 ? rest : marks[i - 2]) : marks[i - 1];
        if (k) uniform.value[i].set(k.x, k.y, k.k * Math.max(0, 1 - (s.t - k.t) / WAKE.lasts)); else uniform.value[i].setZ(0);
      }
      return marks.length > 0 || rest !== null;
    },
  };
}
