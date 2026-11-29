176, the rocket's exhaust and flame: a frame's cost at the launch pad

From performance_analyst, for the package's .md. Patch E-176-exhaust-real.patch, sha256 8c39a94dd320d49a9b934aaee2a031395a96051d9692b322f58489f26f440ca2, on build/e-about-contact at e9ae385.

Every figure is MEASURED on the test machine unless it is marked otherwise. Production builds of e9ae385 (today) and of e9ae385 plus the patch (new). The test machine draws in software, so its milliseconds are not your Mac's: only today against new on the same machine means anything. The milliseconds on your Mac, your PC and a phone are UNKNOWN from here; reading a frame's time in the browser's own tools during a launch, with and without the patch, would find them.

How it was taken. The pad's own test page, in Contact's frame, clock held, the stone full, the launch held at each count, and the stone told what the page tells it while the stream stands on it. One frame is counted (draws, triangles, and the pixels each blended sheet covers on the canvas, which is where its shader runs), then seven frames are timed and the middle one of the seven is given. "New, sand left out" is the new build in the same load with the sand's one draw skipped, so the sand's cost is read without the variation between two loads.

Your MacBook's screen (1728 by 1117 at 2), top grade. The pad is 947 by 1570, its canvas 1894 by 3140, 5,947,160 pixels.

| Launch count | Today: draws, triangles | New: draws, triangles | A frame here in milliseconds: today, new, new with the sand left out | Pixels the flame's sheets cover: today, new | Pixels the sand covers |
|---|---|---|---|---|---|
| 0 | 114, 418,969 | 114, 418,969 | 3852, 3901, 3916 | 0, 0 | 0 |
| 1 | 117, 418,975 | 118, 418,979 | 4016, 4288, 4002 | 603,654, 638,874 | 1,139,226 |
| 2.2 | 117, 418,975 | 118, 418,979 | 3994, 4308, 4120 | 728,562, 781,951 | 1,139,226 |
| 3.6 | 115, 418,971 | 116, 418,975 | 3989, 4355, 4161 | 422,959, 478,704 | 1,139,226 |
| 4.9 | 114, 385,503 | 114, 385,503 | 3782, 3912, 3812 | 470,675, 532,714 | 0 |

While it burns (counts 1, 2.2 and 3.6), in percent of the pad's frame here: new against today plus 6.8, plus 7.9, plus 9.2; the sand's draw alone (new against new with the sand left out) plus 7.2, plus 4.6, plus 4.7; the new flame alone against today minus 0.4, plus 3.1, plus 4.3. Where nothing differs between the two timings (count 0, and count 4.9 for the sand) the same sums give plus 1.3, minus 0.4, plus 2.6: that is how far two timings of one picture stand apart here.

A phone, 390 by 844 at 3, at the middle grade, which is the grade the page chose for it here. Canvas 706 by 2264, 1,598,384 pixels.

| Launch count | Today: draws, triangles | New: draws, triangles | A frame here in milliseconds: today, new, new with the sand left out | Pixels the flame's sheets cover: today, new | Pixels the sand covers |
|---|---|---|---|---|---|
| 0 | 114, 418,969 | 114, 418,969 | 973, 969, 1032 | 0, 0 | 0 |
| 1 | 117, 418,975 | 118, 418,979 | 972, 1074, 1073 | 83,921, 88,818 | 158,378 |
| 2.2 | 117, 418,975 | 118, 418,979 | 1003, 1081, 1017 | 101,286, 108,709 | 158,378 |
| 3.6 | 115, 418,971 | 116, 418,975 | 1008, 1108, 1054 | 58,801, 66,550 | 158,378 |
| 4.9 | 115, 418,971 | 115, 418,971 | 1006, 1021, 1043 | 65,434, 74,059 | 0 |

While it burns (counts 1, 2.2 and 3.6), in percent of the pad's frame here: new against today plus 10.5, plus 7.8, plus 9.9; the sand's draw alone (new against new with the sand left out) plus 0.0, plus 6.3, plus 5.1; the new flame alone against today plus 10.4, plus 1.4, plus 4.6. Where nothing differs between the two timings (count 0, and count 4.9 for the sand) the same sums give minus 0.3, minus 6.1, minus 2.2: that is how far two timings of one picture stand apart here.

