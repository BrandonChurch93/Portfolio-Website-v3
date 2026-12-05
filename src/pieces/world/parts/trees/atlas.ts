import * as THREE from 'three';
import { picture } from '../rock/sheet';
import { ATLAS, FILES, level } from './design';

// The atlas of leaves, read with the chain of levels the make script wrote into the same file, so a crown keeps as
// much leaf drawn small as drawn large. Its channels are numbers, so the file is read by the page's own reader
// (../rock/sheet.ts) and not by the browser's picture reader. Asked to multiply nothing in, Chrome's engine and
// Firefox hand a texture every number as the file has it, but Safari's engine, as built for Linux, hands it nothing
// under a wholly clear pixel and the color of a partly clear one rounded down through its alpha (measured: 2,213,485
// of the 6,291,360 numbers; a Mac's own Safari was not measured). Read here, the numbers are the file's in every
// engine, the file is unpacked once and not once a level, and no level is cut from a bitmap, which Firefox hands to a
// texture from the wrong corner.
export async function leaves(): Promise<THREE.Texture> {
  const whole = await picture(FILES.leaves, 'node scripts/world/parts/trees/make.mjs', { what: "The world's file", piece: 1 << 15 });
  const chain: { data: Uint8Array | null; width: number; height: number }[] = Array.from({ length: ATLAS.levels }, (_, k) => {
    const at = level(k), row = at.w * 4, data = new Uint8Array(row * at.h);
    if (at.x + at.w > whole.wide || at.y + at.h > whole.tall) throw new Error(`${FILES.leaves} is too small to hold its level ${k}. Make it with: node scripts/world/parts/trees/make.mjs`);
    for (let y = 0; y < at.h; y++) {
      const from = ((at.y + y) * whole.wide + at.x) * 4;
      data.set(whole.data.subarray(from, from + row), y * row);
    }
    return { data, width: at.w, height: at.h };
  });
  const t = new THREE.DataTexture(chain[0].data, chain[0].width, chain[0].height, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.mipmaps = chain as unknown as THREE.Texture['mipmaps'];
  t.generateMipmaps = false;
  t.premultiplyAlpha = false;
  t.flipY = false;
  t.colorSpace = THREE.NoColorSpace;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = 4;
  t.needsUpdate = true;
  // Once it is with the graphics card the page's own copy is let go, as a picture of the rock is (../rock/sheet.ts).
  t.onUpdate = () => { (t.image as { data: Uint8Array | null }).data = null; for (const m of chain) m.data = null; };
  return t;
}
