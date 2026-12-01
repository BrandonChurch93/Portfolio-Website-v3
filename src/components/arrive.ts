import { ALL_WORK } from '../content/work';
import { CARD } from '../metal/mask';
import { handheld } from '../world/device';
import { CARD_LOOK, PICTURE_ASPECT } from './WorkCard';

// Arriving from a card (the visual audit's 92): the picture of the card that was pressed stays where it stood while
// the page changes, grows into the project page's frame, and gives way there to the page's own first picture.
// From a card on the page of all his work only. A page is a whole new document here, so the two halves are apart:
// the page that is left writes a note, and the page that is come to reads it before anything of it is drawn.
// The note is kept for the tab alone, is read once and is thrown away. With no note a page opens as it did.
const NOTE = 'arrive', PIXELS = 'arrive-pixels';
// How far inside the picture's window the copy is cut, in a card's design units: clear of the shade the window's
// edge throws on the picture, so what grows is the picture alone. The window's upper corners are round, and the
// cut's are round about the same middle, so it is this far inside the window all the way round.
const CLEAR = 3.4;
// How long the picture takes to reach the frame, and to give way there, in ms: the site's own two middle lengths
// and its own ease (--dur-2, --dur-1 and --ease-settle in tokens.css). Landed, it stands no longer than two seconds
// for the frame's window to show and the page's own picture to be read: after that the frame is left as it stands.
const GROW = 450, GIVE = 180, WAIT = 2000, EASE = 'cubic-bezier(0.2,0.7,0.2,1)';
// A note older than this is not the press that brought the visitor here, in ms.
const STALE = 10000;
// A page whose words run later than this after its first bytes came has waited on a slow line for what it needs
// before it can draw, in ms. A browser may not keep the page before on the screen that long (Chrome clears it four
// seconds after a new page has come and drawn nothing: kNewContentRenderingDelay in its render_widget_host_impl.cc),
// and then there is no card on the screen for the picture to be carried from. So the page opens as it did. And a
// page that is not read to its end this long after its words ran is left as it stands: the picture is taken off,
// and the frame's window, which is kept out of sight until the picture lands, shows as the frame has it.
const LATE = 3000;
// One under the site's top bar (SiteNav.module.css), which a card passes under: its picture does as well.
const UNDER = 29;
// The window's corners are round (Framed.module.css: one hundredth of the frame's width, and a frame is never wider
// than the browser's window), and so the box that cuts the picture is round there too. Three tenths of that
// radius is how far in a round corner cuts: the box starts that much looser, so no corner of the picture is cut
// before it has moved.
const ROUND = 0.003;

// Says the note again, as the card is when asked. Set by a press, and gone once the page has gone or the note is
// forgotten. The timer forgets a note the page did not leave by.
let again: (() => boolean) | null = null, late = 0;

