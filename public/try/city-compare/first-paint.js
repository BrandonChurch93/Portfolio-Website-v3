  // The fields can be painted before the rest of the HTML arrives.
  // Listen before either field, and record only the control ID.
  {
    const first = document.getElementById('vs-first-paint')
    first.dataset.listening = ''
    // Timing a recovery link with CSS makes it appear immediately with
    // reduced motion. Never suggest starting over on a healthy visit.
    setTimeout(() => { if (first.isConnected) first.dataset.slow = '' }, 7000)
    first.addEventListener('input', e => { first.dataset.edited = e.target.id })
    first.addEventListener('compositionstart', e => e.target.setAttribute('data-composing', ''))
    for (const type of ['compositionend', 'focusout'])
      first.addEventListener(type, e => e.target.removeAttribute('data-composing'))

    // Only a completed activation can request a view. Never open a file,
    // save anything, or pick a result on behalf of someone who is typing.
    function requestView(button, returnFocus = false) {
      const old = first.querySelector('[data-entry-action][aria-busy]')
      if (!button && !old) return
      old?.removeAttribute('aria-busy')
      button?.setAttribute('aria-busy', 'true')
      const status = document.getElementById('vs-connecting')
      const cancel = document.getElementById('vs-first-cancel')
      status.textContent = !button
        ? 'You can type while suggestions load.'
        : button.dataset.entryAction === 'map' ? 'Opening the housing map…' : 'Opening restore options…'
      cancel.hidden = !button
      if (button) {
        status.parentElement.scrollIntoView({ block: 'nearest' })
        if (button.getBoundingClientRect().top < first.querySelector('main').getBoundingClientRect().top)
          cancel.focus({ preventScroll: true })
      }
      if (returnFocus) old?.focus()
    }
    first.addEventListener('click', e => {
      const button = e.target.closest('button')
      if (button?.dataset.entryAction) requestView(button)
      else if (button?.id === 'vs-first-cancel') requestView(null, true)
    })
    first.addEventListener('focusin', e => { if (e.target.matches('input')) requestView(null) })
    first.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !e.isComposing) requestView(null, true)
    })

    // A download may finish between a press and its native click. Wait for
    // that click, including a held Space or a delayed touch release.
    function hold(e) {
      if (!e.target.closest('button') || first.hasAttribute('data-press')) return
      if (e.type === 'keydown' ? e.key !== ' ' || e.repeat : !e.isPrimary || e.button !== 0) return
      first.dataset.press = ''
      const stop = new AbortController()
      const finish = () => {
        clearTimeout(timer)
        stop.abort()
        delete first.dataset.press
        first.dispatchEvent(new Event('pressend'))
      }
      let timer = setTimeout(finish, 10000)
      const options = { signal: stop.signal }
      for (const type of ['click', 'pointercancel', 'blur']) window.addEventListener(type, finish, options)
      window.addEventListener(e.type === 'keydown' ? 'keyup' : 'pointerup', up => {
        if (e.type === 'keydown' ? up.key !== ' ' : up.pointerId !== e.pointerId) return
        clearTimeout(timer)
        timer = setTimeout(finish, 400)
      }, options)
    }
    first.addEventListener('pointerdown', hold)
    first.addEventListener('keydown', hold)
  }
