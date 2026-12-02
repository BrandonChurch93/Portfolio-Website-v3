import type { STREAM } from '../stream/config';
import type { Route } from '../stream/route';
import type { PlanContext } from '../stream/stream';
import type { CONTACT } from './board';

// A draft, off for every visitor and asked for by the address alone (?takeoff=form), until he has seen it and said.
// A page fetches this file only when its address asks for it (stage.ts): a visitor who comes without the word is
// sent none of it. It brings in nothing of its own: the board's numbers and the stream's are handed to it.
//
// With it, where the plate and the rocket stand side by side (two columns), the stream lands sooner: as the foot of
// the screen meets the foot of the form, which is the foot of its Send button. Going down the page that is the
// first place where the screen holds the whole form, so the launch does not wait for a visitor to go on to the
// page's end. His words, Dec 1: "if the user can see the contact form to type in their information, the rocket
// should be taking off". The stone's foot is still under the foot of the screen then, and so is the place the
// stream lands: that gives up the line above `seat` in board.ts, which is why it waits for his word. One column
// keeps `seat`, and so does a page where no stream comes down into Contact from above (Contact's own page):
// stage.ts does not come here for them.

// Where the foot of the form stands on the board, down from the top of the section, until the page has been read.
const FORM = 683;

// What stage.ts hands over as the stream plans: how a route is made for a seat (where the foot of the screen stands
// on the page as the stream lands), the planner's own measures, what the plate holds, the top of the section on the
// page and the board's scale. It hands back the route to take.
export type SeatWithForm = (make: (seat: number) => Route, c: PlanContext, content: HTMLElement, top: number, k: number) => Route;

// One for each mounting of Contact: it keeps the foot of the form as it last read it.
export function seatWithForm(board: typeof CONTACT, stream: typeof STREAM): SeatWithForm {
  let foot: number = FORM;
  return (make, c, content, top, k) => {
    // The seat is the foot of the form, read in the page. A plate with no form in it (a message has been sent) keeps
    // the foot it had, and the seat is never further down the page than the stone's foot. The route sends its
    // leading end to the stone a little before the seat it is given (the stream's pad.snap, less what is left of one
    // step between its points). So the seat is given that much further on, the route is made, where it sends the end
    // is read from it (the floor of its last point), and it is made again nearer. The nearest one that is not after
    // the place is kept: within half a pixel of it where the route's steps allow.
    const form = content.querySelector<HTMLElement>('form'), box = form && c.box(form);
    if (box && box.b > box.t) foot = Math.max(board.plate.t, (box.b - top) / k);
    const goal = top + Math.min(board.h, foot) * k;
    // The foot of the screen on the page as a route sends its end to the stone.
    const sent = (r: Route) => r.branches[0].floor[r.branches[0].n - 1] + (1 - stream.anchor) * c.view;
    let seat = goal + (stream.pad.snap - stream.route.sample) * c.unit, best: Route | null = null;
    for (let i = 0; i < 3; i++) {
      const r = make(seat), early = goal - sent(r);
      if (early >= 0 && (!best || sent(r) > sent(best))) best = r;
      if (early >= 0 && early <= 0.5) break;
      seat += early - 0.25;
    }
    return best ?? make(goal);
  };
}
