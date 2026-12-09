import { HANDHELD, type Tier } from '../config/site';

// The stream's constants. Lengths are in stream units: one unit is one CSS pixel on a desktop screen, and the whole
// stream is scaled by unitFor() so it sits the same on a phone and on a 4K screen.

export const STREAM = {
  seed: 7,
  // How big the whole stream is drawn. At 1 its sheath of shards is about 60 pixels across on a desktop screen.
  scale: 1.25,
  stepsPerSecond: 120,
  // Where on the screen the leading end comes to rest, as a fraction of its height.
  anchor: 0.66,
  // A held frame is scrolled so the leading ends sit this far down the screen, which leaves room for the card below.
  heldAt: 0.57,
  // The canvas is taller than the screen by this much above and below, so a fast scroll never outruns it.
  margin: 110,
  // Screens narrower than the first width get none of the extra presence a wide page needs, and screens as wide as
  // the second get all of it.
  presence: [600, 1400] as [number, number],
  // Frozen or still, sparks and thrown shards are run forward this long from nothing, so the same frame always draws.
  warmSeconds: 3.2,

  route: {
    sample: 3,          // distance between the route's stored points
    above: 3,           // how far over a surface the core runs: it lies on it
    beside: 62,         // how far out from the title's ends it comes down
    past: 58,           // how far past the card's end it falls
    edge: 56,           // the nearest it comes to either side of the screen
    // Each turn: how early it leaves the run it is on, and how late it joins the next.
    turn: { part: [50, 64], left: [92, 150], right: [72, 196], land: [74, 52], lip: [62, 176] },
    sway: 15,           // how far a free run wanders to each side
    swayLong: 640,
    swayShort: 270,
    start: -180,        // where it comes in, above the top of the page
    // The route counts as lying on an object when it is within the first distance of one, and as clear of it by the second.
    hold: [8, 46] as [number, number],
    calm: 170,          // within this distance of an object the shards keep no knots
    // The room a shard has to each side of the route: an object further off than cap does not count, the first
    // soft units of room count for most, and a change in it is spread over this much of the route.
    room: { cap: 240, soft: 40, over: 90 },
  },

  // The route through Work (routeThroughWork in route.ts). Lengths in units.
  work: {
    // The leading end never comes to rest within this far above a thing it is about to strike, in the stream's own
    // units: it goes on and strikes, as on Skills and Contact. Resting just short of a card it sprayed sparks at a
    // blank that never woke (measured Nov 16: 6 scrolls in 69). 0 puts it back as it was.
    snap: 22,
    // Onto the category bar: how far the fall leans the way it will run, the least it keeps between where it lands
    // and the end, and the turn onto the top (how early it leaves the fall, how late it joins the run). Then, where
    // the page is too narrow for the stones and the rail and the stream goes on down off the bar's end as it falls:
    // how far short of the end it begins to leave the top, how far past the end it is thrown, and how far down the
    // fall that turn is still felt.
    bar: { lean: 12, least: 60, land: [36, 30] as [number, number], early: 4, past: 30, fall: 84 },
    // On a phone, where the stream does not land on the bar: how far outside the bar's end and the cards' sides
    // each side falls, the nearest it then comes to the screen's edge, and how round its two turns under the title are.
    narrow: { clear: 22, edge: 24, turn: 26, column: 20, down: 44, lead: 46, least: 8 },
    // The least the stream keeps between where it lands on a first row card's top and the card's end.
    card: { least: 56 },
    // The post: how far above its middle the stream meets it, as an angle. And the share of a strike's shards a
    // stone throws. The strike is as hard as ever, and what it throws scatters off the stone as it does off
    // anything: nothing aims it. A few pieces reach the tops of the second row by chance. Aimed there, they were a
    // handful thrown one way.
    post: { at: 0.75, throws: 0.45 },
    // The side of the second row's card: how far down it the stream strikes, as a share.
    side: { at: 0.4 },
    // The rail: half its thickness, how far in from its high end the stream lands, how far short of the button its
    // low end stops, and how far past that end the stream still runs straight.
    rail: { half: 9, in: 30, gap: 22, over: 4 },
    // A project card's rim is rounded over, so its crest stands this far inside its outline, in the card's own
    // units. The stream takes the crest for the card's edge, and so lies on the rim and not over its shoulder.
    seat: 2.4,
    // A finial on an end of the rail. collar: how long its collar is, in halves of the rail's thickness. long: how
    // long the whole finial is, collar and blade, as a share of the stone's width, and wide: half a blade's width, the
    // same way. It is measured against the stone so that the stone stays the larger thing on every screen.
    finial: { collar: 1.75, long: 0.82, wide: 0.2 },
    // The brackets the rail is carried on: how far along each half of the rail they are, as shares of its length,
    // and how large one is against the rail's own.
    keel: { at: [0.17, 0.83] as [number, number], size: 1 },
    // The meeting: how steeply each side comes down to the middle from the rail's end, and how near they are when
    // they count as met.
    meet: { slope: 0.28, near: 10 },
    // How strongly the stream's leading end lights a sleeping card's blank as it comes near.
    nearBlank: 3.6,
    // The path as a bolt: the route through Work from where the stream lands on the category bar to where its two
    // sides meet under the button, and nowhere else. It runs straight between the things it strikes, turns hard
    // at each, and on a free run goes in short straight strokes. corner: how tight every turn is. past: how far
    // beyond the end of a top it turns down. lead: how far it runs straight out of a strike and straight in to the
    // next. knot: the least and the most between two turns of a free run. reach: how far a turn stands off the
    // straight line. clear: the nearest a turn comes to anything. flip: how often a stroke crosses to the other
    // side of the line, not staying on the side it is on. carry: how far each way along the route its riding shards
    // take a turn over, so none is thrown round a hard one. force: how much harder it strikes than a stream that
    // has spent itself on a bow, having come straight in. flash: and how much brighter the flash of that strike is.
    bolt: { corner: 7, past: 5, lead: [44, 84] as [number, number], knot: [44, 150] as [number, number], reach: 34, clear: 30, flip: 0.62, carry: 44, force: 1.2, flash: 1.7 },
    // What a strike on the bolt is, past its brighter flash: on a card's top, on a stone and on a card's side in
    // Work's two columns, and nowhere else. flash: a wider light under the hot point: how far it reaches in units,
    // how strong it is against the hot point, and the seconds it dies away over, which are fewer than the hot
    // point's. rays: the thin lines of light it shoots out from the point: how many, how far the longest reaches
    // in units, the seconds they die away over, how strong they are at the root, and how wide there in units.
    // fling: how much faster what it throws leaves. floor: the least a strike by the scroll counts as there,
    // against a leading end at full pace, so one the visitor came to slowly is still a strike. ring: the light a
    // strike sends out along the struck card's rim, both ways from where it landed: how fast it runs, in units a
    // second, how far behind its front the rim is still lit, how strong it is, and the seconds it dies away over.
    // reach: a wide low light for what stands near to take: how far it reaches, how strong it is at its middle,
    // and the seconds it dies away over. knock: a card the surge strikes is knocked away from where the stream
    // lands on it: how far, in units, how soon it is furthest, and after how long it is back, in seconds. Every
    // light here is gone within half a second. every: the page is told of each strike (tell, in stream.ts), and a
    // side tells it no more often than this, in seconds.
    strike: { flash: [58, 0.24, 0.07], rays: [6, 125, 0.065, 9, 3.5], fling: 1.3, floor: 0.7, ring: [1050, 30, 1.6, 0.095], reach: [150, 0.3, 0.09], knock: [6, 0.045, 0.3], every: 0.12 },
    // A shard thrown by a strike is let fall this far below where it was thrown, and then goes. The section is tall,
    // and without this what a strike high up throws rains down the whole of both margins.
    fall: 430,
    // Each contact: how strong it is against a full strike, how many sparks it keeps while the stream lies on it
    // against the test shot's landing, forks of arc each second, and how many times longer than the test shot's it
    // waits between the single shards it throws at rest.
    contact: {
      title: [1, 1, 5, 2.2], bar: [0.3, 0.6, 3, 4], card: [1, 1, 6, 2.2], post: [1.15, 1.3, 6, 2.6], side: [1.3, 1.3, 8, 2.6], rail: [0.4, 0.7, 3, 4], meet: [0.2, 0.5, 2, 4],
    } as Record<string, readonly [number, number, number, number]>,
  },

  // The route through Skills and About (routeThroughSkills in route-skills.ts). That page is laid out on a board
  // 1460 units wide, and lengths here are in the board's units unless they say otherwise.
  skills: {
    // Onto the lamp's shade: the turn it takes off the line it came in on, where it comes to the shade from, as far to the right and as far above it, the bow it
    // takes there, and where it joins the line it falls down beside the rows: how far below the shade, and that turn.
    // It leaves the shade to the left, nearly level, as far as `out` and down by that much, turning there by `turn`,
    // so that it clears the lamp, whose arm and foot are below and to the left of the shade, before it falls.
    lamp: { leave: 120, from: [34, 150] as [number, number], bow: [130, 6] as [number, number], out: [190, 12] as [number, number], turn: 40, off: 160, join: [60, 70] as [number, number] },
    // At each row it turns in to strike the thing at the row's left end, from this far above it and to this far
    // below, and the turn it takes off the line and back onto it.
    row: { over: 62, turn: [22, 3] as [number, number] },
    // How tight the turn at a strike is, in the stream's own units.
    corner: 5,
    // The leading end never comes to rest within this far above a thing it is about to strike, in the stream's own
    // units: it goes on and strikes. Resting just short, it sat on the lamp's shade throwing sparks with the lamp dark.
    snap: 22,
    // A shard thrown onto a row's border keeps this share of its usual bounce. At the usual bounce most were still in
    // the air when their time ran out: about one in five came to rest on a border, where he asked that they land and fade.
    soft: 0.45,
    // And it meets a row's thing this far short of the thing's own edge, so its core lies against the thing and not
    // over it.
    shy: 6,
    // The desk comes out of the dark when the leading end is this far short of the lamp.
    near: 170,
    // Below his portrait: the turn it takes to fall again, how far to the left it then drifts, and over how far down.
    tail: { turn: 70, in: 44, down: 260 },
    // What a strike throws falls this far and goes: far enough to reach the border under a row. What the lamp, the
    // reflector and the studio light throw goes sooner, so it does not rain on the desk, on About's words or on him.
    fall: 150,
    falls: [60, 24, 12] as [number, number, number],
    // The two runs the stream is thrown along take this long, in seconds, however slowly the page is scrolled: from
    // the reflector to the studio light, and from the studio light to behind his shoulder. Carried at the scroll's
    // pace, the first crossed the whole page for 87 units of scroll and the second fell behind a quick scroll, and
    // the light on him came up after About had been read.
    thrown: [0.3, 0.26] as [number, number],
    // Thrown by the studio light, the leading end runs ahead of the scroll by this share of the screen's height,
    // and gives it back over this far of its fall below his portrait.
    ahead: [0.155, 520] as [number, number],
    // How far in from each end of a stretch behind or inside something its riding shards are let go and taken up
    // again, in the stream's own units.
    hide: 24,
    // Under his portrait the stream is drawn again from nothing over this far, in the board's units, as it is at
    // its start. Shown through his fading picture, its core came back first as a pale line with no color.
    grow: 70,
    // How a row's strike faces: up and a little to the right, so that what it throws goes into the row.
    rowFace: -1.12,
    // Each contact, as in work.contact.
    contact: { lamp: [0.55, 0.35, 1.5, 5], row: [0.8, 1, 5, 2.6], reflector: [1.15, 1.3, 6, 2.6], light: [1, 1.2, 6, 2.6] } as Record<string, readonly [number, number, number, number]>,
    // How many seconds of each thing's coming the page follows (src/skills/stage.ts reads them back).
    over: { title: 0.6, near: 0.9, lamp: 1.4, row: 1.6, reflector: 0.6, light: 0.8, behind: 1.2, under: 0.6 } as Record<string, number>,
  },

  // The route through the hero (routeThroughHero in route-hero.ts): out of the underside of the world's core and
  // down to Work's bar. Lengths are in the board's units.
  hero: {
    // It comes straight down onto the bar over this last stretch, turning into it by this much.
    over: 120,
    turn: 80,
    // Its strike on the bar, on a page where Work's own route does not take it from there.
    strike: [1, 1, 5, 2.2] as readonly [number, number, number, number],
    fall: 150,
    // How far the leading end has fallen from the core when the page is told it has set off.
    off: 30,
    // Where the stream leaves the core it is the core's own to draw (the neck, in src/pieces/world/parts/core): the
    // stream's core is not drawn for the first of these, and is taken up over the stretch to the second. The page's
    // last pass lays its stream over whatever is under it, so it cannot be hidden inside the neck: it is taken up
    // where the neck has drawn down to the ribbon's own width. It is taken up by light and not by width: its heart
    // comes on over a few units and its strands over the next stretch, as they do at the top of a page (`born` in
    // the core's shader), and the page takes the stream's light only from there down, all of it `lit` units further
    // on. Begun at its whole strength the stream met the neck in a flat streak with its strands fanned out beside
    // it, and opened from a point its ribbon was squeezed into a zigzag.
    hand: [221, 222] as readonly [number, number],
    // Its heart comes to its whole light over this far from there, while the neck fades out over the same stretch
    // (the core's part reads `hand`): the two cross. Brought on in 7 units it met the neck in a step: a dim notch,
    // then the heart at once at its whole width and brightness.
    open: 40,
    // From there the stream becomes itself by degrees, so that what leaves the neck is the neck's own narrow pale
    // line and not an orange braid with a halo, switched on at one line of the screen: its strands gather over
    // `rise` units, the shards that ride it over `gather`, and the page takes all of its light by `lit`.
    rise: 170,
    gather: 260,
    lit: 220,
    // It falls dead straight this far from the core before it begins to sway: the neck is the core's, drawn
    // straight down, and the stream's own line has to lie exactly along it.
    straight: 280,
  },

  // The route through Contact (routeThroughContact in route-contact.ts): one stream that falls onto the Sun stone
  // under the rocket and ends there. Lengths are in the board's units unless they say otherwise.
  pad: {
    // It comes straight down onto the stone over this last stretch, turning into it by this much.
    over: 150,
    turn: 90,
    // On a page of one column it comes on beside the title: over how long a stretch, and how far over the title's
    // top and under the plate's foot its fall beside the plate begins and ends.
    rise: 150,
    lane: [30, 14] as [number, number],
    // The landing: how strong it is against a full strike, how many sparks and forks of arc it keeps while the
    // stream lies on it, and how many times longer than the test shot's it waits between the shards it throws.
    strike: [0.9, 1.1, 3, 2.4] as readonly [number, number, number, number],
    // What it throws falls this far and goes, and keeps this share of its usual bounce off the stone, so it comes
    // to rest on the stone and does not hang in the air. The fall is short: a shard that has dropped past the
    // stone's near edge is not on the stone, and is let go at once.
    fall: 46,
    soft: 0.4,
    // The leading end never comes to rest within this far above the stone, in the stream's own units.
    snap: 22,
    // Its riding shards are let go over this last stretch, in the stream's own units: they go into the stone.
    sink: 26,
    // How many seconds of what the landing brings on the page follows: longer than the stone's lighting and the
    // launch together, since the page keeps its own count from it (src/contact/stage.ts).
    follow: 60,
  },

  // When the category changes (surge.ts). Times are in seconds and lengths in units.
  change: {
    // Whether a press sends a surge down the stream. Off since Dec 7 2026, as a trial: he said he no longer knew
    // that he liked the surge going down the stream at a change of category, and that he liked the strikes. Off, a
    // press sends nothing along the stream: every strike of the press comes at the press, in its place, and from
    // the strike a band of light crosses each card and prints the new one (band, below). Set it to true and a
    // change is what it was before that day, with nothing else to alter: the cards cross in place over fade, the
    // surge runs from the bar to the meeting, and each thing it passes is struck as it passes (surge.ts).
    surge: false as boolean,
    // The band of light, where no surge is sent: how long from the strike until it has crossed a card, in seconds.
    // How many times quicker it sets out than it lands, and the share of its time over which it slows to its
    // landing pace: it keeps that pace to the far edge, so the last of its way is no crawl. Twice is a gentle
    // start: at 3.6 times its first step on a screen that draws 60 a second was 46 px of a card 500 wide and its
    // last 13, and two frames of its line stood apart; at twice they are 34 and 17. The share of its way after
    // which its light dies, so that it is out as it lands and nothing is left lit. And how long after the strike
    // it sets out. That last is one frame of a screen that draws 60 a second: no more than plates new cards are
    // lit between two frames, so two of the four come into view a frame after the others, and with the band held
    // for that frame all four are seen to set out together.
    band: [0.4, 2, 0.5, 0.88, 1 / 60] as [number, number, number, number, number],
    // How much of its light a band has on a card the stream is not on, which no strike has lit. It crosses in
    // the same time as the others, so all four land together.
    faint: 0.5,
    // The surge takes this long from the bar to the meeting under the button.
    length: 1.1,
    // A card's change does not stretch with the surge. Where no stream runs the old card is gone by out, dropping
    // this far as it goes, and the new one starts up at in, from this far below, and is seated at seat. Where the
    // stream runs, seat is how long after the surge reaches a card's row the stream strikes the card.
    out: 0.09,
    in: 0.08,
    seat: 0.18,
    // Where the stream runs every card changes at the press, in place, over this long: as much as the new card
    // has come the old one has gone, so the place is never empty or dim and the stream's light on it holds. It
    // is no longer than seat, so the surge finds no card that is not whole.
    fade: 0.15,
    // How many plates a change may light between one frame and the next: a card that comes into view has its
    // plate lit there and then. Two is what a change lit when each row's two cards came in the row's turn. A
    // card over that comes a frame later, while the cross has next to nothing of it to show (surge.ts).
    plates: 2,
    drop: 34,
    rise: 40,
    // How the new card gathers speed on its way up (1 is a steady rise).
    arrive: 1.7,
    // The share of its way up for which the new card is not yet seen. It is solid a third of its way later.
    ghost: 0.45,
    // How hard the surge strikes a card, on its top in the first row and on its side in the second, as a share of
    // a leading end at full pace: what the scroll's strike is when the page is scrolled 600 px in three quarters of a
    // second, which is what the comparison filmstrips do. Then the stone, which is a full strike too. The knock on
    // the bar, and the rail.
    hard: [0.87, 0.81, 0.85] as [number, number, number],
    knock: 1,
    light: 0.6,
    // The share of their shards the light contacts of a surge throw, which leaves the budget to the cards' strikes.
    loose: 0.25,
    // How long an earlier surge takes to die when a later press cuts in. A band of light that is still crossing
    // when a later press comes is given this long to land, and the newest pick's band sets out as it lands.
    cut: 0.12,
    // The bar's jolt, in pixels, and how long after the last strike things are still settling.
    jolt: 5,
    tail: 1.6,
    // The share of a front's light that the one running up from the bar toward the title has. It dies before it
    // reaches the word.
    up: 0.6,
    // The swell of light that runs with it: how much brighter the core is at the front, how far ahead of the front
    // that reaches, and how far behind.
    swell: [2.2, 10, 260] as [number, number, number],
    // Where a card is away the stream sags toward where it was: this far on a top, this far at a side, tapering off
    // over reach to each side. A change of category takes no card from under the stream (surge.ts), so it asks for
    // no sag. Struck, the stream springs off the card: how far, how fast that dies, how fast it rings, and how long
    // it is followed.
    sag: [21, 30] as [number, number],
    // How far each way along the stream the second row's turn is rounded off while its card is away, which a
    // change of category does not ask for either. How much brighter a stone's face flares as the front passes it,
    // and how much of the meeting's strike the button takes.
    round: [26, 60] as [number, number],
    flare: 4,
    button: 1.5,
    // The sparks a front sheds each second, and the flash at a card's strike:
    // how fierce its point is against a leading end's, how long it lasts, and how much it flares the line there.
    shed: 170,
    // A front is a second leading end. The forks of arc it throws each second. How far it flings the riding shards
    // wide, as a share of how far out each rides, and how long after it has passed they are furthest out: they are
    // thrown over that long and close in again behind it. What bursts out where two fronts fuse under the button,
    // and out of the stream's leading end when a front catches it: sparks, and forks of arc.
    arcs: 64,
    fling: [1.4, 0.12] as [number, number],
    fuse: [90, 14] as [number, number],
    burst: [64, 26] as [number, number],
    // How far the stream ahead of a front is turned down while it runs, and how long that takes to come on.
    hush: [0.78, 0.09] as [number, number],
    // The energy a front gives the leading end it fuses with, against a leading end at full pace, and for how long.
    given: [1.2, 0.22] as [number, number],
    flash: [1.15, 0.07, 1.6, 0.12] as [number, number, number, number],
    reach: [34, 90] as [number, number],
    spring: [11, 9, 32, 1] as [number, number, number, number],
    // The surge has reached the second row this far before the point the stream strikes that row's card at.
    ahead: 24,
  },

  // How fast a thing the stream has reached warms to it, each second, and how fast it cools once the stream has
  // drawn back. A stone's face is lit by this: it comes up like a coal catching and dies like one going out.
  warmth: [3.4, 1.5] as [number, number],

  // A project card that a leading end has just struck. Its rim flares, and dies away over the first number of
  // seconds. Its picture is left as it was: a strike that brought its colors up read as a hover nobody made. And
  // while the pointer has the card turned or grown, what lies within the first number of units of it is carried
  // with it whole, and what lies further off less, out to the second.
  struck: { flare: 0.3, carry: [10, 70] as [number, number] },

  head: {
    follow: 10,         // how hard the leading end is drawn to where the scroll puts it, per second
    creep: 120,         // the least speed it will finish a move at
    hold: 0.45,         // seconds the pace of the last scroll is remembered for
    read: 0.015,        // a frame this long or longer, in seconds, reads the scroll's pace from the frame before
    stretch: 1 / 60,    // a shorter frame's is read over stretches this long: a frame of a screen that draws 60 a second
    near: 0.0007,       // whole frames that end this near a stretch's end fill it, and are read as they stand
    carry: 1 / 64,      // the least each new stretch counts for in the mean pace the page's place is carried on at
    room: 16,           // after this many stretches the carried place has its full room: half a step of the scroll
    across: 0.55,       // along a sideways run it may go this much faster than the scroll: 1 over it
    most: 2600,         // it never runs faster than this
    quick: 16,          // how fast its speed can change, per second
    pace: 1400,         // the speed at which its energy is full
    rise: 14,           // energy builds this fast, per second
    fall: 1.7,          // and settles this fast
  },

  shards: {
    flow: 22,           // how fast they ride along the core
    near: 6,            // nearest and farthest they circle from the core
    far: 30,
    orbit: 0.34,        // how fast the whole sheath turns round the core
    wind: 250,          // one full turn of the sheath takes this much of the route
    clump: 95,          // they gather and thin along the route in waves about this long
    // The share of them that shows in the thinnest stretch and in the thickest knot. A knot of facets at full
    // strength hides the core.
    wave: [0.6, 0.9] as [number, number],
    aside: 0.18,        // how much quicker they pass in front of the core and behind it than they pass its sides
    round: 0.3,         // how rounded the turn is where one kept off an object swings back out
    flare: 1.25,        // how far they are thrown wide at the leading end, at rest
    flareFast: 2.6,     // and more with its energy
    flareOver: 46,      // the flare dies away over this distance behind the leading end
    grow: 16,           // a shard reaches full size this far behind the leading end
    clear: 0.45,        // the share that is clear, the rest being solid
    depth: 0.0011,      // how much nearer shards are drawn larger
    turn: 170,          // within this distance of the cursor a shard turns to face it
    // How far round it turns. A leaf is flat and can turn all the way. A facet turned all the way shows only its
    // broadest face, flat on, and loses its shape.
    face: { facets: 0.5, first: 0.85 } as Record<'facets' | 'first', number>,
    // Where the stream lies along an object its shards cannot go round the far side of the core, so all of them ride
    // the near side and would be twice as thick there. So there are this share fewer to a length of route on an
    // object, reached by each riding through faster, and they ride this much wider.
    thin: 0.4,
    spread: 0.42,
    apart: 56,          // the two sides carry their full number of shards once they are this far apart
    hook: 100,           // a turn this tight or tighter, near an object, is thinned as much as a run that lies on one
  },

  // Sizes, as the distance from a shard's center to its farthest point: the smallest and the largest. A facet is
  // mostly points, so it covers less than a leaf that reaches as far.
  sizes: { facets: [3.6, 13.5], first: [3.4, 13.5] } as Record<'facets' | 'first', [number, number]>,

  loose: {
    least: 1.3,         // the smallest shard thrown, against the smallest that rides
    gravity: 760,
    bounce: 0.58,       // the share of its fall a bounce keeps, give or take a quarter
    grip: 0.72,         // how much sideways speed a bounce keeps
    settle: 120,        // falling slower than this it no longer bounces
    // For the single shard thrown at rest only: how fast the flow carries it along a surface once it has stopped
    // bouncing, give or take a half, how many times a second it catches and skips on the way, and the seconds it
    // is given to fall once it has been carried off the end.
    carry: 400,
    skip: 0.8,
    spill: 0.65,
    skid: 6,            // how quickly one that has stopped bouncing slows, per second
    fades: 0.9,         // seconds one that has stopped bouncing is given before it is gone
    life: [1.3, 2.6] as [number, number],
    fade: 0.3,          // the share of its life over which it shrinks away at the end
    // At rest a landing throws one shard now and then: the shortest and the longest gap between two, in seconds, and
    // how hard it is thrown against a strike at full speed.
    now: [3, 6] as [number, number],
    toss: 0.45,
    lone: 4,            // seconds it lives: long enough to be whole still when the flow takes it and sets its life again
    // Thrown when a leading end arrives: the fewest, and how many more at full speed.
    burst: [4.5, 52] as [number, number],
  },

  sparks: {
    gravity: 520,
    drag: 1.5,
    life: [0.22, 1.15] as [number, number],
    speed: [50, 430] as [number, number],
    shutter: 1 / 6,
    bounce: 0.36,
    rest: 90,           // each second from a leading end at rest
    fast: 700,          // and at full energy
    along: 14,          // each second along every thousand units of core
    landing: 16,        // each second at a landing
    fork: 0.14,         // the share that burst into finer sparks
  },

  arc: {
    steps: 6,
    life: [0.08, 0.24] as [number, number],
    reach: [22, 74] as [number, number],
    rate: 70,           // new forks each second at rest
    rateFast: 80,
  },
} as const;

