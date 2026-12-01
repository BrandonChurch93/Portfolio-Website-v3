# B-023, stars beside the sky: the counts

A PROPOSAL, held on no branch. Number 23 on his list. Nothing is committed anywhere. The order below is the order of your proofs (i) to (vii), then cost, the land, the stream, what is yours to rule, and what is UNKNOWN.

## How it was read

- BEFORE is 97a6d91, the tip of build/b-first-screen as you named it, clean: git status read empty before its build, after it, and before each serving. MEASURED.
- NEW is that tip with the patch and nothing else (tree fe4cc2bf). TODAY is main bb1e645, clean. MEASURED.
- Production builds. One server, one page drawing at a time. A test machine with 4 cores and no graphics card.
- Chrome's engine, the top grade set by the page's own hook, the clock held at 20 seconds, the pointer away, no scroll, unless a line says otherwise. Each opening waited for the sky's first drawing, and with the land drawn for the world's.
- Ratios. 1 and 2 are whole and were set on the window. At 1.25 and at 1.5 Chrome's engine was started at the ratio itself, for both sides of each pair. The windows read back 2560 by 1440 at 1.25, 3072 by 1728 at 1.25 and 2560 by 1441 at 1.5. No figure here comes from a window made to act at a ratio that is not whole. MEASURED.
- "Test page" is /lab/hero, the first screen alone, the land left out. "Home page" is /, with its bar, in his link's look (?look=d&sky=deep&sharp=0), the land left out or drawn as each line says.
- A count of five reads: beside the sky at the left, the left fade, inside the sky, the right fade, beside the sky at the right. Pixels are the screen's own.
- "Stars hidden" is NEW with its two canvases hidden and the page's mark for them taken off, both set in the test browser, so that today's dots stand again.
- The whole screens on the sheet are not the world's kept picture of the city. His link carries sharp=0, and with it the world never makes that picture (src/pieces/world/index.ts, line 369 in BEFORE and NEW and line 357 in TODAY, the same code): STATED, from the code. In the three openings the only pictures put into a plain canvas were look d's far city (2920 by 548) and NEW's two of stars: MEASURED. So the sheet carries no line about a kept picture's hard edges.
- The sheet's file is written at quality 87 and then packed again without loss (mozjpeg's lossless packing, a free tool installed on the test machine), to stay under 4 MB. Read back, it is the same picture to the last pixel. MEASURED.

## (i) The sizes, NEW against BEFORE at rest

Test page. Each line gives the five counts, then NEW with its stars hidden against BEFORE over the whole screen. All MEASURED.

- 2560 by 1440 at 2, the default look: 12,924, 14,303, 0, 12,645, 8,197. Stars hidden: 0.
- 2560 by 1440 at 2, ?look=d alone: the same five. Stars hidden: 0.
- 2560 by 1440 at 2, his link's look: the same five. Stars hidden: 0.
- 2560 by 1440 at 1: 6,966, 6,568, 0, 5,655, 4,444. Stars hidden: 0.
- 2560 by 1440 at 1.25: 8,038, 8,146, 0, 6,917, 5,183. Stars hidden: 0.
- 2560 by 1441 at 1.5: 9,805, 10,423, 0, 9,086, 6,223. Stars hidden: 0.
- 3072 by 1728 at 1: 34,631, 7,912, 0, 6,895, 22,738. Stars hidden: 0.
- 3072 by 1728 at 1.25: 40,167, 9,732, 0, 8,691, 26,357. Stars hidden: 0.
- 3440 by 1440 at 1: 46,916, 6,572, 0, 5,660, 29,348. Stars hidden: 0.
- 3840 by 2160 at 1: 88,612, 10,425, 0, 9,079, 61,757. Stars hidden: 0.
- 2401 by 1440 at 1, the narrowest that changes: 0, 6,656, 0, 5,622, 32. Stars hidden: 0.
- 2560 by 1440 at 1 with reduce motion: 6,966, 6,568, 0, 5,655, 4,444. Stars hidden: 0.
- 2560 by 1440 at 1, the home page without its bar: the same five as the test page at 1. Stars hidden: 0.
- 2400 by 1350 at 1: 0 pixels of the whole screen.
- 1728 by 1117 at 2, in the default look, in ?look=d alone and in his link's look: 0 pixels of the whole screen in each.

Home page with its bar, his link's look. All MEASURED.

