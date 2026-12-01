**What a visitor sees change.**

1. On a wide screen the first screen of the home page (the land and its city) is drawn sooner after the page is opened. Nothing else is meant to look different.
2. How much sooner is MEASURED on two test machines with no graphics card and on no machine of his: in Safari's engine the page's own mark "above shown" came 13,297 to 15,416 ms sooner in three openings a side (line 24), in Chrome's engine 27,731 ms sooner in one opening a side (line 30).
3. What he could see of its price: the page holds still for one mesh at a time while the first screen's files are unpacked (line 45); on a machine that draws slowly what lies under the first screen is ready later (lines 24 and 51); the stream can leave the core later (lines 55 and 60).
4. On his Mac and his PC each of these is UNKNOWN (line 68).
5. A phone and an iPad are shown the hero's world as pictures and unpack no file of it unless the address asks for it live, so nothing changes there (STATED, from the code: `pictured()` in `src/world/device.ts`; not drawn).

**The patch.**

6. Cut by landscape_proof_runner as `way-d.patch`, the fourth way tried of number 297: 3,917 bytes, sha256 23ec1768da5d247368a98c20b9df006dd0759a02d6d27a02f77dffa1b8389b2b.
7. Two files and no other, 15 lines in and 4 out (MEASURED, `git apply --numstat`): `src/pieces/world/files.ts` 10 in and 3 out, `src/pieces/world/index.ts` 5 in and 1 out. No file under `src/stream`.
8. `files.ts` (STATED, read in the patch): a new yes or no, `waitedFor`, and the function that sets it, `firstScreen(on)`, which is exported. In `back()`, which puts one packed block of a mesh back as it was, the two hand backs to the page (`await slice()`: one after each row of bytes, one after each share of 65,536 numbers) are made only while `waitedFor` is off.
9. `index.ts` (STATED, read in the patch): the import of `firstScreen`; and in `createWorld()`, where the parts are made in two helpings, the first helping's `await Promise.all(above.map(make))` now stands between `firstScreen(under.length > 0)` and a `finally` that says `firstScreen(false)`.
10. So the blocks are put back in one go only while the first of two helpings is made. A world made in one helping (one part alone, a close view, `?load=whole`, a page opened well under the hero) never says it. What lies under the first screen keeps the cut it has: a hand back once 6 ms have run.
11. Not touched: `load()` still hands back after each mesh; the numbers that come back; the order the parts are drawn in.

**Where it lies, and the exit codes.**

12. On release 4's head 6197664 as cut: `git apply --check` exit 0, MEASURED by the lead on the lead's machine. That commit is on no remote, so the reviewer has not read it.
13. On the reviewer's machine `git apply --cached --check` gives exit 0 against 0c53917, 96ec423 (release 3's head as fetched Nov 30 at 9:03 PM MT), cb541de (main), 84586b6 (the head of stream/pick-9) and d9badf6 (MEASURED). `files.ts` is one blob, 7119aaa, at all five.
14. On d9badf6 with the patch: typecheck 0, `npm test` 0 (its log ends ALL PASS), build 0; git status empty before the patch was laid and after it was taken off (MEASURED by landscape_proof_runner on its machine: `mend/logs/chain2.log`, `mend/logs/test-d.log`).
15. On 0c53917 with number 288's second form and the patch: typecheck 0, build 0 (MEASURED on the reviewer's machine).
16. `npm test` on release 4 with the patch: the lead runs it. UNKNOWN to the reviewer.

**The same numbers come back, and the first screen at rest. All MEASURED by landscape_proof_runner on its machine.**

17. The eleven world files unpack to the same sha256 with the patch as without, with `waitedFor` off and with it on: outside a browser, and in a bare page in both engines, six runs an engine.
18. At rest, the first screen alone, in Safari's engine at 1280 by 585 at ratio 2 (none of his screens), the city sharp and held: the still is the same bytes with the patch as without. Today's look: 2,050,388 bytes, sha256 878902d2dc21f46460802390fd4a9329179d16dfa0eadc1be4db2fde23583416. The new look, opened as `look=d&sky=deep`: 1,874,086 bytes, sha256 40d3b9296747a7e9a830988b7b7ccbe757481e4c1adac8db56ac886b8c3c7ca3. One still a side. The desk was not there on either side.
19. Not yet drawn: a held pair at his MacBook's screen with every piece made and the stream's own canvas read (line 71).

**Safari's engine, three openings a side, turn about (without, b, d).**

