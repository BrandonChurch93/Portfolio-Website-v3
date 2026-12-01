**This note was revised on Dec 1 (UTC), after release 4 itself was read.**

- The note as filed in 15e5e17 is 22,327 bytes, sha256 ff002b9db9f53d866b99b00f25254d8098cd77527a1a213dee909c09cd6a7227.
- Lines 1 to 83 keep their numbers. Changed: lines 2, 3, 12, 16, 19, 54, 55, 60, 61, 62, 69, 70, 71, 72, 76 and 77. What is added to a line begins "Since" or stands in brackets at its end. Line 55 is written again and says what was wrong.
- Lines 84 to 153 are new: release 4 itself, why an opening is early or late, the lead's rulings. Hours in them are UTC unless a line says MT.

**What a visitor sees change.**

1. On a wide screen the first screen of the home page (the land and its city) is drawn sooner after the page is opened. Nothing else is meant to look different.
2. How much sooner is MEASURED on two test machines with no graphics card and on no machine of his: in Safari's engine the page's own mark "above shown" came 13,297 to 15,416 ms sooner in three openings a side (line 24), in Chrome's engine 27,731 ms sooner in one opening a side (line 30). Since Dec 1, on release 4 itself, on the reviewer's test machine at 1280 by 800 at ratio 1, three openings a side (MEASURED): 40,523 to 46,947 ms sooner in Chrome's engine (line 103); in Safari's engine 12,114 and 11,995 sooner in two rounds and 9,940 in a fourth, the first round's 31,513 not leaned on (line 105).
3. What he could see of its price: the page holds still for one mesh at a time while the first screen's files are unpacked (line 45); on a machine that draws slowly what lies under the first screen is ready later (lines 24 and 51); the stream can leave the core later (lines 55 and 60). Since Dec 1: on release 4 itself the stream's mount read no later with d beyond the openings' own spread, in either engine (MEASURED; line 95). Line 60's reading, on number 288's second form, is neither cleared nor confirmed (line 137).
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

12. On release 4's head 6197664 as cut: `git apply --check` exit 0, MEASURED by the lead on the lead's machine. That commit is on no remote, so the reviewer has not read it. Since Dec 1: the reviewer has that commit from the lead's bundle. There `git apply --cached --check` gives exit 0, and the patch laid gives the two files as 15e5e17 holds them (MEASURED on the reviewer's machine; line 85).
13. On the reviewer's machine `git apply --cached --check` gives exit 0 against 0c53917, 96ec423 (release 3's head as fetched Nov 30 at 9:03 PM MT), cb541de (main), 84586b6 (the head of stream/pick-9) and d9badf6 (MEASURED). `files.ts` is one blob, 7119aaa, at all five.
14. On d9badf6 with the patch: typecheck 0, `npm test` 0 (its log ends ALL PASS), build 0; git status empty before the patch was laid and after it was taken off (MEASURED by landscape_proof_runner on its machine: `mend/logs/chain2.log`, `mend/logs/test-d.log`).
15. On 0c53917 with number 288's second form and the patch: typecheck 0, build 0 (MEASURED on the reviewer's machine).
16. `npm test` on release 4 with the patch: the lead runs it. UNKNOWN to the reviewer. Since Nov 30 at 9:36 PM MT, answered: exit 0, ALL PASS, MEASURED by the lead on the lead's machine (line 84).

**The same numbers come back, and the first screen at rest. All MEASURED by landscape_proof_runner on its machine.**

17. The eleven world files unpack to the same sha256 with the patch as without, with `waitedFor` off and with it on: outside a browser, and in a bare page in both engines, six runs an engine.
18. At rest, the first screen alone, in Safari's engine at 1280 by 585 at ratio 2 (none of his screens), the city sharp and held: the still is the same bytes with the patch as without. Today's look: 2,050,388 bytes, sha256 878902d2dc21f46460802390fd4a9329179d16dfa0eadc1be4db2fde23583416. The new look, opened as `look=d&sky=deep`: 1,874,086 bytes, sha256 40d3b9296747a7e9a830988b7b7ccbe757481e4c1adac8db56ac886b8c3c7ca3. One still a side. The desk was not there on either side.
19. Not yet drawn: a held pair at his MacBook's screen with every piece made and the stream's own canvas read (line 71). Since Dec 1: it is being drawn as this note is revised and is not read yet (line 71).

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

