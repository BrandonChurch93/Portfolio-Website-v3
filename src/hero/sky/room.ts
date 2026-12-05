// Whether the field's stars stand beside the sky (sides.ts), and how far they go. It asks the page for its widths
// and for nothing else. Until Dec 4 the stars were left out wherever the board carried the mark data-fit, which was
// the board held under ?fit=1; when the board came to carry the mark on every screen (pick 10) they were painted
// on none, and the screen beside the board went back to its small points. scripts/check-sides.mjs holds this to
// his screens and to a held one.
//
// On a screen wider than 2400 px the sky's box is 2400 px wide and fades at its two sides. The stars beside it
// begin at the sky's sides and go out to the screen's edges. The board is as wide as the sky's box, except on a
// screen short for its width: there it is held narrower and the sky's box stands out past it on each side (FIT in
// ../board.ts, HeroLab.module.css). So the stars are measured from the sky's box, and only the block that carries
// them, which lies on the board, is measured from the board.
//
// page, board, sky: the widths of the three, in CSS pixels. wide: whether the screen is one the sky's box fades on.
// past: from the sky's side out to the screen's edge. out: from the board's own side out to the screen's edge. The
// two are one length wherever the board is not held. Nothing where the sky reaches the screen's edges.
export function sideRoom(page: number, board: number, sky: number, wide: boolean): { past: number; out: number } | null {
  const past = (page - sky) / 2;
  return wide && past > 0 ? { past, out: (page - board) / 2 } : null;
}