20. MEASURED by landscape_proof_runner on its test machine (4 cores, no graphics card, 3D drawn in software), Dec 1, 02:52 to 03:20 UTC. Milliseconds on the page's own clock.
21. The base is d9badf6. "Without" is d9badf6 as it is. "b" is way b, which unpacks every world file in one go. "d" is this patch.
22. The page is `/?hook=1&trace=1`, which has no cover. The window is 1280 by 585 at ratio 2, none of his screens. The page gave itself the middle grade in every opening. The pointer was not moved. No switch. A counter of the test's own was in the page (`mend/count.js`). Page errors 0.
23. The three marks, the frame callbacks, the hand backs and the longest stretches were read again by the reviewer from the records in the zip, with the proof runner's own script, and are the same. The two rows of holds begun by a file's arrival were not read again.

|  | without | b | d |
|---|---|---|---|
| "above shown" (the first screen is drawn) | 37,621 · 36,495 · 37,084 | 24,099 · 22,998 · 21,342 | 22,901 · 21,079 · 23,787 |
| "under made" | 55,921 · 56,907 · 56,033 | 56,885 · 53,775 · 52,015 | 58,343 · 53,537 · 54,799 |
| "under warmed" (what lies under is ready to draw) | 60,663 · 61,721 · 60,846 | 65,603 · 61,486 · 60,819 | 66,298 · 61,655 · 62,686 |
| from "under made" to "under warmed" | 4,742 · 4,814 · 4,813 | 8,718 · 7,711 · 8,804 | 7,955 · 8,118 · 7,887 |
| from the mark to "under made" | 18,300 · 20,412 · 18,949 | 32,786 · 30,777 · 30,673 | 35,442 · 32,458 · 31,012 |
| frame callbacks in that span: how many; ran (ms) | 18 · 22 · 21; 9,299 · 11,212 · 10,572 | 38 · 36 · 35; 19,917 · 18,935 · 17,722 | 44 · 38 · 36; 23,000 · 19,441 · 18,712 |
| frame callbacks from "under made" to "under warmed" | 11 · 10 · 11; 3,051 · 2,756 · 3,125 | 16 · 14 · 17; 4,520 · 3,615 · 4,578 | 14 · 15 · 15; 3,973 · 3,984 · 3,943 |
| longest stretch of the thread in the warming | 221 · 267 · 198 | 1,063 · 898 · 917 | 835 · 981 · 905 |
| longest stretch from the mark to "under made" | 1,080 · 903 · 659 | 264 · 311 · 343 | 261 · 226 · 247 |
| hand backs to the mark | 101 · 100 · 88 | 20 · 20 · 18 | 20 · 21 · 21 |
| frames of 200 ms or more to the mark | 30 · 27 · 28 | 3 · 1 · 0 | 1 · 0 · 2 |
| hold to the mark, begun by a file's arrival | 3 · 5 · 4 | 183 · 114 · 52 | 68 · 34 · 59 |
| the same after the mark | 6 · 7 · 16 | 264 · 311 · 343 | 6 · 5 · 122 |

24. Opening by opening (STATED, worked out from the marks): the first screen 14,720, 15,416 and 13,297 sooner with d. "Under made" later by 2,422, sooner by 3,370 and by 1,234: it does not hold. "Under warmed" later by 5,635, sooner by 66, later by 1,840.
25. With three more openings of the same base and window (4,008 and 6,877 later at 7:47 PM MT, 3,380 later with the second counter in the page): "under warmed" is later with d in five of six, by 1,840 to 6,877, and sooner in one by 66.
26. What holds in every one of the six is the span from "under made" to "under warmed": 3,074 to 5,495 longer with d.
27. Eight earlier openings of d and five without, the same base and window (`REPORT-d.md`): "above shown" 21,467 to 24,348 with d against 35,508 to 37,821.
28. The new look, opened as `look=d&sky=deep`, Safari's engine, one opening a side: "above shown" 29,558 with d against 42,958; "under made" 71,347 against 71,376. There the rock is of the first screen, so its file is unpacked in one go as well.

**Chrome's engine, one opening a side, turn about.**

29. MEASURED by landscape_proof_runner on the same machine, base, page and window (without 03:02, b 03:07, d 03:10 UTC Dec 1). The page gave itself the low grade. The test turned the request for the site's icon away (`*icon.svg*`). No switch. Page errors 0.

