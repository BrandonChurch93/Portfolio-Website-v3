// The review page's two players and its file links. No storage of any kind: the state lives in the page.
(function () {
  'use strict'

  var film = document.getElementById('film')
  var play = document.getElementById('play')
  var sound = document.getElementById('sound')
  var loop = document.getElementById('loop')
  var scrub = document.getElementById('scrub')
  var seek = document.getElementById('seek')
  var clock = document.getElementById('clock')
  var said = document.getElementById('said')
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function attempt(video) {
    var p = video.play()
    if (p && typeof p.catch === 'function') p.catch(function () {})
  }

  function stamp(seconds) {
    var s = Math.max(0, Math.floor(seconds || 0))
    return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60)
  }

  // Fetch a whole file into memory, piece by piece, telling `heard` how far it is in hundredths (or -1 when unknown).
  // A host that does not serve parts of a file, or does not hand a file over as a download, still serves this.
  function fetchFile(address, size, type, heard) {
    if (!window.fetch || !window.Blob) return Promise.reject(new Error('no fetch'))
    return fetch(address)
      .then(function (res) {
        if (!res.ok) throw new Error('status ' + res.status)
        if (!res.body || !res.body.getReader) {
          return res.arrayBuffer().then(function (all) {
            return [all]
          })
        }
        var reader = res.body.getReader()
        var parts = []
        var have = 0
        var shown = -2
        var more = function () {
          return reader.read().then(function (step) {
            if (step.done) return parts
            parts.push(step.value)
            have += step.value.length
            var part = size > 0 ? Math.min(99, Math.floor((100 * have) / size)) : -1
            if (part !== shown) {
              shown = part
              heard(part)
            }
            return more()
          })
        }
        return more()
      })
      .then(function (parts) {
        var file = new Blob(parts, { type: type })
        if (!file.size) throw new Error('empty')
        return file
      })
  }

  // The film's file is fetched whole at most once, for a jump or for a save, and both hear how far it is.
  var source = film ? film.querySelector('source') : null
  var address = source ? source.src : film ? film.currentSrc : ''
  var filmFile = null
  var filmHere = false
  var filmHeard = []
  function wholeFilm(heard) {
    if (heard && !filmHere) filmHeard.push(heard)
    if (!filmFile) {
      var total = Number(film.getAttribute('data-bytes')) || 0
      filmFile = fetchFile(address, total, 'video/mp4', function (part) {
        filmHeard.forEach(function (each) {
          each(part)
        })
      })
      filmFile.then(
        function () {
          filmHere = true
          filmHeard = []
        },
        function () {
          filmFile = null
          filmHeard = []
        },
      )
    }
    return filmFile
  }

  if (film && play && sound) {
    // The buttons say what the film is doing, whichever control changed it.
    var show = function () {
      var playing = !film.paused && !film.ended
      play.textContent = playing ? 'Pause' : 'Play'
      play.setAttribute('aria-pressed', playing ? 'true' : 'false')
      var on = !film.muted && film.volume > 0
      sound.textContent = on ? 'Mute' : 'Unmute'
      sound.setAttribute('aria-pressed', on ? 'true' : 'false')
    }
    var toggle = function () {
      if (film.paused || film.ended) attempt(film)
      else film.pause()
    }

    play.addEventListener('click', toggle)
    sound.addEventListener('click', function () {
      var on = !film.muted && film.volume > 0
      if (on) {
        film.muted = true
      } else {
        film.muted = false
        if (film.volume === 0) film.volume = 1
      }
      show()
    })
    ;['play', 'playing', 'pause', 'ended', 'volumechange', 'emptied'].forEach(function (name) {
      film.addEventListener(name, show)
    })

    // The line under the picture: where the film is, and a way to jump.
    if (scrub && seek && clock) {
      var held = false // the reader is dragging the line
      var fetching = false // the whole film is on its way for a jump
      var wanted = null // where to land when it arrives
      var note = '' // what the clock says in place of the time
      var failed = false // the stream itself broke once and the whole file was tried

      var length = function () {
        return isFinite(film.duration) && film.duration > 0 ? film.duration : Number(seek.max)
      }
      var whole = function () {
        return (film.currentSrc || '').slice(0, 5) === 'blob:'
      }
      // A host that does not serve parts of a file gives a film that only plays forward from its start.
      var free = function () {
        var r = film.seekable
        return r.length > 0 && r.end(r.length - 1) - r.start(0) > 1
      }
      var say = function (words) {
        if (said) said.textContent = words
      }
      var tell = function () {
        if (!held && wanted === null) seek.value = String(film.currentTime)
        var at = Number(seek.value)
        clock.textContent = note || stamp(at) + ' / ' + stamp(length())
        if (note) clock.setAttribute('data-note', '')
        else clock.removeAttribute('data-note')
        seek.style.setProperty('--at', (100 * at) / length() + '%')
        seek.setAttribute('aria-valuetext', stamp(at) + ' of ' + stamp(length()))
      }

      var fail = function () {
        fetching = false
        wanted = null
        note = 'The film could not be fetched'
        say('The film could not be fetched, so the jump was not made.')
        tell()
        setTimeout(function () {
          note = ''
          tell()
        }, 5000)
      }

      // Fetch the whole file once, then play it from memory: any place in it can then be reached.
      var fetchWhole = function () {
        if (!address || whole()) return fail()
        fetching = true
        clock.hidden = false
        note = 'Fetching the film'
        say('Fetching the whole film to make the jump.')
        tell()
        wholeFilm(function (part) {
          if (!fetching) return
          if (part >= 0) note = 'Fetching the film · ' + part + '%'
          tell()
        }).then(function (file) {
          var paused = film.paused
          var land = function () {
            film.removeEventListener('loadedmetadata', land)
            var t = wanted
            wanted = null
            fetching = false
            note = ''
            say('')
            if (t !== null && t > 0) film.currentTime = Math.min(t, length() - 0.1)
            if (!paused) attempt(film)
            tell()
            show()
          }
          film.addEventListener('loadedmetadata', land)
          film.removeAttribute('poster')
          film.src = URL.createObjectURL(file)
        }, fail)
      }

      var go = function (t) {
        t = Math.min(Math.max(0, t), length() - 0.1)
        if (free()) {
          wanted = null
          film.currentTime = t
          tell()
          return
        }
        wanted = t
        seek.value = String(t)
        tell()
        if (!fetching) fetchWhole()
      }

      // The player's own bar sends every jump back to the start on a film that only plays forward,
      // so with this script the page's bar is the one player: Play, Sound, the line and the clock.
      // A click on the picture plays or pauses. Without the script the player's own bar stays.
      film.removeAttribute('controls')
      var settle = function () {
        if (isFinite(film.duration) && film.duration > 0) seek.max = String(film.duration)
        scrub.hidden = false
        clock.hidden = false
        tell()
      }
      ;['loadedmetadata', 'durationchange', 'canplay'].forEach(function (name) {
        film.addEventListener(name, settle)
      })
      ;['timeupdate', 'seeked'].forEach(function (name) {
        film.addEventListener(name, tell)
      })
      film.addEventListener('click', toggle)

      seek.addEventListener('input', function () {
        held = true
        tell()
      })
      seek.addEventListener('change', function () {
        held = false
        go(Number(seek.value))
      })
      seek.addEventListener('blur', function () {
        held = false
      })
      // Left and right move five seconds.
      seek.addEventListener('keydown', function (e) {
        var by = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 5 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -5 : 0
        if (!by) return
        e.preventDefault()
        held = false
        go(Number(seek.value) + by)
      })

      // A browser that cannot play the film as it arrives gets the whole file instead, once.
      var broke = function () {
        if (whole()) {
          // The fetched file would not play: go back to the film as it arrives.
          if (fetching) {
            film.removeAttribute('src')
            film.load()
            fail()
            if (!still) attempt(film)
          }
          return
        }
        if (failed || fetching) return
        failed = true
        wanted = film.currentTime || 0
        fetchWhole()
      }
      film.addEventListener('error', broke)
      if (source) source.addEventListener('error', broke)

      if (film.readyState >= 1) settle()
    }

    // The film starts by itself with its sound off, unless the reader asked for less motion.
    film.muted = true
    if (!still) attempt(film)
    show()
  }

  // The loop plays only while it is in view. A click on it holds it or lets it go.
  // A reader who asked for less motion keeps the player's own bar and starts it by hand.
  if (loop && !still && 'IntersectionObserver' in window) {
    var stopped = false
    loop.removeAttribute('controls')
    loop.addEventListener('click', function () {
      if (loop.paused) {
        stopped = false
        attempt(loop)
      } else {
        stopped = true
        loop.pause()
      }
    })
    new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.intersectionRatio >= 0.35) {
            if (!stopped) attempt(loop)
          } else if (!loop.paused) loop.pause()
        })
      },
      { threshold: [0, 0.35] },
    ).observe(loop)
  }

  // A link that saves a file: the page fetches the file and then hands it over from memory.
  // The first press fetches. The file is handed over as soon as it is here, and the link then holds it for another press.
  Array.prototype.forEach.call(document.querySelectorAll('a[data-save]'), function (link) {
    var words = link.textContent
    var busy = false
    var ready = false
    link.addEventListener('click', function (e) {
      if (ready) return
      e.preventDefault()
      if (busy) return
      busy = true
      var heard = function (part) {
        if (busy) link.textContent = part >= 0 ? 'Fetching · ' + part + '%' : 'Fetching'
      }
      heard(-1)
      var size = Number(link.getAttribute('data-bytes')) || 0
      var got = film && link.href === address ? wholeFilm(heard) : fetchFile(link.href, size, link.getAttribute('data-type') || '', heard)
      got.then(
        function (file) {
          busy = false
          ready = true
          link.href = URL.createObjectURL(file)
          link.setAttribute('download', link.getAttribute('data-save'))
          link.textContent = link.getAttribute('data-ready') || words
          link.click()
        },
        function () {
          busy = false
          link.textContent = 'The file could not be fetched'
          setTimeout(function () {
            link.textContent = words
          }, 5000)
        },
      )
    })
  })
})()

