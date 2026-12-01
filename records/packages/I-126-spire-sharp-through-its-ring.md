# Trial 126: note for Fable (the cut on a12541a)

The spire sharp where its ring crosses it. A trial for his word, not for the branch.
From work_fittings_builder, Nov 30, 20:06 UTC. It takes the place of my note of 11:32 UTC, which went with the first sheet.
One part was added Dec 1, 01:46 UTC (6:46 PM MT Nov 30) and mended Dec 1, 02:09 and 02:13 UTC (7:09 and 7:13 PM MT Nov 30): "On release 3, the new look with the deep sky". Every other line stands as it was.
A second part was added Dec 1, 03:29 UTC (8:29 PM MT Nov 30): "Out of release 3, Dec 1: what Still 277 waits on". Still 277 is out of release 3 and waits whole; read that part first. Five lines outside it were mended to say so: three under "Not done, and UNKNOWN", one under "If he says yes" and one under "Not done".

## What is sent
- The sheet: `I-126-trial-spire-sharp-through-its-ring-corrected.png`, 1472 by 11,074, 994,772 bytes (MEASURED).
  sha256 60f55eb2aa6f3852ff78abb4ca7dc48a86d3d2c3cb397393b72552cfc8cdbe8d. Passed by sheet_checker at that sha256. It took the place of the first sheet of Still 277.
- The patch: `trial-126-on-a12541a.patch`, 6,330 bytes, 97 lines, 3 files, 37 lines in, 1 out (MEASURED).
  sha256 eebbbdf17d26c15e12cd21673693e041de1ef51f342e3b3c7f6ab9eacf6e9db9.
- Files: `src/pieces/world/index.ts`, `src/pieces/world/sharp.ts`, `src/pieces/world/parts/spire/materials.ts`. Nothing under src/stream (MEASURED).