|  | without | b | d |
|---|---|---|---|
| "above shown" | 132,637 | 107,648 | 104,906 |
| "under made" · "under warmed" | 207,004 · 238,697 | 196,199 · 221,191 | 189,691 · 221,829 |
| hand backs to the mark | 49 | 26 | 24 |
| frames of 200 ms or more to the mark | 18 (29,834 ms) | 13 (21,765 ms) | 14 (22,258 ms) |
| hold to the mark, begun by a file's arrival · after | 1.3 · 3.8 | 24.9 · 50.5 | 48.4 · 10.5 |
| longest stretch of any beginning, to the mark · after | 268 · 81 | 249 · 79 | 240 · 76 |
| the browser's long tasks that hold no frame callback, to the mark: how many · longest | 22 · 6,243 | 16 · 7,288 | 17 · 904 |

30. With d the first screen is 27,731 sooner, "under made" 17,313 sooner and "under warmed" 16,868 sooner (STATED, worked out). It is one opening a side: whether the last two hold is UNKNOWN (line 74).
31. An earlier opening of each, 53 minutes apart and so no pair: "above shown" 138,332 without, 110,625 with b, 105,296 with d.

**The hold after the mark.**

32. What it is: after the first screen is shown, the longest time the page's thread was kept by an unpacking begun by a file's arrival. MEASURED by landscape_proof_runner.
33. Safari's engine, d, six readings: 29 · 6 · 6 · 5 · 122 · 6. Without, seven: 3 · 6 · 14 · 6 · 7 · 16 · 6. b, six: 304 · 96 · 294 · 264 · 311 · 343.
34. Chrome's engine: d 2.1 and 10.5; without 12 and 3.8; b 59.6 and 50.5.
35. The 122 is unnamed. It is one task that began with a file's arrival 2,505 ms after the mark and posted two hand backs, 88 and 122 ms in; they came back 2,087 and 2,059 ms later, so the machine was busy then. In the same opening the next arrivals read 3 and 4. The same first arrival reads 16 without and 17 with b. Which file it was is UNKNOWN: the counter in the page kept no name (line 73).
36. By the code the path after the mark is the one without the patch (STATED). In a bare page that path reads 8 · 18 · 8 in Safari's engine beside 9 · 14 · 9 without, and 9.3 · 9.9 · 9.4 in Chrome's beside 9.3 · 9.5 · 17.1 (MEASURED).

**The cause of the later "under warmed".**

37. The desk's mount and the first screen's frames share the page's one thread. MEASURED by landscape_proof_runner in Safari's engine, from line 24's openings and from one opening a side with the call stack kept at the end of every stretch of 150 ms or more (`mend/count2.js`), unless marked.
38. Once the first screen is shown each frame callback runs about half a second on that machine (503 to 523 ms; STATED, worked out). d shows the first screen 13,297 to 15,416 ms sooner, so that many more frames are drawn while what lies under is made: 8,140 to 13,701 ms more of frame callbacks from the mark to "under made" (15 to 26 more callbacks).
39. One stretch of 835 to 1,063 ms lies in the warming with b and d, and before "under made" without (659 to 1,080 ms). Its call stack ends in the desk's mount: 904 ms without, begun 6,026 ms before "under made"; 962 ms with d, begun 3,727 ms after it. With it come 3 to 5 more frame callbacks (818 to 1,228 ms).
40. The desk and the watch are made on the page's own time while the world is made, and come later on the clock with d: the desk by 9,506 ms, the watch by 5,718 (one opening a side). Why later was not measured: they wait on the same thread as the first screen's frames (STATED by the proof runner).
41. It is not the unpacking: after the mark d's files are put back with the cut they had (lines 33 and 36).
42. On a machine whose frames take a few milliseconds both would be small (STATED by the proof runner). On his machines: UNKNOWN.
43. With number 288's second form in the same release the desk and six more pieces are begun after the first screen on both sides, so this may read otherwise there. UNKNOWN (line 76).

**The whole of the trade.**