- 2560 by 1440 at 2, the land left out: 12,689, 14,048, 0, 12,355, 7,894. Stars hidden: 0. The counts are lower than the test page's only because the bar's shade lies over the top 108.5 page pixels: under the bar the two pages are the same to the pixel.
- 2560 by 1440 at 1, the land drawn: 6,765, 6,395, 4, 5,455, 4,201. The 4 are not the piece: see "The land".
- 3840 by 2160 at 1, the land drawn: 86,818, 10,246, 3, 8,887, 60,354. The 3 are not the piece: see "The land".
- 1728 by 1117 at 2, the land drawn: 7 pixels, all on the land. See "The land".

Stars.

- Fine stars with their middle beside the sky: 2,277 at 2560 wide (1,376 left, 901 right), 11,502 at 3072 by 1728, 15,330 at 3440 by 1440, 30,131 at 3840 by 2160 (17,751 and 12,380), 9 at 2401. MEASURED, by the site's own law for the stars (field.ts), run outside the page.
- Stars painted into the two canvases, which is every fine star whose light reaches one: 6,923 at 2560 by 1440 at 2, 6,963 at 1, 6,946 at 1.25, 6,934 at 1.5, 17,322 at 3072 by 1728 at 1, 17,294 at 1.25, 20,022 at 3440 by 1440, 37,995 at 3840 by 2160, 4,713 at 2401. MEASURED, by the page's own hook.
- His name begins 326.6 page pixels from the left edge and the link ends 326.6 from the right, at 2560 wide. Both stand inside the sky and clear of its fades. MEASURED, in the page.

## (ii) The window dragged from 2390 to 2410 and back

Test page, at 1, eleven steps, the clock held. TODAY, BEFORE and NEW were each dragged. All MEASURED.

- What jumps today, at 2401, in one step: the sky fades out over its outer 216 a side, the page's ground goes from 7, 4, 3 to 0, 0, 0, and the small dots come in. The same in all three copies. TODAY's drag gives BEFORE's figures throughout.
- NEW against BEFORE at 2390, 2395, 2399 and 2400, going out and coming back: 0 pixels of the whole screen.
- NEW against BEFORE from 2401 to 2410: 0 pixels inside the sky.
- Pixels brighter than level 12 in the sky's outer 216, left and right. At 2400: 82,703 and 45,617 in all three copies. At 2402: 19,922 and 12,098 in BEFORE and TODAY, 20,564 and 12,697 in NEW. Most of that light is the band and its glow, which fade as today.
- What NEW adds to the jump: the two canvases come in with the fade, in the same step. At 2401 they are 217 wide, 4,713 stars, painted in 65 ms. At 2402 they stand, moved, and nothing is painted. At 2405 they are painted again (219 wide, 4,770 stars, 46 ms), at 2410 again (221 wide, 4,828 stars, 44 ms), back at 2402 again (38 ms). At 2400 they are gone.
- The sky itself is not built again from 2400 to 2410 and back, in either copy. Narrower than 2400 it is built again at each width, in both.
- Coming back, 2402, 2400 and 2390 are to the pixel what they were going out.
- So nothing jumps that does not jump today, but the step at 2401 now also brings the stars in. STATED, from the figures above.

## (iii) The seam in three engines, 2560 by 1440 at 2

- How the seam is read: the sky drawn without its fade, then the two canvases drawn alone, each set in the test browser. At every pixel of the two fades the screen should show the two shares added.
- Chrome's engine: the sum holds to within 1.52 of 255 levels at 2560 by 1440 at 2, and to within 1.90 at every size drawn. MEASURED.
- Firefox's engine (159), at 2: the five counts are 12,924, 21,682, 0, 19,481, 8,187. The sum holds to within 1.94 levels. Beside the sky at the left it is Chrome's count. At the right it is 10 fewer, because Firefox draws today's dots that much smaller there. MEASURED.
- Why Firefox rounds the sum apart from Chrome: UNKNOWN. Reading the same fade in both on a machine with a graphics card would find out.
- Safari's engine as built for Linux (27.2), which is not Safari on a Mac. At 1 the four counts are Chrome's at 1 to the pixel. At 2 the test machine ran short of memory before a still could be taken. The page's own account there: two canvases of 592 by 2,753 and 6,923 stars, as in Chrome's engine. MEASURED.
- The two fades in Safari at 2: UNKNOWN. Opening the page in Safari on his Mac would find out.
- Is each star in the fades the sky's own, on its own pixel. In place: 525 stars found both in the sky without its fade and in the canvases alone. Taken together they stand within 0.06 of a screen pixel of each other. A single star reads up to 0.57 off where other light lies in the reading. MEASURED.
- In light, the left fade: of 21,656 pixels the left canvas lights, 6,444 are the sky's own to the level, 5,214 are one level off, in 9,453 the sky is brighter by 2 or more (the band, its glow, the bright stars: not carried on), in 574 the canvas is brighter by 2 or more, by 32 at the most. MEASURED.
- In light, the right fade: of 19,477, the same four are 10,418, 4,966, 3,724 and 369, by 12 at the most. MEASURED.
- The colours: the brightest pixel of the canvases is 187, 166, 140. In no pixel is blue or green above red, and in none are all three at 250 or more. MEASURED, at every size drawn.