54. The reviewer's line to the lead, as sent Nov 30 at about 8:46 PM MT: "The stream mounts when the world is whole or after 20 s (hero/stage.ts:43, 72): d moves it only inside 20 s, by what "under warmed" moves. MEASURED here (today's look, four a side): both met the 20 s wait (22.6 to 23.2 s; 23.4 to 24.9 s with d). How: unchanged; its plan reads the page alone." (Incomplete where it says what mounts the stream: line 55.)
55. In plain words (STATED, from the code; `src/whole/hub.ts` and `src/hero/stage.ts` are the same files at 0c53917, 6197664 and 15e5e17, MEASURED). On a wide screen the home page's one stream is mounted by `createHub()` in `src/whole/hub.ts` (line 95), on the hand-in that makes four: Work's parts, Skills' plan, Contact's plan and the hero's plan (lines 93 and 117 to 120). `mountHero()` in `src/hero/stage.ts` hands the hero's plan in once the world says it is whole (`whole()`, which `index.ts` sets at the end of the turn that marks "under warmed"), or once 20 seconds have passed since the hero was mounted (`WAIT = 20`; lines 43 and 71 to 74), whichever is first. It asks once a frame. So the mount comes with the last of the four. Where the hero is last and the machine makes the whole world inside 20 seconds, the mount moves with d by what the world's being whole moves. Where the 20 seconds run out first, or Skills or Contact is last, d does not move it by this road. The other road is the page's one thread: each of the four hand-ins waits its turn on it, and the hero's is asked once a frame (line 60). (Corrected Dec 1. As filed this line said that `mountHero()` mounts the stream, which it does only on a page with no hub, and that `whole()` is set one frame after "under warmed".)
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
60. Even so the mount read later with d in every pairing, by 233 to 2,274 ms, 1,370 on average (STATED, worked out); the two ranges do not meet. Each side's own spread is 618 and 1,423. The wait is asked once a frame, and a frame comes when the thread is free. Which task held it was not measured. Since Dec 1: this stands as measured where it was measured, on 0c53917 with number 288's second form. On release 4 itself, which does not hold that form (line 87), the mount read no later with d beyond the openings' own spread (line 95). The one does not answer the other: on the second form the world's files were asked for before the mount (line 57's table), and on release 4 in Chrome's engine after it (line 99). By the lead's ruling this row is neither cleared nor confirmed, and it is read again when release 4 holds the second form (line 137). The task that held the thread on release 4: lines 121 to 125.
61. That reading is not clean of a second thing: the world's files were asked for at about 10 s in all four visits with d and in one of four without, and at about 21 s in the other three. Why a visit is of the one kind or the other is UNKNOWN (line 77), and nothing in the patch touches it (STATED). The one visit without d of the early kind read 23,192: d's four are later than it by 233 to 1,656. Since Dec 1: release 4 shows two kinds as well in Chrome's engine, at other times (the files asked for at 38 to 44 s or at 62 to 69 s), and there their cause is MEASURED: a race of 5 to 57 ms at about 2 s, which is not d's (lines 110 to 117). Whether the same race rules on the second form is UNKNOWN: it was not traced there. If it does, that all four with d were early and three of four without were late was not d's doing, and line 60 compared two kinds as much as two heads (STATED). What would part them: line 138.
62. So on a test machine this row says how the 20 second wait falls, and nothing of a machine that makes the world inside 20 seconds (line 69). Since Dec 1: so do release 4's own rows (line 130).

**The word, and its bars.**

63. Given in his place by the chat he keeps his projects in, Nov 30 at 8:58 PM MT, as the lead passed it to the reviewer at 9:00 PM MT (the reviewer did not read that chat). Its answer, and not his words: "yes, lay it on release 4, held, with the line about the stream's mount written into its note, as you recommend."
64. Its first bar, in its words: "Release 4's proof reads the stream's mount time three openings a side, with d and without, in both engines. A mount later than today's by more than the openings' own spread comes to me before any merge."
65. Its second: "Add the reading d exists for: the first screen's arrival, with d and without, three openings a side, both engines, so the gain is MEASURED beside the cost."
66. Its third: "This word covers no file under src/stream. If d turns out to need one, stop."
67. Its fourth: "It does not release release 4; that still waits on its own gate."

**UNKNOWN, and what would find each.**

68. His machines (his MacBook's screen, his monitor from his Mac, at 1440p, his monitor from his PC, at 4K): how much sooner the first screen comes, how long a mesh holds the thread, when what lies under is ready, when the stream mounts. The page's own marks read on that machine with `?hook=1&trace=1`, three openings a side, would say. Not asked of him.
69. The stream's mount on a machine that makes the whole world inside 20 seconds. Neither test machine does: on the proof runner's the soonest "under warmed" is 58,803 ms (Safari's engine), and on the reviewer's the first screen alone came at 46,843 at the soonest (Chrome's engine). So no row drawn on them says. A machine with a graphics card would. Since Dec 1: every opening on release 4 itself met the 20 second wait as well, in both engines (line 130). By the lead's ruling the limit stands as UNKNOWN and is named, no head is pushed for a hosted machine, and his PC would say (line 135).
70. The first two bars on release 4 itself: the stream's mount and the first screen's arrival, three openings a side in both engines, with d and without. Ordered Nov 30 at 8:59 PM MT; not drawn when this note was written. Since Dec 1: drawn, 04:57 to 06:25 UTC (lines 88 to 109).
71. At rest at his MacBook's screen (1728 by 1117 at 2) with every piece made, the window and the stream's own canvas, d against without: a held pair, three openings a side. Ordered at the same hour; not drawn when this note was written. Since Dec 1: it is being drawn as this note is revised, 15e5e17 against 6197664, begun at 06:39 UTC. Not read yet: UNKNOWN.
72. `npm test` on release 4 with the patch: one run, the lead's (line 16). Since Nov 30 at 9:36 PM MT: run by the lead, exit 0 (MEASURED by the lead; line 16).
73. Which file the 122 of line 35 was: one more opening with the second counter (`mend/count2.js` keeps each arrival's length) that shows the same stretch.
74. Whether Chrome's engine has "under made" and "under warmed" sooner with d, as its one opening a side read: three openings a side, turn about.
75. Why the desk and the watch come later on the clock with d (line 40): the call stacks of the frames between, in one opening a side.
76. "Under warmed" and the desk's mount with number 288's second form beside d: three openings a side with `?trace=1`, on the release that holds both. Since Dec 1: and with them the stream's mount of line 60 (line 138).
77. Why a visit asks for the world's files at about 10 s or at about 21 s on the reviewer's machine: a record of who asks for the nine code files that run late. Since Dec 1: answered for release 4 in Chrome's engine (lines 110 to 117). On number 288's second form itself it was not traced: UNKNOWN (line 138).
78. The new look in Chrome's engine: not drawn. One opening a side would say.
79. Whether d shows the first screen later than b: UNKNOWN from eight a side (b 21,361 to 23,665; d 21,467 to 24,348). b is not what is laid: its hold after the mark is 264 to 343 ms.

**Sources.**

80. landscape_proof_runner's two reports, `REPORT-d.md` (made Dec 1, 02:13 to 02:47 UTC) and `REPORT-d2.md` (02:52 to 03:20 UTC), with their records and scripts, inside `mend-d-data.zip` (192,475 bytes, sha256 ec5287f07405231a4f93af6776c6c2c3373ff7d5aa376a06a2daf44c78823e74) and `mend-d2-data.zip` (250,579 bytes, sha256 9ae7c66230c8e592377139871616115261103e34bc7f0529eafebc793f1dbb53). Kept by the lead; not in the repository.
81. Its machine, as its reports say: 4 cores, 7,957 MiB, no graphics card. Safari's engine is the test driver's own WebKit build (webkit-2388) drawing through Mesa; Chrome's engine is the test driver's Chromium (chromium-1254) drawing through SwiftShader. No switch in either.
82. The reviewer's read of the code at 0c53917 (sent to the lead Nov 30 at about 8:46 PM MT), its unpacking times in node, and its eight plain visits. Its machine: 4 cores, 7.9 GB, no graphics card; Chrome's engine as the test driver starts it, no switch of the reviewer's.
83. No machine of his was used for any figure here.

**Release 4 itself. Where the piece lies.**

84. Laid by the lead as commit 15e5e17 on 6197664, release 4's head, held and on no remote (STATED by the lead, Nov 30 at 9:36 PM MT). The lead's own readings there: the patch lay as cut, `git apply --check` 0, typecheck 0, `npm test` 0 (ALL PASS). MEASURED by the lead on the lead's machine. Of the three the reviewer ran the apply check alone (line 85); the build's own type check is in line 86.
85. The reviewer has both heads from the lead's bundle, `release4-15e5e17-above-main-cb541de.bundle`: 231,060 bytes, sha256 728febf1e9cd6d01628e603cfc3dbd7af2f8ad035c671ffbffbfe26a69fdb214 (MEASURED on the reviewer's machine, and the same as the lead STATED). Read from it (MEASURED): the parent of 15e5e17 is 6197664; under `src` the two differ in `src/pieces/world/files.ts` (10 lines in, 3 out) and `src/pieces/world/index.ts` (5 in, 1 out) and in no other file; `git apply --cached --check` of the patch of line 6 against 6197664's tree gives exit 0, and the patch laid there gives the two blobs that 15e5e17 holds (bef3110 and 3fbabd4). Outside `src` the commit adds this note as filed, the same bytes as the head of this note names, and lines of BRIEF.md, LOG.md and RULES.md.
86. Build 0 at both heads on the reviewer's machine, the build's own type check with it (MEASURED, Dec 1, 04:41 UTC). Every opening below ran on those two builds. git status read empty in each tree before its build and before every opening that stands in a table, and reads empty again as this note is revised (MEASURED; the readings before the openings are kept in the series' own records, the one before each build is not). Before the sixteen openings that stand in no table the reading was made and not kept (STATED); they lie between readings that were.
87. Release 4 does not hold number 288's second form. That form, as the reviewer holds it, changes two files, `src/components/PieceView.tsx` and `src/world/loading.ts`, and both are the same blobs at 6197664 and 15e5e17 as at 0c53917 (MEASURED). So line 57's rows and the rows below were read on different code.

**Release 4 itself. The head of both tables.**

88. With d is 15e5e17. Without d is its parent, 6197664. Production builds. Turn about (without d, then with d), three rounds, a fresh server and a fresh browser for every opening, one browser at a time. MEASURED on the reviewer's test machine (line 151), and on no machine of his.
89. The page is the plain page `/` with its cover, opened at its top, the clock running. The window is 1280 by 800 at ratio 1, none of his screens. The page gave itself the low grade in every opening on both sides (MEASURED, read from the page at each opening's end).
90. No switch of the reviewer's in either engine. The test driver starts Chrome's engine with its own settings, among them `--enable-unsafe-swiftshader`, which lets a machine with no graphics card draw the 3D in software. Safari's engine was started by the driver with nothing added by the reviewer. The pointer was never moved: the test tool puts no pointer over the page until it is told to move one, so there was none to park. Page errors 0 in every opening (MEASURED).
91. Chrome's engine: Dec 1, 04:57 to 05:22 UTC. The screen's own picture was read all through each opening, the same on both sides. That costs time, so these times are longer than an opening left alone (STATED). Safari's engine: 06:12 to 06:18 UTC. There the screen's picture was not read while an opening ran; two stills an opening were asked for, both after the two things measured were known.
92. What the test adds to the page: listeners only (when a canvas is first asked for its graphics, each frame's time, the cover's states, when a piece's box is first watched, when each code file has run). It draws nothing, changes nothing the page reads and is the same on both sides (STATED, from the test's own script). It changes no file of the site's.
93. Every time below is in ms from the opening's start, by the page's own clock, for openings 1 · 2 · 3. The rows compare two heads on one machine and say no speed of his machines (STATED).

**Release 4 itself. The stream's mount, that chat's first bar (line 64).**

94. The mount is the moment the stream's own canvas is first asked for its graphics (`mountStream` in `src/stream/stream.ts`). MEASURED.

|  | without d (6197664) | with d (15e5e17) |
|---|---|---|
| Chrome's engine: the stream's mount | 29,395 · 28,952 · 31,066 | 29,727 · 28,910 · 31,086 |
| its least to most | 2,114 | 2,176 |
| the last to hand in | Contact · Contact · hero | Contact · Contact · Contact |
| the hero's own code ran | 2,150 · 2,157 · 5,353 | 2,220 · 2,234 · 2,146 |
| Safari's engine: the stream's mount | 22,515 · 22,958 · 22,919 | 22,707 · 23,029 · 21,859 |
| its least to most | 443 | 1,170 |
| the last to hand in | hero · hero · hero | hero · hero · hero |
| the hero's own code ran | 1,727 · 1,325 · 1,455 | 1,287 · 1,429 · 1,382 |
| the mount, counted from the hero's code | 20,788 · 21,633 · 21,464 | 21,420 · 21,600 · 20,477 |

95. Opening by opening, d against without (STATED, worked out): in Chrome's engine later by 332, sooner by 42, later by 20; in Safari's engine later by 192, later by 71, sooner by 1,060. Against the bar: the most that d is later is 332 beside a spread of 2,114 without d in Chrome's engine, and 192 beside a spread of 443 in Safari's. So the mount is not later with d by more than the openings' own spread, in either engine (MEASURED). The bar's "today's" is read as release 4 without d (line 134).
96. A fourth round in Safari's engine, d going first (06:18 and 06:19 UTC): the mount 22,598 with d and 23,643 without (MEASURED).
97. Safari's engine, how the row reads (line 55): Skills and Contact hand in at 4 to 8 s and the hero is the last in all eight openings. The mount is the hero's code time, the 20 s, and the wait for the next frame, 0.5 to 2.0 s. So the row is the hero's wait and nothing else (MEASURED).
98. Chrome's engine, how the row reads: the code of Skills and of Contact is served late, behind frames that take 3 to 6 s each on this machine, and Contact is the last to hand in in five openings of six (MEASURED, by the call stack kept at the mount).
99. In Chrome's engine d cannot have moved the mount on this machine. d changes how the first screen's files are unpacked, and no file of the world was asked for before the mount in any of the six: the latest mount is 31,086 and the soonest asking 39,415. The differences in the row are the openings' own (STATED, from the code, on MEASURED times).
100. In Safari's engine the mount comes while the first screen is being made, on both sides. The first screen's files were all answered by 8,163 to 9,640. The files under the first screen were not asked for until 27,562 to 29,429 with d and 39,531 to 48,440 without (MEASURED, eight openings). The two frames either side of the moment the 20 s ran out were 1,703 · 1,973 · 2,098 apart without d and 1,560 · 2,003 · 1,019 apart with d: no further apart with d (MEASURED). Whether the unpacking itself was still running when the 20 s ran out: UNKNOWN (line 139).
101. Three openings understate the spread in Chrome's engine. Twelve short openings, traced for their first seconds and standing in no table (line 114), read mounts of 23,974 to 31,155 without d (mean 28,066) and 23,678 to 35,347 with d (mean 29,358). The means differ by 1,292, inside either side's own spread (7,181 and 11,669). The latest with d, 35,347, is an opening whose hero code ran late, at 13,697, before anything d changes runs (MEASURED; the means and spreads STATED, worked out).

**Release 4 itself. The first screen's arrival, that chat's second bar (line 65).**

102. "Drawn by the page" is the turn in which the world draws its first frame (`src/pieces/world/index.ts`, the lines after `await stage.warm()`, the same at both heads). "In the screen's own picture" is read from the picture the browser sends to the screen. MEASURED.

|  | without d (6197664) | with d (15e5e17) |
|---|---|---|
| Chrome's engine: the first screen drawn by the page | 192,796 · 189,481 · 189,727 | 145,849 · 148,958 · 143,301 |
| the city in the screen's own picture | 204,660 · 200,968 · 201,544 | 157,693 · 160,714 · 156,378 |
| the world's files first asked for | 69,317 · 67,387 · 39,415 | 42,484 · 42,001 · 40,858 |
| Safari's engine: the first screen drawn by the page | 61,151 · 43,865 · 44,324 | 29,638 · 31,751 · 32,329 |
| the world's files first asked for | 9,578 · 8,575 · 8,650 | 8,113 · 8,786 · 9,061 |

103. Chrome's engine: the first screen is drawn 46,947 · 40,523 · 46,426 sooner with d, and the city is in the screen's own picture 46,967 · 40,254 · 45,166 sooner (STATED, worked out from MEASURED times).
104. That gain is d's own and not the kind's (line 114). The three with d were all of the early kind, so a fourth with d was opened the same way (06:20:41 UTC) and fell in the late kind, its files asked for at 66,588: drawn by the page at 145,329 and the city in the screen's picture at 156,611, like the three early ones; its mount 29,093, Contact the last. Without d the one early opening, opening 3, read 189,727, like the two late ones (MEASURED, one opening each).
105. Safari's engine: the first screen is drawn 31,513 · 12,114 · 11,995 sooner with d (STATED, worked out). Round 1's opening without d stands apart, 61,151 beside 43,865 and 44,324; it was that engine's first start of the series. So a fourth round was run with d going first: 31,821 with d and 41,761 without, sooner by 9,940 (MEASURED). The gain in this engine is about 10 to 12 s on this machine, and round 1's 31,513 is not leaned on. Why that one opening was slow: UNKNOWN (line 140).
106. In Safari's engine the screen's own picture was not read while an opening ran. One still, asked 3.6 to 3.9 s after the page first drew the city, shows the city in all eight openings (MEASURED, by looking at two and by the stills' levels in all eight). When the city first reached the screen inside that gap: UNKNOWN (line 141).
107. In Safari's engine the world's files are asked for at 8 to 10 s in every opening on both sides. No two kinds were seen in this engine (MEASURED, eight openings).
108. Beside the two bars, Chrome's engine. The cover began to lift at 67,789 · 67,348 · 41,053 without d and 42,465 · 41,983 · 40,840 with d. That is the kind's and not d's: the cover went with the kind in 22 of 23 openings (line 114). The page was freed at 30,243 · 29,473 · 31,049 without d and 30,820 · 29,469 · 31,626 with d: no difference beyond the spread (MEASURED).
109. Beside the two bars, Safari's engine. The page was freed at 16,099 · 16,738 · 16,546 without d and 16,377 · 16,746 · 17,467 with d, and the cover was gone at 19,959 · 20,973 · 19,439 and 21,110 · 19,627 · 20,826: no difference (MEASURED). On both sides the cover is gone before the page first draws the city, by 22,892 to 41,192 without d and by 8,528 to 12,124 with d (STATED, worked out). What the first screen shows in between was not looked at: UNKNOWN (line 142).

**Why an opening asks for the world's files early or late (line 77). Chrome's engine on release 4.**

110. Who asks for the nine late code files: the world's own code. Each part's code is asked for by `import('./parts/<name>')` in the `loaders` table of `src/pieces/world/index.ts` (lines 75 to 87 without d, 76 to 88 with d) when `make` runs for that part, out of `await Promise.all(above.map(make))` (line 478 without d, 482 with d). MEASURED: the browser's own trace keeps the call stack of the asking (one whole traced opening a side, 05:26 and 05:35 UTC; how a place in the source was found: line 152).
111. When: as soon as the world's own code has run, at 2,198 to 10,715 in the tables' six. The server answers within about 30 ms (MEASURED).
112. Then they wait their turn. The page's one thread serves its line in the order things came. Each frame goes to the head of the line, and on this machine a frame's own task takes 1.4 to 9 s, nearly all of it the page's thread waiting for the drawing side to take the frame. So between two frames one long task gets in, or a few short ones (MEASURED, trace).
113. What stands ahead of the nine in the late kind: the answers of the plates' helper thread, eleven tasks of 0.1 to 3.1 s each, in which the metal plates' lettering is made (`src/metal/sdf.ts`, line 38, going on into `src/metal/renderer.ts`, lines 785 to 854). With a frame between each they take about 27 to 30 s to pass (MEASURED by call stack, one whole traced opening a side).
114. The nine first is the early kind: the world's files are asked for at 37,993 to 43,988 (nine openings). The plates first is the late kind: 62,250 to 69,317 (fourteen openings). MEASURED in 23 openings: the tables' six, the two whole traced ones, fourteen short ones traced for their first seconds (two, then twelve turn about) and the fourth with d of line 104. All at the heads, the page, the window and the grade of lines 88 and 89, with no switch of the reviewer's, the pointer never moved and 0 page errors.
115. What settles the order is a race of 5 to 57 ms at about 2 s. The page gives the helper its 22 jobs once it has served the browser's word that the helper's script has run. If the helper is ready before the last of the 27 pieces' code answers is seen, its word is served soon (at 2,068 to 2,246 in eight openings, at about 13 s in two) and the helper's answers stand in line ahead of the nine: late. If it is ready after, its word is served 27,437 to 38,314 in, back to back with the nine's arrival: early (MEASURED, trace).
116. That rule held in 15 of 16 traced openings (MEASURED). The one where it did not: without d, the helper ready 23.8 ms after the last answer and its word served at 28,552, yet the files asked for at 65,632. Why: UNKNOWN (line 143).
117. It is not d's. With d 5 of 12 openings were early; without d 4 of 11 (MEASURED). And what d changes runs only when a world file is unpacked, which is after the files are asked for and long after the race; before that d sets one yes or no (lines 8 and 9) and nothing else (STATED, from the code at 15e5e17).
118. Why the first five openings with d were all early and the next seven all late: UNKNOWN (line 144). It follows neither the head, nor the place in the round, nor the way the opening was read (MEASURED).
119. What it means for the mount: the kind is settled at about 2 s and shows from 38 s on, and the mount comes at 23 to 35 s. In the late kind one plate's making can get in ahead of the frame the hero hands in on (seen once, 3,091 ms, in the whole traced opening without d). Beyond that the mount does not follow the kind: in the twelve short openings the early kind's mounts were 31,155, 29,473 and 23,974 and the late kind's 23,678 to 35,347 (MEASURED).
120. What it means for the first screen: the same work stands before it in both kinds, the plates and the unpacking, in another order. Line 104 shows it (MEASURED).

**The task that held the thread when the 20 seconds ran out.**

121. Chrome's engine, both sides, every opening: a frame's own task. The 20 s ran out inside it, and the hero handed in on the next frame (MEASURED where the hand-in itself was kept: the two whole traced openings and the twelve short ones of line 101).
122. The tables' six (MEASURED by the page's own long-task records and frame times; these six were not traced). The frame's task in flight when the 20 s ran out began at 20,288 · 19,973 · 25,231 and was 2,999 · 2,952 · 5,589 long without d. With d it began at 20,420 · 19,796 · 19,482 and was 3,215 · 2,920 · 5,888 long.
123. The two whole traced openings (MEASURED, trace; they stand in no table). Without d: the 20 s ran out inside a frame's task 5,949 long, of which 5,943 is "Commit", the page's thread waiting for the drawing side to take the frame; then came Contact's code (2 ms) and one plate's making (3,091 ms); the hero handed in on the next frame; the mount 32,695, the hero the last. With d: inside a frame's task 2,978 long ("Commit" 2,975); the hero handed in on the next frame, whose task was 5,646 long ("Commit" 5,643); then Skills' code at 28,164 and Contact's at 28,227; the mount 28,253, Contact the last.
124. So in Chrome's engine what the mount waits on is the length of this machine's frames, the same thing on both sides (STATED, from the rows above).
125. Safari's engine: what ran is UNKNOWN (line 139). The test driver gives no trace and no long-task record in this engine. MEASURED is the frame in flight (line 100): the 20 s ran out between two frames, and the hero handed in on the second.

**Whether d could move the mount on a machine that makes the world inside 20 seconds. From the code at 15e5e17.**

126. STATED: yes, it could, either way, and only where the hero is the last of the four to hand in (line 55). There the mount comes on the first frame after the world says it is whole (`src/hero/stage.ts`, line 72), so it moves by what d moves that moment.
127. How far (STATED): d saves the frames that took their turn while the first screen's files were unpacked. A hand back is a message (`src/world/build.ts`, lines 21 to 30) and costs little by itself. On a machine that draws a frame fast those frames cost little, so the move would be small.
128. Which way: UNKNOWN on such a machine. On the proof runner's machine, which is not such a one, what lies under was ready later with d in five openings of six and sooner in one (line 25: MEASURED by landscape_proof_runner in Safari's engine on d9badf6, which holds no second form).
129. Where Skills or Contact is the last to hand in, d does not move the mount by this road at all (STATED).

**The limit of release 4's rows.**

130. Both sides met the 20 s wait in every opening, in both engines (MEASURED: the page first drew the city only after the mount in every one; STATED: the world is whole only after that). So the mount's row compares two runs of the same wait and says nothing of a machine that makes the world inside 20 s.
131. On the reviewer's machine a longer wait would show it. That is a change to `src/hero/stage.ts` (`WAIT = 20`), and the lead's order of Nov 30 at 9:36 PM MT was "No file under src/stream and none under src/hero is to change for this." Named, and not done (STATED).
132. What would say: a machine with a graphics card. By the lead's ruling his PC would say, and no head is pushed for a hosted machine (line 135). No hosted machine was tried: UNKNOWN there.

**The lead's rulings on these rows, Nov 30 at 11:43 PM MT. Fable's, and not his words.**

133. The lead took the two tables and STATED that the chat he keeps his projects in has the rows. What that chat has answered is UNKNOWN to the reviewer, who does not read it. The lead's four rulings follow in the lead's own words.
134. The first, on the word "Today's" in that chat's bar (line 64): it "is rightly read as release 4 without d (6197664): the bar weighs d's cost on the release that holds d. cb541de is not asked."
135. The second: "The limit stands as UNKNOWN and is named: every opening met the 20 s wait, so the row says nothing of a machine that makes the world inside 20 s. No push for a hosted machine. His PC would say; it goes into release 4's text in those words."
136. The third: "Way d stays laid and held on release 4 (15e5e17)."
137. The fourth: "Your note's item 60 (the mount later with d on 288's second form, 233 to 2,274) is neither cleared nor confirmed, as you say. The row is read again when release 4 holds 288's second form: tell me when that package is ready and I name the head."

**UNKNOWN since Dec 1, and what would find each.**

138. UNKNOWN: whether the stream mounts later with d on number 288's second form (line 60), now that the two kinds are known. What would say: openings on the release that holds both, traced for their first seconds, until each side holds both kinds. The lead names the head (line 137). The same traces would say whether the same race rules there.
139. UNKNOWN, Safari's engine: what ran between the two frames either side of the moment the 20 s ran out, and whether the unpacking was still running then. The test driver's build keeps no record of it (line 125). Safari's own Timelines on a Mac would say what runs there.
140. UNKNOWN, Safari's engine: why round 1's opening without d was slow. Its last world file was answered at 59,210, beside 41,880, 42,640 and 40,049 in the other three without d (MEASURED). More openings would say whether a first start is always slow.
141. UNKNOWN, Safari's engine: when the city first reached the screen inside the 3.6 to 3.9 s before the still. A still asked every second would say, at a cost in time to the opening.
142. UNKNOWN, Safari's engine: what the first screen shows between the cover's going and the page's first drawing of the city. A still asked then would say.
143. UNKNOWN: why one traced opening broke the rule of line 115. Its trace ends at 28,555, long before its files were asked for at 65,632 (MEASURED). A whole trace of such an opening would say.
144. UNKNOWN: why the first five openings with d were early and the next seven late. More openings on another day would say whether it is the machine's own drift.
145. UNKNOWN: why the cover did not go with the kind in one opening of 23 (without d: the files asked for at 37,993, the cover beginning to lift at 67,082; MEASURED). Its trace ends before the cover lifts. A whole trace of such an opening would say.
146. UNKNOWN: "under made" and "under warmed" on release 4 itself. Lines 24 to 26 were read on d9badf6, and the plain page keeps no marks (`index.ts` keeps them only with `?trace=1`; STATED, from the code). Three openings a side with `?trace=1` would say.
147. UNKNOWN: how his site as it is today (cb541de) reads beside release 4. It was opened in no table, and by the lead's first ruling it is not asked (line 134). The same openings at that head would say.

**Sources for lines 84 on.**

148. The reviewer's file `release4-two-tables.md`, sent to the lead Dec 1 at 06:34 UTC: 24,760 bytes, sha256 e3cdb6b22e0068d596611af121d3b04c081aa41ed554aecc3941f490f2cbdc2a (MEASURED). It holds the six frames of line 122 and the fourteen short openings one by one and the names of the scripts and rows, which are on the reviewer's machine. Kept by the lead; not in the repository.
149. Two lines of that file are wrong, and both are right here. Under its "c" it says the later "under warmed" was MEASURED by the reviewer on the second form: it was MEASURED by landscape_proof_runner on d9badf6, which holds no second form (lines 25 and 128). Under its "a" it rests the line that d does not act before the world's files are unpacked on "the two built files that differ": of the 250 files each build keeps for the browser, 17 differ in their bytes between the two builds (MEASURED), so that line is STATED here from the source and from no built file (line 117).
150. That file's last list holds six items under the words "corrections to my note". Four are to lines 55, 60 and 61 of this note and are laid in. Two, and a sentence of a third, are to things this note never held (MEASURED, by a search of the note as filed): that the cover goes about 25 s sooner with d, which does not stand (line 108); the names of three built files, each of which is in one of the two builds alone (line 149); and a guess that hand backs fill the gaps between frames, which was wrong (line 115). Where the reviewer had said those three is not in the mails the reviewer kept: UNKNOWN.
151. The reviewer's test machine: 4 cores, 7.9 GB, no graphics card, the 3D drawn in software. Chrome's engine as the test driver starts it and Safari's engine as the test driver's own build for Linux; the rows' own records keep each one's version. No switch of the reviewer's in either (STATED, from the rows' own records).
152. How a place in the source was found from a call stack (lines 110, 113 and 123). The stacks were kept on the two plain builds, which carry no source maps. Each head was built a second time with source maps, in a work tree of its own with one line more in `next.config.ts`, and a built file was paired with the second build's file of the same text. No opening ran on a second build, and both of those work trees are removed (STATED, from the reviewer's own scripts).
153. The lead's two mails to the reviewer: Nov 30 at 9:36 PM MT (the commit, the bundle, the exit codes, the order on `src/stream` and `src/hero`) and at 11:43 PM MT (the rulings). STATED by the lead.
