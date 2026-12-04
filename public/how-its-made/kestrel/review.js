// The review page: the film's two buttons and the loop that loads when it comes into view. No dependencies.
;(function () {
  'use strict'

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var film = document.getElementById('film')
  var play = document.getElementById('play')
  var sound = document.getElementById('sound')
  var rung = document.getElementById('rung')

  if (film && play && sound && rung) {
    // One file, at 1920 by 1080.
    var showRung = function () {
      rung.textContent = film.currentSrc ? '1920 x 1080' : ''
    }

    var sync = function () {
      var paused = film.paused || film.ended
      play.textContent = paused ? 'Play' : 'Pause'
      play.setAttribute('aria-label', paused ? 'Play the film' : 'Pause the film')
      var on = !film.muted && film.volume > 0
      sound.textContent = on ? 'Sound on' : 'Sound off'
      sound.setAttribute('aria-pressed', on ? 'true' : 'false')
      sound.setAttribute('aria-label', on ? 'Sound is on. Mute the film' : 'Sound is off. Turn the sound on')
    }

    play.addEventListener('click', function () {
      if (film.paused || film.ended) film.play().catch(function () {})
      else film.pause()
    })

    sound.addEventListener('click', function () {
      film.muted = !film.muted
      if (!film.muted && film.volume === 0) film.volume = 1
      if (!film.muted && film.paused) film.play().catch(function () {})
      sync()
    })

    ;['play', 'pause', 'ended', 'volumechange'].forEach(function (e) { film.addEventListener(e, sync) })
    film.addEventListener('loadedmetadata', showRung)
    if (film.readyState >= 1) showRung()
    sync()

    // Muted inline play where the browser allows it, never under reduced motion. Otherwise the film waits for a press.
    if (!reduce) {
      film.muted = true
      var attempt = film.play()
      if (attempt && attempt.catch) attempt.catch(function () { sync() })
    }
  }

  // The loop below the fold loads only when it comes into view. It plays muted there unless motion is reduced, and stops when it leaves.
  var loop = document.getElementById('loop')
  if (loop && 'IntersectionObserver' in window) {
    var started = false
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (!started) { started = true; loop.preload = 'auto' }
          if (!reduce) loop.play().catch(function () {})
        } else if (!loop.paused) {
          loop.pause()
        }
      })
    }, { threshold: 0.35 })
    io.observe(loop)
  }
})()