## (iv) The looks

- The three looks counted at 2560 by 1440 at 2: the same five counts in each, to the pixel. See (i). MEASURED.
- His link's look drawn whole once: the home page with the land and the city at 2560 by 1440 at 1, on the sheet as TODAY, BEFORE and NEW. At 2 with the land the test machine runs out of memory (the browser's graphics process was stopped at 5.2 GB). So the close pairs on the sheet are at 2 with the land left out. MEASURED.
- His PC's size at a Scale of 100 percent, 3840 by 2160 at 1, is drawn with the land, in his link's look, and is on the sheet as a close pair. MEASURED.

## (v) Where the sky is not live

- Reduce motion, at 1: the sky is drawn 2 times and then stands as a picture, in BEFORE as well. The two canvases are painted there too, in 81 ms. The five counts are those with motion, and stars hidden is 0. MEASURED.
- No WebGL, at 1: 0 pixels NEW against BEFORE, and no canvas of stars in the page. MEASURED.
- The plain page, at 1: the same, 0 pixels and no canvas. MEASURED.
- The browser takes the graphics away, at 1: the two canvases and the page's mark go at once with the sky, and today's dots stand again. The screen is then BEFORE's to the pixel. MEASURED.
- The graphics come back: the canvases are painted again, in 88 ms, and the screen is the one at rest again to the pixel. MEASURED.
- So nothing new stands beside a sky that is not there. STATED, from the four lines above.
- ?fit=1 keeps its own sides: 0 pixels NEW against BEFORE at 2560 by 1440 at 1 and at 2560 by 1080 at 1. MEASURED.

## (vi) The page opening

- The canvases are painted in the sky's build, and the sky is first drawn in the next frame. So the stars and the sky reach the screen in the same frame. MEASURED, by counting the page's frames from its opening and marking the painting and the sky's first drawing among them.
- The frame: the 3rd of the test page and the 17th of the home page at 2560 by 1440 at 2. The 16th of the home page at 3840 by 2160 at 1. It held in each of 20 openings, in Chrome's, Firefox's and Safari's engines. MEASURED.
- The painting's time at 2560 by 1440 at 2: 198 to 240 ms in 9 openings (198, 198, 199, 203, 215, 216, 223, 226, 240). MEASURED.
- At 2560 by 1440 at 1: 80 to 117 ms in 10 openings, and 248 once, in the home page with the desk there. MEASURED.
- At 3840 by 2160 at 1: 339 to 406 ms in 4 openings. At 3072 by 1728 at 1.25: 272. At 3072 by 1728 at 1: 234. At 3440 by 1440 at 1: 171. At 2560 by 1441 at 1.5: 140. At 2560 by 1440 at 1.25: 113. At 2401 by 1440 at 1: 76. MEASURED.
- Firefox's engine at 2560 by 1440 at 2: 234 ms. Safari's engine for Linux: 366 and 407 at 2, 129 at 1. MEASURED.
- What it delays: the sky's first frame, by the painting's own time, and nothing else. Here that comes after 16 seconds and more of building the sky, on a machine with no graphics card. MEASURED.
- The painting's time and the sky's on his Mac and his PC: UNKNOWN. The page's own hook reads both there.

## (vii) Under the pointer

Home page at 2560 by 1440 at 2, the land left out, the pointer stopped 190 across and 350 down, in the left fade. All MEASURED.

- NEW, the pointer there against the pointer away: 0 pixels beside the sky at the left and at the right. 568,778 change in the left fade and 895,596 inside the sky.
- Six bands of the left fade, each 36 page pixels wide, from the sky's side inward: 268, 5,874, 25,755, 32,090, 37,840 and 52,141 pixels change by 8 levels or more. The hidden stars thin out toward the sky's side and end there.
- After the pointer has gone: 0 pixels beside the sky differ from before it came.
- NEW against BEFORE at the three moments (away, there, gone): 0 pixels inside the sky at each. Beside the sky the pointer changes 0 pixels in BEFORE as well.
- The test page at 2 and at 1: the same, 0 beside the sky.
- The sheet's close pair shows a streak at its foot with the pointer there. It is a galaxy of the hidden sky (deep.ts), in BEFORE as in NEW, and the sheet says so.