44. From the reviewer's read of the code at 0c53917 (STATED unless marked). The numbers that come back are the same. Only the hand backs inside `back()` go, and only while the first helping is made.
45. Each mesh of the first screen then holds the thread for its whole unpacking. MEASURED outside a browser on the reviewer's test machine (node, one core): 18 to 27 ms at longest (the city's stone); in the new look 37 to 39 ms (the rock; 35 to 49 in a second run made while the machine was busy). The six files together about 50 ms, about 87 ms in the new look.
46. The same in a browser, MEASURED by landscape_proof_runner in a bare page, each first screen file alone, its longest stretch, three runs. `towers-city.bin` 121 · 121 · 120 in Safari's engine and 33.7 · 37.4 · 29.4 in Chrome's; `land.bin` 25 · 26 · 26 and 14.7 · 8 · 7.7; `spire.bin` 19 · 18 · 18 and 3.6 · 5.5 · 5.1; `pyramid.bin` 6 · 6 · 6 and 1.1 · 1.1 · 1.1; `tower-step.bin` 4 · 4 · 4 and 1.1 · 1.3 · 1.3; `trees.bin` 1 · 1 · 2 and 0.3 · 0.2 · 0.3. In the new look `rock-s.bin` 190 · 205 · 211 and 46.2 · 57.0 · 60.8. Without the patch the longest stretch of any file read alone is 18 · 10 · 16 in Safari's engine and 11.8 · 9.3 · 9.1 in Chrome's.
47. In the site's own page the same reads less: the hold to the mark begun by a file's arrival is 68 · 34 · 59 in Safari's engine and 48.4 in Chrome's (the tables above).
48. Where it falls: under the cover, where it holds the cover's own motion; or, when the files come after the cover's cap of 15 s (`WAIT.most` in `Preloader.tsx`), over a page he may already be scrolling.
49. The launch pad's `debris.bin`, if it is read while the first helping is made, goes uncut as well: 62 meshes, each under 1 ms (MEASURED in node on the reviewer's machine; the whole file 6 to 13 ms). With number 288's second form the pad begins after the first helping, when the cut is fine again.
50. Memory: the same buffers are filled (STATED). Not measured.

**What lies under the first screen.**

51. A visitor who scrolls at once sees it unfinished for longer: by the first screen's gain and by what "under warmed" loses. From the first screen shown to what lies under being ready: 38,899 to 43,397 ms with d against 23,042 to 25,226 without (STATED, worked out from the marks of Safari's engine).
52. What he sees there meanwhile is what he sees without the patch (STATED, from the code at 0c53917): in today's look the planet's own still under the land; and no frame of the world is drawn while what lies under warms (`index.ts` 284), so rows scrolled into view stay as they were last drawn.
53. The small pieces (the desk and the rest) are not changed by the patch: the cover awaits them as it does without it (STATED).

**The stream's mount.**

54. The reviewer's line to the lead, as sent Nov 30 at about 8:46 PM MT: "The stream mounts when the world is whole or after 20 s (hero/stage.ts:43, 72): d moves it only inside 20 s, by what "under warmed" moves. MEASURED here (today's look, four a side): both met the 20 s wait (22.6 to 23.2 s; 23.4 to 24.9 s with d). How: unchanged; its plan reads the page alone."
55. In plain words (STATED, from the code at 0c53917): `mountHero()` in `src/hero/stage.ts` mounts the stream once the world says it is whole (`whole()`, which `index.ts` sets one frame after "under warmed"), or once 20 seconds have passed since the hero was mounted (`WAIT = 20`), whichever is first. It asks once a frame. On a machine that makes the whole world inside 20 seconds the stream's mount moves with d by what the world's being whole moves. On a machine that does not, the 20 seconds release it with the patch and without.
56. No file of the stream's is touched, and its route is planned from the page's own boxes, so how it runs is as it was (STATED).
57. The four a side. MEASURED on the reviewer's test machine (4 cores, no graphics card), Dec 1, 01:55 to 03:11 UTC: Chrome's engine, the plain page `/` with its cover, 1280 by 800 at ratio 1 (none of his screens), a fresh browser each visit, the page's own grade low, no switch, page errors 0. The base is 0c53917 with number 288's second form on both sides; "with d" adds this patch. Milliseconds from the visit's start.

|  | without d | with d |
|---|---|---|
| the stream's canvas is given its graphics (its mount) | 23,178 · 22,574 · 22,770 · 23,192 | 24,529 · 24,393 · 24,848 · 23,425 |
| the world's files are asked for | 21,154 · 20,979 · 20,460 · 10,179 | 10,333 · 10,272 · 10,359 · 10,281 |
| the cover is gone | 21,341 · 21,144 · 20,939 · 27,079 | 21,075 · 21,111 · 21,572 · 21,658 |
| the city is first seen in the window | 87,808 · 87,755 · 91,908 · 69,660 | 47,367 · 46,843 · 47,435 · 52,122 |
| from the files' ask to the city | 66,654 · 66,776 · 71,448 · 59,481 | 37,034 · 36,571 · 37,076 · 41,841 |

