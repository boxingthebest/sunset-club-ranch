import './crew-scene.css'

const BAR = '/media/mascots/hops-sunset-bar-20261209.webp'
const HOPS = '/media/mascots/hops-bartender-20261209.webp'
const initialized = new WeakMap()
const DURATION = 4800

/** The characters and new bar are separate layers; no retired artwork is used. */
export function crewSceneMarkup({ id = 'ranch-crew-scene', loading = 'lazy' } = {}) {
  const safeId = String(id).replace(/[^a-zA-Z0-9_-]/g, '')
  const load = loading === 'eager' ? 'eager' : 'lazy'
  return `<div id="${safeId}" class="rc-scene" data-crew-scene data-crew-state="loading" role="img" aria-label="Hops the desert jackrabbit shakes a cocktail at the redesigned sunset bar, with Lulu the Roadrunner on the left and Scout the Owl on the right.">
    <div class="rc-fallback" data-crew-fallback aria-hidden="true"><span>Hops, Lulu &amp; Scout</span><small>Your Sunset Club Ranch welcome crew</small></div>
    <img class="rc-backdrop" data-crew-essential src="${BAR}" width="1200" height="900" alt="" aria-hidden="true" loading="${load}" decoding="async" draggable="false" />
    <img class="rc-character rc-character--hops" data-crew-essential src="${HOPS}" width="600" height="800" alt="" aria-hidden="true" loading="${load}" decoding="async" draggable="false" />
    <img class="rc-character rc-character--lulu" src="/media/guest-guide/celebrations/lulu-cabana.webp" width="480" height="600" alt="" aria-hidden="true" loading="${load}" decoding="async" draggable="false" />
    <img class="rc-character rc-character--scout" src="/media/guest-guide/celebrations/scout-cabana.webp" width="480" height="600" alt="" aria-hidden="true" loading="${load}" decoding="async" draggable="false" />
    <img class="rc-bar-front" src="${BAR}" width="1200" height="900" alt="" aria-hidden="true" loading="${load}" decoding="async" draggable="false" />
    <div class="rc-sparkles" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
  </div>`
}