## The tip, and sharp.ts
- Cut again on a12541a, the tip of group I's branch when the order came (16:33 UTC). git status read empty in that tree before a12541a's own build, and again before the trial was laid (MEASURED).
- It is the first patch but for one place, `holes` in sharp.ts: 82's lines stand whole there and the trial's one line comes last. Every other line is the first patch's (MEASURED, the two lined up).
- On a12541a with the patch: typecheck 0, test 0 (157 pass, 0 fail), build 0 (MEASURED).
- It lies clean after A's third cut (cc91f416) and 83's mend (058ebcab) and shares no file with either (Fable's measure, his mail of 18:15 UTC, not mine).
- The sheet's two sides are 737f923 and 737f923 with the trial. Its pictures with the light on the notch and its rows at Windows' Scales are the trial laid on 92395ae. The trial on a12541a against a12541a itself draws the sheet's figures: see "The sheet's loads again on a12541a".

## The cause, proved on my page first
All MEASURED on the first cut, his MacBook's size at 2, Chrome's engine, a test machine with no graphics card, not his Mac.
- With the ring on the list `over` the map keeps live 8,032 canvas pixels more than with it off, at the middle grade, and 4,352 at the low: the ring's own hull, in one piece. Kept only with it off: 0.
- How it gets there (STATED, from the code, as the court wrote): that list is drawn alone at a quarter of the canvas's density, and the spread keeps live every canvas pixel within 2 of any cover.
- With the ring taken off that list in the page and nothing else changed, the kept picture fills both bands, and no other pixel of it changes.
- The trial's kept picture against that one: 0 pixels differ, at both grades and in both looks.
- The two bands: 2,269 pixels at the middle grade (957 upper, 1,312 lower), 2,812 at the low (1,182 and 1,630). The same in both looks. The same counts, rows and columns on a12541a (MEASURED, today's look).

## The change, against the court's words
- It is the court's change as written, in its three parts. Nothing of what it does differs.
- Lines: mine is 37 in and 1 out, 12 of the 37 comment (MEASURED). The court's record says 38 added and 2 changed. Which lines differ is UNKNOWN: its file is on the machine that does not answer.
- Each part is needed (MEASURED on the first cut, with one part taken off in the page, not built):
  - Without part 3: 379 window pixels differ from the trial at the middle grade and 531 at the low, nearly all brighter.
  - Without part 2: 392 and 699, and the canvas draws nothing at 21 and 25 pixels where the trial draws.
- Nothing in it is timed (STATED, from the code).

## Its three UNKNOWNs, and the fringe
1. The ring's edge over the live gold trim (its sum: up to about 25 levels darker on a line one pixel wide).
   - MEASURED: 22 canvas pixels differ at the middle grade (23 in the new look). 8 by more than 8 levels: 5 darker, 3 brighter. None by more than 24, the most 23. At the low grade 0.
2. The notch where the far half passes behind the spire's edge (its words: two places).
   - One place shows (STATED, by my eye): the right edge. A row is counted where its darkest pixel at the edge reads more than 3 levels of 255 darker than what lies on each side. Before has none there. All MEASURED, today's look:
   - His MacBook's size, the light well above the spire: 6 pixels at the middle grade (4, a gap of two rows, then 2 more) by 4 to 11 levels; 6 tall at the low grade by 4 to 27.
   - His MacBook's size, the light on the notch, its worst there: 8 tall at both grades, by 7 to 36 at the middle grade and 5 to 29 at the low, two wide in 2 of the 8 rows. Looked for with the light at 27 places at each grade: none deeper, none taller.
   - His monitor from his PC, at 4K, the low grade, Chrome's engine started at the Scale itself: at 125 percent 5 tall by 4 to 40 with the light well above, and 6 tall by 20 to 55, two wide in 3 of the 6 rows, with the light on it: the deepest counted. At 150 percent none, and 1 pixel by 9. At a window size not drawn it is UNKNOWN: drawing it would say.
   - With the page's clock it does not move: the same pixels by the same levels at five stops of the clock.
   - Firefox's engine, a test browser: the same column; 5 of the same 6 pixels at the middle grade by 5 to 11, the same 6 at the low by 6 to 28; with the light on it, middle grade, 8 tall by 6 to 34.
   - At the left edge the count reads 4 to 13 levels on 3 pixels at the middle grade, where Before reads 0 to 7, and 9 on 1 pixel at the low, where Before reads 6. No notch shows there (STATED, by my eye, at 12 times). Those pixels read as the top grade reads them: 40, 42, 45 against 40, 40, 44.
   - At the top grade no picture is kept and the two sides are one picture. One pixel in those 8 rows reads 51 levels darker than each side there, before and trial alike.
   - Where the near half crosses in front, the count finds three single pixels at the middle grade and four at the low. None shows as a notch (STATED, by my eye, at 18 times). The deepest, 25 at the middle grade and 38 at the low, is the spire's own step: the top grade reads 26 there.
   - Not mended. The court's reasons: the ring on `behind` would blank the picture in front of the tower, and the picture's own drawing would have to know the ring. Mine, on the sheet: a mend of a few lines would put the ring's light into the kept picture, which is made once while the ring's light follows the pointer (STATED, from the code and my sums on the measured pixels).
3. The tips, near half over far half (the larger cover, not the sum).
   - MEASURED: 0 canvas pixels differ at his MacBook's size, both grades, both looks.
   - MEASURED: at 1812 by 1250 with the switch, 1 canvas pixel at the right tip differs in how much of that pixel the ring covers, not in its colour: 43 then 40 at the low grade, 32 then 30 at the middle. In the window that is 9 pixels and 3, each by 1 level.
- The bright fringe: none. 0 canvas pixels are brighter than their cover, before and trial (MEASURED: Chrome's engine in the band's box and at each of the 27 places; Safari's engine and Firefox's engine over the whole canvas).

## The pairs on the sheet
All MEASURED. Errors in the browser's record: 0 on every load.
- His MacBook's size at 2: 3,096 pixels differ at the middle grade, 3,853 at the low, 3,098 and 3,850 in the new look, of 7,720,704. All inside the spire's box.
- Before opened twice: 0 at each of the four.
- Top grade at 2: 0 of 7,720,704. Ratio 1, middle grade: 0 of 1,930,176.
- His monitor from his PC, at 4K, Chrome's engine started at the Scale: 125 percent, low grade: 2,073 of 8,294,400, all on the spire. 150 percent: 3,062 at the low grade, all on the spire; 0 of 8,290,560 at the middle.
- In one line: ratio 1: 0 at the middle grade. Ratio 1.25: 2,073 at the low grade. Ratio 1.5: 3,062 at the low grade, 0 at the middle. 240 frames a second: nothing in the trial is timed (STATED, from the code).
- The low grade at ratio 1 was not drawn. No picture is kept there (STATED, from the code).
- Safari's engine, by the Safari rule (the hero's lab page at 2, a time limit on every load and still): 3,071 at the middle grade, 3,846 at the low. Before opened twice there: 0. It is a test browser of that engine, not Safari on his Mac.
- Firefox's engine, a test browser, not Firefox on his Mac: 3,118 at the middle grade, 3,853 at the low, all on the spire; Before opened twice: 0.
- The stream: every value the same before and trial, 8,038 values at each of two states, desk there, two reads agree (low grade). Read again on a12541a: the same.

## The sheet's loads again on a12541a
Fable's order of 18:15 UTC. All MEASURED but where marked, Nov 30, 18:20 to 19:43 UTC (the floor's three more openings to 19:54).
- Before is a12541a as it is. The trial is a12541a with this patch: the tree's diff read to the patch's sha256 again at 20:01 UTC, after the last load. Production builds, today's look.
- 32 loads, one at a time. Chrome's engine on a test machine with no graphics card: not his Mac, not his PC, not an iPad.
- Start settings, typed as they are: `--ignore-gpu-blocklist`, `--enable-gpu-rasterization`, `--use-gl=angle`, `--use-angle=gl`, `--font-render-hinting=none`, `--autoplay-policy=no-user-gesture-required`, and the test driver's own, `--no-sandbox` and `--enable-unsafe-swiftshader` among them. The rows at Windows' Scales also: `--force-device-scale-factor`, `--window-position=0,0`, `--window-size`. The sheet's own loads in Chrome's engine were started the same. Firefox's engine and Safari's engine were started with none of mine. No figure about a film is read from any of them.
- The browser opened this site's own pages and one blank page.
- The pointer is not parked: my tool does not move it. It rests at the test screen's middle on both sides, as in the sheet's own loads, which is why a still can be the sheet's own file. At his MacBook's size that is on "Download résumé", drawn grown on both sides.

