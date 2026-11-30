# F-149: a project's name stops growing a little sooner on a wide screen

1. Base: `build/f-project-pages` at `d0bed6c`, its tip when this was sent (`main` is at `eed799b`). The patch is `F-149-name-stops-sooner.patch`, sha256 `e56ef336ae156bd18902a437db98646c8b1682538d83e0b2e0c50e84d1c1f9a9`, 827 bytes.
2. A visitor sees: on a wide screen every project's name is a little smaller, so on Micro-Interactions Library the word Micro-Interactions stands whole and the name is two lines, not three.
3. File touched: `src/components/ProjectView.module.css`, one rule: `.title` gets `font-size: min(var(--step-4), 3.15rem)`. It is for every visitor of a project page, with no switch: these pages read no look switch (STATED, from the code; MEASURED: with `?look=d&sky=deep`, 0 pixels differ). The plan's line for 149 as I hold it does not say so.
4. Exit codes: `npm run typecheck` 0, `npm test` 0, `npm run build` 0 (MEASURED).
5. The stream: `git diff --stat` names that one file, nothing under `src/stream` or `src/whole` (MEASURED). The piece moves, sizes and adds nothing on the home page, so the stream's route was not read: the rule's class is on 0 elements of the home page and 0 of All Work as sent, before and new (MEASURED). BEFORE laid over NEW at his MacBook's screen: All Work, 0 of 7,720,704 pixels differ. The home page's pair shows nothing in the lowest 569 of its 2,234 rows, the lower part of the hero's world: the test machine does not draw that world the same twice. BEFORE against BEFORE taken again, 1,495 of 7,720,704 pixels differ; BEFORE against NEW, 1,453; both are thin lines along the world's edges (MEASURED; the lines by my look at the marked still). Above those rows, 0 differ in both (MEASURED).
6. Rulings touched (RULES.md): 5.46, kept: on all 14 case studies the summary's top is level with the viewer's top and the figures' foot with the links' foot, 0 and 0, before and new (MEASURED, 112 reads in Chrome's engine, 28 each in Safari's engine and Firefox's engine); its "No empty room under the viewer": on four case studies that room is smaller by 2.4 to 14.6 at the sizes counted, and on none is it larger (d below). 5.53 (the case study's layout at each width). 6.3 to 6.7 (how and on what a group is proved, his screens, what is UNKNOWN).
7. For group F's merge question: "Your list said every project's name would be about 4% smaller at most. As built it is 4.0% smaller on your MacBook's screen, 7.0% to 7.4% on your monitor from your Mac, at 1440p, and at the sizes of your monitor from your PC, at 4K, and 5.4% on your iPad held sideways, as recorded (MEASURED). Two other names change their lines with it: Desktop PC Builder goes from two lines to one on your MacBook's screen, with 9 to spare, on your monitor from your Mac, at 1440p, at the sizes of your monitor from your PC, at 4K, and on your iPad held sideways, as recorded; Modern Softworks goes from two lines to one on each of those but your MacBook's screen, where it is one line before and new (MEASURED). That is more than you were told, so it is yours to refuse."
8. The other way (every name held to 4% smaller at most), counted and not built: the word stands whole at every size in Chrome's engine, Safari's engine and Firefox's engine, with 2.43 to 2.45 page units to spare on his monitor from his Mac, at 1440p, 2.33 to 4.30 at his PC's sizes and 20.17 on his MacBook's screen; where Chrome's engine sets letters on whole pixels, as little as 0.64 (MEASURED, table below). As built leaves 24.77 on his monitor and 21.09 to 32.11 at his PC's sizes.
9. Not mended, and nothing built for them here: a window 1100 to 1150 wide; a window 960 to 1100 wide and no taller than 820; a word with no hyphen that is too long for its column. In each the name does the same before and new (MEASURED, f and the last part below).
10. UNKNOWN: his own MacBook, monitor, PC and iPad, and a real phone (he looks). His PC's Scale and browser (Settings, then System, then Display on the PC says the Scale). Whether a browser of his draws the word wider than the test engines do (he looks at Micro-Interactions Library on each screen).