// A picture opens larger in a dialog. A crop opens the whole frame it was cut from.
;(function () {
  'use strict'
  if (typeof HTMLDialogElement === 'undefined') return
  var shots = Array.prototype.filter.call(document.querySelectorAll('.shot'), function (shot) {
    return shot.querySelector('img') && !shot.closest('a')
  })
  if (!shots.length) return

  var box = document.createElement('dialog')
  box.className = 'lightbox'
  box.setAttribute('aria-label', 'The picture, larger')
  var big = document.createElement('img')
  var bar = document.createElement('div')
  bar.className = 'lb-bar'
  var words = document.createElement('p')
  words.className = 'lb-words'
  var close = document.createElement('button')
  close.type = 'button'
  close.textContent = 'Close'
  bar.appendChild(words)
  bar.appendChild(close)
  // On a phone the picture is taller than the screen is wide, so it sits in a holder that is dragged sideways.
  var pan = document.createElement('div')
  pan.className = 'lb-pan'
  var hint = document.createElement('p')
  hint.className = 'lb-hint'
  hint.textContent = 'Drag sideways to see the rest.'
  hint.hidden = true
  pan.appendChild(big)
  box.appendChild(pan)
  box.appendChild(hint)
  box.appendChild(bar)
  document.body.appendChild(box)

  // The holder starts at the picture's middle. It takes the keys only when there is more to see.
  var centre = function () {
    var more = pan.scrollWidth - pan.clientWidth
    hint.hidden = more <= 1
    if (more > 1) {
      pan.tabIndex = 0
      pan.scrollLeft = more / 2
    } else {
      pan.removeAttribute('tabindex')
      pan.scrollLeft = 0
    }
  }
  big.addEventListener('load', centre)

  var from = null
  close.addEventListener('click', function () {
    box.close()
  })
  box.addEventListener('click', function (e) {
    if (e.target === box) box.close()
  })
  box.addEventListener('close', function () {
    big.removeAttribute('src')
    if (from) from.focus()
    from = null
  })

  shots.forEach(function (shot) {
    var img = shot.querySelector('img')
    var tag = shot.querySelector('.tag')
    var figure = shot.closest('figure')
    var caption = figure ? figure.querySelector('figcaption') : null
    var name = tag ? tag.textContent : ''
    shot.classList.add('zoom')
    shot.tabIndex = 0
    shot.setAttribute('role', 'button')
    shot.setAttribute('aria-label', 'See the picture larger' + (name ? ': ' + name : ''))
    var open = function () {
      from = shot
      big.width = Number(img.getAttribute('data-full') ? 1280 : img.getAttribute('width')) || 1280
      big.height = Math.round((big.width * 9) / 16)
      big.alt = img.alt
      big.src = img.getAttribute('data-full') || img.currentSrc || img.src
      // A picture with a caption of its own shows it. One that shares a caption, or has none, shows its description.
      var own = figure && caption && figure.querySelectorAll('.shot').length === 1 && !caption.querySelector('a')
      words.textContent = own ? caption.textContent : img.alt || name
      box.showModal()
      centre()
      close.focus()
    }
    shot.addEventListener('click', open)
    shot.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        open()
      }
    })
  })
})()