// The page that is left. A plain press on a card's own link, on a desktop or a laptop, by a visitor who has not
// asked for less motion: what the card's plate shows in its window at that moment is copied off the plate as it is
// drawn (its loop's frame, its own colours), with where the card stands on the screen and how it is turned. A phone
// and an iPad open the page as before: the copy is one more picture held for a moment, and what a moment costs an
// iPad's memory cannot be measured on a test machine. Nothing is held back: the link opens as it always did.
//
// The note is said twice: at the press, and again as the page goes. Until the next page answers, this page stays
// on the screen and the card may go on as it was: a card pressed as it wakes is still growing and its picture is
// still coming into its own colours, a loop plays on, a card the pointer has left goes back to rest. So the second
// saying is the card as it stands when the page goes. If a browser loses the second, the first stands.
export function leave(e: MouseEvent): void {
  try {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
    const card = link?.closest<HTMLElement>('article[data-plate-area]');
    if (!link || !card || link.target || link.origin !== location.origin || !link.pathname.startsWith(`${ALL_WORK}/`)) return;
    if (handheld() || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const from = location.pathname, to = link.pathname, at = Date.now(), copy = document.createElement('canvas');
    const say = (gone: boolean) => keep(card, copy, from, to, at, gone);
    if (!say(false)) return;
    again = () => say(true);
    addEventListener('pagehide', going);
    // A page that is scrolled or resized while the next one is on its way no longer shows the card there, and a
    // page still here once the note is stale was not left by it.
    addEventListener('scroll', forget, { once: true, passive: true });
    addEventListener('resize', forget, { once: true });
    clearTimeout(late);
    late = window.setTimeout(forget, STALE);
  } catch {
    // Storage refused or full, or a plate that cannot be read: the page opens as it did.
    forget();
  }
}

// Writes the note. False, and nothing written, where the card's plate is not drawn yet. `gone` says the page is
// going: this is the second saying.
//
// The picture is kept as its plain pixels, two characters to a pixel (twelve bits in each, so no character is half
// of a pair). A picture kept as a JPEG is smaller, but a browser will not draw one the moment it is given it:
// Safari's engine had it ready 18 to 44 ms later, after the new page's first frame (MEASURED), and that frame
// showed the page with no picture where the card had been. Plain pixels are drawn by the same words that read
// them. A tab that has no room for them (Safari allows a tab 5 MB) keeps no note, and the page opens as it did.
function keep(card: HTMLElement, copy: HTMLCanvasElement, from: string, to: string, at: number, gone: boolean): boolean {
  const plate = card.querySelector<HTMLElement>('[data-kind="card"]'), drawn = plate?.querySelector('canvas');
  if (!plate || !drawn || plate.dataset.state !== 'ready' || !drawn.width || !drawn.height) return false;
  const turn = plate.parentElement!;
  // The cut, in the plate's own pixels: one design unit is this many of them.
  const unit = drawn.width / CARD.width;
  const pad = CARD.edges[CARD_LOOK.edge].pad, high = (CARD.width - 2 * pad) / PICTURE_ASPECT;
  const x = Math.ceil((pad + CLEAR) * unit), y = x, w = Math.floor((CARD.width - pad - CLEAR) * unit) - x, h = Math.floor((pad + high - CLEAR) * unit) - y;
  // The middle of the window's upper left corner, measured from the cut's own corner, and the cut's radius there.
  const round = [CARD.radius * unit - x, (CARD.radius - pad - CLEAR) * unit];
  if (copy.width !== w || copy.height !== h) {
    copy.width = w;
    copy.height = h;
  }
  const held = copy.getContext('2d', { willReadFrequently: true })!;
  held.drawImage(drawn, x, y, w, h, 0, 0, w, h);
  const px = held.getImageData(0, 0, w, h).data, packed = new Uint16Array(w * h * 2);
  for (let i = 0, j = 0; i < px.length; i += 4) {
    packed[j++] = (px[i] << 4) | (px[i + 1] >> 4);
    packed[j++] = ((px[i + 1] & 15) << 8) | px[i + 2];
  }
  // The card itself never turns: what is in it does. So its box is where it stands, and the turn is said apart.
  const box = card.getBoundingClientRect();
  // How much the card has grown is the browser's own transition (WorkCard.module.css). The browser runs it by the
  // clock, but hands a page what it worked out for the last frame the page drew, and Safari's engine stops drawing a
  // page once the next one is asked for (MEASURED there: a growth whose own clock said it had ended still read
  // 1.005 as the page went two seconds later, and a card the screen showed grown 1.015 read 1.0053). So each
  // growth on the card is first given its own time again, which makes the browser work it out afresh.
  // And the browser runs the growth off the page's own thread, by the clock: a page kept busy reads it as of its
  // own last frame, behind what the screen has shown (MEASURED in Chrome's engine: a card pressed as it woke, the
  // next page 1.5 s in coming, read not grown at all as the page went, and the screen had shown it grown whole).
  // So as the page goes each growth is moved on by how far the page's own timeline is behind the clock. Not at
  // the press: the page is still drawn then, and a growth moved on would be seen to skip.
  const frame = document.timeline.currentTime, lag = gone && typeof frame === 'number' ? Math.max(0, performance.now() - frame) : 0;
  for (const a of turn.getAnimations()) {
    const t = a.currentTime;
    if (typeof t === 'number') a.currentTime = t + lag;
    else if (t !== null) a.currentTime = t;
  }
  // The turn about each axis in degrees, how much the card has grown, and how far off it is seen from.
  const far = parseFloat(getComputedStyle(card).perspective) || 0, grown = parseFloat(getComputedStyle(turn).scale) || 1;
  const about = [parseFloat(card.style.getPropertyValue('--turn-x')) || 0, parseFloat(card.style.getPropertyValue('--turn-y')) || 0];
  // How far past where it lies flat the turned picture reaches at most, in the page's units: the same sum the
  // browser does, at the cut's four corners, measured from the card's middle.
  const seen = new DOMMatrix(`${far ? `perspective(${far}px) ` : ''}scale(${grown}) rotateX(${about[0]}deg) rotateY(${about[1]}deg)`);
  const reach = Math.max(...[[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([u, v]) => {
    const fx = (u / drawn.width - 0.5) * box.width, fy = (v / drawn.height - 0.5) * box.height, q = seen.transformPoint({ x: fx, y: fy });
    return Math.max(Math.abs(q.x / q.w - fx), Math.abs(q.y / q.w - fy));
  }));
  // The pixels first: if there is no room for them the note before, and its pixels, are as they were.
  sessionStorage.setItem(PIXELS, new TextDecoder('utf-16le').decode(packed));
  sessionStorage.setItem(NOTE, JSON.stringify({
    from,
    to,
    at,
    card: [box.left, box.top, box.width, box.height],
    plate: [drawn.width, drawn.height],
    cut: [x, y, w, h],
    round,
    turn: [about[0], about[1], grown, far],
    reach,
  }));
  return true;
}

function going(): void {
  const say = again;
  again = null;
  clearTimeout(late);
  try {
    say?.();
  } catch { /* The first saying stands. */ }
}

function forget(): void {
  again = null;
  clearTimeout(late);
  try {
    sessionStorage.removeItem(NOTE);
    sessionStorage.removeItem(PIXELS);
  } catch { /* nothing was kept */ }
}

// The page that is come to. These words run as the page is read, before any of it is drawn (as Still.tsx's do, and
// written the same way), so the first picture the visitor gets of the page already holds the card's picture where
// it stood. They are plain script with nothing from the bundle, since the bundle has not run yet.
//
// Where a browser draws a picture is not where the sums put it: a box is drawn on whole pixels of the screen, and
// each browser rounds in its own way, differently again inside a part that turns. A copy laid by sums stood up to
// a pixel off the card's picture, and three off in Safari's engine when the card was turned (MEASURED). So the
// picture is not laid by sums. The card is built again part for part, in boxes that carry the card's own words
// (WorkCard.module.css and Plate.module.css: the card, its turning part, its plate, the plate's canvas), with a
// canvas the plate's own size that holds the copy at the cut's own place. The browser then puts the copy where it
// put the card's picture, whatever its rounding. Those boxes are never laid again: from then on only transforms
// move, so the picture does not stir when its growth starts.
//
// What the words do, in order:
// 1. Read the note and throw it away. Go on only if it is for this page, fresh, written by the page the visitor
//    came from, and the page was come to by a link (not reloaded, not by Back) and has not waited long on a slow
//    line, with no less motion asked for.
// 2. Build the card again where it stood, turned as it was, under the site's top bar as the card was, and write
//    the pixels into its canvas, with its two upper corners round as the card's window has them. It is no part
//    of the page React holds: it hangs from <html>, which React leaves alone. Round it are a box that will cut
//    it (loose for now: past the furthest the turned picture reaches) and, inside that, a box that undoes the
//    cut's own move, so the card stands still while the cut travels.
// 3. The piece lays no ground of its own under the picture. What the frame's window shows, and when, is the
//    frame's own (Framed.module.css: nothing until its metal is ready, or until its limit has passed), with one
//    thing added here: the window never shows before the picture has landed. So one rule of style goes with the
//    picture, in the picture's own root, and keeps the frame's window out of sight until then: the page's first
//    picture does not show under a picture still on its way, and a frame whose metal is ready first stands dark
//    inside its metal until the picture lands. The rule names the window by the frame's own marks (what follows
//    the frame's plate), and nothing of the page is written to.
// 4. When the page is read to its end, look for the frame (the viewer's own marks: data-rail, data-plate-area and
//    the frame's --inset). The cut travels to its window and the picture in it grows to fill the window as a
//    picture is cut to cover, straightening as it goes. Only transforms move, so the browser can draw the growth
//    off the page's own thread while the page starts. The window it lands in is the inner of the two ways a
//    browser may round the frame's window, and one pixel of the screen inside that (a test browser set to a
//    screen of 2 rounds in a third way, to whole units: MEASURED), so the picture never lies over the frame's
//    metal.
// 5. The frame may wake under the pointer and turn while the picture is on its way, and the page may still be
//    settling round it (a font arrives, a line of words wraps): the picture takes the frame's own turn by as
//    much as it has grown, so it lands turned as the frame is, and moves with the frame by whole pixels. A frame
//    that changes size is a window that changed, and the picture is taken off.
// 6. Landed, the rule is taken off and the frame's window is the frame's own again. The picture stands until that
//    window is whole in sight and the page's first picture is read (or WAIT gone by), then fades out over that
//    picture and is removed. Where the metal was ready first that is at once, or as soon as the window's own
//    fade has ended under it. Where the metal is late the picture has landed on the bare page, and stands there
//    until the frame's limit has passed and the window has come in under it.
// Anything missing or failing at any step removes it at once, and its rule with it, and leaves the page as it
// opens without it.
//
// The page holds the words first in its body, and READ names an empty part that stands straight after them. A link
// in the page's head (ProjectView.tsx: rel="expect", Chrome 124 and Safari 18.2 on) asks the browser to draw
// nothing of the page until that part has been read, and so until the words have run. Without it a browser may
// draw a frame while it is still reading: Chrome's engine drew one of bare ground before the words had run in 1
// load of 27 here, and the picture was gone for that frame (MEASURED). The name is on the part after the words and
// not on the part that holds them: Chrome's engine stops waiting as soon as a named part is begun (MEASURED). A
// browser that does not know the link draws as it did.
export const READ = 'arrive-read';
export const ARRIVE = `(function(){try{
var S=sessionStorage,raw=S.getItem('${NOTE}');if(!raw)return;var s=S.getItem('${PIXELS}');S.removeItem('${NOTE}');S.removeItem('${PIXELS}');
var n=JSON.parse(raw),d=document,root=d.documentElement,nav=performance.getEntriesByType('navigation')[0],c=n.card,p=n.plate,u=n.cut,t=n.turn,o=n.round;
if(n.to!==location.pathname||Date.now()-n.at>${STALE}||(nav&&(nav.type!=='navigate'||performance.now()-nav.responseStart>${LATE}))||!d.referrer||new URL(d.referrer).pathname!==n.from||matchMedia('(prefers-reduced-motion: reduce)').matches||!root.animate)return;
if(!c.concat(p,u,t,o,n.reach).every(Number.isFinite)||!(c[2]>0&&c[3]>0&&p[0]>0&&p[1]>0&&u[2]>0&&u[3]>0)||o[0]>u[3]||!s||s.length!==u[2]*u[3]*2)return;
var x0=c[0]+u[0]*c[2]/p[0],y0=c[1]+u[1]*c[3]/p[1],w0=u[2]*c[2]/p[0],h0=u[3]*c[3]/p[1],
m=Math.ceil(n.reach+innerWidth*${ROUND})+2,bx=Math.floor(x0-m),by=Math.floor(y0-m),bw=Math.ceil(x0+w0+m)-bx,bh=Math.ceil(y0+h0+m)-by,
far=t[3]?t[3]+'px':'none',still='left:0;top:0;width:0;height:0;',lift='will-change:transform;',flat='rotateX(0deg) rotateY(0deg)',
make=function(css,tag){var e=d.createElement(tag||'div');e.style.cssText='position:absolute;'+css;return e},
at=function(x,y,sx,sy){return'translate('+x+'px,'+y+'px) scale('+sx+','+sy+')'},
R=make(still+'z-index:${UNDER};pointer-events:none'),B=make(still),T=make('inset:0;'+lift+'transform:'+flat),
C=make('left:0;top:0;width:'+bw+'px;height:'+bh+'px;overflow:hidden;'+lift+'transform-origin:0 0;transform:'+at(bx,by,1,1)),
J=make(still+lift+'transform-origin:0 0;transform:'+at(-bx,-by,1,1)),
K=make('left:'+c[0]+'px;top:'+c[1]+'px;width:'+c[2]+'px;height:'+c[3]+'px;container-type:inline-size;perspective:'+far),
U=make('inset:0;'+lift+'transform:rotateX('+t[0]+'deg) rotateY('+t[1]+'deg)'+(t[2]!==1?';scale:'+t[2]:'')),
P=make('inset:0;perspective:'+far),Q=make('inset:0;width:100%;height:100%;'+lift,'canvas'),V=d.createElement('style'),
gone=0,out=function(){gone=1;R.remove()};
Q.width=p[0];Q.height=p[1];
var G=Q.getContext('2d'),im=G.createImageData(u[2],u[3]),dd=im.data,i=0,j=0,len=s.length,hi,lo,a,b,v;
for(;j<len;i+=4){hi=s.charCodeAt(j++);lo=s.charCodeAt(j++);dd[i]=hi>>4;dd[i+1]=(hi&15)<<4|lo>>8;dd[i+2]=lo&255;dd[i+3]=255}
for(b=0;b<o[0];b++)for(a=0;a<o[0];a++){v=o[1]-Math.hypot(o[0]-a-.5,o[0]-b-.5)+.5;if(v<1){v=v<0?0:v*255;dd[(b*u[2]+a)*4+3]=dd[(b*u[2]+u[2]-1-a)*4+3]=v}}
G.putImageData(im,u[0],u[1]);
R.setAttribute('aria-hidden','true');R.setAttribute('data-arrive','');
V.textContent='[data-rail] [data-plate-area] [data-kind=card]~*{visibility:hidden!important}';
P.appendChild(Q);U.appendChild(P);K.appendChild(U);J.appendChild(K);C.appendChild(J);T.appendChild(C);B.appendChild(T);R.appendChild(B);R.appendChild(V);root.appendChild(R);
var area,inner,win,held,grow,landed,read,aL,aT,aW,aH,
give=function(){if(gone||give.on)return;give.on=1;try{R.animate([{opacity:1},{opacity:0}],{duration:${GIVE},fill:'both'}).finished.then(out,out)}catch(x){out()}},
look=function(){if(gone)return;if(!area.isConnected)return out();
var q=area.getBoundingClientRect(),x=q.left+scrollX,y=q.top+scrollY,tx=area.style.getPropertyValue('--turn-x')||'0deg',ty=area.style.getPropertyValue('--turn-y')||'0deg',sc=inner?getComputedStyle(inner).scale:'none',r=devicePixelRatio||1,w=grow.effect.getComputedTiming().progress||0,now,g;
if(Math.abs(q.width-aW)>.5||Math.abs(q.height-aH)>.5)return out();
now=[Math.round((x-aL)*r)/r,Math.round((y-aT)*r)/r,parseFloat(tx)*w,parseFloat(ty)*w,sc==='none'?1:1+(parseFloat(sc)-1)*w];
if(now.join()!==held){held=now.join();B.style.transform=now[0]||now[1]?'translate('+now[0]+'px,'+now[1]+'px)':'none';T.style.transform='rotateX('+now[2]+'deg) rotateY('+now[3]+'deg)';T.style.scale=now[4]===1?'none':''+now[4]}
if(landed&&read){g=win&&win.isConnected?getComputedStyle(win):0;if(!g||(g.visibility==='visible'&&g.opacity==='1'))give()}
},
tick=function(){try{look()}catch(x){out()}if(!gone)requestAnimationFrame(tick)},
go=function(){try{if(gone)return;area=d.querySelector('[data-rail] [data-plate-area]');if(!area)return out();inner=area.firstElementChild;
var q=area.getBoundingClientRect(),g=getComputedStyle(area),r=devicePixelRatio||1,near=function(v){return Math.round(v*r)/r};
aL=q.left+scrollX;aT=q.top+scrollY;aW=q.width;aH=q.height;
var i=(parseFloat(g.getPropertyValue('--inset'))||0)/100*aW,
X=Math.max(near(aL)+near(i),near(aL+i))+1/r,Y=Math.max(near(aT)+near(i),near(aT+i))+1/r,W=Math.min(near(aL)+near(aW-i),near(aL+aW-i))-1/r-X,H=Math.min(near(aT)+near(aH-i),near(aT+aH-i))-1/r-Y,
k=Math.max((W+2)/w0,(H+2)/h0),pw=w0*k,ph=h0*k,px=X+(W-pw)/2,py=Y+(H-ph)/2;
if(!(W>0&&H>0))return out();
B.style.perspective=g.perspective;B.style.perspectiveOrigin=T.style.transformOrigin=(aL+aW/2)+'px '+(aT+aH/2)+'px';
C.style.borderRadius=(aW-100/r)/W+'%/'+(aW-100/r)/H+'%';
var op={duration:${GROW},easing:'${EASE}',fill:'both'},f=[],j=0,e,Bx,By,Bw,Bh,sx,sy;
for(;j<=12;j++){e=j/12;Bx=bx+(X-bx)*e;By=by+(Y-by)*e;Bw=bw+(W-bw)*e;Bh=bh+(H-bh)*e;sx=bw/Bw*(w0+(pw-w0)*e)/w0;sy=bh/Bh*(h0+(ph-h0)*e)/h0;
f.push({transform:at(bw/Bw*(x0+(px-x0)*e-Bx)-sx*x0,bh/Bh*(y0+(py-y0)*e-By)-sy*y0,sx,sy)})}
C.animate([{transform:at(bx,by,1,1)},{transform:at(X,Y,W/bw,H/bh)}],op);
if(t[0]||t[1]||t[2]!==1)U.animate([{transform:U.style.transform,scale:''+t[2]},{transform:flat,scale:'1'}],op);
grow=J.animate(f,op);
var shot=area.querySelector('video,img'),src=shot&&(shot.poster||shot.currentSrc||shot.src),first=new Image(),ok=function(){read=1};
for(win=shot;inner&&win&&win.parentNode!==inner;)win=win.parentNode;
(src?(first.src=src,first.decode()):Promise.resolve()).then(ok,ok);
grow.finished.then(function(){landed=1;V.remove();setTimeout(give,${WAIT})},out);
requestAnimationFrame(tick);
}catch(x){out()}};
setTimeout(function(){if(!grow)out()},${LATE});
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',go);else go();
}catch(x){if(R)R.remove()}})()`;