The same phone at the low grade, the one the page falls to when frames are slow. Canvas 635 by 2038, 1,294,130 pixels.

| Launch count | Today: draws, triangles | New: draws, triangles | A frame here in milliseconds: today, new, new with the sand left out | Pixels the flame's sheets cover: today, new | Pixels the sand covers |
|---|---|---|---|---|---|
| 0 | 71, 277,464 | 71, 277,464 | 390, 408, 410 | 0, 0 | 0 |
| 1 | 74, 277,470 | 75, 277,474 | 403, 440, 420 | 67,948, 71,912 | 128,230 |
| 2.2 | 74, 277,470 | 75, 277,474 | 419, 444, 411 | 82,007, 88,017 | 128,230 |
| 3.6 | 72, 277,466 | 73, 277,470 | 418, 444, 408 | 47,608, 53,883 | 128,230 |
| 4.9 | 72, 277,466 | 72, 277,466 | 428, 433, 420 | 52,979, 59,962 | 0 |

While it burns (counts 1, 2.2 and 3.6), in percent of the pad's frame here: new against today plus 9.2, plus 5.9, plus 6.2; the sand's draw alone (new against new with the sand left out) plus 4.6, plus 7.9, plus 9.0; the new flame alone against today plus 4.4, minus 1.9, minus 2.6. Where nothing differs between the two timings (count 0, and count 4.9 for the sand) the same sums give plus 4.6, minus 0.4, plus 3.0: that is how far two timings of one picture stand apart here.

A second taking at your MacBook's screen, top grade, with the stone full but not told of the stream, at eight counts (0, 0.3, 1, 2.2, 3, 3.6, 4.3, 4.9). Draws today 114, 117, 117, 117, 115, 115, 115, 114 and new 114, 118, 118, 118, 116, 116, 116, 114. A frame here in milliseconds: today 3926, 4051, 4025, 3985, 3990, 4008, 4010, 3816; new 3957, 4584, 4347, 4424, 4377, 4351, 4277, 3862; new against today in percent plus 0.8, plus 13.2, plus 8.0, plus 11.0, plus 9.7, plus 8.6, plus 6.7, plus 1.2. The sand's draw alone in one load at 0.3, 2.2 and 3.6: 4279 against 4019, 4354 against 4166, 4393 against 4013, which is plus 6.5, plus 4.5, plus 9.5 percent.

The whole Contact page with the stream really landing (the page scrolled to its end, the stream lands, the stone fills and the launch runs by itself; draws counted in every frame and not carried out, so there are no times for this one).

| | Today | New |
|---|---|---|
| Your MacBook's screen, top grade: the pad's draws in each frame, count 0 to 2.5 | 117 | 118 |
| The same, count 2.5 to 4.9 | 115 to 117 | 115 to 118 |
| The same, held at 4.9 with the rocket gone | 97 to 115 | 97 to 115 |
| The pad's triangles while it burns | 418,975 | 418,979 |
| Draws on the page's own canvas, the one that carries the stream | 87 to 90 | 87 to 90 |
| A phone at the middle grade: the pad's draws, count 0 to 2.5 | 117 | 118 |
| The same, count 2.5 to 4.9 | 115 to 117 | 115 to 118 |
| Draws on the page's own canvas, the one that carries the stream | 86 to 90 | 86 to 90 |

The stream's landing adds no draw to the pad: it hands the stone's shader three numbers (src/pieces/pad/parts/stone.ts, lines 50 to 53). STATED from the code, and the counts above agree: 117 and 118 with the stream landing, 117 and 118 on the pad's own page.

Programs: 26 today and 26 new at the top and middle grades, 18 and 18 at the low grade, at every count. Nothing is compiled at ignition that is not compiled today.

The page's code: 6,746,497 bytes today, 6,752,727 new, 6,230 more.
