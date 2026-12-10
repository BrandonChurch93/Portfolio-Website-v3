// The line a card's work stands in on its way to the one worker (./sdf.ts). Until Dec 9 every piece of work was
// handed to the worker as it was made, and the worker took them in that order whatever had become of the cards
// they were for. On the page of all his work a press on a category left the worker with the old category's
// pieces, and it made them all before it came to the new one's (measured Dec 9 on a build of 76a8387 in a window
// of 3840 by 2160, drawn with no graphics card: of 24 pieces sent as five categories were pressed one after
// another, 8 were made for cards that were gone by then). Now a piece that can be called off waits here, and the
// worker has one of those at a time. Whenever one comes or the worker answers one, each is asked about in the
// order they came:
//
//   one that is no longer wanted is never handed over, and is told so (done, with nothing): its card is gone, or
//   was put away again before its turn;
//   one that stands aside is passed over, and is asked again shortly while the worker has none of them: its card
//   is on its way out, and by then it is gone or, where the press was taken back, back;
//   the first of the others is handed over.
//
// A piece nobody can call off (no wanted) does not wait: it is the worker's as it comes, whatever the worker has,
// as every piece was before. Waiting would win it nothing, as nobody would call it off, and a piece that waits is
// handed over only when the page hears the answer to the one before it. With every piece waiting its turn the
// home page's first cards came later than they had (measured Dec 9 on that page, drawn with no graphics card, in
// a window of 3840 by 2160: the page heard the answer for the last of its first four cards 93 s after it was
// asked for, and 33 to 55 s on a build of 76a8387, which hands every piece over as it comes; in a window of 2560
// by 1440, 73 s and 34 to 36).
//
// It reads no page and keeps no clock of its own, so scripts/check-switch.mjs can hold it to that.
export interface Piece<In, Out> {
  work: In;
  // Whether it is still to be made, asked as its turn comes. Not given: it cannot be called off, and has no turn
  // to wait for.
  wanted?: () => boolean;
  // Whether it is to be passed over for now. Not given: it is not.
  aside?: () => boolean;
  // What the worker made of it, or nothing where it was never handed over.
  done: (made: Out | null) => void;
}

// send: hands a piece to the worker under a number, and answer is told that number with what was made.
// later: calls back shortly, once.
export function lineOf<In, Out>(send: (id: number, work: In) => void, later: (look: () => void) => void) {
  const waits: { id: number; piece: Piece<In, Out> }[] = [];
  const out = new Map<number, Piece<In, Out>>();
  // turn: the number of the one piece from the line that the worker has, or 0.
  let next = 1, turn = 0, asked = false;

  const look = (): void => {
    const gone: Piece<In, Out>[] = [];
    let stood = false;
    for (let i = 0; i < waits.length;) {
      const { id, piece } = waits[i];
      if (piece.wanted && !piece.wanted()) { waits.splice(i, 1); gone.push(piece); continue; }
      // The worker has one from the line, or this one stands aside: it stays where it is.
      if (turn) { i += 1; continue; }
      if (piece.aside?.()) { stood = true; i += 1; continue; }
      waits.splice(i, 1);
      out.set(id, piece);
      turn = id;
      send(id, piece.work);
    }
    for (const piece of gone) piece.done(null);
    if (!stood || turn || asked) return;
    asked = true;
    later(() => { asked = false; look(); });
  };

  return {
    add(piece: Piece<In, Out>): void {
      const id = next++;
      if (!piece.wanted) { out.set(id, piece); send(id, piece.work); return; }
      waits.push({ id, piece });
      look();
    },
    // The worker's answer. Where it was the line's, the next piece is handed over before this one's maker goes on,
    // so the worker does not wait for the page longer than the page takes to hear it.
    answer(id: number, made: Out): void {
      const piece = out.get(id);
      if (!piece) return;
      out.delete(id);
      if (turn === id) { turn = 0; look(); }
      piece.done(made);
    },
    // Every piece there is, the worker's first, and none is left: for a worker that has failed.
    empty(): Piece<In, Out>[] {
      const all = [...out.values(), ...waits.map(({ piece }) => piece)];
      out.clear();
      waits.length = 0;
      turn = 0;
      return all;
    },
  };
}
