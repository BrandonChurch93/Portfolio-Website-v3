// The studies use the same controls. Nothing, including the two muted clips,
// gets a source until the visitor plays or seeks that particular player.
const paths = {
  play: 'M5 4Q5 2 7 3L21 11Q23 12 21 13L7 21Q5 22 5 20Z',
  pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
  sound: 'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q6 7 0 14',
  muted: 'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',
  large: 'M8 4H4v4m12-4h4v4M8 20H4v-4m12 4h4v-4',
  small: 'M4 8h4V4m8 0v4h4M8 20v-4H4m12 4v-4h4',
};
const clock = t => [Math.floor(t / 60), Math.floor(t % 60)].map(n => String(n).padStart(2, '0')).join(':');
function icon(key) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const solid = key === 'play' || key === 'pause';
  for (const [name, val] of Object.entries({ viewBox: '0 0 24 24', 'aria-hidden': true,
    fill: solid ? 'currentColor' : 'none', stroke: solid ? 'none' : 'currentColor',
    'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) svg.setAttribute(name, val);
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', paths[key]);
  svg.append(path);
  return svg;
}
function make(tag, attrs, ...contents) {
  const child = document.createElement(tag);
  for (const [name, val] of Object.entries(attrs)) child.setAttribute(name, val);
  child.append(...contents);
  return child;
}
function nameButton(button, label, shape) {
  button.title = label;
  button.setAttribute('aria-label', label);
  button.replaceChildren(icon(shape));
}
function paint(range) {
  range.style.setProperty('--level', 100 * Number(range.value) / Number(range.max) + '%');
}

export function study(root, resolve) {
  const abort = new AbortController();
  const on = (el, type, fn) => el.addEventListener(type, fn, { signal: abort.signal });
  const players = [];
  const pauseOthers = one => { for (const p of players) if (p !== one) p.stop(); };
  for (const range of root.querySelectorAll('[data-wipe]')) {
    const options = range.closest('figure').querySelectorAll('[data-split]');
    const set = () => {
      range.parentNode.style.setProperty('--split', range.value + '%');
      range.parentNode.dataset.edge = +range.value < 5 ? 'start' : +range.value > 95 ? 'end' : '';
      for (const b of options) b.setAttribute('aria-pressed', String(b.dataset.split === range.value));
      range.setAttribute('aria-valuetext', range.value + '% ' + range.dataset.wipe);
    };
    for (const b of options) on(b, 'click', () => {
      range.value = b.dataset.split === range.value ? '48' : b.dataset.split;
      set();
    });
    set();
    on(range, 'input', set);
  }

  for (const box of root.querySelectorAll('[data-player]')) {
    const tracks = Array.from(box.querySelectorAll('audio,video'));
    const [main, other] = tracks;
    const label = box.dataset.player, subject = box.dataset.label;
    const sound = label === 'film' || label === 'sound';
    const cover = box.querySelector('.cover');
    const panel = make('div', { class: 'controls', role: 'group', 'aria-label': subject + ' controls' });
    const note = make('div', { class: 'state', role: 'status' });
    const tell = msg => { if (note.textContent !== msg) note.textContent = msg; };
    const button = (action, handler) => {
      const b = make('button', { class: 'control', type: 'button', 'data-action': action });
      on(b, 'click', handler);
      panel.append(b);
      return b;
    };
    const play = button('play', toggle);
    const seek = make('input', { class: 'seek', type: 'range', min: 0, max: box.dataset.duration, step: .01, value: 0, 'aria-label': 'Seek ' + subject });
    const time = make('span', { class: 'elapsed' });
    const total = make('span', { class: 'dur' }, clock(Number(box.dataset.duration)));
    panel.append(seek, make('span', { class: 'time', 'aria-hidden': true }, time, total));
    if (sound) {
      const mute = button('mute', () => {
        if (!main.volume) { main.volume = .75; main.muted = false; }
        else main.muted = !main.muted;
        volumeUI();
      });
      const volume = make('input', { class: 'volume', type: 'range', min: 0, max: 1, step: .02, value: 1, 'aria-label': 'Volume of ' + subject });
      function volumeUI() {
        const off = main.muted || !main.volume;
        volume.value = off ? 0 : main.volume;
        paint(volume);
        nameButton(mute, (off ? 'Unmute ' : 'Mute ') + subject, off ? 'muted' : 'sound');
      }
      on(volume, 'input', () => { main.volume = Number(volume.value); main.muted = !Number(volume.value); volumeUI(); });
      on(main, 'volumechange', volumeUI);
      volumeUI();
      panel.append(volume);
    } else for (const m of tracks) m.muted = true;
    if (label === 'film' && document.fullscreenEnabled && box.requestFullscreen) {
      const screen = button('size', async () => {
        try {
          if (box.matches(':fullscreen')) await document.exitFullscreen();
          else await box.requestFullscreen();
        } catch { tell('Full screen is unavailable here.'); }
      });
      const resize = () => {
        const big = box.matches(':fullscreen');
        nameButton(screen, big ? 'Exit full screen' : 'Full screen', big ? 'small' : 'large');
      };
      on(document, 'fullscreenchange', resize);
      resize();
    } else if (label === 'film' && main.webkitEnterFullscreen) {
      const screen = button('size', () => {
        try { main.webkitEnterFullscreen(); } catch { tell('Play the film first.'); }
      });
      nameButton(screen, 'Full screen', 'large');
    }
    box.append(panel, note);
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', subject);
    if (cover) {
      cover.replaceChildren(make('span', {}, icon('play')));
      on(cover, 'click', () => { play.focus({ preventScroll: true }); toggle(); });
    }
    let wanted = false, attempt = 0, frame = 0, timer = 0, pending = null, dragging = false;
    const current = { stop };
    players.push(current);
    const alive = n => n === attempt && !abort.signal.aborted && box.isConnected;
    function controls() {
      box.classList.remove('quiet');
      clearTimeout(timer);
      if (wanted) timer = setTimeout(() => {
        if (wanted && !dragging && !main.paused && !box.querySelector(':focus-visible')) box.classList.add('quiet');
      }, 2600);
    }
    function face() {
      nameButton(play, (wanted ? 'Pause ' : 'Play ') + subject, wanted ? 'pause' : 'play');
      box.classList.toggle('started', wanted || main.currentTime > 0);
      controls();
    }
    function draw() {
      const duration = Number.isFinite(main.duration) && main.duration > 0 ? main.duration : Number(box.dataset.duration);
      const pos = pending ?? main.currentTime;
      if (+seek.max !== duration) { seek.max = duration; total.textContent = clock(duration); }
      if (!dragging) seek.value = pos;
      paint(seek);
      const now = clock(pos);
      if (time.textContent !== now) {
        time.textContent = now;
        seek.setAttribute('aria-valuetext', now + ' of ' + total.textContent);
      }
    }
    function stop() {
      wanted = false;
      ++attempt;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      for (const m of tracks) m.pause();
      if (note.textContent.startsWith('Loading')) tell('');
      face();
      draw();
    }
    function fail() {
      stop();
      pending = null;
      for (const m of tracks) { m.removeAttribute('src'); m.load(); }
      tell('Could not load ' + subject + '. Press play to retry.');
    }
    // In a regular browser keep the first play in the gesture and let the
    // server stream ranges. A self-contained review may supply seekable URLs.
    function load(n, done) {
      const set = urls => {
        if (!alive(n)) return;
        tracks.forEach((m, i) => { if (!m.hasAttribute('src')) m.src = urls[i]; });
        done();
      };
      if (tracks.every(m => m.hasAttribute('src'))) { done(); return; }
      const urls = tracks.map(m => m.dataset.src);
      if (!resolve) { set(urls); return; }
      Promise.all(urls.map(url => resolve(url, pct => {
        if (alive(n) && !other) tell('Loading ' + subject + ' ' + pct + '%');
      }))).then(set).catch(() => { if (alive(n)) fail(); });
    }
    function position() {
      if (pending === null || tracks.some(m => !m.readyState)) return;
      for (const m of tracks) m.currentTime = Math.min(pending, m.duration);
      pending = null;
      if (!wanted) tell('');
      face();
      draw();
    }
    function toggle() {
      if (wanted) { stop(); return; }
      pauseOthers(current);
      wanted = true;
      const n = ++attempt;
      face();
      if (main.readyState < 2) tell('Loading ' + subject + '…');
      load(n, () => {
        if (main.ended || main.currentTime >= main.duration - .025) pending = 0;
        if (other && pending === null) pending = main.currentTime;
        position();
        Promise.all(tracks.map(m => m.play())).then(() => {
          if (!alive(n)) return;
          tell('');
          controls();
          // Only the short comparison needs a frame clock. The finished film
          // and soundtrack rely on the browser's native timeupdate events.
          if (other) {
            const sync = () => {
              if (!alive(n)) return;
              if (!main.seeking && !other.seeking && Math.abs(main.currentTime - other.currentTime) > .065) other.currentTime = main.currentTime;
              if (other.paused && !main.paused && !other.ended) other.play().catch(() => { if (alive(n)) fail(); });
              frame = requestAnimationFrame(sync);
            };
            sync();
          }
        }).catch(error => {
          if (!alive(n)) return;
          if (error.name === 'NotAllowedError') { stop(); tell('Ready. Press play to start.'); }
          else fail();
        });
      });
    }
    function jump(to) {
      pending = Math.max(0, Math.min(to, Number(seek.max)));
      draw();
      controls();
      if (!tracks.every(m => m.readyState)) {
        tell('Loading ' + subject + '…');
        load(attempt, () => { for (const m of tracks) if (!m.readyState) m.preload = 'auto'; position(); });
      } else position();
    }
    for (const m of tracks) {
      if (m.tagName === 'VIDEO') on(m, 'click', toggle);
      on(m, 'loadedmetadata', () => { position(); draw(); });
      on(m, 'error', () => { if (m.hasAttribute('src') && m.error) fail(); });
    }
    on(main, 'ended', stop);
    on(main, 'pause', () => { if (wanted && main.paused && !main.ended) stop(); });
    on(main, 'playing', () => { if (wanted) tell(''); });
    on(main, 'waiting', () => { if (wanted) tell('Loading ' + subject + '…'); });
    on(main, 'timeupdate', draw);
    on(seek, 'pointerdown', () => { dragging = true; controls(); });
    const release = () => { if (dragging) { dragging = false; draw(); controls(); } };
    on(window, 'pointerup', release);
    on(window, 'pointercancel', release);
    on(seek, 'input', () => jump(Number(seek.value)));
    on(seek, 'keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        jump(Number(seek.value) + (e.key === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 5 : 1));
      }
    });
    on(box, 'pointermove', controls);
    on(box, 'focusin', controls);
    on(box, 'keydown', e => {
      if (e.key.toLowerCase() === 'k' || (e.key === ' ' && e.target === seek)) { e.preventDefault(); toggle(); }
    });
    face();
    draw();
  }
  on(window, 'pagehide', () => pauseOthers(null));
  return () => {
    abort.abort();
    pauseOthers(null);
    for (const m of root.querySelectorAll('audio,video')) {
      m.removeAttribute('src');
      m.load();
    }
  };
}
if (document.querySelector('[data-ride-study]')) study(document);
