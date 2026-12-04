// Meridian review page: the film's controls, the eight-act strip, the lazy loop and the atmosphere switch.
// No dependencies, and nothing is stored between visits.
;(function () {
  'use strict'

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var root = document.documentElement
  var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 33) }

  // Atmosphere: Atelier by day, Lume by night. The first paint follows the visitor's own setting.
  var tA = document.getElementById('t-atelier')
  var tL = document.getElementById('t-lume')
  var setTheme = function (name) {
    root.setAttribute('data-theme', name)
    if (tA) tA.setAttribute('aria-pressed', name === 'atelier' ? 'true' : 'false')
    if (tL) tL.setAttribute('aria-pressed', name === 'lume' ? 'true' : 'false')
  }
  if (tA && tL) {
    tA.addEventListener('click', function () { setTheme('atelier') })
    tL.addEventListener('click', function () { setTheme('lume') })
    setTheme(root.getAttribute('data-theme') === 'lume' ? 'lume' : 'atelier')
  }

  // The film. It never starts on its own: it is cut to its music, so it waits for a press.
  var film = document.getElementById('film')
  var play = document.getElementById('play')
  var sound = document.getElementById('sound')
  var start = document.getElementById('start')
  var startWord = document.getElementById('start-word')
  var acts = window.MERIDIAN_ACTS || []
  var head = document.getElementById('acts-head')
  var actButtons = Array.prototype.slice.call(document.querySelectorAll('.act'))
  var rLabel = document.getElementById('r-label')
  var rName = document.getElementById('r-name')
  var rIdea = document.getElementById('r-idea')
  var total = acts.length ? acts[acts.length - 1].t1 : 0
  var shown = -1
  var touched = false

  if (film && play && sound) {
    var toggle = function () {
      if (film.paused || film.ended) film.play().catch(function () {})
      else film.pause()
    }

    var sync = function () {
      var paused = film.paused || film.ended
      play.textContent = paused ? 'Play' : 'Pause'
      play.setAttribute('aria-label', paused ? 'Play the film' : 'Pause the film')
      var on = !film.muted && film.volume > 0
      sound.textContent = on ? 'Sound on' : 'Sound off'
      sound.setAttribute('aria-pressed', on ? 'true' : 'false')
      sound.setAttribute('aria-label', on ? 'Sound is on. Mute the film' : 'Sound is off. Turn the sound on')
      if (start) {
        if (!paused) start.hidden = true
        else if (film.ended) { startWord.textContent = 'Play it again'; start.hidden = false }
      }
    }

    var showAct = function (t) {
      if (!acts.length) return
      var i = 0
      // An act begins on the frame that holds its first beat, and a jump lands on that frame.
      // So a time within one frame of an act's start, 1/60 s, already counts as that act.
      for (var k = 0; k < acts.length; k++) if (t + 0.017 >= acts[k].t0) i = k
      if (head) head.style.left = Math.max(0, Math.min(100, (t / total) * 100)) + '%'
      if (i === shown) return
      shown = i
      actButtons.forEach(function (b, n) {
        if (n === i) b.setAttribute('aria-current', 'true')
        else b.removeAttribute('aria-current')
      })
      var a = acts[i]
      if (rLabel) rLabel.textContent = 'Act ' + a.n + ' \u00b7 Bars ' + a.bars
      if (rName) rName.textContent = a.name
      if (rIdea) rIdea.textContent = a.idea
    }

    var running = false
    var tick = function () {
      if (touched) showAct(film.currentTime)
      if (!film.paused && !film.ended) raf(tick)
      else running = false
    }
    var run = function () {
      touched = true
      if (head) head.classList.add('on')
      if (!running) { running = true; raf(tick) }
    }

    play.addEventListener('click', toggle)
    if (start) start.addEventListener('click', toggle)

    sound.addEventListener('click', function () {
      film.muted = !film.muted
      if (!film.muted && film.volume === 0) film.volume = 1
      sync()
    })

    // Jumping to an act needs a copy of the film that can be read from any point. Where the copy in use
    // can only be read from its start, the acts follow the film and do not jump, so a press never sends it back to zero.
    var actsNav = document.querySelector('.acts')
    var canReach = function (t) {
      var s = film.seekable
      for (var i = 0; i < s.length; i++) if (t >= s.start(i) - 0.25 && t <= s.end(i) + 0.25) return true
      return false
    }
    var markReach = function () {
      if (film.readyState < 1 || !total) return
      var ok = canReach(total - 1)
      if (actsNav) actsNav.classList[ok ? 'remove' : 'add']('no-jump')
      if (rIdea && !touched) rIdea.textContent = "The strip is the film's own sky. " + (ok ? 'Choose an act to start there.' : 'Its marker follows the film.')
      actButtons.forEach(function (b) {
        if (ok) { b.removeAttribute('aria-disabled'); b.removeAttribute('title') }
        else { b.setAttribute('aria-disabled', 'true'); b.setAttribute('title', 'This copy of the film plays from the start only') }
      })
    }
    ;['loadedmetadata', 'durationchange', 'progress', 'canplaythrough'].forEach(function (e) { film.addEventListener(e, markReach) })
    markReach()

    actButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = parseFloat(b.getAttribute('data-t')) || 0
        if (film.readyState >= 1 && !canReach(t)) {
          if (rIdea) { rIdea.textContent = 'This copy of the film plays from the start only.'; shown = -1 }
          return
        }
        touched = true
        if (head) head.classList.add('on')
        try { film.currentTime = t } catch (e) {}
        showAct(t)
        film.play().catch(function () {})
      })
    })

    ;['play', 'playing', 'pause', 'ended', 'volumechange'].forEach(function (e) { film.addEventListener(e, sync) })
    film.addEventListener('play', run)
    film.addEventListener('seeked', function () { if (touched) showAct(film.currentTime) })
    film.addEventListener('timeupdate', function () { if (touched) showAct(film.currentTime) })
    sync()

    // Music with no picture makes no sense here, so the film pauses when it leaves the window. It does not restart itself.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting && !film.paused) film.pause()
        })
      }, { threshold: 0.12 }).observe(film)
    }
  }

  // A video's own bar. Inside a frame that grants no full screen its full screen button would be dead, so it is
  // not offered there. Where the copy in use can only be read from its start, a plain download of it has also
  // been seen to fail, so the bar's own menu does not offer one. The link at the foot of the page still saves the film.
  var fullScreen = document.fullscreenEnabled || document.webkitFullscreenEnabled
  if (!fullScreen) root.classList.add('no-full-screen')
  Array.prototype.forEach.call(document.querySelectorAll('video'), function (v) {
    if (!v.controlsList || !v.controlsList.add) return
    if (!fullScreen) v.controlsList.add('nofullscreen')
    var check = function () {
      if (v.readyState < 1 || !isFinite(v.duration)) return
      var s = v.seekable
      var whole = false
      for (var i = 0; i < s.length; i++) if (s.end(i) >= v.duration - 0.5) whole = true
      v.controlsList[whole ? 'remove' : 'add']('nodownload')
    }
    ;['loadedmetadata', 'durationchange', 'progress'].forEach(function (e) { v.addEventListener(e, check) })
    check()
  })

  // Saving the film. Where this page is shown inside another page, a plain link to the page's own copy can be
  // refused. So the file is read first, the public copy and then the page's own, checked against its known
  // size and handed over whole. If neither can be read, the link opens the public copy in its own tab instead.
  var saves = Array.prototype.slice.call(document.querySelectorAll('a[data-save]'))
  if (saves.length && window.fetch && window.Blob && window.URL && URL.createObjectURL) {
    var saving = false
    var readWhole = function (url, opts, bytes, onPart) {
      return fetch(url, opts).then(function (r) {
        if (!r.ok) throw new Error('status ' + r.status)
        if (!r.body || !r.body.getReader) return r.blob()
        var reader = r.body.getReader()
        var parts = []
        var got = 0
        var pump = function () {
          return reader.read().then(function (step) {
            if (step.done) return new Blob(parts, { type: 'video/mp4' })
            parts.push(step.value)
            got += step.value.length
            onPart(got)
            return pump()
          })
        }
        return pump()
      }).then(function (blob) {
        if (bytes && blob.size !== bytes) throw new Error('size ' + blob.size)
        return blob
      })
    }
    saves.forEach(function (a) {
      var label = a.textContent
      var bytes = parseInt(a.getAttribute('data-bytes'), 10) || 0
      var mb = bytes ? (bytes / 1e6).toFixed(2) : ''
      a.addEventListener('click', function (ev) {
        if (a.getAttribute('data-plain')) return
        ev.preventDefault()
        if (saving) return
        saving = true
        var w = a.getBoundingClientRect().width
        if (w) a.style.minWidth = Math.ceil(w) + 'px'
        a.setAttribute('aria-busy', 'true')
        var last = -1
        var say = function (got) {
          var n = Math.floor(got / 1e6)
          if (n === last) return
          last = n
          a.textContent = 'Reading the film, ' + n + (mb ? ' of ' + mb : '') + '\u00a0MB'
        }
        var rest = function (text) {
          a.textContent = text
          a.removeAttribute('aria-busy')
          saving = false
        }
        var pub = a.getAttribute('data-public')
        var own = a.getAttribute('href')
        say(0)
        var first = pub ? readWhole(pub, { mode: 'cors', credentials: 'omit' }, bytes, say) : Promise.reject(new Error('no public copy'))
        first.catch(function () {
          last = -1
          say(0)
          return readWhole(own, {}, bytes, say)
        }).then(function (blob) {
          var u = URL.createObjectURL(blob)
          var x = document.createElement('a')
          x.href = u
          x.download = a.getAttribute('data-save')
          x.style.display = 'none'
          document.body.appendChild(x)
          x.click()
          document.body.removeChild(x)
          setTimeout(function () { URL.revokeObjectURL(u) }, 120000)
          rest(label)
        }).catch(function () {
          a.setAttribute('data-plain', '1')
          if (pub) {
            a.setAttribute('href', pub)
            a.setAttribute('target', '_blank')
            a.setAttribute('rel', 'noopener')
            a.removeAttribute('download')
            rest(label.replace('Download the film', 'Open the film file'))
          } else {
            rest(label)
          }
        })
      })
    })
  }

  // The strip of 33 shots scrolls sideways on narrow screens. It takes keyboard focus only while it does.
  var strip = document.querySelector('.shots')
  if (strip) {
    var fit = function () {
      if (strip.scrollWidth > strip.clientWidth + 1) strip.setAttribute('tabindex', '0')
      else strip.removeAttribute('tabindex')
    }
    fit()
    window.addEventListener('resize', fit)
    window.addEventListener('load', fit)
  }

  // The loop below the fold loads when it comes into view and plays muted there, unless motion is reduced.
  var loop = document.getElementById('loop')
  var loopHead = document.getElementById('loop-head')
  if (loop) {
    var loopRunning = false
    var loopTick = function () {
      if (loopHead && loop.duration) loopHead.style.left = ((loop.currentTime / loop.duration) * 100) + '%'
      if (!loop.paused) raf(loopTick)
      else loopRunning = false
    }
    loop.addEventListener('play', function () {
      if (loopHead) loopHead.classList.add('on')
      if (!loopRunning) { loopRunning = true; raf(loopTick) }
    })
    if ('IntersectionObserver' in window) {
      var started = false
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (!started) { started = true; loop.preload = 'auto' }
            if (!reduce) loop.play().catch(function () {})
          } else if (!loop.paused) {
            loop.pause()
          }
        })
      }, { threshold: 0.35 }).observe(loop)
    }
  }
})()