/** A lightweight welcome performance, not an embedded or synthetic video. */
export function initCrewScene({ scene, replay, pause, status, autoplay = true } = {}) {
  if (!scene) return { play() {}, restart() {}, pause() {}, resume() {}, dispose() {} }
  if (initialized.has(scene)) return initialized.get(scene)
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  const connection = navigator.connection
  const removers = []
  const essentials = [...scene.querySelectorAll('[data-crew-essential]')]
  let state = 'loading'
  let ready = false
  let failed = false
  let disposed = false
  let inView = false
  let consumed = !autoplay || Boolean(motion?.matches || connection?.saveData)
  let manualPause = false
  let wasInterrupted = false
  let remaining = DURATION
  let startedAt = 0
  let timer
  let observer
  const blocked = () => Boolean(motion?.matches || connection?.saveData)
  const canPlay = () => ready && !failed && !blocked() && inView && !document.hidden && !disposed

  function listen(target, type, fn, options) {
    if (!target?.addEventListener) return
    target.addEventListener(type, fn, options)
    removers.push(() => target.removeEventListener(type, fn, options))
  }

  function update(next = state) {
    state = next
    scene.dataset.crewState = blocked() ? 'poster-only' : state
    if (replay) {
      replay.disabled = !canPlay()
      replay.setAttribute('aria-controls', scene.id)
    }
    if (pause) {
      pause.hidden = blocked() || failed || !ready || !['playing', 'paused'].includes(state)
      pause.disabled = !canPlay()
      pause.textContent = state === 'playing' ? 'Pause welcome' : 'Resume welcome'
      pause.setAttribute('aria-controls', scene.id)
    }
    if (status) {
      status.textContent = blocked()
        ? 'Enjoy the still welcome. Motion is off to respect your device preferences.'
        : failed ? 'Meet Hops, Lulu and Scout. The illustration could not fully load.'
        : !ready ? 'Getting the ranch crew ready…'
        : state === 'playing' ? 'Hops, Lulu and Scout are celebrating. You can pause the welcome.'
        : state === 'paused' ? 'Welcome paused. Select Resume welcome or replay.'
        : state === 'completed' ? 'Cheers from Hops, Lulu and Scout. Select the welcome button to replay.'
        : 'Meet Hops, Lulu and Scout. A short, silent welcome plays once when in view.'
    }
  }

  function complete() {
    clearTimeout(timer)
    remaining = DURATION
    manualPause = false
    wasInterrupted = false
    scene.classList.remove('is-playing', 'is-paused')
    update('completed')
  }

  function stop(manual = false) {
    if (state !== 'playing') return
    clearTimeout(timer)
    remaining = Math.max(0, remaining - (performance.now() - startedAt))
    manualPause = manual
    wasInterrupted = !manual
    scene.classList.add('is-paused')
    update('paused')
  }

  function run(restart = false) {
    if (!canPlay()) { update(); return false }
    consumed = true
    if (restart || !['playing', 'paused'].includes(state)) {
      clearTimeout(timer)
      remaining = DURATION
      scene.classList.remove('is-playing', 'is-paused')
      void scene.offsetWidth
    }
    manualPause = false
    wasInterrupted = false
    scene.classList.add('is-playing')
    scene.classList.remove('is-paused')
    startedAt = performance.now()
    update('playing')
    clearTimeout(timer)
    timer = setTimeout(complete, remaining)
    return true
  }

  function reconcile() {
    if (disposed) return
    if (!scene.isConnected) { dispose(); return }
    if (!canPlay()) {
      if (state === 'playing') stop(false)
      update()
      return
    }
    if (state === 'paused' && wasInterrupted && !manualPause) run()
    else if (!consumed) run(true)
    else update()
  }

  function measure() {
    const box = scene.getBoundingClientRect()
    const visible = Math.max(0, Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0))
    inView = box.width > 0 && box.height > 0 && box.right > 0 && box.left < window.innerWidth && visible >= Math.min(box.height * .2, 48)
  }

  function preferences() {
    if (blocked()) {
      consumed = true
      clearTimeout(timer)
      scene.classList.remove('is-playing', 'is-paused')
      remaining = DURATION
      manualPause = false
      wasInterrupted = false
      state = ready ? 'ready' : 'loading'
    }
    reconcile()
  }

  function settled() {
    ready = essentials.every(image => image.complete && image.naturalWidth > 0)
    if (ready && state === 'loading') state = 'ready'
    measure()
    reconcile()
  }

  scene.querySelectorAll('img').forEach(image => {
    listen(image, 'load', settled)
    listen(image, 'error', () => {
      image.hidden = true
      if (image.matches('[data-crew-essential]')) {
        failed = true
        ready = false
        clearTimeout(timer)
        scene.classList.add('is-failed')
        scene.classList.remove('is-playing', 'is-paused')
      }
      update()
    })
    if (image.complete && image.naturalWidth === 0) {
      image.hidden = true
      if (image.matches('[data-crew-essential]')) { failed = true; scene.classList.add('is-failed') }
    }
  })
  listen(replay, 'click', () => { measure(); run(true) })
  listen(pause, 'click', () => {
    measure()
    if (state === 'playing') stop(true)
    else if (state === 'paused') run()
  })
  listen(document, 'visibilitychange', reconcile)
  listen(window, 'resize', () => { measure(); reconcile() }, { passive: true })
  listen(connection, 'change', preferences)
  if (motion?.addEventListener) listen(motion, 'change', preferences)
  else if (motion?.addListener) {
    motion.addListener(preferences)
    removers.push(() => motion.removeListener(preferences))
  }
  if (window.IntersectionObserver) {
    observer = new IntersectionObserver(() => { measure(); reconcile() }, { threshold: [0, .2, 1] })
    observer.observe(scene)
  } else listen(window, 'scroll', () => { measure(); reconcile() }, { passive: true })

  function dispose() {
    if (disposed) return
    disposed = true
    clearTimeout(timer)
    observer?.disconnect()
    removers.forEach(remove => remove())
    scene.classList.remove('is-playing', 'is-paused')
    initialized.delete(scene)
  }
  const controller = { play: () => run(), restart: () => run(true), pause: () => stop(true), resume: () => run(), dispose }
  initialized.set(scene, controller)
  settled()
  preferences()
  return controller
}
