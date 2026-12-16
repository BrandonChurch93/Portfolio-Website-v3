import { clock } from '../world/clock';
import { handheld } from '../world/device';

// On a handheld the wall of All Work is a still plane behind moving cards. Both coordinates
// of its light follow the width: the browser bar moving in and out must not move the light.
// The cards, their shadows and the type see this same point, even through a change of category.
const fixture = {
  get px() { return clock.view.w * 0.58; },
  get py() { return clock.view.w * 0.36; },
  led: 0,
};

// Called once as a room or plate joins the page, not on each frame. A project's own wall and
// the home page's Work cards keep the usual lamp.
export const workLight = (host: Element) => handheld() && host.closest('[data-work-wall]') ? fixture : null;
