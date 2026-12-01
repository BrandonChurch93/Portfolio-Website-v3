# F-150: the dark line and both shadows round a frame take the frame's own corner

1. Base: `8f25ba6`, as ordered. It holds his site as at `eed799b`, with 12 SOFTWARE cards; `main` is `bb1e645`, with 14. The group's tip is `build/f-project-pages` at `d709b08`. The patch is `F-150-frame-own-corner.patch`, sha256 `ef02a4e1188fb465997ab9cd915a68730ba1ac07efb0d60f732a57b6867c159e`, 7,274 bytes. On the tip it lies clean and, cut again there, is the same byte for byte; three pairs drawn there give the counts they give on `8f25ba6` (MEASURED, the last part below).
2. A visitor sees: on a project's page the dark line where a frame meets the wall, and both of the frame's shadows, turn where the frame's own round corner turns (50.3 on the big frame at his MacBook's screen, where every frame was given 14), so the shadow no longer shows a square corner beside the frame's round one. It is small: on the photo page 65,977 of 7,720,704 pixels differ, by 29 of 255 at most (MEASURED), and at several corners I cannot see a change at reading size (STATED, by eye; the sheet says which).
3. This is more than the plan's line for 150 says ("The dark line takes each frame's own corner"): both shadows take the corner too. That is Fable's ruling of 3:34 PM MT Nov 29, not his, and his to refuse. Why: the fault his list names is the shadow's square corner, and with the dark line alone the shadows keep it (MEASURED in a trial, not built: with the line alone the upper right, lower left and lower right corners still differ from NEW by up to 5, 12 and 2 of 255 at his MacBook's screen and by up to 12, 29 and 6 at 4K, the upper left by 2 and 1; the trial with all three draws what the patch draws, 0 pixels apart). It reaches every visitor of a project's page once group F is merged, with or without the link for the new look (MEASURED: with `?look=d&sky=deep` the photo page differs from itself without it by 0 pixels, before and new); the plan's line does not say so.
4. Files touched, three, all under `src/atmosphere`: `atmosphere.ts`, `shaders.ts`, `useRoom.ts`; 22 lines in, 9 out. No stylesheet, no word of the page. A frame is known by the two marks `Framed.tsx` already puts on it, and its corner is worked out from `src/metal/mask` (19.5 in a width of 460); everything else on a wall keeps 14. By project_pages_reviewer's mail, number 100 edits `Framed.module.css`, `Framed.tsx` and `Viewer.tsx`: this patch touches none of them, and leans on the two marks `Framed.tsx` puts on a frame (`data-stands`, `data-plate-area`); if 100 takes either off a frame, the wall no longer gives that frame its own corner. By the same mail, number 204, if it is in the wall, is line 34 of `atmosphere.ts` alone: that is a context line of this patch's first hunk, so whichever of the two lands second is cut again.
5. Exit codes: `npm run typecheck` 0, `npm test` 0, `npm run build` 0, on `8f25ba6` with the patch in a fresh tree, and again on the tip `d709b08` with the patch (MEASURED). `git status` read empty in each of those trees before the patch went on, and on the tip before the build that stands as its BEFORE. The sheet's own BEFORE tree read empty after its build and reads empty now, and no file under its `src` is newer than that build; I did not read it before that build. The sheet's NEW tree holds the patch and nothing else: its `git diff --binary` is the patch byte for byte, and no file under its `src` is newer than its build (MEASURED, read again as this was written).
6. The stream: `git diff --stat` names the three files and nothing under `src/stream` or `src/whole` (MEASURED). The piece moves, sizes and adds nothing on the home page: the home page has no wall, and of the 79 files of code it fetches none holds the wall's drawing code, before or new (MEASURED). I read the stream all the same, at 1728 by 1117 at 2, in the page, through `window.__site.call` with `streamRoute`, `streamHits`, `streamCues` and `streamState`: the route (two sides of 2,771 and 1,115 points at a step of 4.0875), all 19 landings (`streamHits`; the state's own count of landings is 19), the 13 cues and the state are the same before and new (MEASURED).
7. The home page's count cannot be a bare 0: the test machine does not draw the hero's world the same twice. At his MacBook's screen, BEFORE against BEFORE taken again: 1,185, 1,499 and 1,425 of 7,720,704 pixels differ. BEFORE against NEW: 1,436 and 1,599. All lie in the lowest 246 of the screen's 2,234 rows, on the world's edges, and 0 above them, but for 31 pixels of the first NEW still: one patch of 12 by 4 on the tall tower, darker by 1 or 2 of 255, which the second NEW still and the four BEFORE stills do not have (MEASURED). Floors: the last part below.
8. Rulings touched (RULES.md). 5.43, the quiet wall is the ground of a project's page: its line and shadows change at the frames' corners, so by 2.7 he is shown the sheet before the merge is asked and the question names 5.43. 5.46, pictures in a card's frame that answer the pointer as a card does: kept, the frame itself is not touched. 5.42, All Work: 0 pixels differ. 2.8 with 2.16 and 6.2: the shadows are more than his list's line (line 3). 2.5, every visitor's first screen (line 7). 2.13. 6.3 to 6.7, the proof and what is UNKNOWN. 6.12: no buffer is rewritten; the wall is sent 83 numbers each time it draws where it was sent 72, in one draw by one piece of drawing code, before and new (MEASURED).
9. Number 270, new and not yet on his list, found on the way and not built: an awake frame is drawn past its box on its sides away from the pointer and covers its own dark line there, before and new. By count 150 makes it a little worse at the corners (MEASURED: at the place that shows it worst, 1,615 of the 7,408 pixels of the wall that touch the frame have no line where BEFORE has 1,483); by eye I cannot tell the two apart there, but at one corner 3 times larger (STATED). Its still and its ten lines come with this package: `F-150-number-270.jpg`, `F-150-number-270.md`.
10. UNKNOWN: his own MacBook, monitor and PC, a real phone and a real iPad (he looks). His PC's Scale, browser and grade (Settings, then System, then Display on the PC says the Scale); the sheet draws Scale 100 only. What makes the patch of 12 by 4 on the home page's tower come, and whether BEFORE can draw it (NEW taken ten times and BEFORE ten times, counting how often it comes). Why BEFORE's second opening of the 3D page at 4K moved 2 pixels on a copper bead (the same copy opened ten times would say how often).