// On a phone the long tables show their first rows, and a button under each shows the rest.
// The rows are hidden by a class that only this script adds, and only on a narrow screen.
;(function () {
  'use strict'
  var folds = [
    { table: 'table.shots', keep: 6, what: 'shots' },
    { table: 'table.round', keep: 5, what: 'scores' },
    { table: 'table.red', keep: 3, what: 'items' },
  ]
  folds.forEach(function (fold, i) {
    var table = document.querySelector(fold.table)
    var body = table ? table.tBodies[0] : null
    if (!body) return
    var rows = Array.prototype.slice.call(body.rows)
    if (rows.length <= fold.keep) return
    if (!body.id) body.id = 'fold-rows-' + (i + 1)
    var button = document.createElement('button')
    button.type = 'button'
    button.className = 'fold-btn'
    button.setAttribute('aria-controls', body.id)
    var open = false
    var set = function () {
      rows.forEach(function (row, at) {
        row.classList.toggle('is-folded', !open && at >= fold.keep)
      })
      button.textContent = open ? 'Show fewer' : 'Show all ' + rows.length + ' ' + fold.what
      button.setAttribute('aria-expanded', open ? 'true' : 'false')
    }
    button.addEventListener('click', function () {
      open = !open
      set()
      // Folding takes rows away above the button: keep the button where the reader can see it.
      if (!open) {
        var at = button.getBoundingClientRect()
        if (at.top < 0 || at.bottom > window.innerHeight) button.scrollIntoView({ block: 'center' })
      }
    })
    set()
    table.parentNode.insertBefore(button, table.nextSibling)
  })
})()

// The strip of stages on a phone: a picture reached by the keys is brought to the strip's left edge.
;(function () {
  'use strict'
  var strip = document.querySelector('.grid')
  if (!strip) return
  strip.addEventListener('focusin', function (e) {
    if (strip.scrollWidth <= strip.clientWidth + 1) return
    var figure = e.target.closest ? e.target.closest('figure') : null
    if (!figure || figure.parentNode !== strip) return
    var pad = parseFloat(getComputedStyle(strip).paddingLeft) || 0
    strip.scrollLeft += figure.getBoundingClientRect().left - strip.getBoundingClientRect().left - pad
  })
})()
