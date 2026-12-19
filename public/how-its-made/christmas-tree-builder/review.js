// Christmas Tree Builder: how it's made.
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const player = $('player'), video = $('film'), fallback = $('go');
  const play = $('play'), pos = $('pos'), clock = $('clock'), sound = $('sound'), note = $('load');
  // Without scripts the poster is a direct link. Otherwise let the browser stream and seek by
  // byte range. Do not give the player a source, even for metadata, before the first press.
  const url = fallback.href, go = document.createElement('button');
  go.className = go.id = 'go';
  go.type = 'button';
  go.append(...fallback.childNodes);
  fallback.replaceWith(go);
  player.querySelector('.bar').hidden = false;

  const stamp = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  function paint() {
    const duration = Number.isFinite(video.duration) ? video.duration : 68;
    const t = video.ended ? duration : video.currentTime;
    pos.disabled = !video.readyState || !!video.error;
    pos.value = String(Math.round(t / duration * Number(pos.max)));
    pos.style.setProperty('--f', String(pos.value / pos.max));
    pos.setAttribute('aria-valuetext', stamp(t) + ' of ' + stamp(duration));
    clock.textContent = stamp(t) + ' / ' + stamp(duration);
  }
  let delay, failed = false;
  function state() {
    const on = !failed && !video.paused && !video.ended;
    player.dataset.state = on ? 'playing' : 'paused';
    const label = (failed ? 'Retry' : on ? 'Pause' : video.ended ? 'Replay' : 'Play') + ' the film';
    play.setAttribute('aria-label', label);
    go.setAttribute('aria-label', label);
    play.querySelector('.i-play').toggleAttribute('hidden', on);
    play.querySelector('.i-pause').toggleAttribute('hidden', !on);
    sound.setAttribute('aria-pressed', String(!video.muted));
  }
  function clearWait() {
    clearTimeout(delay);
    player.removeAttribute('data-wait');
    if (!failed) note.textContent = '';
  }
  function wait() {
    if (video.paused || failed) return;
    clearWait();
    delay = setTimeout(() => {
      player.setAttribute('data-wait', '');
      note.textContent = 'Loading the film.';
    }, 450);
  }
  function problem() {
    failed = true;
    clearWait();
    note.textContent = 'The film couldn’t play. Press play to try again.';
    pos.disabled = true;
    state();
  }
  function press() {
    if (!failed && !video.paused && !video.ended) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src') || failed) {
      failed = false;
      clearWait();
      video.src = url;
    } else if (video.ended) {
      video.currentTime = 0;
    }
    video.play().catch(err => {
      // A second press or a seek can cancel the pending play without a network error.
      if (err.name !== 'AbortError') problem();
    });
    state();
    wait();
  }
  go.addEventListener('click', press);
  play.addEventListener('click', press);
  sound.addEventListener('click', () => { video.muted = !video.muted; state(); });
  pos.addEventListener('input', () => {
    if (Number.isFinite(video.duration)) video.currentTime = video.duration * pos.value / pos.max;
    paint();
  });
  pos.addEventListener('keydown', e => {
    if (!Number.isFinite(video.duration)) return;
    const t = video.currentTime, d = video.duration;
    const next = { ArrowLeft: t - 5, ArrowDown: t - 5, ArrowRight: t + 5, ArrowUp: t + 5, Home: 0, End: d }[e.key];
    if (typeof next !== 'number') return;
    e.preventDefault();
    video.currentTime = Math.max(0, Math.min(d, next));
    paint();
  });
  video.addEventListener('volumechange', state);
  video.addEventListener('error', problem);
  video.addEventListener('waiting', wait);
  for (const event of ['playing', 'pause', 'ended', 'seeked']) {
    video.addEventListener(event, () => { clearWait(); state(); paint(); });
  }
  for (const event of ['loadedmetadata', 'timeupdate', 'durationchange']) video.addEventListener(event, paint);
  state();
  paint();

  // ---- The rail: the part of the page under the eye is the lit one.
  var links = Array.prototype.slice.call(document.querySelectorAll('#rail a'));
  var parts = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var lit = -1;
  var light = function () {
    var line = window.innerHeight * 0.35, now = 0;
    parts.forEach(function (p, i) { if (p && p.getBoundingClientRect().top <= line) { now = i; } });
    if (now === lit) { return; }
    lit = now;
    links.forEach(function (a, i) {
      if (i === now) { a.classList.add('on'); a.setAttribute('aria-current', 'true'); } else { a.classList.remove('on'); a.removeAttribute('aria-current'); }
    });
    // In a row that goes on sideways, a lit link that is cut or out of sight brings the row to that end.
    var ul = links[now].parentNode.parentNode;
    if (ul.scrollWidth > ul.clientWidth + 1) {
      var li = links[now].parentNode, a = li.offsetLeft, b = a + li.offsetWidth;
      if (b > ul.scrollLeft + ul.clientWidth + 1) { ul.scrollLeft = ul.scrollWidth; }
      else if (a < ul.scrollLeft - 1) { ul.scrollLeft = 0; }
    }
  };
  var due = false;
  window.addEventListener('scroll', function () {
    if (due) { return; }
    due = true;
    window.requestAnimationFrame(function () { due = false; light(); });
  }, { passive: true });
  window.addEventListener('resize', light);
  light();
  // At phone size the rail is a row that can be moved sideways: an edge fades while the row goes on past it.
  var rail = $('rail'), row = rail ? rail.querySelector('ul') : null;
  var edges = function () {
    var l = row.scrollLeft > 2, r = row.scrollLeft + row.clientWidth < row.scrollWidth - 2;
    if (l) { rail.classList.add('more-l'); } else { rail.classList.remove('more-l'); }
    if (r) { rail.classList.add('more-r'); } else { rail.classList.remove('more-r'); }
  };
  if (row) {
    row.addEventListener('scroll', edges, { passive: true });
    window.addEventListener('resize', edges);
    edges();
  }

  // ---- The sample controls: one of a group is chosen, the slider moves. They change nothing else.
  Array.prototype.forEach.call(document.querySelectorAll('[data-one]'), function (group) {
    group.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (!b || !group.contains(b)) { return; }
      Array.prototype.forEach.call(group.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
  });
  var amount = $('amount');
  if (amount) {
    var set = function () { amount.style.setProperty('--f', String(amount.value / amount.max)); };
    amount.addEventListener('input', set);
    set();
  }
  var out = $('lights-out');
  if (out) { out.addEventListener('click', function () { out.setAttribute('aria-pressed', String(out.getAttribute('aria-pressed') !== 'true')); }); }
})();
