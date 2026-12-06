// The wear on his name in the foot is one picture, made for one name in one type (scripts/foot-name.mjs, which
// says how). The foot lays it on that name alone: another name is drawn in the plain bronze until the picture
// is made again for it.
export const WEAR = { src: '/media/foot-name.webp', name: 'Brandon Church' } as const;

// The cursor's light on that name is the pool the foot's sheet draws (SiteFoot.module.css): 34rem by 22rem, and
// gone at 0.7 of that. FootName.tsx writes where the light is only while the pool can reach the lighter patch
// behind the name, so a light that cannot be seen there draws nothing of the name again. `x` and `y` are how far
// the pool reaches each way, in rem, and `side` and `over` how far the patch stands out past the name's own box,
// in the name's type size. Each is a little more than the sheet has (0.72 for its 0.7; 0.85 for the 0.75 under
// the name), so the light is always written before it could show.
export const POOL = { x: 34 * 0.72, y: 22 * 0.72, side: 0.7, over: 0.85 } as const;

// What the letters throw on the page falls away from the light, wherever on the screen it is. The light for
// that is held to a box round the name, so one across the screen throws no further than one at the box's edge:
// counted in the name's type size from its left end and its top. The sheet has the place it stands at with
// nothing written, 3.9 across and 3 up.
export const THROW = { left: -1, right: 8.85, up: -5, down: 2 } as const;
