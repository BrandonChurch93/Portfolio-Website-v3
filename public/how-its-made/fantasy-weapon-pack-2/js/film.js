/* The film's own controls: a play button, a position line that jumps, the time and the sound.
   This site's host serves part of a file, so nothing is loaded whole: the first press hands the
   film's address to the player and starts it, and the browser fetches what it shows. It asks for
   one address, the film's own. Without this script the page still shows the film with the
   browser's own bar. */
(function () {
  'use strict';
  var box = document.querySelector('.player');
  if (!box) { return; }
  var video = box.querySelector('video');
  var bar = box.querySelector('.bar');
  var play = box.querySelector('.play');
  var line = box.querySelector('.line');
  var time = box.querySelector('.time');
  var sound = box.querySelector('.sound');
  var note = box.querySelector('.note');
  var say = box.dataset;
  var address = video.querySelector('source').getAttribute('src');
  var loading = null;
  var ready = false;
  var dragging = false;

  function clock(seconds) {
    if (!isFinite(seconds) || seconds < 0) { seconds = 0; }
    var whole = Math.floor(seconds);
    var s = whole % 60;
    return Math.floor(whole / 60) + ':' + (s < 10 ? '0' : '') + s;
  }
  function show() {
    var length = video.duration || 0;
    time.textContent = clock(video.currentTime) + ' / ' + clock(length);
    if (!dragging && length) { line.value = String(Math.round(1000 * video.currentTime / length)); }
    var running = !video.paused && !video.ended;
    play.textContent = running ? say.pause : say.play;
    box.classList.toggle('running', running);
  }
  function tell(text) { note.textContent = text; note.hidden = !text; }

  function load() {
    if (loading) { return loading; }
    tell(say.loading);
    box.classList.add('loading');
    loading = new Promise(function (done, fail) {
      video.addEventListener('loadedmetadata', function () { done(); }, { once: true });
      video.addEventListener('error', function () { fail(new Error('video')); }, { once: true });
      video.src = address;
      video.load();
    }).then(function () {
      ready = true;
      line.disabled = false;
      box.classList.remove('loading');
      box.classList.add('ready');
      tell('');
      show();
    }).catch(function () {
      loading = null;
      box.classList.remove('loading');
      video.pause();
      tell(say.failed);
      show();
    });
    return loading;
  }
  function toggle() {
    var first = !loading;
    var wait = load();
    /* The first press starts the film itself, while the press still counts as the visitor's own. */
    if (first) {
      var begun = video.play();
      if (begun && begun.catch) { begun.catch(show); }
      return;
    }
    wait.then(function () {
      if (!ready) { return; }
      if (video.paused || video.ended) {
        if (video.ended) { video.currentTime = 0; }
        var started = video.play();
        if (started && started.catch) { started.catch(show); }
      } else {
        video.pause();
      }
    });
  }

  video.removeAttribute('controls');
  bar.hidden = false;
  line.disabled = true;
  play.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  line.addEventListener('pointerdown', function () { dragging = true; });
  line.addEventListener('pointerup', function () { dragging = false; });
  line.addEventListener('input', function () {
    if (ready && video.duration) { video.currentTime = video.duration * Number(line.value) / 1000; show(); }
  });
  line.addEventListener('change', function () { dragging = false; });
  sound.addEventListener('click', function () {
    video.muted = !video.muted;
    sound.textContent = video.muted ? say.soundOff : say.soundOn;
    sound.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
  });
  ['timeupdate', 'play', 'pause', 'ended', 'seeked', 'durationchange'].forEach(function (name) {
    video.addEventListener(name, show);
  });
  /* Where the film runs ahead of what has arrived, the note says so until it plays again. */
  video.addEventListener('waiting', function () { if (ready) { tell(say.loading); } });
  ['playing', 'canplay', 'pause', 'seeked'].forEach(function (name) {
    video.addEventListener(name, function () { if (ready) { tell(''); } });
  });
  show();
}());
