// The review page of Crypto DEX App: the film players, the tabs of the bar and the larger picture.
// Hosts differ, and the films have to play and jump on all of them. One kind of host never hands out part of a file,
// and a browser cannot move a film that it plays straight from such a host: a jump starts the film again from zero
// (MEASURED with tools/reviewshot.mjs --play). Another kind hands out parts but can refuse a later one, which stops
// the film where it stands (MEASURED on the preview host, and with --ranges --fault). So every film also sits beside
// its file as text parts (tools/reviewfilms.py). A film starts at once from its file. A player whose film cannot be
// moved, or whose file stops arriving, loads the parts once, joins them into one film held in memory and puts that film
// under the player at the moment it is on, running again if it was running. From then on every moment can be jumped
// to. On a host that hands out every part asked for, the text parts are never asked for.
(function () {
  'use strict';
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = (s) => { s = Math.max(0, Math.floor(s + 0.001)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  function player(root) {
    const v = root.querySelector('video'), frame = root.querySelector('.frame'), line = root.querySelector('.line'), loaded = line.querySelector('.loaded'),
      played = line.querySelector('.played'), knob = line.querySelector('.knob'), pp = root.querySelector('.pp'), big = root.querySelector('.big'),
      time = root.querySelector('.time'), snd = root.querySelector('.snd'), note = root.querySelector('.note'), list = root.querySelector('.chapters');
    const chapters = root.dataset.chapters ? JSON.parse(root.dataset.chapters) : [];
    const mini = root.classList.contains('mini'), what = mini ? 'draft' : 'film';
    const film = root.dataset.film || '', parts = Number(root.dataset.parts || 0), bytes = Number(root.dataset.bytes || 0);
    let dur = Number(line.getAttribute('aria-valuemax')) || 0, marks = [], noteT = 0, ticking = false;
    let whole = null, got = 0, inPlace = false, swapping = false, noWhole = !film || !parts || !bytes;   // the film held in memory
    let wanted = null, wantPlay = false, moving = false, broken = false;
    let lastT = 0, running = false, mending = false;      // where the film was, whether the visitor has it running, a fault being mended

    const end = () => {                                   // the last moment that has arrived, counted from the start
      let e = 0;
      for (let i = 0; i < v.buffered.length; i++) if (v.buffered.start(i) <= e + 0.25) e = Math.max(e, v.buffered.end(i));
      return e;
    };
    const say = (t, keep) => { if (!note) return; note.textContent = t; clearTimeout(noteT); if (t && !keep) noteT = setTimeout(() => { note.textContent = ''; }, 2600); };
    const draw = () => {
      const t = wanted != null ? wanted : (v.currentTime || 0), k = dur ? Math.min(1, t / dur) : 0;
      const e = inPlace ? 1 : dur ? Math.max(Math.min(1, end() / dur), whole ? got : 0) : 0;
      played.style.width = (k * 100) + '%'; knob.style.left = (k * 100) + '%'; loaded.style.width = (e * 100) + '%';
      time.textContent = mini ? clock(t) : clock(t) + ' / ' + clock(dur);
      line.setAttribute('aria-valuenow', t.toFixed(1)); line.setAttribute('aria-valuetext', clock(t) + ' of ' + clock(dur));
      let now = -1; chapters.forEach((c, i) => { if (t + 0.05 >= c[1]) now = i; });
      marks.forEach((b, i) => b.classList.toggle('is-now', i === now && (t > 0 || !v.paused)));
    };

    // can the browser move this film? (yes once the whole film is in memory, or when the host hands out part of a file)
    const canMove = () => { if (inPlace) return true; if (v.error) return false; const s = v.seekable; return !!(s && s.length && isFinite(v.duration) && s.end(s.length - 1) >= v.duration - 0.3); };
    const known = () => new Promise((ok) => {              // the film's length and whether it can be moved are known
      if (v.readyState >= 1 || v.error) return ok();
      v.addEventListener('loadedmetadata', ok, { once: true }); v.addEventListener('error', ok, { once: true });
      if (v.preload === 'none') { v.preload = 'metadata'; v.load(); }
    });
    // while a visitor waits for the parts: a small count inside the picture (the line of text under the player says the same)
    const wait = document.createElement('div'); wait.className = 'wait'; wait.setAttribute('aria-hidden', 'true'); wait.innerHTML = '<i></i><span></span>'; frame.appendChild(wait);
    const waiting = (on) => { root.classList.toggle('is-waiting', on); if (on) { wait.style.setProperty('--got', got.toFixed(3)); wait.lastChild.textContent = 'Loading ' + Math.round(got * 100) + '%'; } };
    const progress = () => { if (wanted != null || wantPlay) { say('Loading the ' + what + '. ' + Math.round(got * 100) + '%', true); waiting(true); } draw(); };

    function loadWhole() {                                 // all the text parts, three at a time, joined in order
      if (whole) return whole;
      whole = (async () => {
        const chunks = new Array(parts); let next = 1, n = 0;
        const one = async () => {
          while (next <= parts) {
            const i = next++, r = await fetch(film + '.' + String(i).padStart(2, '0') + '.txt');
            if (!r.ok) throw new Error('part ' + i + ' answered ' + r.status);
            const s = atob((await r.text()).trim()), u = new Uint8Array(s.length);
            for (let k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
            chunks[i - 1] = u; n += u.length; got = Math.min(1, n / bytes); progress();
          }
        };
        await Promise.all([one(), one(), one()]);
        if (n !== bytes) throw new Error('the parts hold ' + n + ' bytes, not ' + bytes);
        return URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
      })();
      whole.catch(() => { noWhole = true; });
      return whole;
    }

    const hold = document.createElement('canvas'); hold.className = 'hold'; hold.setAttribute('aria-hidden', 'true');
    async function place() {                               // the whole film goes under the player, at the moment it is on
      if (inPlace) return true;
      if (swapping || noWhole) return false;
      let url; try { url = await loadWhole(); } catch (err) { return false; }
      if (inPlace) return true;
      if (swapping) return false;
      swapping = true;
      const t = v.error ? lastT : (v.currentTime || 0), was = !v.paused && !v.ended && !v.error, plain = v.getAttribute('src');
      if (v.readyState >= 2 && v.videoWidth && t > 0) {    // the picture on screen stays while the film is put in place
        try { hold.width = v.videoWidth; hold.height = v.videoHeight; hold.getContext('2d').drawImage(v, 0, 0); frame.insertBefore(hold, v.nextSibling); } catch (err) { /* (no picture to keep) */ }
      }
      const heard = () => new Promise((ok) => { const done = () => { v.removeEventListener('loadedmetadata', done); v.removeEventListener('error', done); ok(); }; v.addEventListener('loadedmetadata', done); v.addEventListener('error', done); });
      let w = heard(); v.src = url; v.load(); await w;
      if (v.error) {                                       // this browser cannot play the film from memory: back to the file
        noWhole = true; w = heard(); v.src = plain; v.load(); await w;
      } else {
        inPlace = true; broken = false;
        const to = wanted != null ? wanted : t; wanted = null;
        if (to > 0.03) { const s = new Promise((ok) => { v.addEventListener('seeked', ok, { once: true }); setTimeout(ok, 1500); }); try { v.currentTime = Math.min(to, (v.duration || dur) - 0.05); } catch (err) { /* stays at the start */ } await s; }
        if (was) { try { await v.play(); } catch (err) { /* the visitor presses play */ } }
      }
      hold.remove(); swapping = false; draw();
      return inPlace;
    }

    async function go(t, andPlay) {                        // to a moment of the film
      if (!dur) return;
      wanted = Math.max(0, Math.min(dur - 0.05, t)); if (andPlay) wantPlay = true;
      draw();                                              // (the knob goes there at once)
      if (moving) return;
      if (mending) { if (andPlay) running = true; return; }   // (the film is on its way back: it comes back at this moment)
      moving = true;
      try {
        if (!inPlace) { await known(); if (!canMove() && !noWhole) { progress(); await place(); } }
        if (canMove()) { if (wanted != null) { lastT = wanted; try { v.currentTime = wanted; } catch (err) { /* stays where it is */ } } say(''); }
        else say('This ' + what + ' can only play from its start here.');
        wanted = null;
        if (wantPlay && v.paused && !v.error) start();
      } finally { wantPlay = false; moving = false; if (!mending) waiting(false); draw(); }
    }
    const start = () => { running = true; const p = v.play(); if (p && p.catch) p.catch(() => { if (!v.error) say('The ' + what + ' could not start. Press play again.'); }); };
    // the file stopped arriving part of the way through (a line that drops, a host that refuses a later part): the whole
    // film from its text parts instead, at the moment it was on, running again if it was running
    function mend() {
      if (mending || inPlace) return;
      if (noWhole) { say('The ' + what + ' did not load. Reload the page to try again.', true); return; }
      mending = true;
      if (wantPlay) running = true;
      if (wanted == null) wanted = lastT;
      try {                                                // the last picture stays up while the parts arrive, where the browser still has it
        if (v.videoWidth && lastT > 0) { hold.width = v.videoWidth; hold.height = v.videoHeight; hold.getContext('2d').drawImage(v, 0, 0); frame.insertBefore(hold, v.nextSibling); }
      } catch (err) { /* (no picture to keep) */ }
      wantPlay = true; progress();
      place().then((ok) => {
        mending = false; wantPlay = false; hold.remove(); waiting(false);
        if (ok) {
          if (wanted != null) { lastT = wanted; try { v.currentTime = wanted; } catch (err) { /* stays where it is */ } wanted = null; }
          say(''); if (running) start();
        } else { wanted = null; say('The ' + what + ' did not load. Reload the page to try again.', true); }
        draw();
      });
    }
    const toggle = () => {
      if (mending) { running = !running; return; }        // (a press while the film is being mended: run, or stay still, once it is back)
      if (!v.paused && !v.ended) { running = false; v.pause(); return; }
      if (broken && !inPlace) { running = true; mend(); return; }   // the file itself did not play here: the whole film from its parts
      if (v.ended) { try { v.currentTime = 0; } catch (err) { /* plays from the start anyway */ } }
      if (v.preload !== 'auto') v.preload = 'auto';
      start();
    };

    chapters.forEach((c, i) => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.innerHTML = '<b>' + String(i + 1).padStart(2, '0') + '</b>' + c[0];
      b.setAttribute('aria-label', c[0] + ', at ' + clock(c[1]));
      b.addEventListener('click', () => go(c[1], true));
      li.appendChild(b); list.appendChild(li); marks.push(b);
    });

    v.addEventListener('loadedmetadata', () => { if (isFinite(v.duration) && v.duration > 0) { dur = v.duration; line.setAttribute('aria-valuemax', dur.toFixed(1)); } draw(); });
    ['timeupdate', 'progress', 'seeked', 'durationchange'].forEach((n) => v.addEventListener(n, draw));
    v.addEventListener('timeupdate', () => { if (!v.error && !swapping) lastT = v.currentTime || 0; });
    v.addEventListener('play', () => { root.classList.add('is-playing'); pp.setAttribute('aria-label', 'Pause'); if (!ticking) { ticking = true; tick(); } });
    const rest = () => { if (swapping) return; root.classList.remove('is-playing'); pp.setAttribute('aria-label', 'Play'); if (!inPlace && whole && got >= 1 && !moving) place(); };
    v.addEventListener('pause', rest);
    v.addEventListener('ended', () => { running = false; rest(); if (big) big.querySelector('span').textContent = mini ? 'Play again' : 'Play the film again'; });
    v.addEventListener('error', () => {
      if (swapping) return;
      root.classList.remove('is-playing'); pp.setAttribute('aria-label', 'Play');
      if (inPlace || noWhole) { say('The ' + what + ' did not load. Reload the page to try again.', true); return; }
      broken = true;
      if (!moving && (running || wantPlay || lastT > 0 || wanted != null)) mend();   // (a film nobody has touched waits for a press)
    });
    v.addEventListener('click', toggle);
    pp.addEventListener('click', toggle);
    if (big) big.addEventListener('click', toggle);
    if (snd) snd.addEventListener('click', () => { v.muted = !v.muted; snd.setAttribute('aria-pressed', String(v.muted)); snd.setAttribute('aria-label', v.muted ? 'Sound on' : 'Sound off'); });

    function tick() { draw(); if (!v.paused && !v.ended || swapping) requestAnimationFrame(tick); else ticking = false; }   // (a smooth line while the film runs)

    let held = false;
    const at = (ev) => { const r = line.getBoundingClientRect(); return Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * dur; };
    line.addEventListener('pointerdown', (ev) => { held = true; line.setPointerCapture(ev.pointerId); go(at(ev)); });
    line.addEventListener('pointermove', (ev) => { if (held) go(at(ev)); });
    ['pointerup', 'pointercancel'].forEach((n) => line.addEventListener(n, () => { held = false; }));
    line.addEventListener('keydown', (ev) => {
      const t = wanted != null ? wanted : (v.currentTime || 0), step = 2;                    // one bar of the film is two seconds
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') go(t + step);
      else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') go(t - step);
      else if (ev.key === 'Home') go(0);
      else if (ev.key === 'End') go(dur);
      else if (ev.key === ' ' || ev.key === 'Enter') toggle();
      else return;
      ev.preventDefault();
    });

    // the film at the top gets ready to jump while the visitor reads: once the page has loaded, and only if the browser
    // cannot move the film as it is and the visitor has not asked to save data
    if (!mini && !noWhole) {
      const ahead = async () => {
        await known();
        const c = navigator.connection;
        if (canMove() || (c && c.saveData)) return;
        try { await loadWhole(); } catch (err) { return; }
        if (v.paused && !moving) place();
      };
      if (document.readyState === 'complete') setTimeout(ahead, 400); else window.addEventListener('load', () => setTimeout(ahead, 400), { once: true });
    }
    draw();
    return { v, pause: () => v.pause(), state: () => ({ inPlace, got, canMove: canMove(), noWhole, broken }) };
  }

  const players = Array.from(document.querySelectorAll('.player')).map(player);
  window.reviewPlayers = players;                                                                                     // (read by the page's own check, tools/reviewshot.mjs)
  players.forEach((p) => p.v.addEventListener('play', () => players.forEach((q) => { if (q !== p) q.pause(); })));     // one film at a time

  // the tabs of the bar: a press scrolls to its section (no address change: the page may sit in a frame), and the tab of
  // the section on screen is the lit one
  const tabs = Array.from(document.querySelectorAll('.tab')), secs = tabs.map((t) => document.querySelector(t.getAttribute('href')));
  tabs.forEach((t, i) => t.addEventListener('click', (ev) => {
    ev.preventDefault();
    const y = secs[i].getBoundingClientRect().top + window.scrollY - (i === 0 ? 200 : 54);
    window.scrollTo({ top: Math.max(0, y), behavior: calm ? 'auto' : 'smooth' });
    secs[i].setAttribute('tabindex', '-1'); secs[i].focus({ preventScroll: true });
  }));
  const light = () => {
    const mid = window.innerHeight * 0.38; let now = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) now = i; });
    tabs.forEach((t, i) => { t.classList.toggle('is-active', i === now); if (i === now) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
  };
  let lit = 0; window.addEventListener('scroll', () => { if (!lit) lit = requestAnimationFrame(() => { lit = 0; light(); }); }, { passive: true });
  light();

  // the larger picture: opened inside the page (the host does not open one of the page's own files in a new tab)
  const view = document.getElementById('view'), big = view.querySelector('img'), words = view.querySelector('p'), x = view.querySelector('.x');
  document.querySelectorAll('.zoom').forEach((z) => z.addEventListener('click', () => {
    const img = z.querySelector('img'), fig = z.closest('figure, li');
    big.src = z.dataset.full || img.currentSrc || img.src; big.alt = img.alt;
    const cap = z.dataset.cap || (fig && (fig.querySelector('figcaption, p') || {}).textContent) || '';
    words.textContent = cap;
    if (view.showModal) view.showModal(); else view.setAttribute('open', '');
  }));
  x.addEventListener('click', () => view.close());
  view.addEventListener('click', (ev) => { if (ev.target === view) view.close(); });
})();
