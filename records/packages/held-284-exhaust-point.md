# Held: the end of the rocket's exhaust, made to end in a point (number 284)

His words, about 11:45 AM MT Nov 30, in the web chat: "The end of the exhaust on the rocket ship looks kind of weird it almost ends in like a square shape instead of like an actual point of energy that's like blasting out you know? I'll stick another pass at that."

Two shapes are drawn, so the sheet carries one question, in the lead's words: "Which end shall it have: the shorter point, or the long thin point? Or neither, and the end stays as it is." On a pick it joins group E (the lead's ruling). My pick is not on the sheet; it is in this note. It is a trial on no branch. Nothing was pushed, committed, merged or published. No file under `src/stream` is touched.

## Files

| File | What | Bytes | sha256 |
|---|---|---|---|
| `held-284-exhaust-point.patch` | the shorter point (the one I would take) | 4,773 | e666cd0902ec91c21d005712c88798c28e8dfd11bc8f1402336e7cb396866b53 |
| `held-284-exhaust-point-long-thin.patch` | the long thin point | 4,773 | 079ac3c5794758cd57cb125329bec2b14c91e2fb02c8bee8c102ac5c83fa0db5 |
| `held-284-exhaust-point.jpg` | the sheet, 1472 wide | 3,889,106 | 5e3adb7549095f2b52fa782497d411d04ad92a8dc19cdf63ae3c6ad598591d5a |
| `held-284-figures.json`, `held-284-widths.json` | the sheet's lines and the widths as read | | |

The two patches differ in one number (`TAIL.point`, 2 or 1). Use one, never both.

## The base

Cut on eb1f602. c2fc6ff is not on the remote, so I could not cut on it; by the lead's word it differs from eb1f602 in records only, so the patch lies on it the same (STATED, the lead's word). MEASURED: `git apply --check` ends 0 for both patches on eb1f602 and on main d9badf6. Main d9badf6 holds the same fire file as eb1f602 (blob 8129535), so the exhaust BEFORE is the exhaust in his site today. The copy he saw carries other pieces main does not, so the sheet names it BEFORE.

## What was found (a)

The square is the exhaust's own end. Before, the fire's outline only widens down its length and its amount goes to nothing across the whole width at once (`shape = (1 - x*x) * (1 - t^1.5)`), so in its last part the stir lights it from side to side and then it stops: a wide flat block. It is not the edge of what it is drawn on: the fire fades out before 113 of 126 units across and 313 of 316 down (STATED, from the code).

When it shows (MEASURED at the moments drawn): on his MacBook's screen the end is clear of the table by 3.4 seconds into the launch (at 3.0 it is just at the table), still in the window at 4.5 and out of it by 4.8. On his monitor from his Mac, at 1440p, in the window at 3.4 to 4.5. On his monitor from his PC, at 4K, in the window at 3.8 to 5.2. On the ground the table cuts the fire before its end. Where and on which screen he saw it: UNKNOWN, he did not say.

Widest in its last 40 units, BEFORE, in real pixels (MEASURED): MacBook 139, 151, 178, 198, 198 at 3.4, 3.8, 4.2, 4.5, 4.8 seconds; 1440p 192 to 274 at 3.4 to 4.5; 4K 105 to 208 at 3.8 to 5.2.

## What a real graphics card may draw otherwise (b)

- The outline comes from sums on position at the highest number size asked of the card. No picture is looked up. The frames (1894 by 3140, 2630 by 4044, 1315 by 3045) are far under any size limit. The fire is added onto the picture the same way on every card. So the blunt end and the point are the same on a real card (STATED, my reading of the code).
- The fine pattern of the tearing rests on sums that may round otherwise on a real card: its smallest detail is UNKNOWN until seen on his Mac.
- The grade his machine is given: UNKNOWN; the page's test tools say it. A lower grade is softer, the same shape (STATED).
- He sees it moving; a flat end reads squarer moving than still. Which browser: UNKNOWN.
- After many hours open the fire's clock sums coarsen on any machine, before and new alike (STATED).

## The mend (c)

`src/pieces/pad/parts/rocket/fire.ts` alone, 16 lines added and 4 removed. A new `TAIL = { point, body }`. The fire's half width is multiplied by `1 - t^point`, so the outline closes to nothing at its end; outside the outline and past the end there is none; inside it keeps 0.15 of its fire to the tip so the point is closed by its width and not torn open. `PLUME.long`, the colors, the core and its diamonds, the jets, the fire on the stone, the sand and the line that hides the rocket are not touched. The tearing is the same tearing on the narrower outline, so there is less of it toward the tip.

Two shapes: the shorter point (`point` 2) keeps the body past the middle and closes over its last part; the long thin point (`point` 1) narrows evenly from the bell. I would take the shorter point: it keeps the body and the tearing and is closest to BEFORE on the ground.

Widths over the tip, real pixels, at 40, 10 and 4 units over it (MEASURED), MacBook at 3.4, 3.8, 4.2, 4.5, 4.8 seconds: shorter 56/21/14, 62/24/16, 68/27/18, 71/29/19, 75/30/20; long thin 30/10/7, 34/12/8, 37/14/9, 40/14/10, 43/16/10. 1440p at 3.8: 86/33/22 and 46/18/10. 4K at 4.8: 53/22/14 and 30/12/8.

