// Some in-app browsers resize the entire layout viewport as their controls slide. Even svh and lvh
// change in those windows. Hold both measurements for the page, not the visible area: native scrolling,
// zoom, dialogs and the keyboard still have the actual viewport. There is no scroll handler or scroll write.
// Run first in the body, before the page or its pictures can be laid out, including on a direct film link.
export const MEASURE_PAGE = `(function(d){
  var n=navigator,a=new URLSearchParams(location.search).get('handheld');
  if(a!==null?a!=='1':!matchMedia('(pointer:coarse)').matches&&!(n.maxTouchPoints>1&&/Mac|iP(ad|hone|od)/.test(n.platform)))return;
  var w,h,s=d.documentElement.style,b=d.createElement('div');
  b.style.cssText='position:fixed;visibility:hidden;inset:0 auto auto 0;width:100vh;width:100lvh;height:100vh;height:100svh';
  function size(){
    var x=innerWidth,y=innerHeight;
    if(!x||!y||x===w&&(Math.abs(y-h)<=160||d.activeElement?.matches('input,textarea,[contenteditable]')))return;
    d.body.appendChild(b);
    var r=b.getBoundingClientRect();
    b.remove();
    w=x;
    h=window.__pageHeight=y;
    s.setProperty('--page-h',y+'px');
    s.setProperty('--page-min',(r.height||y)+'px');
    s.setProperty('--page-max',(r.width||y)+'px');
  }
  size();
  addEventListener('resize',size);
  addEventListener('pageshow',size);
})(document)`.replace(/\n */g, '');

// This is the same number as --page-h. No style or geometry read on the animation clock.
export const pageHeight = (): number => (window as Window & { __pageHeight?: number }).__pageHeight || innerHeight;
