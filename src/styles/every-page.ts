// Not dead code. These lines draw nothing and give no names, and every page needs them.
//
// They are the style sheets of the four pages a link of the site leads to: the home page, Work, Contact and
// Photography. The layout asks for this file (src/app/layout.tsx), so every page has them.
//
// Why. Which built sheet a module's rules are written into is the bundler's to decide. It fills one shared sheet
// up to a cap of its own (100,000 by its own count in Next 16.4, and no setting of ours reaches it), in an order
// of its own, and a module that no longer fits is set apart in a sheet to itself, asked for only by the pages that
// draw it. A page fetches ahead the pages its links lead to, and with each of them the sheets that page asks for.
// So a page fetched ahead brought a sheet the open page lacked: it was fetched and left unused, and the browser's
// console said so on every page but the one it belonged to ("was preloaded using link preload but not used"),
// while that one page asked for one sheet more. On Dec 4 a few more rules for the viewer were enough to set the
// home page's own block apart that way, and with that block's rules moved elsewhere the bundler set the Work
// section's apart in its place. What the layout asks for is every page's, in whichever sheet the bundler writes
// it and however full its sheets are, so a page fetched ahead can bring no sheet the open page does not have.
//
// The order. A part stands before what is drawn over it (the plate before a section with a plate on it), so where
// both have a rule for the same thing the section's is read last and holds. The lines stand in the order the
// bundler wrote these rules in before they were named here.
//
// To keep. A module one of the four pages takes on gets a line here, straight after the lines of the parts it
// draws, and one that none of the four draws any more loses its line. A page a link comes to lead to (a link the
// router follows, next/link) joins the pages that scripts/check-sheets.mjs reads. That check runs with npm test
// and says which line is missing and where it goes.
import '../components/PieceView.module.css';
import '../components/Drift.module.css';
import '../components/Preloader.module.css';
import '../components/SiteFoot.module.css';
import '../components/SiteNav.module.css';
import '../app/plain.module.css';
import '../components/Plate.module.css';
import '../components/MetalButton.module.css';
import '../components/ContactForm.module.css';
import '../components/ContactFrame.module.css';
import '../components/WorkCard.module.css';
import '../components/WorkFilter.module.css';
import '../components/AllWork.module.css';
import '../components/Cliff.module.css';
import '../components/FarSky.module.css';
import '../components/lab/ContactLab.module.css';
import '../components/lab/HeroLab.module.css';
import '../components/lab/SkillsLab.module.css';
import '../components/lab/WorkLab.module.css';
import '../components/Hung.module.css';
import '../components/Walls.module.css';
import '../components/Crucible.module.css';
import '../components/lab/WholeLab.module.css';
import '../contact-scene/scene.module.css';