sheet_checker: PASS: F-150-frame-own-corner.jpg, 1472 by 23570, 3,991,920 bytes, sha256 b80ad94e4bf9790bb43305f3e6b0160bfac230e9412b6caefe02f7173cbc16a5, checked against the rules for the stills (MEASURED, by me: size, weight, ground 12, 8, 5, warm type, running words 22 rows and over, the words file compared line by line with the last one and the eight mends and the lead's rulings in, head and foot read on the sheet with nothing cut off, pictures the same as a317caac at the five places I laid one over the other; STATED on your word: the counts, the 46 pairs of openings, the 12 pieces of Before, that all 127 pictures are unchanged). This replaces a317caac.

sheet_checker: PASS: F-150-number-270.jpg, 1472 by 4320, 1,992,596 bytes, sha256 c82c8ef82cbeeb0e0437fd2a047fe7551c06b7899e463e91b57fd430b6796da5, checked against the rules for the stills (MEASURED, by me: size, weight, ground 12, 8, 5, warm type, the words file compared line by line with the last one and the three mends in and nothing else changed, rows 860 to 4100 of the last sheet the same pixels 40 rows lower with 0 differing, head and foot read on the sheet with nothing cut off; STATED on your word: the counts, the 12 pieces of Before, that the sizes are in page units). This replaces 9e6e07ec.

## The figures

MEASURED means counted in a test browser on two test copies, each built with `npm run build` and served with `next start`: `8f25ba6` for BEFORE and `8f25ba6` with the patch for NEW. Chrome's engine, drawing through SwiftShader on a test machine with no graphics card, not his Mac and not his PC. Every pair is at the low grade, which the test machine chose for itself, but the three of the grades' line in part b; each with the clock held at 20 seconds and the pointer in the same state on both sides. Sizes are in page units: one is two pixels of his MacBook's screen and one pixel of his monitor at 4K, Scale 100. Counts are of the screen's own pixels.

### b. Each corner, BEFORE against NEW (pixels that differ, and by how much of 255 at most)

| Page and screen | Whole screen | Upper left | Upper right | Lower left | Lower right |
|---|---|---|---|---|---|
| Photo page, his MacBook's screen | 65,977 of 7,720,704, by 29 | 12,648, by 29 | 20,885, by 8 | 20,546, by 14 | 11,898, by 4 |
| Photo page, his monitor from his PC, at 4K, Scale 100 | 31,082 of 8,294,400, by 30 | 4,463, by 28 | 8,509, by 14 | 8,354, by 30 | 9,756, by 6 |
| 3D page, his MacBook's screen | 65,977, by 29 | the photo page's | the photo page's | the photo page's | the photo page's |
| 3D page, at 4K, Scale 100 | 31,082, by 30 | the photo page's | the photo page's | the photo page's | the photo page's |
| Kestrel's viewer frame, his MacBook's screen | 51,484 of 7,720,704, by 14 | 4,956, by 14 | 16,217, by 9 | 12,844, by 13 | 17,467, by 6 |
| Kestrel's viewer frame, at 4K, Scale 100 | 19,468 of 8,294,400, by 23 | 1,729, by 23 | 5,338, by 18 | 4,584, by 23 | 7,817, by 10 |

- The corner the wall is sent, before 14 everywhere: the big frame 50.3 at his MacBook's screen and 80.7 at 4K; Kestrel's viewer frame 28.3 and 45.3; the way on's two frames 17.6 at his MacBook's screen.
- The way on's two frames at the photo page's foot, his MacBook's screen: 23,142 pixels differ, by 3 at most.
- A phone (390 by 844 at 3) and an iPad upright (820 by 1180 at 2), in a test browser set to those sizes, the page's top: the photo page 11,031 of 2,962,440, by 2, and 26,305 of 3,870,400, by 14; Kestrel 4,396, by 1, and 21,502, by 12.
- The grades: the photo page's pair at the middle grade, the top grade and the still setting differs by the same 65,977 pixels, by 29.

### c. Nothing else moves

- All Work, his MacBook's screen: 0 of 7,720,704 pixels differ at its top and 0 scrolled 2000 down. Its cards and bar are sent 14, before and new. The copy has 12 SOFTWARE cards (the count is of `8f25ba6`, not of `main`); on the tip, with 14, the pair is 0 too.
- Kestrel's page scrolled 1200 down, away from its frames' corners: 0 of 7,720,704.
- The home page: line 7. Any two of the four BEFORE stills differ by 1,185 to 1,540 pixels, all in the lowest 246 rows. The patch of 12 by 4 on the tower is also in 149's NEW still of the home page (34 pixels, darker by 1 or 2) and in neither of 149's two BEFORE stills (MEASURED, 149's own stills laid over again here): it has come in 2 of 3 NEW stills and in 0 of 6 BEFORE stills, of two pieces that share no file. What makes it come stays UNKNOWN (line 10).
- Words: all 16 pages this copy builds under `/work` (12 of Software, 2 of Games, the photo page and the 3D page that stand in), All Work and the home page read the same letter for letter, before and new.

### d. The cost, before and new

| Each time the wall draws | Before | New |
|---|---|---|
| Draws | 1 | 1 |
| Pieces of drawing code | 1 | 1 |
| Numbers the wall is sent | 72 | 83 |
| Buffers and textures written | 0 | 0 |

- Counted over three drawings with the clock held, on eight pages; the same on each. The 11 more numbers are the corners: one for each of the 12 places the wall keeps, where one number served them all.
- The code a page fetches, as the files lie on the server: a project page 948,832 bytes before and 949,243 new; All Work 285 more; the home page 126 more, in one file of All Work's own that the home page fetches ahead of a visit there. All the site's files: 237 before and new, 570 bytes more.

### e. The pointer near a corner and away

- With the frame at rest, the light away or near, all 7,164 pixels of the wall that touch the big frame are at the line's full depth, before and new, and at 4K all 5,748: no gap and no bright sliver. That depth ran up to 17.7 out from the frame at a corner before; new 2.9, against 2.5 along the straight sides.
- The pair with the light near the upper left corner: that corner differs by 25,800 pixels, by 39 at most; with the pointer on the frame, 25,813, by 36.

### Two openings of one copy

46 pairs of openings were counted; 45 differ by 0 pixels. The one: BEFORE's 3D page at 4K, 2 of 8,294,400 pixels, by 7 of 255, on a copper bead about 500 below the frame. Against its second opening the pair is 31,084 where the first gives 31,082; the sheet counts the first. The home page is apart (line 7).

### The tip, the floors

- On `d709b08` (MEASURED): `git status` empty before the build of BEFORE; `git apply --check` 0; the patch cut again there, sha256 `ef02a4e1188fb465997ab9cd915a68730ba1ac07efb0d60f732a57b6867c159e`, 7,274 bytes; typecheck 0, test 0, build 0. At his MacBook's screen the photo page's pair is 65,977 by 29, Kestrel's 51,484 by 14, corner for corner as on `8f25ba6`, and All Work's 0. Earlier, on `58e3869`, the same.
- Between `8f25ba6` and `d709b08` no file under `src/atmosphere`, `src/metal`, `src/stream` or `src/whole` differs (MEASURED, `git diff --stat`). The sheet's pair is drawn on `8f25ba6`, so it is BEFORE and NEW and not his site today; its head says so.
- Floors. 268's, by Fable's mail of 9:02 PM MT Nov 29: through SwiftShader, 1,475 to 1,638 pixels at the low grade in level lines round the trees. The home page's stills here came through SwiftShader at the low grade with nothing pressed; their restless pixels, 1,185 to 1,648 between any two stills, are short level runs among the trees, along the rim of the ground and on the dunes (STATED, by my look at a marked still). Whether that is 268's floor is UNKNOWN: my counts run from under its range to over it, and I did not count the trees apart. The project page floor of the same mail (Kestrel's last screen at 820 by 1180 at 2) is not met here: the iPad's pairs are of the pages' tops, and two openings of each differ by 0. Main's own floors (41, 14 and 10) and 122's, which is not on this base, I name and say no more of: I do not hold those mails' words.

Nothing was pushed, committed, merged or published.
