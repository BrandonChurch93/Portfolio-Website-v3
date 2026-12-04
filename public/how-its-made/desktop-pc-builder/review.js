/* Desktop PC Builder, showcase film review page.

   The film at the top, two buttons for it, and a loop that plays only while
   it is on screen.

   The film starts at once, straight from its address, without sound. The
   portfolio's host answers a request for a part of the file, so the film can
   be scrubbed as it plays and the download link is a plain link to it.

   The page as its own project holds it also reads the file whole, for a host
   that sends a file only in one piece. Here that read is never started: the
   page begins in the state the project wrote for a read that did not come,
   in which the film simply keeps playing from its address.

   Nothing is stored. The only thing fetched is the page's own film file. */
(function () {
  'use strict';

  var film = document.getElementById('film');
  var play = document.getElementById('play');
  var sound = document.getElementById('sound');
  var track = document.getElementById('film-load');
  var save = document.getElementById('save');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- The film ---------- */

  var whole = '';       /* where the whole file is, once it has been read */
  var copy = '';        /* the same place, kept for the download link */
  var saving = false;   /* the visitor asked for the file before it was in hand */
  var missed = false;   /* and the read failed */
  var using = false;    /* the film plays from the whole file */
  var failed = false;   /* reading failed for good, the film stays on its address */
  var tries = 0;        /* how often the file has been asked for */
  var got = 0;          /* share of the file read so far, 0 to 1 */
  var asked = false;    /* the visitor pressed play before the file was in hand */
  var askTimer = 0;
  var touched = false;  /* the visitor has used a button */
  var quiet = false;    /* the film runs by itself, without sound, and repeats */
  var held = false;     /* the quiet film was paused because it left the screen */
  var seen = true;      /* the film is on screen */
  var cover = null;     /* the picture held over the film while it changes files */
  var moving = false;   /* the film is changing files */
  var runAfter = false; /* whether it runs once it has changed */
  var watching = 0;     /* the timer that waits for the next whole picture */
  var due = 0;          /* when that timer should come back */
  var lastAt = 0;

  /* The times of the whole pictures in the file (its key frames), in seconds.
     Starting on one of them costs one picture to decode instead of many. */
  var keys = film ? (film.getAttribute('data-keys') || '').split(/\s+/).map(Number).filter(function (t) { return t > 0; }) : [];

  function swap(button, on, offSelector, onSelector) {
    var off = button.querySelector(offSelector);
    var onIcon = button.querySelector(onSelector);
    /* The icons are SVG paths, so they are switched with the display attribute. */
    if (off) { if (on) off.setAttribute('display', 'none'); else off.removeAttribute('display'); }
    if (onIcon) { if (on) onIcon.removeAttribute('display'); else onIcon.setAttribute('display', 'none'); }
  }

  function sync() {
    if (!film) return;
    /* While the film changes files it is briefly empty: the buttons keep what they said. */
    var playing = moving ? runAfter : (!film.paused && !film.ended);
    var ended = moving ? false : film.ended;
    var begun = moving ? true : film.currentTime > 0;
    if (play) {
      var label, spoken, pause = false;
      if (asked) {
        label = 'Loading ' + Math.round(got * 100) + '%';
        spoken = 'Loading the film, ' + Math.round(got * 100) + ' percent';
      } else if (quiet) {
        label = 'Play with sound';
        spoken = 'Play the film from the start, with sound';
      } else if (playing) {
        label = 'Pause'; spoken = 'Pause the film'; pause = true;
      } else if (ended) {
        label = 'Replay'; spoken = 'Replay the film';
      } else if (begun) {
        label = 'Resume'; spoken = 'Resume the film';
      } else {
        label = 'Play'; spoken = 'Play the film';
      }
      play.querySelector('.btn__label').textContent = label;
      play.setAttribute('aria-label', spoken);
      if (asked) play.setAttribute('aria-busy', 'true'); else play.removeAttribute('aria-busy');
      swap(play, pause, '.i-play', '.i-pause');
    }
    if (sound) {
      var audible = !film.muted && film.volume > 0;
      sound.querySelector('.btn__label').textContent = audible ? 'Sound on' : 'Sound off';
      sound.setAttribute('aria-pressed', audible ? 'true' : 'false');
      swap(sound, !audible, '.i-waves', '.i-off');
    }
    if (save) {
      var word = save.querySelector('span');
      var says = saving ? 'Preparing ' + Math.round(got * 100) + '%' : (missed ? 'Could not load, try again' : 'Download the film');
      if (word && word.textContent !== says) word.textContent = says;
      if (saving) save.setAttribute('aria-busy', 'true'); else save.removeAttribute('aria-busy');
    }
    if (track) {
      track.firstElementChild.style.transform = 'scaleX(' + (failed ? 0 : got).toFixed(4) + ')';
      if ((whole || failed) && !track.classList.contains('is-done')) track.classList.add('is-done');
    }
  }

  function start() {
    var started = film.play();
    if (started && typeof started.catch === 'function') started.catch(sync);
  }

  /* The film by itself: no sound, repeating, and only while it is on screen. */
  function startQuiet() {
    if (!quiet || !seen || document.hidden) return;
    held = false;
    var started = film.play();
    if (started && typeof started.catch === 'function') {
      started.catch(function (why) {
        /* The browser does not let a film start by itself: wait for a press. */
        if (why && why.name === 'NotAllowedError') {
          quiet = false; held = false;
          film.loop = false; film.muted = false; film.controls = true;
        }
        sync();
      });
    }
  }

  /* Back on screen, or the tab is in front again. */
  function wake() {
    if (quiet && (held || (film.paused && film.currentTime === 0 && !touched))) startQuiet();
  }

  /* ---------- Changing over to the whole file ---------- */

  /* The picture on screen is held over the film for the moment it takes. */
  function hold() {
    if (cover || film.readyState < 2 || !film.videoWidth) return;
    var still = document.createElement('canvas');
    still.width = film.videoWidth;
    still.height = film.videoHeight;
    try { still.getContext('2d').drawImage(film, 0, 0, still.width, still.height); } catch (no) { return; }
    still.className = 'film__hold';
    still.setAttribute('aria-hidden', 'true');
    film.parentNode.appendChild(still);
    cover = still;
  }

  function release() {
    if (cover && cover.parentNode) cover.parentNode.removeChild(cover);
    cover = null;
  }

  /* at: the place in the film, in seconds. run: whether it plays from there. */
  function moveToWhole(at, run) {
    if (using || !whole) return;
    if (watching) { clearTimeout(watching); watching = 0; }
    hold();
    using = true;
    moving = !!cover;
    runAfter = !!run;
    film.preload = 'auto';
    film.src = whole;
    if (at > 0) { try { film.currentTime = at; } catch (early) { /* it starts at 0 instead */ } }
    if (run) start();
    if (!moving) { sync(); return; }

    var over = false;
    function done() {
      if (over) return;
      over = true;
      moving = false;
      release();
      sync();
    }
    if (film.requestVideoFrameCallback) {
      /* Wait for the first picture of the new file at the right place. */
      (function look() {
        film.requestVideoFrameCallback(function (now, picture) {
          if (over) return;
          if (picture.mediaTime + 0.05 >= at) done(); else look();
        });
      })();
    } else {
      var name = at > 0 ? 'seeked' : 'loadeddata';
      film.addEventListener(name, function once() {
        film.removeEventListener(name, once);
        setTimeout(done, 80);
      });
    }
    setTimeout(done, 2500);
  }

  /* The quiet film changes over at a whole picture, where it costs nothing to see:
     just before one, or in the quarter second after it. A timer wakes shortly
     before the next one. If the timer comes back late, the browser is holding
     this page back and nobody sees the difference, so the film changes over there. */
  function watch() {
    var late = performance.now() - due > 500;
    watching = 0;
    if (using || !whole) return;
    if (film.paused || film.ended || !film.muted) { settle(); return; }
    var t = film.currentTime;
    if (!keys.length || late || t < lastAt - 0.5) { moveToWhole(t, true); return; }  /* also when the film has just repeated */
    lastAt = t;
    var before = 0;
    var next = -1;
    for (var i = 0; i < keys.length; i++) {
      if (keys[i] <= t) before = keys[i]; else { next = keys[i]; break; }
    }
    if (t - before <= 0.25) { moveToWhole(t, true); return; }
    if (next > 0 && next - t <= 0.04) { moveToWhole(next + 0.004, true); return; }
    wait(next > 0 ? Math.min(250, Math.max(10, (next - t - 0.03) * 1000)) : 250);
  }

  function wait(ms) {
    due = performance.now() + ms;
    watching = setTimeout(watch, ms);
  }

  /* Decide how to change over, given what the film is doing. */
  function settle() {
    if (!whole || using || moving) return;
    if (film.ended) return;                                  /* on Replay */
    if (film.paused) {
      var never = !film.played.length;
      moveToWhole(film.currentTime || 0, false);
      /* The quiet film never got going from its address: it starts from the whole file. */
      if (quiet && !touched && never) startQuiet();
      return;
    }
    /* Nothing is on screen yet, or the film is waiting for more of its file, or it has
       stopped on a fault, or it has not moved: the whole file takes over at once. */
    if (film.error || film.readyState < 3 || (film.muted && film.currentTime < 0.1)) { moveToWhole(film.currentTime || 0, true); return; }
    if (film.muted) { lastAt = film.currentTime; if (!watching) wait(0); return; }
    /* With the sound on nothing is touched until a pause, a restart or a seek. */
  }

  /* ---------- Starting it as asked for ---------- */

  /* From its first frame, with its sound, once. */
  function startWithSound() {
    quiet = false;
    held = false;
    film.loop = false;
    film.controls = true;
    if (whole && !using) {
      moveToWhole(0, false);
    } else {
      if (!film.paused) film.pause();
      try { film.currentTime = 0; } catch (early) { /* nothing is loaded yet, so it starts at 0 anyway */ }
    }
    film.muted = false;
    if (film.volume === 0) film.volume = 1;
    runAfter = true;
    start();
    sync();
  }

  /* A press that starts the film from its first frame. It waits a moment for the whole file. */
  function wantStart() {
    if (whole || failed) { startWithSound(); return; }
    asked = true;
    clearTimeout(askTimer);
    askTimer = setTimeout(function () {
      if (asked) { asked = false; startWithSound(); }
    }, 5000);
    sync();
  }

  function stopAsking() {
    asked = false;
    clearTimeout(askTimer);
  }

  /* ---------- Reading the file ---------- */

  function gotWhole(blob) {
    whole = URL.createObjectURL(blob);
    copy = whole;
    got = 1;
    if (save) {
      save.href = copy;
      /* The file was asked for before it was in hand: it is saved now. */
      if (saving) { saving = false; setTimeout(function () { save.click(); }, 0); }
    }
    if (asked) { stopAsking(); startWithSound(); }
    else settle();
    sync();
  }

  function gaveUp() {
    failed = true;
    if (saving) { saving = false; missed = true; }
    if (asked) { stopAsking(); startWithSound(); }
    sync();
  }

  function readWhole() {
    var source = film.querySelector('source');
    var size = Number(film.getAttribute('data-bytes')) || 0;
    if (!source || !window.fetch || !window.URL || !URL.createObjectURL || !window.Blob) { gaveUp(); return; }
    tries += 1;
    /* Asked for apart from the browser's own store, so it never waits behind the film that is already playing. */
    fetch(source.getAttribute('src'), { cache: 'no-store' }).then(function (answer) {
      if (!answer.ok) throw new Error('not found');
      if (!answer.body || !answer.body.getReader || !size) return answer.blob();
      var reader = answer.body.getReader();
      var parts = [];
      var bytes = 0;
      function next() {
        return reader.read().then(function (step) {
          if (step.done) return new Blob(parts, { type: 'video/mp4' });
          parts.push(step.value);
          bytes += step.value.byteLength;
          got = Math.min(1, bytes / size);
          sync();
          return next();
        });
      }
      return next();
    }).then(function (blob) {
      /* A file that arrives short is not the film. */
      if (!blob || !blob.size || (size && blob.size !== size)) throw new Error('short');
      gotWhole(blob.type === 'video/mp4' ? blob : new Blob([blob], { type: 'video/mp4' }));
    }).catch(function () {
      if (whole) return;
      if (tries < 3) {
        got = 0;
        sync();
        setTimeout(readWhole, 700 * tries);
      } else {
        gaveUp();
      }
    });
  }

  /* ---------- The two buttons ---------- */

  if (film && play) {
    play.addEventListener('click', function () {
      touched = true;
      if (asked) return;
      if (quiet) { wantStart(); return; }
      if (film.paused || film.ended) {
        if (!film.ended && film.currentTime === 0 && !using) { wantStart(); return; }
        if (film.ended && whole && !using) moveToWhole(0, false);
        runAfter = true;
        start();
      } else {
        film.pause();
      }
    });
  }

  if (film && sound) {
    sound.addEventListener('click', function () {
      touched = true;
      if (asked) stopAsking();
      if (film.muted || film.volume === 0) {
        /* Sound on, in place. The film changes over first, while it is still silent. */
        if (whole && !using && !film.ended) moveToWhole(film.currentTime || 0, !film.paused);
        film.muted = false;
        if (film.volume === 0) film.volume = 1;
      } else {
        film.muted = true;
      }
      sync();
    });
  }

  /* ---------- The download link ---------- */

  /* A plain link to the film: this host hands the file over as a download. */

  if (film) {
    film.addEventListener('volumechange', function () {
      /* Sound turned on, from either button or the film's own controls, ends the quiet run. */
      if (quiet && !film.muted && film.volume > 0) {
        quiet = false; held = false;
        film.loop = false; film.controls = true;
      }
    });
    film.addEventListener('pause', function () {
      if (whole && !using && !film.ended) settle();
    });
    film.addEventListener('seeking', function () {
      /* A seek on the address lands on the first frame. From there the whole file takes over. */
      if (whole && !using && !moving) moveToWhole(film.currentTime || 0, !film.paused && !film.ended);
    });
    film.addEventListener('waiting', function () {
      /* The film has run out of what its address has sent so far. */
      settle();
    });
    film.addEventListener('error', function () {
      if (!using) {
        /* The address failed with the whole file in hand: the whole file takes over. */
        if (whole && !moving) moveToWhole(film.currentTime || 0, !film.paused && !film.ended);
        return;
      }
      /* If the film cannot play from the file in hand, it goes back to its address. */
      using = false; whole = ''; failed = true; moving = false;
      release();
      film.removeAttribute('src');
      film.load();
      if (quiet && !touched) startQuiet();
      sync();
    });
    ['play', 'playing', 'pause', 'ended', 'volumechange', 'loadedmetadata', 'seeked', 'emptied'].forEach(function (name) {
      film.addEventListener(name, sync);
    });

    if (!calm) {
      quiet = true;
      film.muted = true;
      film.loop = true;
      /* The quiet film runs clean. Its own controls come back as soon as the
         pointer, a finger or the keyboard reaches it, and stay from then on. */
      film.controls = false;
      film.tabIndex = 0;
      ['pointerenter', 'touchstart', 'focus'].forEach(function (name) {
        film.addEventListener(name, function () { film.controls = true; }, { passive: true });
      });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          seen = entry.isIntersecting;
          if (!quiet) return;
          if (seen) {
            wake();
          } else if (!film.paused) {
            held = true;
            film.pause();
          }
        });
      }, { threshold: 0.2 }).observe(film);
    }

    document.addEventListener('visibilitychange', function () {
      if (!quiet) return;
      if (document.hidden) {
        if (!film.paused) { held = true; film.pause(); }
      } else {
        wake();
      }
    });

    sync();
    startQuiet();
    /* This host serves the film in parts: the file is not read whole. */
    gaveUp();
  }

  /* ---------- The loop ---------- */

  /* The loop plays by itself while it is in view, unless motion is not wanted. */
  var loop = document.getElementById('loop');
  if (loop && !calm && 'IntersectionObserver' in window) {
    loop.controls = false;
    loop.muted = true;
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var started = loop.play();
          if (started && typeof started.catch === 'function') {
            started.catch(function (why) {
              /* Scrolling past interrupts a start, and that is fine. Only when the
                 browser refuses to start it are the loop's own controls shown. */
              if (why && why.name === 'NotAllowedError') loop.controls = true;
            });
          }
        } else {
          loop.pause();
        }
      });
    }, { threshold: 0.25 }).observe(loop);
  }
})();