export const STREAM_STEP = 1 / STREAM.stepsPerSecond;

export interface StreamBudget {
  per100: number;       // riding shards to every hundred units of route
  loose: number;        // thrown shards in the air at once
  sparks: number;
  pixelRatio: number;
  pixels: number;       // the canvas never has more than this many
  samples: number;      // multisampling of the shards' edges
  split: boolean;       // a clear shard takes three samples of what is behind it and splits them warm
  levels: number;       // steps in the glow
}

export const STREAM_BUDGET: Record<Exclude<Tier, 'static'>, StreamBudget> = {
  high: { per100: 55, loose: 400, sparks: 1200, pixelRatio: 2, pixels: 9.6e6, samples: 4, split: true, levels: 6 },
  mid: { per100: 38, loose: 120, sparks: 300, pixelRatio: 3, pixels: 3.8e6, samples: 4, split: false, levels: 6 },
  low: { per100: 26, loose: 60, sparks: 160, pixelRatio: 1.5, pixels: 1.7e6, samples: 2, split: false, levels: 5 },
};

// A handheld's budgets: each tier's own, with the canvas and the multisampling held to HANDHELD. Made once, since the
// renderer knows a budget by which object it is.
const held = (b: StreamBudget): StreamBudget => ({ ...b, pixels: Math.min(b.pixels, HANDHELD.screen), samples: Math.min(b.samples, HANDHELD.samples) });
export const STREAM_BUDGET_HELD: Record<Exclude<Tier, 'static'>, StreamBudget> = { high: held(STREAM_BUDGET.high), mid: held(STREAM_BUDGET.mid), low: held(STREAM_BUDGET.low) };

// Stream units to CSS pixels for a screen this wide, with the page's root font size in pixels.
export function unitFor(width: number, rootPx: number): number {
  const narrow = width < 600 ? 0.72 : width < 1000 ? 0.86 : 1;
  return (rootPx / 16) * narrow * STREAM.scale;
}
