# Picture M, cut for the page

These two files are what `scripts/world/houses.mjs` reads to make the pictures the page lights in `?look=d`
(`public/world/houses-*`). Nothing here is drawn by the page as it is.

## neighbourhood.png

The part of picture M, the neighbourhood, that the page draws: from M's tall tree before the pyramid's dark face to
the picture's own right edge. 2696 by 484.

- Picture M is round 4's first picture (`BRIEF.md`, Hero, "Round 4, shown to him"): an edit by an image model of the
  real first screen, cut to CSS x 260 to 820 and y 170 to 485 at 1440 by 900 with the page 450 px down, drawn at
  2752 by 1536. It is his favorite of that round's five.
- It was lined up with the real still, to about 0.6 of its pixels, so a pixel of it is a known place of the first
  screen: CSS x = 260 + px / 4.9143 and CSS y = 170 + py / 4.8762. `HOUSES` in
  `src/pieces/world/parts/houses/design.ts` holds that as the host's units.
- neighbourhood.png is the lined-up picture from 56, 896 to its right edge, 2752, and down to 1380, as it is: no
  pixel of it is drawn again or scaled.

## The two builds

The neighbourhood is built two ways (`HOUSES.builds`), each a frame of the lined-up picture with its own two files
in `public/world/`. Which of them the look draws is `housed` in `src/pieces/world/layout.ts`.

- `full` is M's neighbourhood whole. From the left: his tall tree before the pyramid's dark face and his row of
  shrubs along the pyramid's front, to where it meets the page's own shrubs at CSS x 296.5; the houses on the bare
  ground beside the pyramid; and right of them a low house with its walled yard, the court before the spire's door
  with its lamp posts and pools of light, a two-storey house with its outside stair, and a last pair of houses, with
  M's own trees between and his stepped roof behind them. Its frame is from 56, 896, 2704 by 484: 8 pixels past the
  picture's right edge, CSS x 820, so that the last house ends inside the sheet.
- `near` is only what stands on the bare ground: the nine houses, to B2's own corner at CSS x 642.9 with the lamp
  post that stands there and its pool of light. Its frame is from 536, 896, 1424 by 484.

Both have M's low grey house and his tree where the back row meets the city, and his three crowns behind the back
row's roofs.

Each build's two files are its own: `houses-full-tone.webp` and `houses-full-cut.png`, `houses-near-tone.webp` and
`houses-near-cut.png`. None has a clear pixel: a tone file has no alpha, and a cut file's alpha is 255 in every
pixel. In a cut file the cover is 0 on the outermost row and column of every side, so the page never draws a
picture's own edge. The full build's right side ends on the last house's corner by design: the picture's last
column, 2751, is covered whole, and the frame runs 8 pixels past it, so the file's last column is clear all the
same. The make script checks both on the files as written, and fails on either.

## How the page draws them

`src/pieces/world/parts/houses.ts` lays a build's two pictures on one sheet behind the world, where M drew them.

- How far off a pixel stands is the cut file's first byte, in units toward the visitor between `HOUSES.depth`. The
  sheet writes that as its own depth, so the pyramid, the land's edge and a nearer tree cover a house, and a house
  covers the trees and the towers behind it, pixel by pixel.
- The sheets are 2704 by 484 (`full`) and 1424 by 484 (`near`), and the page draws them smaller: a pixel of the
  screen is 2.46 by 2.44 of the sheet's at 1440 by 900 on a screen of 2, 3.69 by 3.66 at 1920 by 970 on a screen of
  1, and 1.47 by 1.46 at 2560 by 1318 on a screen of 2. So each pixel of the screen reads the sheet in four places,
  one level finer than the graphics card would pick, and is then pushed half of its difference from four neighbours
  a pixel off, kept between the least and the most of them (`READ` there). That last step steepens an edge as it
  is read. The files are not touched by it.
- Reading finer still, from half a level to two, and with the card's uneven filtering at 16, was tried at 1920 by
  970 on a screen of 1 and narrowed no edge: an edge of the houses stayed about 1.2 times as wide as one of the
  towers. Picture M brought down to the screen's pixels as well as a picture can be has edges as wide, so the width
  is M's drawing, and M was made no larger. The read is left as it is.
- At rest the sheet is the picture. A tone file is neighbourhood.png in the build's frame, kept as WebP at quality
  92, with the color within two pixels of an outline carried out from further in (`EDGE` in the make script). The
  file is not sharpened, not warmed and not scaled: no number in the make script changes a color, so none there
  would warm the walls. WebP codes a file whole, so making the files again after one outline has changed moves
  pixels far from it by a level or two.
- Under the cursor's light a wall, a roof and a post take it as the city's stone does, the paving and the pools of
  light on it as the page's own ground beside them, and a crown as a leaf of the belt. The sheet gives no pixel out
  darker than it is at rest.

## outlines.json

