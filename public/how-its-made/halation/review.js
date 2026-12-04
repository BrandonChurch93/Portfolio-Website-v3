// The film plays muted by itself unless the visitor asked for less motion.
// Play and Sound mirror the video's own controls. The loop loads when it comes into view.
(() => {
  const film = document.getElementById('film')
  const play = document.getElementById('play')
  const sound = document.getElementById('sound')
  const loop = document.getElementById('loop')
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (film && play && sound) {
    const sync = () => {
      play.textContent = film.paused ? 'Play' : 'Pause'
      sound.textContent = film.muted ? 'Sound off' : 'Sound on'
      sound.setAttribute('aria-pressed', film.muted ? 'false' : 'true')
    }
    play.addEventListener('click', () => {
      if (film.paused) film.play().catch(() => {})
      else film.pause()
    })
    sound.addEventListener('click', () => {
      film.muted = !film.muted
      if (!film.muted && film.paused) film.play().catch(() => {})
    })
    for (const name of ['play', 'pause', 'volumechange', 'ended']) film.addEventListener(name, sync)
    sync()
    if (!calm) film.play().catch(() => {})
  }

  if (loop) {
    const load = () => {
      if (loop.dataset.src) {
        loop.src = loop.dataset.src
        delete loop.dataset.src
      }
    }
    if (calm) {
      loop.controls = true
      load()
    } else if ('IntersectionObserver' in window) {
      const seen = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              load()
              loop.play().catch(() => {})
            } else if (!loop.paused) loop.pause()
          }
        },
        { rootMargin: '200px 0px' },
      )
      seen.observe(loop)
    } else {
      loop.controls = true
      load()
    }
  }
})()
