// The rest picture of a way on (ProjectView.tsx). Where there is a pointer, a way on's picture rests in the site's
// metals as a card's picture does, and its own colours come back under the pointer or the keyboard's focus (his word
// of Nov 17: pictures on a project's page answer the pointer as a card does). A card's plate works its rest picture
// out in its shader (src/metal/shaders.ts, "At rest a card's picture is shown in the site's metals"). The way on's
// picture is the page's own, so the same sums are done here, once, and their answer is handed to the page as a
// picture that lies over it: a pixel's brightness, weighed against the whole picture's so that every picture rests
// at about the same weight, is mapped onto the palette's metals, dark to light, and rolled off as the plate's light
// is. On a touch screen nothing would bring the colours back, so no rest picture is made there and the picture
// stands in full colour.
import { RAMP } from '../metal/finishes';

export const POINTER = '(hover: hover) and (pointer: fine)';
// How brightly the rest picture stands. A card's rest picture takes the lamp's light, between 0.45 of this with the
// lamp far off and 1.25 with it close. The way on's takes none, so it stands at the one level a card's rests at on
// the home page with the lamp in its place.
const REST = 1;
const STEPS = 4096;
const LINEAR = Float32Array.from({ length: 256 }, (_, c) => Math.pow(c / 255, 2.2));
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

// How many pixels the rest picture has: as many as the picture's window shows of it, and never more than its own.
export function restSize(img: HTMLImageElement, zoom: number): [number, number] {
  // The picture covers its window and is then cropped in by its zoom: so many of the screen's pixels to one of its own.
  const fit = Math.min(Math.max(img.clientWidth / img.naturalWidth, img.clientHeight / img.naturalHeight) * zoom * devicePixelRatio, 1);
  return [Math.max(1, Math.round(img.naturalWidth * fit)), Math.max(1, Math.round(img.naturalHeight * fit))];
}

// The whole picture in its rest tones, w by h, as a picture of its own: the address of a blob, which the page shows
// in an <img> and lets go when it has done with it. Null where a browser will not hand the page a picture's pixels:
// the picture then stands in colour, as it does today. The sums are done on a canvas the page never shows. Shown
// itself, the canvas was drawn soft once its frame had turned under the pointer, and stayed soft (measured in
// Chromium at two device pixels to one, Nov 29); a picture there is drawn as it first stood. The canvas's file is
// asked for at once (toDataURL) and not for when the browser is next idle (toBlob): this site's pages are always
// drawing, and on the test machine that file came nine to twelve seconds later.
export function restPicture(img: HTMLImageElement, w: number, h: number): string | null {
  try {
    const canvas = document.createElement('canvas'), c = canvas.getContext('2d', { willReadFrequently: true });
    if (!c) return null;
    canvas.width = w;
    canvas.height = h;
    c.imageSmoothingQuality = 'high';
    c.drawImage(img, 0, 0, w, h);
    const data = c.getImageData(0, 0, w, h), px = data.data, count = px.length / 4;
    // The whole picture's own brightness, from its average colour: the plate reads it from the picture's smallest copy.
    const sum = [0, 0, 0];
    for (let i = 0; i < px.length; i += 4) { sum[0] += px[i]; sum[1] += px[i + 1]; sum[2] += px[i + 2]; }
    const [r, g, b] = sum.map((v) => Math.pow(v / count / 255, 2.2));
    const mean = Math.pow(0.2126 * r + 0.7152 * g + 0.0722 * b, 1 / 2.2);
    const weigh = Math.min(Math.max(0.4 / Math.max(mean, 0.05), 0.56), 1.2);
    // One table, from a pixel's brightness to the metal it rests in.
    const table = new Uint8ClampedArray(STEPS * 3);
    for (let i = 0; i < STEPS; i++) {
      const l = Math.pow(i / (STEPS - 1), 1 / 2.2) * weigh;
      const at = [smooth(0, 0.3, l), smooth(0.3, 0.62, l), smooth(0.62, 0.86, l), smooth(0.86, 1, l)];
      const tone = [0, 1, 2].map((j) => at.reduce((v, t, n) => v + (RAMP[(n + 1) * 3 + j] - v) * t, RAMP[j]) * REST);
      const top = Math.max(...tone), roll = top > 1e-5 ? (1 - Math.exp(-top * 1.15)) / (top * 0.955) : 1;
      tone.forEach((v, j) => { table[i * 3 + j] = Math.round(255 * Math.pow(v * roll, 1 / 2.2)); });
    }
    for (let i = 0; i < px.length; i += 4) {
      const o = Math.round((0.2126 * LINEAR[px[i]] + 0.7152 * LINEAR[px[i + 1]] + 0.0722 * LINEAR[px[i + 2]]) * (STEPS - 1)) * 3;
      px[i] = table[o];
      px[i + 1] = table[o + 1];
      px[i + 2] = table[o + 2];
    }
    c.putImageData(data, 0, 0);
    const file = atob(canvas.toDataURL('image/png').split(',')[1]), bytes = new Uint8Array(file.length);
    for (let i = 0; i < file.length; i++) bytes[i] = file.charCodeAt(i);
    // The canvas has done its work: its pixels are let go at once.
    canvas.width = canvas.height = 0;
    return URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
  } catch {
    return null;
  }
}
