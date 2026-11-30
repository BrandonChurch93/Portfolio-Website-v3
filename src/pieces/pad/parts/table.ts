import * as THREE from 'three';
import { registry } from '../../../hooks/registry';
import { LAUNCH, TABLE } from '../layout';
import type { PartFactory } from '../part';
import { STAIR, buildTable } from './table/model';
import { setHeat, setStone, steelMaterials } from './table/steel';

// The launch table: a steel deck over a box girder on eight legs round the stone's boss, the flame hole through it,
// hold downs for the rocket's skirt, a rail, a stair down to the stone, and the lines from the tower's foot. It is lit
// from below by the stone as it fills, and once the rocket has gone it stands empty on the lit stone, its flame hole
// still hot from the fire and cooling.

// The hold downs' jaws let go as the rocket lifts: when they start, in seconds from the launch, how long they take,
// and how far they swing out, in radians.
const LET_GO = { at: LAUNCH.lift - 0.15, take: 0.3, swing: 0.95 };
const ease = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

// The flame hole after the fire has been through it. Its wall and its collar come up to heat while the engine burns
// over them, hold it until the rocket has climbed off them, and then cool, fast at first and slowly at the last. In
// seconds of the launch: how long they take to come up to heat, when the fire has left them, and how long they take
// to go dark from there.
const HEAT = { up: 1.2, left: 2.5, cool: 7.5 };
// How hot the flame hole is so many seconds into the launch, 0 to 1. It follows from the age alone, as the burn and
// the climb do, so a held age is a still and it runs back with the launch.
const heat = (age: number) => (age <= 0 ? 0 : age <= HEAT.left ? ease(age / HEAT.up) : Math.max(0, 1 - (age - HEAT.left) / HEAT.cool) ** 2);
// The page holds the launch's age at its end (LAUNCH.end), and the hole is not cold yet by then. So the seconds the
// age has been held there are counted here, on the clock, up to these many, and the heat is worked out from the age
// and them together. They are given back as the launch runs back, at the pace it runs back at.
const COOLED = Math.max(0, HEAT.left + HEAT.cool - LAUNCH.end);
// A step of more than this many seconds in the age is no passing of time: the page was opened at the launch's end, or
// a still of it was asked for. The hole is then as it would have come to rest, cold.
const JUMP = 1;

export const build: PartFactory = async () => {
  const mats = steelMaterials();
  const { group, tris, jaws } = await buildTable(mats);
  let held = 0, was: { t: number; launch: number } | null = null;
  registry.tool('tableStats', () => ({ tris, meshes: group.children.length, heat: heat(was ? was.launch + held : 0) }));
  return {
    group,
    alone: { at: [(TABLE.l + TABLE.r + STAIR.run) / 2, TABLE.top / 2 + 4, 0], r: 105 },
    update(s) {
      setStone(s.fill);
      const dt = was && s.t > was.t ? s.t - was.t : 0, da = was ? s.launch - was.launch : 0;
      if (Math.abs(da) > JUMP) held = s.launch >= LAUNCH.end ? COOLED : 0;
      else if (s.launch >= LAUNCH.end) held = da === 0 ? Math.min(COOLED, held + dt) : held;
      else held = Math.max(0, held - dt * LAUNCH.back);
      was = { t: s.t, launch: s.launch };
      setHeat(heat(s.launch + held));
      const k = ease((s.launch - LET_GO.at) / LET_GO.take);
      for (const j of jaws) j.group.rotation.x = -j.side * k * LET_GO.swing;
      // It goes on cooling with nothing else of it moving.
      return s.launch >= LAUNCH.end && held < COOLED;
    },
    dispose() {
      group.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
      mats.cast.dispose();
      mats.fine.dispose();
      mats.halo.dispose();
    },
  };
};