## Cost

- Memory, the two canvases at 4 bytes a pixel. STATED, by arithmetic from the canvases' sizes, which are MEASURED.
- 2560 by 1440 at 2: two of 592 by 2,753, 13,038,208 bytes.
- 2560 by 1440 at 1: two of 296 by 1,378, 3,263,104.
- 2560 by 1440 at 1.25: two of 370 by 1,722, 5,097,120.
- 2560 by 1441 at 1.5: two of 444 by 2,066, 7,338,432.
- 3072 by 1728 at 1: two of 552 by 1,667, 7,361,472.
- 3072 by 1728 at 1.25: two of 690 by 2,083, 11,498,160.
- 3440 by 1440 at 1: two of 736 by 1,378, 8,113,664.
- 3840 by 2160 at 1: two of 936 by 2,096, 15,694,848.
- 2401 by 1440 at 1: two of 217 by 1,378, 2,392,208.
- Your point 6 is taken: a canvas is no wider than the side and its fade, and no taller than the lowest row a star's light reaches (1,375.9 of the sky's 1,484.9 page pixels at 2560 by 1440). MEASURED, in the page.
- Memory in Safari on a Mac: UNKNOWN (RULES 6.11). Opening the page in Safari on his Mac would find out.
- A frame: none of the site's work. The canvases are painted once and never drawn again. STATED, from the code.
- What the browser spends a frame to lay the canvases over the page: UNKNOWN. On the test machine a frame at 2560 by 1440 at 2 took 1.8 to 4.6 seconds with the canvases shown and 2.2 to 3.6 with them hidden, which says nothing of a graphics card. MEASURED.
- Nothing is fetched. STATED, from the code.
- Bytes: the built script grows by 5,580, from 6,791,864 to 6,797,444. The style rules grow by 1,002, from 181,435 to 182,437. MEASURED, on the two builds.

## The land

All MEASURED. None of these is the piece. They are your floor on the dunes and their shadows (41 restless pixels), and one pixel on the land's rim.