Where the ends stand (MEASURED): on the MacBook from 3.4 seconds NEW's tip is 58 to 63 rows higher than BEFORE's end. At 3 seconds on the two monitors it is 19 and 10 rows lower than BEFORE's torn end. The line that stops the fire a set length under the bell is not touched, so the page's sums for when the launch is over hold: `src/contact/stage.ts` counts on nothing of the fire past 300 units under the mouth, and that is as true as it was (STATED).

## MEASURED for it (d)

- Frame time, the pad alone at his MacBook's size, top grade, software, middle of 7 frames, thousandths of a second. BEFORE, two loads: 4378, 4501, 4450, 4442 at 0.8 seconds (mean 4443); 4432, 4464, 4377, 4540 at 3.4 (mean 4453); at rest 4011, 4071. Shorter, two loads: 4473, 4483, 4446, 4418 (4455); 4551, 4511, 4514, 4375 (4488); at rest 4082, 4062. Long thin, one load: 4439, 4443; 4433, 4456; at rest 4099. Shorter against BEFORE: plus 0.3 and plus 0.8 percent, inside the 3.7 percent that BEFORE's own readings stand apart. No cost shown. On his machines: UNKNOWN.
- Outside the launch's seconds. At rest: 0 pixels differ from BEFORE, both shapes. At the launch's end it is not exactly 0. On the MacBook the launch is over at 4.9 seconds (`LAUNCH.end`) and that frame stands while the stream is on the stone: in the window's part 368 pixels (shorter) and 674 (long thin) differ by 1 of 255; at 5 seconds 87 and 3,573 by 1 of 255. These are from a second set of openings, one for each of the three copies, taken after the lead's ruling: in each the moment at rest was drawn last and differs by 0 of 5,957,232 pixels between all three and from the earlier clean openings, so the lettering on the table's plate is whole. The first openings gave the same four figures, and their frames at 4.9 and 5 seconds differ from the new ones by 0 pixels. The fire is over the window then and still drawn, before and new; that is its faint glow. On the two monitors the launch ends later, by the page's own sum, and that moment was not drawn: UNKNOWN; group E's proof draws it before the piece goes onto his site (the lead's ruling).
- Pixels of the frame differing from BEFORE, shorter then long thin: 0.6 s 1,861 and 2,739; 1.5 s 78,797 and 563,770; 2.5 s 38,376 and 61,186; 3.4 s 79,409 and 108,706; 3.8 s 99,101 and 129,458; 4.2 s 256,230 and 199,954; 4.5 s 146,007 and 378,163.
- Reduce motion. In the page the stream does not run, so no launch and no fire, before and new (STATED: `src/contact/stage.ts` lines 140 to 150 and `runs()` in `src/stream/stream.ts`, read). On the test page with the launch held at 3.8 seconds and reduce motion asked for, three frames over 3 seconds differ by 0 pixels on each of the three sides: the fire stands at STILL_T, 0.37, before and new.
- The stream: `git diff --stat -- src/stream` is empty in both trees. Its landing on the pad, route and cues are in files the patch does not touch (STATED).
- The kept picture `pad-still.webp`: untouched, not taken again. The page it is made from differs by 0 of 2,755,200 pixels at rest, both shapes.
- Checks, in each tree with no page drawing: `npm run typecheck` 0, `npm run test` 0 (145 lines of PASS, ALL PASS twice), `npm run build` 0.
- Moving frames at 3.8 seconds, three for each shape: a point in each; 95 rows over the tip the shorter is 55, 49, 62 wide and the long thin 30, 29, 33. Six moving frames of BEFORE were looked at and not counted (loose pieces under the end spoil the count): blunt in each.
- Memory: no new picture or buffer, none rewritten each frame (STATED, RULES 6.12). Memory held: UNKNOWN, not read with `npm run mem` on a Mac (6.11).

## How each side was made

- BEFORE: a work tree of eb1f602, `git status` empty before its build. Drawn in two loads: 0 pixels differ at 0.6, 3.8 and 4.5 seconds.
- NEW: a work tree of eb1f602 with each patch laid on; `git status` showed `fire.ts` alone before its build. The patch files are `git diff` of those trees byte for byte.
- A scratch tree with switches was used to draw the fire with its plume off (to tell fire from scene) and is in no patch. Its copy of the shorter shape differs from the patched build by 0 pixels at 3.8 seconds; with no switch it differs from BEFORE by 0.
- The pad alone on the site's own test page, top grade, the clock held so the fire is one fixed frame, the same on every side. One server, one load at a time.
- The first load of the shorter point had 66 to 88 pixels (up to 13 of 255) different in the letters on the table's plate, a typeface loading late on the test machine. A second load had none, and the sheet uses the second. The 4.9 and 5 second figures are from the new openings named above.
- How the browser was started (the switch rule): Chrome's engine with `--ignore-gpu-blocklist`, `--enable-gpu-rasterization`, `--enable-unsafe-swiftshader` and no other of mine. The test driver adds `--no-sandbox` by itself unless told not to (STATED: playwright-core's launch code); my script does not set it. No autoplay switch: no film. The pointer was parked at the window's lower right corner on every side.

## Not drawn

A phone, an iPad, Safari's engine, Firefox's engine, the middle and low grades, his monitor from his PC at Windows' Scale of 125 and 150 percent, the launch's end on his two monitors. The pad's code reads no look (STATED, from the code), so the pictures stand for both.

## Rules

RULES 3.9, 3.13: held, on no branch, shown before and new. 3.10: nothing under `src/stream` is touched. 5.37: this is the pass at the exhaust's end it orders; the rest of the exhaust is as it was. 6.11: memory UNKNOWN. 6.12: nothing new rewrites a buffer each frame.