58. The gain on that machine (STATED, worked out): from the files' ask to the city 36,571 to 41,841 ms with d against 59,481 to 71,448 without.
59. Every one of the eight met the 20 second wait: the world was not whole by then (the city itself came at 46,843 at the soonest).
60. Even so the mount read later with d in every pairing, by 233 to 2,274 ms, 1,370 on average (STATED, worked out); the two ranges do not meet. Each side's own spread is 618 and 1,423. The wait is asked once a frame, and a frame comes when the thread is free. Which task held it was not measured.
61. That reading is not clean of a second thing: the world's files were asked for at about 10 s in all four visits with d and in one of four without, and at about 21 s in the other three. Why a visit is of the one kind or the other is UNKNOWN (line 77), and nothing in the patch touches it (STATED). The one visit without d of the early kind read 23,192: d's four are later than it by 233 to 1,656.
62. So on a test machine this row says how the 20 second wait falls, and nothing of a machine that makes the world inside 20 seconds (line 69).

**The word, and its bars.**

63. Given in his place by the chat he keeps his projects in, Nov 30 at 8:58 PM MT, as the lead passed it to the reviewer at 9:00 PM MT (the reviewer did not read that chat). Its answer, and not his words: "yes, lay it on release 4, held, with the line about the stream's mount written into its note, as you recommend."
64. Its first bar, in its words: "Release 4's proof reads the stream's mount time three openings a side, with d and without, in both engines. A mount later than today's by more than the openings' own spread comes to me before any merge."
65. Its second: "Add the reading d exists for: the first screen's arrival, with d and without, three openings a side, both engines, so the gain is MEASURED beside the cost."
66. Its third: "This word covers no file under src/stream. If d turns out to need one, stop."
67. Its fourth: "It does not release release 4; that still waits on its own gate."

**UNKNOWN, and what would find each.**

68. His machines (his MacBook's screen, his monitor from his Mac, at 1440p, his monitor from his PC, at 4K): how much sooner the first screen comes, how long a mesh holds the thread, when what lies under is ready, when the stream mounts. The page's own marks read on that machine with `?hook=1&trace=1`, three openings a side, would say. Not asked of him.
69. The stream's mount on a machine that makes the whole world inside 20 seconds. Neither test machine does: on the proof runner's the soonest "under warmed" is 58,803 ms (Safari's engine), and on the reviewer's the first screen alone came at 46,843 at the soonest (Chrome's engine). So no row drawn on them says. A machine with a graphics card would.
70. The first two bars on release 4 itself: the stream's mount and the first screen's arrival, three openings a side in both engines, with d and without. Ordered Nov 30 at 8:59 PM MT; not drawn when this note was written.
71. At rest at his MacBook's screen (1728 by 1117 at 2) with every piece made, the window and the stream's own canvas, d against without: a held pair, three openings a side. Ordered at the same hour; not drawn when this note was written.
72. `npm test` on release 4 with the patch: one run, the lead's (line 16).
73. Which file the 122 of line 35 was: one more opening with the second counter (`mend/count2.js` keeps each arrival's length) that shows the same stretch.
74. Whether Chrome's engine has "under made" and "under warmed" sooner with d, as its one opening a side read: three openings a side, turn about.
75. Why the desk and the watch come later on the clock with d (line 40): the call stacks of the frames between, in one opening a side.
76. "Under warmed" and the desk's mount with number 288's second form beside d: three openings a side with `?trace=1`, on the release that holds both.
77. Why a visit asks for the world's files at about 10 s or at about 21 s on the reviewer's machine: a record of who asks for the nine code files that run late.
78. The new look in Chrome's engine: not drawn. One opening a side would say.
79. Whether d shows the first screen later than b: UNKNOWN from eight a side (b 21,361 to 23,665; d 21,467 to 24,348). b is not what is laid: its hold after the mark is 264 to 343 ms.

**Sources.**

80. landscape_proof_runner's two reports, `REPORT-d.md` (made Dec 1, 02:13 to 02:47 UTC) and `REPORT-d2.md` (02:52 to 03:20 UTC), with their records and scripts, inside `mend-d-data.zip` (192,475 bytes, sha256 ec5287f07405231a4f93af6776c6c2c3373ff7d5aa376a06a2daf44c78823e74) and `mend-d2-data.zip` (250,579 bytes, sha256 9ae7c66230c8e592377139871616115261103e34bc7f0529eafebc793f1dbb53). Kept by the lead; not in the repository.
81. Its machine, as its reports say: 4 cores, 7,957 MiB, no graphics card. Safari's engine is the test driver's own WebKit build (webkit-2388) drawing through Mesa; Chrome's engine is the test driver's Chromium (chromium-1254) drawing through SwiftShader. No switch in either.
82. The reviewer's read of the code at 0c53917 (sent to the lead Nov 30 at about 8:46 PM MT), its unpacking times in node, and its eight plain visits. Its machine: 4 cores, 7.9 GB, no graphics card; Chrome's engine as the test driver starts it, no switch of the reviewer's.
83. No machine of his was used for any figure here.