The rows. Each count is of pixels that differ, Before against the trial.
1. Top grade at 2, his MacBook's size, the light well above the spire: 0 of 7,720,704. Both stills are the sheet's files, byte for byte.
2. Top grade, the light on the notch: 0 of 7,720,704. Both stills are the sheet's files. The one pixel 51 levels darker stands, before and trial alike.
3. Ratio 1, middle grade: 0 of 1,930,176. Both stills are one file, the sheet's.
4. His monitor from his PC, at 4K, 125 percent, the browser started at a true 1.25, low grade, the light well above: 2,073 on the spire, the sheet's figure, and 2 letter pixels of the floor outside it (the pair counts 2,075). The notch is 5 tall by 4 to 40 levels. Before has none. Before's still is the sheet's file; the trial's differs from the sheet's in those 2 pixels and no other.
5. The same, the light on the notch and 8 screen pixels to each side of it: 2,070 on the spire at each of the five, and 1 letter pixel of the floor outside it (2,071). The notch is 6 tall by 20 to 55, two wide in 3 of the 6 rows. Before has none. All ten stills are the sheet's files.
6. 150 percent, a true 1.5. Low grade: 3,062, all on the spire, no notch. The light on its place and 8 screen pixels to each side: 3,054 at each of the five, all on the spire, 1 pixel by 9. Middle grade: 0 on the spire; the pair counts 2 of 8,290,560, both letter pixels of the floor (the sheet's pair there read 0).
7. An iPad's sizes with the live switch, a test browser at those sizes: 1812 by 1250: 970 at the low grade, 1,041 at the middle, 1,041 at the top. 1488 by 2038: 653 at the low grade, 710 at the middle. All ten stills are the sheet's files. At each, the pixels that differ lie in one box where the ring crosses the spire, 158 by 81 pixels at the most.
8. A visitor's iPad, 1180 by 820 at 2: 0 of 3,870,400. The stills are the sheet's file.
9. The world's graphics taken away and given back once, his MacBook's size at 2, the middle and the low grade: on each side every still after is the same file as before. The pair after is the pair before: 3,096 pixels with the light well above and 3,118 with it on the notch at the middle grade, 3,853 and 3,857 at the low, none outside the spire's box. The notch's rows and depths are the same.
10. The browser's record: 0 errors at all 32 loads. 1 warning at each of row 9's four loads, the browser's answer to my test asking the old drawing back ("context restoration not allowed"). 0 warnings at the other 28.

Row 9, how.
- Taken by the browser's own test order on the world's drawing, `WEBGL_lose_context.loseContext()`, with the page's clock running: 83's way (a), its record's line 8. Nothing else was touched. Middle and low are the two grades that keep a picture.
- Given back by the page itself: it let the old drawing go and made the world again on a new one, as 83's piece has it. My test asked the old drawing back once, as 83's did (`restoreContext()`): the browser refused, and the old drawing stayed lost and out of the page.
- The same files after as before, on each side at each grade: the window with the light well above, the window with the light on the notch, the kept picture, the canvas's bands in both lights, the map.
- The notch after, as before and as on the sheet: 6 pixels by 4 to 11 levels and, with the light on it, 8 tall by 7 to 36 at the middle grade; 6 tall by 4 to 27 and 8 tall by 5 to 29 at the low.
- Programs, draws and triangles a frame, the same after as before on each side: 39, 31 and 514,726 at the middle grade; 38, 28 and 514,723 at the low. The trial's one program that rides the ring is there once, before and after.
- From the loss to the world whole again: 36.0 s (Before) and 36.2 s (trial) at the middle grade, 23.8 and 23.9 at the low. A software machine's seconds, not his Mac's.
- UNKNOWN: the same after the browser's whole graphics process ends (83's way (b)). Not drawn: that takes the stream's drawing too, which does not come back by itself (83's record, lines 5 and 8: 937,228 pixels of the first screen 1 level darker after), so no still after could be the same file as before on either side. One load a side would say. The step for it is written in my tool and has not been run.
- STATED, from the code (PieceView.tsx): the page lets a piece go and makes it again by one road, whatever took its graphics.