- 2560 by 1440 at 1, the land drawn, NEW with its stars hidden against BEFORE: 0 pixels above the land's first row, 887 down. From there down, 4 pixels by 1 level, in one place on the sand at the dunes' foot (1717 to 1720 across, 1340 to 1345 down).
- BEFORE opened a second time against its own first opening, same size: 1 pixel by 1 level, in that place (1717 across, 1342 down). NEW with its stars hidden against BEFORE's second opening: 3 pixels by 1 level.
- TODAY against BEFORE at the same size, the whole screen: 4 pixels by 2 levels, in that same place, and nowhere else. Against BEFORE's second opening: 5 pixels by 2 levels.
- 3840 by 2160 at 1, the land drawn, NEW with its stars hidden against BEFORE: 3 pixels by 2 levels, on the same sand (2359 to 2360 across, 2059 to 2065 down).
- BEFORE opened a second time against its own first opening, same size: 2 pixels by 1 level (2357 to 2360 across, 2060 to 2063 down). NEW with its stars hidden against BEFORE's second opening: 4 pixels by 1 level.
- 1728 by 1117 at 2, the land drawn, NEW as it is against BEFORE: 7 pixels, by 7 levels at the most, all in the lowest 145 of 2,234 rows. 6 are on the sand at the dunes' foot. 1 is on the land's rim (1533 across, 2134 down, in the screen's pixels).
- BEFORE opened a second time against its own first opening, same size: 4 pixels, by 7 levels at the most, the rim's pixel among them.
- NEW against BEFORE's second opening: 3 pixels, by 1 level.
- NEW at that size has no canvas of stars and no mark in the page. MEASURED, in the page.
- At each of the three sizes every pixel of NEW against BEFORE lies within 7 pixels of one where BEFORE differs from itself: within 2 at the two sizes at 1, within 7 at his MacBook's.
- One pixel of the sand (1,639 across the middle 2,400, the same place at both sizes at 1) stood at 125, 126 and 127 in red over the seven openings: 125 and 125 in BEFORE's two at 2560 by 1440, 125 and 126 in its two at 3840 by 2160, 126 and 127 in NEW's, 127 in TODAY's.
- BEFORE's second openings at 1 were drawn at 15:10 to 15:21 UTC, after the sheet's first check, from the same server. git status read empty in its tree (97a6d91) once more before them.
- The rim's pixel flips by 7 levels between two openings of BEFORE alone. Whether it joins your floors is yours to say.

## The stream

- git diff --stat shows nothing under src/stream or src/whole. MEASURED.
- How the route is read: the home page opened at the top grade with the test machine's own drawing left out (every WebGL draw skipped), as in the packages before, then waited until the desk is there and the world has counted its first drawing. The route is planned from the page's layout and the desk's sums, not from pixels: STATED, from the code.
- 1728 by 1117 at 2, desk there, the home page in his link's look, four reads of each copy through the page's own hook: route 8ad838e654e9b3f6, landings 9af1261054897d0a, 19 landings, 3,887 places along its two sides, the page 9,958 tall. The same before and new. MEASURED.
- 2560 by 1440 at 1, desk there, where the piece is live, four reads of each copy: route 4b0ceea8e1503228, landings edc3619b4f67a685, 19 landings, 4,180 places, the page 13,391 tall. The same before and new. BEFORE has no canvas of stars in the page there, NEW has two of 296 by 1,378. MEASURED.

## Today's dots

- 21 stand on the screen at 2560 by 1440 at 2, 135 pixels in all: 7 beside the sky and 14 in its fades. Each is 2 to 4 screen pixels across, and the brightest stands at level 215. MEASURED.
- NEW: none from the top of the page down to 1,208 page pixels. From there they come back, dimmed at first, and from 1,387 down, where the sky's stars end, each stands as today. On the first screen 20 are gone and 1 is dimmed. MEASURED.
- The page scrolled 1000 down, at 1: below that second line 0 pixels differ. Above it 4,796 differ, the new stars and 2 pixels of today's dots. MEASURED.
- "Yes, with today's dots kept" is drawn on the sheet as a close pair and as a trio 3 times larger. It is drawn by a setting in the test browser. The patch as sent takes the dots away. If he picks that answer the patch loses the style rule that hides them, and I send it again. STATED.

## Yours to rule, each said on the sheet and none mended

- In the left fade some fine stars come up brighter than the sky has them: 574 of 21,656 pixels by 2 levels or more, by 32 at the most (369 of 19,477 at the right, by 12). The band's dust dims and reddens the sky's own fine stars (shaders.ts) and the canvases carry no dust. A new star just beside the sky also reaches a little way into the fade. Carrying the dust's sums into sides.ts would mend the first. STATED, from the code. The counts are MEASURED.
- The new stars do not breathe, where B's fine stars do. With the page's tool asked for the breath, at 23 and 26 seconds against 20: beside the sky 0 pixels change, inside the sky 62,443 and 55,577, in the left fade 858 and 770, in the right fade 1,735 and 2,013, by 6 and 8 levels at the most. BEFORE and NEW are alike inside. MEASURED.
- Not this piece's: at 2560 by 1440 at 2 the sky's own canvas is 2,971 rows, fitted by the browser into a box of 2,969.75 screen pixels, in BEFORE as in NEW. The two canvases are fitted the same way so that a star keeps its row. MEASURED.

## UNKNOWN

- The painting's time and the sky's on his Mac and his PC. The page's own hook reads both there.
- Memory in Safari on a Mac (RULES 6.11), and the two fades in Safari at 2. Opening the page in Safari on his Mac finds both.
- What a frame costs the browser to lay the canvases over the page on a graphics card. A frame time read on his Mac with the canvases shown and hidden finds it.
- Why Firefox's engine rounds the fades' sum apart from Chrome's.
- His PC monitor's Scale. Settings, then System, then Display on the PC says it. At 100, 125 and 150 percent the window is wider than 2400 and the piece shows. At 175 percent (2194 wide) and 200 percent (1920) it does not: STATED, by arithmetic from the style rule's own width, and not drawn.

## Screens

- Drawn: his monitor from his Mac, at 1440p (close pairs at 2 with the land left out, the whole first screen with the land at 1). His monitor from his PC, at 4K, at a Scale of 100 percent (3840 by 2160 at 1, with the land).
- Counted and not on the sheet as pictures: his PC's monitor at 125 percent (3072 by 1728 at 1.25) and at 150 percent (2560 by 1441 at 1.5), 3072 by 1728 at 1, 3440 by 1440 at 1, 2401 wide, his MacBook's screen (0 pixels away from the land), the default look and ?look=d alone.
- Not drawn: the whole first screen with the land at 2560 by 1440 at 2, his PC's monitor at 175 and 200 percent, the middle grade and the low grade, Safari on a Mac, Safari's engine at 2, his Mac and his PC themselves. A phone and an iPad: the canvases are never painted there. STATED, from the code.