What was traced over the lined-up picture by hand, in its pixels. No model was asked for any of it. Three kinds of
outline were found by color and then checked by eye: the planting's upper edge against the pyramid's face, where a
pixel is the face if its red is over 150 of 255 and its green over 0.655 of its red; the crowns of the trees right
of B2 against the towers behind them; and the top of the row of shrubs and of the tall tree at the left end, where
the picture differs from today's page by more than 20 of 255 or is redder than the pyramid's face. Where the
planting's shadow lies on the face, and along the feet, it was traced by hand like the rest.

- `from`: where neighbourhood.png begins in the lined-up picture.
- `cut`: the outlines of what both builds keep. The first is nine houses, their yard walls and the planting between
  them: the front row (A1 at the left with its terrace and walled yard, B1, B2 with its terrace) and the row behind
  it (R0 to R4, of which R3 is little more than a roof). It rises a little over R4's roof edge, where the top of a
  lit window of the city showed above the roof. The second is the planting on the strip in front of the pyramid's
  right face: a tree, the low shrubs round it, and at its right end a smaller tree on a low wall. The third is a
  shrub in front of A1's yard wall. The fourth and fifth are M's low grey house and his tree where the back row
  meets the city. The sixth, seventh and eighth are his three crowns behind the back row's roofs: one behind R2b,
  one behind B2's rear roof and one behind R3's roof, where a tower of the page showed with a lit window in it. The
  ninth is the tip of R2b's roof at that last crown's left end, which the crown's outline takes in: it is a face of
  R2b, so it stays a roof. Their lower edges are where they meet the ground.
- `feet`: that lower edge, from B2's corner to the planting's left end. Below it the picture's own paving is laid
  over the page's, thinning out, so that the dark where a wall meets the ground comes with the wall.
- `pools`: where the picture's pools of light lie on the paving, at the three doorways and under two lamp posts.
- `left`: what is inside an outline and is not M's to take, so its color is not taken and what stands beside it is
  carried over it. The first is the picture's pyramid, where a house stands behind its corner: the page's own
  pyramid covers it. The second is the rise over R4's roof edge, which takes the roof's own dark edge. The third is
  the paving under the left end of the row of shrubs, which stays the page's.
- `things`: each house, each planting and each lamp post that both builds have, in the order they cover each other,
  the furthest first. `base` is where it meets the ground, which is what its distance is worked out from. `faces`
  are its walls, roofs and crowns, each with which way it is turned (`HOUSES.faces`) and its outline, `at`, or which
  of the cut's outlines it is, `cut`. A thing marked `own` has no part in `cut`: its faces are its outline (the lamp
  posts). A thing with `edge` says how many pixels in from its outline its color is not taken, where that is not
  the make script's usual.
- `near`: how the bare-ground build ends at the right. `feet` is how the lower edge begins there, a little past
  B2's corner, under its lamp post.
- `spread`: what the full build adds. `things` are its houses, yards and trees, the furthest first: they stand
  behind what both builds have, and their faces are their outline. A thing that stands behind another takes the
  base of the one in front of it, and runs on under it, so no gap is left between two outlines. The first two are
  the tall tree and the row of shrubs at the left end. The last is the right end of the last pair, the picture's
  last 12 pixels, which is set further back than the house it belongs to, so that the belt's own trees stand before
  the picture's edge and it is no straight cut. `posts` are its lamp posts, which stand in front of everything.
  `court` is the court before the spire's door, whose paving is M's own and is laid whole, as a pool of light is.
  `pools` are the pools at three doorways. `feet` are two runs of the lower edge: from the picture's right edge to
  B2's corner, up round the court, and from the planting's left end on under the row of shrubs.

M's dark windows, which the cursor's light wakes, are not here: they are `HOUSES.panes`, eight of them, each the
glass alone, found by eye at 12 to 24 times. Right of CSS x 594 M lit every window.

## What of picture M is left out

M drew about twenty houses, which run on over today's trees and the street. The rows behind R0 to R4 and behind the
houses right of B2 are left out, with M's towers, his spire and its base: the page's own stand there. So are M's
crowns over the last pair's rear roof, which are his drawing of a tree of the belt that the page keeps, and a few
small lit boxes of his background that show between two crowns. Left of CSS x 296.5 the shrubs are the page's own.
The soft shadow the planting throws on the pyramid's face is left out, and so is the dark smudge M has on the
pyramid's bright face: that face stays the page's, clean.

The bare-ground build leaves out everything right of B2's corner and its lamp post as well, and the tall tree and
the row of shrubs at the left.

## What of the page is left out

The houses, yards and court right of B2 stand where the belt of trees is today. With the full build, a tree of the
belt that stands on that ground is not drawn (`cleared` in `HOUSES.builds`, read by
`src/pieces/world/parts/trees.ts`): it would show through a house or over the court. One more is left out with it,
whose crown showed above the back row's roofs where M has none. The bare-ground build leaves out no tree.

A tree that is left out still throws the moon's shadow. The houses are a picture and throw none, and without the
belt's shade the land's edge in front of them stood lighter than the page has it today, and than M has it.