The floor of the test machine at Windows' Scales, counted apart in rows 4 to 6: single pixels of the letters of his name that read 4 to 10 levels lighter or darker from one opening to the next (number 281's kind).
- 150 percent: the sheet's two pixels, on the edge of the c of "Church", at (2658, 535) and (2658, 614). They move together, by 8 and 10 levels. Each side reads either. Over the sheet's loads and these, Before read the darker pair at 4 openings and the lighter at 3; the trial the darker at 5 and the lighter at 2. In row 6: both sides the darker at the low grade; at the middle grade Before the lighter and the trial the darker, which is that pair's 2.
- 125 percent: the sheet's one pixel, on the edge of the a of "Brandon", at (1446, 555). It reads 82 or 91 of 255. Before read 82 at 8 openings of 8. The trial read 91 at 3 of 4, and 82 at 1.
- Three of Before's eight were opened for this alone, beyond the order, 19:43 to 19:54 UTC: errors 0, and each still is the sheet's own file of Before, byte for byte.
- 125 percent, new: a second pixel, on the edge of the d of "Brandon", at (1660, 570). It read 4 levels darker at one opening of the trial, row 4's, and the same at the other 11.
- One build of the trial read 82 at one opening and 91 at another (the sheet's loads), so the build does not fix which. Row 4's still of the trial differs from the sheet's still of the trial in these 2 pixels and no other: the world is drawn the same to the pixel under either reading.
- The trial's three files draw the world and not his name (STATED, from the patch).
- The sheet says of 125 percent that it is the same floor and not the trial's doing, STATED from 150 percent. These openings do not bear that out further: at 125 Before has not read the lighter value once. Whether the trial moves the odds of it on this machine is UNKNOWN: ten openings a side would say. Whether these pixels move at all on his PC is UNKNOWN: the pair opened there would say.
- The sheet's words "8 to 10 levels" and "At 125 percent there is one" do not carry the second pixel. The sheet has not been cut again.

## On release 3, the new look with the deep sky
Added Dec 1, 01:46 UTC (6:46 PM MT Nov 30), on Fable's orders of 3:37 PM to 6:19 PM MT Nov 30. Mended Dec 1, 02:09 and 02:13 UTC (7:09 and 7:13 PM MT Nov 30), on Fable's orders of 6:50 and 7:11 PM MT: rows 8 and 9, and the rulings of 6:49, 6:50 and 7:04 PM MT. All MEASURED but where marked STATED or UNKNOWN. Each ruling named is Fable's, but the one of the chat he keeps his projects in, which Fable passed on.

In one line: release 3 carries the trial as cut, and today's look and look=d alone read there as the sheet has them. At 125 percent today's look reads the sheet's own figure at the low grade, 55.3, which the sheet prints as 55: not deeper than the sheet's own files, which is the stop said exactly, see row 8. At the middle grade there is no notch. In the new look with the deep sky, first drawn here, the notch's deepest pixel reads deeper than the sheet's: by 10.4 levels at his MacBook's size, by 4.8 at 125 percent and by 0.2 at 150 percent. Fable ruled the first a new figure to be named, not a fail of release 3 and not a pass. The second, 60.1, is an open item tied to the new look and not closed: see row 5.

The trees
- Release 2 is 54593ce (pull request 16), the Before here. Release 3 as it merges is 0c53917 (pull request 17). The trial is in it as Still 277, commit 59c79e1.
- The base: this note's patch (sha256 eebbbdf1, above) laid on release 2 gives the trial's three files as release 3 has them, to the byte. The same three blobs are in 719ad67 and in 0c53917. Against release 2 they change 37 lines in and 1 out. One place sits lower than in the patch, materials.ts at line 872 for 842: release 2 has others' lines above it. So the trial lies as meant.
- The patch lies clean on release 2 and on a12541a. It does not lie on d9badf6, main when the order came: `git apply --check` stops at sharp.ts line 61. Main reads cb541de since 6:28 PM MT, the merge of pull request 16. Its tree is release 2's to the byte, and the patch lies clean on it.
- His MacBook's size was drawn on 719ad67, release 3's head when the order came. That head still carried Still 286, which Fable took out of release 3 at 5:56 PM MT. The six loads were drawn again on release 3 without 286: each still and each kept picture is 719ad67's file, byte for byte. So those rows are the merging tree's.
- Windows wider than 2400 were drawn on release 3 without 286: 719ad67 with f46cc4a's change under src reversed. Under src that tree is 0c53917's: `git diff --quiet` between the two under src ends 0.
- Release 3 without the trial, 719ad67 with 59c79e1's change under src reversed, was built to tell the trial's pixels from the other pieces'.
- Production builds, build 0 on all four trees, typecheck 0 on the three of release 3. git status read empty before release 2's build and before 719ad67's. Before the builds of the two cut trees it read the cut files and no other: 3 lines without the trial, 5 without 286.
- Chrome's engine on a test machine with no graphics card: not his Mac, not his PC. Errors and warnings in the browser's record: 0 on every load of this part.

The two looks
- The sheet's rows of the new look (3,098 and 3,850) were drawn with look=d alone: each load's address reads `?trace=1&look=d`.
- Fable's order of 3:37 PM names the new look as look=d with sky=deep. The trial had not been drawn with the deep sky before.

The rows. Release 2 beside release 3. Each count is of window pixels that differ, the light well above the spire and then on the notch. Release 2 has no notch in any of these stills. The notch is given by both counts: see "The two counts".

His MacBook's size at 2
1. look=d alone, the sheet's new look, middle grade: 3,098 and 3,206.
   - The light well above: 6 rows by 3 to 11.
   - The light on the notch: 8 rows by 6 to 36 (5.8 to 35.6), two wide in 2 of the 8 rows.
   - By the wider count: three wide in row 1603, 56.0 there.
   - No pixel is deeper than the sheet's deepest at that screen (35.9). Second deepest: 23.5.
2. The same, low grade: 3,850 and 3,908.
   - The light well above: 6 rows by 4 to 27.
   - The light on the notch: 8 rows by 5 to 28 (5.3 to 28.0), two wide in 2 of the 8 rows.
   - By the wider count: two wide at the most, 28.0.
   - No pixel is deeper than 35.9. Second deepest: 26.4.
- Rows 1 and 2 read as the sheet has them.
3. The new look with the deep sky, middle grade: 3,089 and 3,152.
   - The light well above: 5 rows by 4 to 11.
   - The light on the notch: 8 rows by 6 to 46 (6.1 to 46.3), two wide in 3 of the 8 rows (1604 to 1606), where the sheet has 2.
   - Two pixels are deeper than the sheet's deepest (35.9), both in column 1748: row 1604 by 46.3 and row 1607 by 37.9. Second deepest: 37.9.
   - By the wider count: 8 rows, three wide in row 1603, 47.6 there; two wide in rows 1602 and 1604 to 1606. The sheet's own state by that count: 8 rows, three wide in row 1603, 57.0; two wide in rows 1602, 1604 and 1606. Row 1604 reads 46.3 where that state reads 21.7.
   - By my eye (STATED): at 5 times I cannot pick the deepest pixel out; at 22 times it is one browner pixel.
4. The same, low grade: 3,852 and 3,914.
   - The light well above: 7 rows by 3 to 28, where the sheet has 6 by 4 to 27. The seventh row is 3.1 deep; the count starts over 3.
   - The light on the notch: 8 rows by 8 to 31 (8.4 to 30.8), where the sheet has 8 by 5 to 29, two wide in 3 of the 8 rows.
   - No pixel is deeper than 35.9. One is deeper than the sheet's own low row (28.9): 30.8. Second deepest: 27.9.
   - By the wider count: two wide at the most, 30.8, in 8 rows. The sheet's own low state counts 7 by it: its row 1605 is in the sheet's count (5.3) and not in the wider one. The rows spanned are the same, 1601 to 1608.
- The deep sky makes the 46, not release 3: rows 1 and 3 are the same two trees at the same size and differ in the sky alone.
- The bands in rows 1 to 4: 2,269 pixels at the middle grade (957 and 1,312) and 2,812 at the low, the sheet's. 0 pixels outside the spire's box.
- Today's look on release 3: the sheet's figures to the pixel. 3,096 and 3,118 at the middle grade, 3,853 and 3,857 at the low. The notch 6 by 4 to 11 and 8 by 7 to 36; 6 by 4 to 27 and 8 by 5 to 29.
- Fable's ruling of 4:34 PM MT on rows 3 and 4: not a fail of release 3 and not rounded to a pass; a new figure, named to him. Release 3 keeps the piece.
- Fable's ruling of 6:49 PM MT on rows 3 and 4: named, not a stop. Row 3: a second pixel over the sheet's deepest (37.9 against 35.9), and the notch two wide in 3 of its 8 rows where the sheet says 2. Row 4: by the wider count one row more inside the same span (1601 to 1608), and one pixel 1.9 deeper (30.8 against 28.9). All of it stands in the new look alone, which no visitor has without the word in the address. Nothing is taller in span or wider at its widest.
- The ruling of the chat he keeps his projects in, 6:50 PM MT, passed on by Fable and not his words: the two figures at his MacBook's size (37.9 against 35.9, 30.8 against 28.9) stop nothing.

His monitor from his PC, at 4K, the browser started at the Scale itself, the new look with the deep sky
5. 125 percent, low grade, the sheet's grade there. In Fable's terms of 5:04 PM MT: at a true 1.25 in the new look with the deep sky, low grade, the light on the notch, 6 rows, 23 to 60 (60.1 where the sheet at that screen has 55.3), three pixels in column 1928, rows 1613 to 1615; not taller, not wider; release 2 has no notch.
   - Those three read 56.8, 59.4 and 60.1. In the sheet's files they read 52.4, 54.1 and 55.3. Second deepest: 59.4.
   - Two wide in 3 of the 6 rows, the sheet's 3. The wider count reads the same: two wide at the most, 60.1.
   - The light well above: 5 rows by 6 to 42, where the sheet has 5 by 4 to 40. No pixel over 55.3. Second deepest: 33.5.
   - Pixels that differ: 2,074 and 2,135 in the spire's box, and 1 letter pixel of the floor outside it. The kept picture: 1,788 pixels empty in release 2 and filled in release 3 (789 and 999), 0 the other way.
   - By my eye (STATED): at 5 times a short dim line at the spire's edge beside the lit part of the ring, as on the sheet's picture at this Scale. At 22 times I cannot tell its three pixels from the sheet's.
   - Fable's ruling of 5:04 PM MT: deeper than 55 was one of his three; it is named and does not stop the merge.
   - The ruling of the chat he keeps his projects in, 6:50 PM MT, passed on by Fable and not his words: the three pixels at 60.1 are an open item tied to the new look and not closed. Before the new look goes to every visitor, the notch at Scale 125 is mended to 55 or under, or put in front of him on a sheet.
6. 150 percent, low grade: no notch with the light well above. With the light on its place, 1 pixel by 9.3 at column 1930, row 1502, where the sheet has 1 pixel by 9.1. One wide by both counts.
   - Pixels that differ: 3,049 and 3,131 in the spire's box, and the floor's 2 letter pixels outside it. The kept picture: 2,541 filled (1,129 and 1,412), 0 the other way.
7. 150 percent, middle grade: 0 pixels in the spire's box in both lights. No notch. The pair counts 2, the floor's letter pixels. The page keeps no picture there (the page's own account).
   - By my eye (STATED), rows 6 and 7: at 5 times nothing is picked out. At 22 times row 6's pixel is not told from the sheet's.
- The eye's lines of rows 5 to 7 were given on 719ad67's pictures. In the notch's rows the merging tree's stills read the same to the level.

The same screen at 125 percent, today's look (no word in the address), release 2 beside the merging tree
8. Low grade, the light on the notch: 6 rows, 1611 to 1616, by 20 to 55 (20.0 to 55.3). They read 40.3, 49.9, 52.4, 54.1, 55.3 and 20.0. Deepest: 55.3, at column 1928, row 1615. Second deepest: 54.1. Two wide in 3 of the 6 rows, 1613 to 1615. By the wider count the same: two wide at the most, 20.0 to 55.3.
   - The light well above: 5 rows by 4 to 40 (3.7 to 40.3), one wide.
   - Pixels that differ: 2,073 and 2,070, all in the spire's box, 0 outside it. The kept picture: 1,789 filled (789 and 1,000), 0 the other way.
   - These are the sheet's figures, and its files. In the notch's rows and columns (rows 1604 to 1622, columns 1921 to 1933) 0 pixels differ: release 2 against the sheet's Before file, the merging tree against the sheet's New file. Both kept pictures are the sheet's files to the pixel. In the whole spire's box 3 pixels are not the sheet's: rows 1595 and 1596, columns 1932 and 1933, 1 or 2 levels lighter, the same on both sides, so not the trial's.
   - The sheet's row at this screen was drawn in today's look: its files' address reads `?trace=1&hook=1`. Its "20 to 55" is 20.0 to 55.3 to one decimal.
   - The ruling of the chat he keeps his projects in on this row, 7:04 PM MT, passed on by Fable at 7:11 PM MT and not his words: not a stop. In its words: "My "55" was the sheet's rounded number; the stop, said exactly, is "deeper than the sheet's own files", which is 55.3 at that pixel on that screen." Row 8 reads 55.3 at that pixel, the sheet's own file to the pixel: not deeper. So the stop of 55 that stays in force for the look his site has today (the same chat, 6:50 PM MT) is read as: deeper than the sheet's own files.
9. Middle grade: 0 pixels in the spire's box in both lights. No notch. The pair counts 2, the floor's letter pixels. The page keeps no picture there (the page's own account).
- Rows 8 and 9, the grade each side opened at: the ball's rings and the root's strands were read back after the stills. 40 rings at the low grade, 48 at the middle, 7 strands at both, the same on both sides.

The two counts
- The sheet's count is mine. It looks at two columns, the spire's edge pixel and the one outside it, and measures a pixel against the pixels right beside it. So it cannot say three wide, and a dark run two or three wide reads shallower by it than it lies under what is outside the run.
- The wider count, made Nov 30: the dark run at the edge, up to six columns, measured under the darker of the two pixels just outside the run. The same tests against Before as the sheet's count.
- The sheet's words "two wide in 2 of the 8 rows" and "7 to 36" came from the two-column count.
- By the wider count the sheet's own state (his MacBook's size, middle grade, today's look, the light on the notch) is three wide in 1 of the 8 rows, row 1603, and 7 to 57 (6.7 to 57.0). The same on the sheet's own files and on release 3 beside release 2.
- The top grade, where no picture is kept and release 2 and 719ad67 are one file, read alone by the wider count: its own row 1603 is three wide, 44 deep (44.0). Its one deep pixel, 51 by the sheet's count, reads 49.0.
- Row 1603's three pixels, luminance of 255. Release 3: 92.5, 117.0, 134.6. The top grade: 118.5, 115.4, 141.2. The most levels apart: 26.0, the first, release 3 the darker. The others: 1.6 brighter and 6.6 darker. Release 2 reads 167.5, 152.5, 145.7.
- Over the sheet's 27 places of the light, by the wider count. Middle grade: never taller than 8, row 1603 three wide at 14 of the 27, deepest 57.0. Low grade: never taller than 8, two wide at the most, deepest 28.9.
- At 125 and 150 percent the sheet's own files read by the wider count as by the sheet's: two wide at the most and 55.3; 1 pixel by 9.1.
- The sheet has not been cut again (Fable's ruling of 4:56 PM MT). Its two figures are corrected here.

Outside the spire's box
- His MacBook's size: 0 in every look.
- Windows wider than 2400, the merging tree: the floor's letter pixels and nothing else, 1 at 125 percent and 2 at 150.
- Today's look at 125 percent, rows 8 and 9: 0 at the low grade, the floor's 2 letter pixels at the middle.
- On 719ad67 the pair counted 112,319 and 112,348 pixels outside the box at 125 percent. None is Still 277's: release 3 without the trial beside release 3 differs in 0 pixels outside the box at 125 and at 150 percent, low grade. They were Still 286's, which is out of release 3.

The floor in these loads
- 125 percent, the pixel at (1446, 555): release 2 read 91 and so did release 3 without the trial. Release 3 without 286 read 82. 719ad67 read 91 at both of its openings. So the lighter value comes without the trial too, on two trees. That bears out the sheet's words there. Whether the trial moves the odds of it stays UNKNOWN.
- 125 percent, the second pixel, at (1660, 570): the same on both sides of row 5.
- Rows 8 and 9: the two pixels read 91 and 8 at three of the four loads, and 82 and 4 at the fourth, the merging tree's at the middle grade. So row 8 counts 0 outside the box and row 9 counts 2.
- 150 percent, new: three pixels in column 1141, rows 489, 541 and 622, read 2, 11 and 1 levels lighter at one opening of the eight in the new look, that of release 3 without the trial at the middle grade. That opening is in no pair of rows 1 to 7.

The stream
- Still 277 changes no pixel where the stream lies. Release 2 beside release 3 without 286, at 2560 by 1439 at a true 1.5, today's look, low grade: 0 window pixels differ at Skills, at the core and under it. At the core and under it also with the stream's canvas hidden by my tool: 0.
- At the top of that page 3,062 differ, all in the spire's box: 277's own bands, and this note's figure at that screen.
- The stream's own canvas read back as bytes (1272 by 830): one sha256 on both sides at each of the four places.
- The stream's own account, desk there: route, landings and cues the same on both sides. 8,628 values at that size, at Skills and at the top. 8,038 at his MacBook's size, read on 719ad67 beside release 2.
- Nothing under src/stream is touched: its tree is one and the same in release 2, 719ad67 and 0c53917.

Start settings and the pointer
- Typed as they are: `--ignore-gpu-blocklist`, `--enable-gpu-rasterization`, `--use-gl=angle`, `--use-angle=gl`, `--font-render-hinting=none`, `--autoplay-policy=no-user-gesture-required`. The rows at Windows' Scales also: `--force-device-scale-factor`, `--window-position=0,0`, `--window-size`. The test driver adds `--no-sandbox` and `--enable-unsafe-swiftshader`. No figure about a film is read.
- The browser opened this site's own pages and one blank page. The site's icon.svg was blocked on both sides.
- The pointer is not parked: my tool cannot. It rests at the test screen's middle on both sides.
- Reading the stream's canvas back and hiding it are my test tool's, in the test page. No switch was added for them.
- The grade is fixed with the page: my tool asks for it inside the page's own setting of window.__site, before any piece is made, and a load's log says so if a piece came first. None did, on any load of this part. So the two sides of every pair opened at one grade.

In one line by ratio, the new look with the deep sky, the deepest pixel with the light on the notch
- Ratio 1: not drawn in that look. In today's look at 3840 by 2160 at 1, release 2 and the merging tree draw one file at both grades and in both lights: 0 of 8,294,400 pixels. No picture is kept there (the page's own account; for the new look STATED, from the code). Ratio 1.25: 60.1 at the low grade. Ratio 1.5: 9.3 at the low grade, none at the middle. Ratio 2: 46.3 at the middle grade, 30.8 at the low. 240 frames a second: nothing in the trial is timed (STATED, from the code).

In one line by ratio, today's look, the deepest pixel with the light on the notch, by the sheet's count
- Ratio 1: none, 0 of 8,294,400 pixels, no picture kept. Ratio 1.25: 55.3 at the low grade, none at the middle. Ratio 1.5: the merging tree is not drawn in that look as this is written; the sheet's own files read 1 pixel by 9.1. Ratio 2: 35.9 at the middle grade, 28.9 at the low (by the wider count 57.0 and 28.9). 240 frames a second: nothing in the trial is timed (STATED, from the code).

Not done, and UNKNOWN
- The notch at 125 percent in the new look, row 5: open, by the ruling under that row. Not mended.
- Which grade his PC is given at Scale 125: UNKNOWN. One typed line on that machine says it. Row 8's notch stands at the low grade alone.
- Today's look at 150 percent: the merging tree's side was drawn (low and middle grade) and release 2's was not when 277's rows were closed (Fable, 7:56 PM MT Nov 30). No row of it is read.
- In the new look with the deep sky the light was drawn at two places, well above and on the notch. Whether another place reads deeper is UNKNOWN: the sheet's 27 places drawn in that look would say.
- Safari's engine, Firefox's engine and the handhelds in that look: not drawn. A pair each would say.
- Memory: not read. The figure his rule names is read on a Mac alone and is UNKNOWN from our machines.
- His Mac and his PC: UNKNOWN. The pair opened there would say.
- A mend of the notch: none was ordered when this part was written, and I saw none in the trial's own lines. Since ordered, as a trial on no branch: see "Out of release 3, Dec 1".
- 191's count, under "If he says yes": his yes has come. The patch that leaves the ring's pixels out was sent Dec 1, 03:25 UTC: see "Out of release 3, Dec 1".

## Out of release 3, Dec 1: what Still 277 waits on
Added Dec 1, 03:29 UTC (8:29 PM MT Nov 30), on Fable's mails of 7:47, 7:56 and 8:21 PM MT Nov 30.

In one line: on a test of his monitor from his Mac, at 1440p, the notch at the middle grade read taller and deeper than Still 277's sheet showed. Still 277 came out of pull request 17 and waits whole.

Where it stands
- origin/release/3 is 96ec423; it was 0c53917. Its one commit puts the trial's three files back as on main, cb541de (MEASURED: the three files do not differ between the two; eight files under src do, none of them the world's).
- The ruling is that of the chat he keeps his projects in, 7:46 PM MT Nov 30, in his place, passed on by Fable and not his words: "Still 277 at 1440p: way (a). It comes out of pull request 17 by the one commit, the first screen is read again on the new head at his three screens, and the rest merges on its gate."
- Its reason, the same chat: "it is his own monitor, the notch there is taller than the sheet's words (11 rows against "5 to 8") and one pixel is deeper than anything he or I was shown. My yes was given on the sheet, and the sheet drew no file at this size."
- How it comes back, the same chat: "It comes back only on a sheet that draws 1440p at the middle grade and 4K at Scale 125, read three openings a side, true size beside enlarged. I answer it from that sheet if the notch cannot be seen at true size; if it can, it is his."
- This note is filed on release 4. The piece itself is not laid there.
- Every row above was read while the trial was in release 3. The figures stand as they were read and are not read again.

Part one: his monitor from his Mac, at 1440p
All MEASURED, in levels of 255, Dec 1, 01:42 to 02:31 UTC. A test machine: Chrome's engine, software drawing. Not his Mac, not his monitor.
- The window started at its real scale, 2560 by 1440 at 2. Today's look. Scroll 0, the page's clock held at 20 s.
- Release 2 (54593ce) beside the merging tree: release 3 without Still 286, under src the same as 0c53917, the trial in it.
- One opening a side. The merging tree's middle grade opened twice. Five loads; errors 0 and warnings 0 on each.
- The desk was not read at these stills. At the end of the merging tree's second opening it was there.
- Start settings and the pointer as under "Start settings and the pointer", with the three settings of the rows at Windows' Scales. The grade is fixed with the page.
- "The sheet's state" is his MacBook's size, the same grade, by the same count. Release 2 has no notch in any of these stills.

Middle grade: FAIL
1. The notch, the light on it.
   - By the wider count: 11 rows, 9.6 to 69.6, three wide in 1 row and four wide in 1. The sheet's state: 8 rows, 6.7 to 57.0, three wide in 1.
   - 1 pixel is deeper than the sheet's deepest, by 12.6: column 2573, row 2005, luminance 98.6 under 168.3. Release 2 reads 167.2 there. The next deepest is 44.9.
   - The four-wide row is the first row under the ring, row 2000: 31.6 deep.
   - By the sheet's count: 12 rows, 6.4 to 33.1, two wide in 4. The sheet's state: 8 rows, 6.7 to 35.9, two wide in 2. It reads low here: the dark run reaches the column that count measures against. With the edge taken one column to the right it reads 64.0.
2. The notch, the light well above.
   - By the wider count: 7 rows, 10.5 to 32.8, four wide in row 2000. The sheet's state: 6 rows, 3.6 to 11.1, one wide.
   - By the sheet's count: 8 rows, 5.9 to 21.8. The sheet's state: 6 rows, 3.6 to 11.1.
3. The rows: the world is drawn 2,400 wide on this screen against 1,728 on his MacBook's, 1.39 times. 8 rows there are 11 here.
4. The bands pass: 3,718 picture pixels empty before and filled now (1,640 upper, 2,078 lower), 0 the other way.
5. Outside the spire's box: 981 pixels, all on the letters of his name, 881 of them by 1 level in one colour, the most 16. Elsewhere 0.
   - A floor of the test machine, not called the piece's: the merging tree opened twice differs from itself there in 635 pixels, the most 17, and nowhere else. Its two openings keep one picture and draw one spire.
   - Those letters are desktop_proof_runner's to read on the new head, three openings a side (Fable, 7:56 PM MT Nov 30).

Low grade: PASS
- The bands: 4,428 empty before and filled now (1,960 and 2,468), 0 the other way.
- The notch, the light on it: 10 rows by 3.4 to 24.4, two wide in 2. The sheet's state: 8 rows, 5.3 to 28.9, two wide in 2. By the wider count 24.4 against 28.9, two wide at the most on both.
- The light well above: 7 rows by 4.9 to 23.6. The sheet's state: 6 rows by 3.7 to 27.3.
- Outside the spire's box: 0. The pair: 5,443 of 14,745,600 in both lights.

The working picture
- `work-1440-notch.png`, 1002 by 838, 37,052 bytes, sha256 ef1dfb6a045a075a052656bc4c9e6618519ba91c3c9ac86ff5002ffa22ace566.
- The notch 12 times larger, both trees, both grades, the light on it. A working picture, not a sheet.

Not drawn at this size
- The light at two places alone, well above and on the notch. Whether another place reads deeper is UNKNOWN: the sheet's 27 places drawn at this size would say. They are not drawn (Fable, 7:56 PM MT Nov 30).
- The new look, Safari's engine and Firefox's engine: not drawn at this size.
- On his Mac: UNKNOWN. This machine draws in software.

The top grade at this size
- STATED, no load. From the code: at a screen ratio of 2 the top grade's canvas is at 2 at any size, so no picture is kept and the ring never takes the trial's lines. MEASURED at his MacBook's size: 0 of 7,720,704 in both lights.
- STATED, from the code: on a page 2560 by 1440 at 2 the top grade is given only if the graphics test reads 3 ms a frame or under (6 ms on his MacBook's screen). From 3 to 6 ms it is the middle grade, the grade the FAIL was read at.
- Which grade he is given there: UNKNOWN. On his Mac, the page opened with ?hook=1 in its address and window.__site.info() in the console says (tier, probeMs). He is not asked for it as this is written (Fable, 8:21 PM MT Nov 30).

By ratio, today's look, the deepest with the light on the notch, by the wider count
- Ratio 1 (3840 by 2160): none, 0 pixels differ. Ratio 1.25: 55.3 at the low grade, none at the middle. Ratio 1.5: the sheet's own files read 1 pixel by 9.1 at the low grade; the middle keeps no picture. Ratio 2: his MacBook's size 57.0 at the middle grade and 28.9 at the low; 2560 by 1440, 69.6 and 24.4. 240 frames a second: nothing in the trial is timed (STATED, from the code).

Part two: the three new-look pixels at Scale 125
- Row 5 of "On release 3, the new look with the deep sky". His monitor from his PC, at 4K, the browser started at a true 1.25, the new look with the deep sky, low grade, the light on the notch: column 1928, rows 1613 to 1615 read 56.8, 59.4 and 60.1 (MEASURED). In the sheet's files, today's look, they read 52.4, 54.1 and 55.3.
- The term of the chat he keeps his projects in goes with the piece (6:50 PM MT Nov 30, passed on by Fable and not his words): before the new look goes to every visitor, the notch at Scale 125 is mended to 55 or under, or put in front of him on a sheet. Its "55" is read as "deeper than the sheet's own files", 55.3 at that pixel (the same chat, 7:04 PM MT).
- Open. It is answered on the sheet the piece comes back on, which draws 4K at Scale 125.

The cause, and a mend
- The cause (MEASURED, his MacBook's size, middle grade): the kept picture ends at the spire's edge and holds nothing of the ring. The canvas's edge smoothing thins the ring's last pixels beside a cleared pixel, and the sky shows through. Row 1603, the light on it, columns 1747 to 1751: release 2 reads 177, 167, 152, 146, 152; the trial reads 151, 93, 117, 135, 150.
- A mend (STATED, not drawn as this is written): where the ring's far half meets the spire's edge, the spire's outermost pixels stay the canvas's, one spot in the map kept as a tree's patch is kept. It leaves a soft spot there, about 60 to 190 screen pixels by my estimate.
- Fable's order of 8:21 PM MT Nov 30: it is drawn as a trial on no branch, and the sheet shows his site today beside 277 as it was beside 277 with the mend. Its figures are not in this note yet.
- Not built: the far half put into the kept picture at its light at rest. By sums on stills already taken (STATED, sums and not drawings) it clears the notch at rest and leaves it when lit, and the picture would have to know the ring.

191's count
- The patch that leaves the ring's pixels out was sent Dec 1, 03:25 UTC: `I-191-count-without-the-riders.patch`, 2,653 bytes, sha256 5f42265fcf127fe9c4ee81759a8cf4edb619b6d95a88143871c3b7bcdf55b12e. One line added to point 9 of 191's record. `git apply --check` exits 0 on main, cb541de.
- MEASURED, his MacBook's size at 2, today's look, errors 0 on the six loads: with the ring shown the count reads 106 at the middle grade and 73 at the low. With the riding things hidden on both sides it reads 0 and 1. Release 2, where nothing rides: 0 and 1, the same pixel.

## Handhelds: a thing the list's words did not carry
- A visitor's phone or iPad: 0 of 3,870,400 pixels differ at 1180 by 820 at 2 (MEASURED). They are shown a picture made ahead of time (STATED, from the code).
- His own iPad with the live switch: the spire under the ring is the kept picture already, before and trial. The trial's part 3 changes how the ring is weighed over it: fainter.
  - 1812 by 1250: 970 pixels differ at the low grade, 1,041 at the middle and at the top. 1488 by 2038: 653 and 710 (MEASURED, a test browser at those sizes, not an iPad).
  - Mean brightness over them at the low grade: 115 before, 109 in the trial.
- Which is right: the fainter one, going by a computer's top grade, where the 3D draws the ring over its own spire: 102 at the top grade, 102 in the trial, 108 weighed as it was (middle grade; 104, 108 and 115 at the low) (MEASURED at his MacBook's size, over the pixels where part 3 changes the trial).
- Two copies that run the same code there (737f923, and 737f923 with 273) differ in 0 pixels at both sizes, low and middle (MEASURED). So those counts are not the machine's own noise.

## If he says yes
- My own count for 191 of pixels where the canvas and the kept picture differ much reads 106 at the middle grade and 73 at the low with the trial, against 0 and 1 before (MEASURED; the same in the new look, against 0 and 0). They are the ring's pixels over the kept tower, all darker. That count must leave the ring's pixels out. Changed since: the patch was sent Dec 1, 03:25 UTC (see "Out of release 3, Dec 1").

## Words on the sheet that are mine
- The foot's trial sentence, made from RULES.md rule 8 and BRIEF.md's "a trial on a test copy". The proof sentence after it is sheet_checker's, word for word.
- The one question is sheet_checker's wording.
- Beyond the ordered rows: the left edge row, the near half's line and the iPad row.

## Not done
- Motion and speed: not judged. This machine draws in software. The ring's light follows the pointer: how the notch reads as it moves cannot be judged here.
- His Mac, his monitors, his PC's Scale, and which grade his screens are given: UNKNOWN. One typed line on each machine says the grade.
- On a12541a, not drawn: the new look; Safari's engine and Firefox's engine; the 27 places and the five stops. The sheet's loads of those run again would find it out.
- The notch: not mended. A mend is ordered as a trial on no branch (Fable, 8:21 PM MT Nov 30); its figures are not in this note yet.
