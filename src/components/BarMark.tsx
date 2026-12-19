import { MEASURE_PAGE } from '../config/page-height';

// A scroll bar that takes room beside the page (Windows, Linux, a Mac set to show its bars always) is part of the
// picture, and the page's stylesheet colours it (html[data-bar] in src/styles/global.css). A bar that floats over
// the page and takes no room (a Mac as it comes, a phone, an iPad) stays as the system draws it. These few words
// say which it is here, and mark html where the bar takes room.
// They run as the page is read, first in the body, before anything is drawn: said later, by the page's scripts, a
// visitor saw the bar in the system's grey until those had run. The page has no height yet when they run, so its
// own widths say no bar on every machine. They ask a box that must show its bars, off the screen: what its bar
// takes is the box's width less the width left inside it, and nothing where bars float.
// They are written as the words of a hidden span, as a still's are (Still.tsx). With scripts off nothing is marked
// and the bar is the system's own.
const ASK =
  `(function(d){try{var b=d.createElement('div');b.style.cssText='position:absolute;top:-200px;width:100px;height:100px;overflow:scroll';d.body.appendChild(b);if(b.offsetWidth-b.clientWidth>0)d.documentElement.setAttribute('data-bar','');d.body.removeChild(b)}catch(e){}})(document)`;

export function BarMark() {
  return <span hidden dangerouslySetInnerHTML={{ __html: `<script>${ASK};${MEASURE_PAGE}</script>` }} />;
}