sheet_checker: PASS: F-149-name-stops-sooner.jpg, 1472 by 11036, 3,746,220 bytes, sha256 9d6ca3cc742ad5f89053507ba8ac63362918642aa297d12615f54a0d724a1781, checked against the rules for the stills (MEASURED, by me: sha256, width, weight, ground 12, 8, 5, warm type, running words at 24 rows, the only pixels at 249 or over are your site's own white in the names inside the pictures, the pictures unchanged against b5854627 by block match, all seven mends read at their places, Fable's head sentence with the figures, "as recorded" and the two names, the pixel for pixel pair of the name, the foot with the proof sentence by name; STATED, mine: your two sentences stand, "This piece is one of the group for the project pages and All Work." and part 5's "STATED, from your rules ... it was not counted for this sheet"). This replaces b5854627 and 06c81bf7.

## The figures

Widths and heights are in page units (CSS px). MEASURED means counted in a test browser on the test copy: `d0bed6c` for BEFORE and `d0bed6c` with the patch for NEW, each built with `npm run build` and served with `next start`. Chrome's engine was run with fractional letters unless a line says whole pixels. The test machine draws in software and is not his Mac.

### b. The word Micro-Interactions against its column, each screen (Chrome's engine; MEASURED)

| Screen | Drawn | Name before | Name new | Smaller | Word, before to new | Column | Before | New | Lines | New, whole pixels |
|---|---|---|---|---|---|---|---|---|---|---|
| His MacBook's screen | 1728 by 1117 at 2 | 57.23 | 54.94 | 4.01% | 516.9 to 496.2 | 516.5 | 100.08% | 96.06% | 3 to 2 | 96.51% |
| His monitor from his Mac, at 1440p | 2560 by 1440 at 2 | 73.44 | 68.04 | 7.35% | 663.4 to 614.6 | 639.4 | 103.77% | 96.13% | 3 to 2 | 95.88% |
| His monitor from his PC, at 4K, Scale 100 | 3840 by 2160 at 1 | 95.20 | 88.20 | 7.35% | 859.9 to 796.7 | 828.8 | 103.76% | 96.13% | 3 to 2 | 96.47% |
| The same, Scale 125 | 3072 by 1728 at 1.25 | 82.14 | 76.10 | 7.35% | 741.9 to 687.4 | 715.1 | 103.74% | 96.13% | 3 to 2 | 96.52% |
| The same, Scale 150 | 2560 by 1440 at 1.5 | 73.44 | 68.04 | 7.35% | 663.4 to 614.6 | 639.4 | 103.77% | 96.13% | 3 to 2 | 95.88% |
| The same, Scale 175 | 2194 by 1234 at 1.75 | 67.22 | 62.28 | 7.35% | 607.1 to 562.5 | 585.2 | 103.75% | 96.13% | 3 to 2 | 96.07% |
| The same, Scale 200 | 1920 by 1080 at 2 | 62.32 | 57.96 | 7.00% | 562.9 to 523.5 | 544.6 | 103.36% | 96.13% | 3 to 2 | 96.08% |
| 1440 by 900 | 1440 by 900 at 2 | 49.60 | 49.60 | 0.00% | 448.0 to 448.0 | 476.2 | 94.09% | 94.09% | 2 to 2 | 93.94% |
| His iPad held sideways, as its Safari was recorded (Safari's engine) | 1812 by 1259 at 2 | 59.46 | 56.26 | 5.38% | 537.1 to 508.2 | 528.7 | 101.60% | 96.13% | 3 to 2 | not run |
| His iPad upright, as recorded (Safari's engine) | 1488 by 2141 at 2 | 50.87 | 50.87 | 0.00% | 459.5 to 459.5 | 482.9 | 95.15% | 95.15% | 2 to 2 | not run |

New, the word is at 96.52% of its column or less in every cell, whole pixels included (the aim was 97% or less). The rule begins to bite at a window 1516 wide (MEASURED: no change at 1500, 1512 and 1514, smaller at 1516 and 1536). His PC's Scale is UNKNOWN, so each Scale is given.

### c. The same in Safari's engine and Firefox's engine (MEASURED)

| Screen | Engine | Before | New | Lines |
|---|---|---|---|---|
| His MacBook's screen | Safari's | 100.08% | 96.06% | 3 to 2 |
| His MacBook's screen | Firefox's | 100.15% | 96.09% | 3 to 2 |
| His monitor from his Mac, at 1440p | Safari's | 103.77% | 96.13% | 3 to 2 |
| His monitor from his Mac, at 1440p | Firefox's | 103.78% | 96.14% | 3 to 2 |

All 16 project pages stand in the same lines in the three engines at both screens, before and new (MEASURED). Firefox on a real Mac and Safari on a device are UNKNOWN (RULES 6.7).

### d. Every project's page (Chrome's engine; MEASURED)

The name's size is the same on every page: 57.23 before and 54.94 new on his MacBook's screen, 73.44 and 68.04 on his monitor from his Mac, at 1440p. Block is the height of the block at the page's top: the small line, the name and the line under it.

| Page | MacBook: lines | MacBook: block | 1440p: lines | 1440p: block | What stands under the name |
|---|---|---|---|---|---|
| Cyberpunk Car Showcase | 2 to 2 | 228.4 to 223.6 | 2 to 2 | 290.7 to 279.4 | higher by 4.8 and 11.2 |
| Kestrel | 1 to 1 | 168.9 to 166.5 | 1 to 1 | 214.3 to 208.7 | higher by 2.4 and 5.6 |
| Sunflower | 1 to 1 | 168.9 to 166.5 | 1 to 1 | 214.3 to 208.7 | the figures take the room |
| Halation v2 | 1 to 1 | 168.9 to 166.5 | 1 to 1 | 214.3 to 208.7 | higher by 2.4 and 5.6 |
| Halation | 1 to 1 | 168.9 to 166.5 | 1 to 1 | 214.3 to 208.7 | higher by 2.4 and 5.6 |
| Desktop PC Builder (lines change) | 2 to 1 | 228.4 to 166.5 | 2 to 1 | 290.7 to 208.7 | the figures take the room |
| Proactive UI for AI Glasses | 2 to 2 | 228.4 to 223.6 | 2 to 2 | 290.7 to 279.4 | the figures take the room |
| Ask the Claude Docs | 2 to 2 | 198.1 to 193.4 | 2 to 2 | 251.9 to 240.7 | the figures take the room |
| Design System Extractor | 2 to 2 | 228.4 to 223.6 | 2 to 2 | 290.7 to 279.4 | the figures take the room |
| Generative UI for GitHub | 2 to 2 | 228.4 to 223.6 | 2 to 2 | 290.7 to 279.4 | the figures take the room |
| Modern Softworks (lines change) | 1 to 1 | 168.9 to 166.5 | 2 to 1 | 290.7 to 208.7 | the figures take the room |
| Hero Animation Builder | 2 to 2 | 198.1 to 193.4 | 2 to 2 | 251.9 to 240.7 | the figures take the room |
| Meridian | 1 to 1 | 138.6 to 136.2 | 1 to 1 | 175.5 to 169.9 | the figures take the room |
| Micro-Interactions Library (lines change) | 3 to 2 | 287.9 to 223.6 | 3 to 2 | 367.0 to 279.4 | the figures take the room |
| Photo set · stand in 01 | 1 to 1 | 234.9 to 232.5 | 1 to 1 | 284.3 to 278.7 | higher by 2.4 and 5.6 |
| 3D piece · stand in 01 | 1 to 1 | 234.9 to 232.5 | 1 to 1 | 284.3 to 278.7 | higher by 2.4 and 5.6 |

- At his PC's sizes (Scale 100 to 200) the same three names change their lines and no other. At 1440 by 900 nothing changes on any page.
- Desktop PC Builder's one line fills 98.2% of its column on his MacBook's screen (9.1 to spare) and 98.3% on his monitor (10.8). Modern Softworks' one line fills 94.7% on his monitor (33.8). With letters on whole pixels both still stand in one line wherever they do here; Desktop PC Builder then has 6.4 to spare at the least.
- On ten case studies the figures under the name take the room the block gives up and nothing under them moves (Micro-Interactions Library: three rows, each 21.4 taller on his MacBook's screen and 29.2 on his monitor). On the five pairs the sheet shows, 0 pixels differ outside the right column and the name's own shadow: with that shadow switched off on both sides by the test browser, 0 pixels differ outside the right column on each of the five (the iPad's pair with the low grade forced on both sides, see Grades below).
- On four case studies the right column sets the height of the first screen, so there the first screen is shorter by as much as the block and all under it stands that much higher: Cyberpunk Car Showcase 4.8 on his MacBook's screen and 11.2 on his monitor; Kestrel, Halation v2 and Halation 2.4 and 5.6. The two stand in pages have no figures: the big frame and all under it stand 2.4 and 5.6 higher.
- At his PC's sizes the same six pages: Cyberpunk Car Showcase 9.1 to 14.6 higher, the other five 4.5 to 7.3. At his PC's Scale 125 only (drawn 3072 by 1728), Micro-Interactions Library too: the links under the frame and all under them stand 1.4 higher new, the room between the caption and the links going from 25.5 to 24.2 (Desktop PC Builder the same by 0.02). At every other size counted the first screen of those ten keeps its height.
- On his iPad held sideways, as recorded (Safari's engine), the same six pages and no other: Cyberpunk Car Showcase 6.7 higher, Kestrel, Halation v2, Halation and the two stand in pages 3.3.
- On those four the empty room between the viewer's caption and the links, which pick 7's record names as its cost, is smaller by the same: Cyberpunk Car Showcase 100.2 to 95.4 on his MacBook's screen and 130.7 to 119.5 on his monitor; the other three 40.6 to 38.2 and 54.3 to 48.7. On all 14 case studies the frame and its caption are where they were, at both of those screens, at his PC's five sizes and on his iPad held sideways as recorded (MEASURED with the wall off, `?room=none`, which lays the page out the same: 4,608 reads both ways, none apart).

### e. Hand held (MEASURED in a test browser set to these sizes, not on a real phone or iPad)

- A phone upright (390 by 844 at 3), an iPad upright (820 by 1180 at 2) and held sideways (1180 by 820 at 2): BEFORE laid over NEW over the page's top on Micro-Interactions Library, Desktop PC Builder and a photo page. 9 pairs, 0 pixels differ. All 16 pages measure the same there before and new (48 pairs of reads).
- His iPad's Safari (STATED, from RULES 6.6: about 1488 wide upright and 1812 sideways, worked out on Nov 17 from two of his iPad's screenshots; no tool has read his iPad). Drawn here in Safari's engine 1488 by 2141 and 1812 by 1259, the heights set to the shape of 820 by 1180 (STATED). Upright, 0 pixels differ. Held sideways it lays the page out wide, so the mend reaches it: the name is 5.4% smaller, the word goes from 101.6% to 96.1% of its column and the name from three lines to two (Safari's engine). Desktop PC Builder and Modern Softworks go from two lines to one there too, with 9.0 and 27.9 to spare, and no other name changes its lines.

### f. A longer word than this one (MEASURED with six longer names put into the page by the test browser, at seven sizes)

- A longer word with a hyphen (Micro-Interactionss, Micro-Interactivities) falls back to the break at its hyphen, before and new. Every name tried stands in the same lines before and new.
- A word of 20 letters with no hyphen (Internationalization) runs 18.2 past its column before on his MacBook's screen and 46.8 on his monitor; new it fits on both.
- A word of 25 letters with no hyphen (Hyperinternationalization) cannot break, so it runs past its column before and new: 184.0 before and 155.9 new on his MacBook's screen. New is never further than before at any size tried. Before, it reaches 0.1 past the screen's edge there; new it ends 28.0 inside.
- Where the rule does not bite the same word runs off the screen before and new alike: by 35.0 at 1440 by 900, 4.0 on a phone and 78.5 on an iPad held sideways. The page never grows wider than the window (MEASURED in all 84 reads): the letters past the edge are cut off. That fault is not this piece's and is not mended here. `overflow-wrap: break-word` on the name breaks such a word to fit (MEASURED in a trial, not in the patch).

### The other way: every name held to 4% smaller at most (counted, not built; MEASURED)

The rule `max(calc(var(--step-4) * 0.96), min(var(--step-4), 3.15rem))` was put into BEFORE by the test browser. Page units to spare for Micro-Interactions in its column. The name stands in two lines in every cell.

| Screen | Chrome's engine | Safari's engine | Firefox's engine | Chrome's engine, letters on whole pixels | As built, Chrome's engine |
|---|---|---|---|---|---|
| His MacBook's screen | 20.17 | 20.17 | 20.17 | 18.03 | 20.33 |
| His monitor from his Mac, at 1440p | 2.45 | 2.45 | 2.43 | 2.11 | 24.77 |
| His monitor from his PC, at 4K, Scale 100 | 3.31 | 3.17 | 2.93 | 2.59 | 32.11 |
| The same, Scale 125 | 2.88 | 2.88 | 2.68 | 0.91 | 27.70 |
| The same, Scale 150 | 2.45 | 2.45 | 2.43 | 2.11 | 24.77 |
| The same, Scale 175 | 2.36 | 2.36 | 2.33 | 0.64 | 22.67 |
| The same, Scale 200 | 4.30 | 4.30 | 4.25 | 3.70 | 21.09 |
| 1440 by 900 | 28.14 | 28.14 | 28.13 | 28.88 | 28.14 |

- On his monitor the word would take 99.62% of its column, against the aim of 97% or less. The other way meets that aim on his MacBook's screen (96.09%) and misses it on his monitor, at every one of his PC's sizes (99.21 to 99.65%) and on his iPad held sideways (97.54%, 13.00 to spare, Safari's engine).
- Lines the other way: Micro-Interactions Library three to two at every size. Desktop PC Builder two to one on his MacBook's screen only; it stays two on his monitor and at his PC's sizes. Modern Softworks two to one on his monitor and at his PC's sizes.

### Counted, not pictured (MEASURED)

- Grades: with the page forced to the top, the middle and the low grade, and to the still setting below the low grade that a visitor who asks for reduced motion is given, the names of Micro-Interactions Library, Desktop PC Builder and Modern Softworks measure the same as with no grade forced, before and new, at his MacBook's screen and his monitor from his Mac, at 1440p (48 reads). No style names the grade (STATED, from the code). The sheet's stills are at the low grade, which the test machine chose for itself.
- In Safari's engine at his iPad's sideways size the test machine sits at the border of two grades: it chose the low grade for the sheet's pair and the middle grade on 5 later tries of BEFORE. So the pair with the name's shadow off was shot with the low grade forced on both sides. At this page's top the two grades draw the same: middle against low, 0 of 9,125,232 pixels differ on each of the 5 tries, and the low grade chosen against the low grade forced, 0.
- The new look: Micro-Interactions Library with `?look=d&sky=deep` against the same page with no switch, at his MacBook's screen and the low grade: 0 of 7,720,704 pixels differ before, 0 new.
- Words: all 16 project pages, All Work and the home page send the same text letter for letter, before and new.
- The style sheet the rule is in is one the home page and All Work link too. Before and new it differs in one place: `var(--step-4)` becomes `min(var(--step-4), 3.15rem)`.

Nothing was pushed, committed, merged or published.
