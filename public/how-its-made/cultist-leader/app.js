/* Cultist Leader review page.
   This site's host serves part of a file, so nothing is loaded whole: the first press hands the film's address
   to the player and starts it, and the browser fetches what it shows. The page draws its own position line. */
(function () {
  'use strict';
  var FILM = '/media/work/cultist-leader-video.mp4';
  var LENGTH = 30;

  var v = document.getElementById('v');
  var big = document.getElementById('bigplay');
  var bigT = big.querySelector('.bigplay-t');
  var bigS = big.querySelector('.bigplay-s');
  var loading = document.getElementById('loading');
  var loadtxt = document.getElementById('loadtxt');
  var pp = document.getElementById('pp');
  var pos = document.getElementById('pos');
  var time = document.getElementById('time');
  var mute = document.getElementById('mute');
  var state = 'idle'; // idle, loading, ready
  var dragging = false;
  var slow = 0;
  var SAY = { play: bigT.textContent, length: bigS.textContent, label: big.getAttribute('aria-label'), loading: loadtxt.textContent };

  function clock(s) {
    s = Math.max(0, Math.round(s));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function total() { return isFinite(v.duration) && v.duration > 0 ? v.duration : LENGTH; }
  function paint() {
    var t = dragging ? Number(pos.value) : v.currentTime || 0;
    if (!dragging) pos.value = t;
    pos.style.setProperty('--p', (100 * t / total()).toFixed(2) + '%');
    time.textContent = clock(t) + ' / ' + clock(total());
    pos.setAttribute('aria-valuetext', clock(t) + ' of ' + clock(total()));
  }

  /* The note over the picture while the film is on its way. */
  function wait(on) {
    clearTimeout(slow);
    loadtxt.textContent = SAY.loading;
    loading.hidden = !on;
  }
  /* The player would not start and the film itself is not at fault: the big button comes back. */
  function refused() {
    if (v.error) return;
    wait(false);
    big.hidden = false;
  }

  function start() {
    if (state === 'idle') { state = 'loading'; v.src = FILM; }
    else if (v.ended) v.currentTime = 0;
    big.hidden = true;
    if (state === 'loading') wait(true);
    /* The first press starts the film itself, while the press still counts as the visitor's own. */
    var p = v.play();
    if (p && p.catch) p.catch(refused);
  }

  function toggle() {
    if (state !== 'ready') { start(); return; }
    if (v.paused || v.ended) start(); else v.pause();
  }

  big.addEventListener('click', start);
  pp.addEventListener('click', toggle);
  v.addEventListener('click', toggle);
  v.addEventListener('play', function () { pp.classList.add('is-playing'); pp.setAttribute('aria-label', 'Pause'); big.hidden = true; });
  v.addEventListener('pause', function () { pp.classList.remove('is-playing'); pp.setAttribute('aria-label', 'Play'); });
  v.addEventListener('ended', function () { big.hidden = false; bigT.textContent = 'Play again'; });
  v.addEventListener('timeupdate', paint);
  v.addEventListener('loadedmetadata', function () { state = 'ready'; pos.disabled = false; pos.max = String(total()); paint(); });
  /* Where the film runs ahead of what has arrived, the note says so until it plays again. */
  v.addEventListener('waiting', function () {
    if (state !== 'ready') return;
    clearTimeout(slow);
    slow = setTimeout(function () { wait(true); }, 600);
  });
  ['playing', 'canplay', 'seeked', 'pause'].forEach(function (name) {
    v.addEventListener(name, function () { if (state === 'ready') wait(false); });
  });
  v.addEventListener('playing', function () { bigS.textContent = SAY.length; big.setAttribute('aria-label', SAY.label); });
  /* The film did not come, or this browser cannot play it. The big button comes back and says so, and the
     next press asks for the film again. */
  v.addEventListener('error', function () {
    var said = v.error && v.error.code === 3 ? 'The film could not be played in this browser.' : 'The film could not be loaded.';
    state = 'idle';
    pos.disabled = true;
    wait(false);
    v.pause();
    big.hidden = false;
    bigT.textContent = SAY.play;
    bigS.textContent = said;
    big.setAttribute('aria-label', said + ' ' + SAY.play + '.');
  });

  pos.addEventListener('input', function () { dragging = true; paint(); if (state === 'ready') v.currentTime = Number(pos.value); });
  pos.addEventListener('change', function () { if (state === 'ready') v.currentTime = Number(pos.value); dragging = false; paint(); });

  mute.addEventListener('click', function () {
    v.muted = !v.muted;
    mute.classList.toggle('is-muted', v.muted);
    mute.setAttribute('aria-pressed', String(v.muted));
    mute.setAttribute('aria-label', v.muted ? 'Turn the sound on' : 'Mute the sound');
  });

  document.getElementById('film').addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var onButton = e.target && e.target.tagName === 'BUTTON';
    if (e.key === 'k' || e.key === 'K' || (e.key === ' ' && !onButton)) { e.preventDefault(); toggle(); }
  });

  // smooth position line while playing
  (function tick() { if (state === 'ready' && !v.paused) paint(); requestAnimationFrame(tick); })();
  paint();

  /* enlarged pictures */
  var dlg = document.getElementById('zoom');
  var zimg = document.getElementById('zoomimg');
  var zcap = document.getElementById('zoomcap');
  var opener = null;
  function openZoom(img) {
    opener = img;
    zimg.src = img.currentSrc || img.src;
    zimg.alt = img.alt;
    var cap = img.closest('figure') && img.closest('figure').querySelector('figcaption');
    zcap.textContent = cap ? cap.textContent : '';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function closeZoom() {
    if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
    if (opener) opener.focus();
  }
  Array.prototype.forEach.call(document.querySelectorAll('img[data-zoom]'), function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Enlarge: ' + img.alt);
    img.addEventListener('click', function () { openZoom(img); });
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZoom(img); } });
  });
  document.getElementById('zoomx').addEventListener('click', closeZoom);
  zimg.addEventListener('click', closeZoom);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeZoom(); });
})();
