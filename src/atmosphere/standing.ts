// How much of a card is on the wall, 0 to 1, while the page itself brings it or takes it away: a change of
// category on the page of all his work fades its cards (src/components/useSwitch.ts). The room asks on every
// frame (./atmosphere.ts) and throws that much of the card's shadow, so a shadow never stands without its card
// and never comes before it. Whoever moves a card writes it here at the head of each frame and takes it out when
// the card is at rest. Nothing is here at rest, and the room then draws as it always did.
export const standing = new WeakMap<Element, number>();
