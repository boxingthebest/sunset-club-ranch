import './crew-scene.css'

const VIDEO = '/media/mascots/hops-serving-crew-20261209.mp4'
const POSTER = '/media/mascots/hops-serving-crew-20261209-poster.webp'
const BAR = '/media/mascots/hops-sunset-bar-20261209.webp'
const HOPS = '/media/mascots/hops-bartender-20261209.webp'
const DESCRIPTION = 'Hops the desert jackrabbit is the sole bartender, pouring and serving colorful desert margaritas to Lulu the Roadrunner and Scout the Owl, who sip their drinks and toast at the terracotta and turquoise sunset bar.'
const initialized = new WeakMap()

/** The serving poster is essential; emergency layers stay inert until it fails. */
export function crewSceneMarkup({ id = 'ranch-crew-scene', loading = 'lazy' } = {}) {
  const safeId = String(id).replace(/[^a-zA-Z0-9_-]/g, '') || 'ranch-crew-scene'
  const load = loading === 'eager' ? 'eager' : 'lazy'
  return `<div id="${safeId}" class="rc-scene" data-crew-scene data-crew-state="ready" role="img" aria-label="${DESCRIPTION}">
    <div class="rc-fallback" data-crew-fallback aria-hidden="true"><span>Hops, Lulu &amp; Scout</span><small>Hops serves desert margaritas. Lulu and Scout sip and toast.</small></div>
    <img class="rc-poster" data-crew-essential src="${POSTER}" width="1280" height="720" alt="" aria-hidden="true" loading="${load}" decoding="async" draggable="false" />
    <video class="rc-video" data-crew-video data-src="${VIDEO}" poster="${POSTER}" width="1280" height="720" muted playsinline preload="none" aria-hidden="true" tabindex="-1"></video>
    <template data-crew-emergency>
      <div class="rc-emergency" aria-hidden="true">
        <img class="rc-backdrop" src="${BAR}" width="1200" height="900" alt="" decoding="async" draggable="false" />
        <img class="rc-character rc-character--hops" src="${HOPS}" width="600" height="800" alt="" decoding="async" draggable="false" />
        <img class="rc-character rc-character--lulu" src="/media/guest-guide/celebrations/lulu-cabana.webp" width="480" height="600" alt="" decoding="async" draggable="false" />
        <img class="rc-character rc-character--scout" src="/media/guest-guide/celebrations/scout-cabana.webp" width="480" height="600" alt="" decoding="async" draggable="false" />
        <img class="rc-bar-front" src="${BAR}" width="1200" height="900" alt="" decoding="async" draggable="false" />
      </div>
    </template>
  </div>`
}

/** One silent serving welcome in view, with explicit replay and owned cleanup. */
export function initCrewScene({ scene, replay, pause, status, autoplay = true } = {}) {
  if (!scene) return { play() {}, restart() {}, pause() {}, resume() {}, dispose() {} }
  if (initialized.has(scene)) return initialized.get(scene)
  const video = scene.querySelector('[data-crew-video]')
  const poster = scene.querySelector('[data-crew-essential]')
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  const connection = navigator.connection
  const removers = []
  let state = 'ready'
  let failed = !video
  let disposed = false
  let inView = false
  let sourceLoaded = false
  let wantsPlayback = false
  let pendingPlay = false
  let restartPending = false
  let manualPause = false
  let interrupted = false
  let attempt = 0
  let observer
  const blocked = () => Boolean(motion?.matches || connection?.saveData)
  let consumed = !autoplay || blocked()
  const eligible = () => !disposed && !failed && !blocked() && inView && !document.hidden

  // The guest adapter sets its own initial label; restore the shared serving roles.
  scene.setAttribute('aria-label', DESCRIPTION)
  if (video) {
    video.muted = true
    video.defaultMuted = true
    video.playsInline = true
    video.preload = 'none'
    video.loop = false
  }

  function listen(target, type, fn, options) {
    if (!target?.addEventListener) return
    target.addEventListener(type, fn, options)
    removers.push(() => target.removeEventListener(type, fn, options))
  }

  function update(next = state) {
    state = next
    scene.dataset.crewState = blocked() ? 'poster-only' : state
    scene.classList.toggle('is-playing', state === 'playing' && !blocked())
    scene.classList.toggle('is-paused', state === 'paused' && !blocked())
    if (replay) {
      // A request can start loading before canplay; image readiness never locks it out.
      replay.disabled = !eligible()
      replay.setAttribute('aria-controls', scene.id)
    }
    if (pause) {
      pause.hidden = blocked() || failed || !['loading', 'playing', 'paused'].includes(state)
      pause.disabled = !eligible()
      pause.textContent = state === 'paused' ? 'Resume welcome' : 'Pause welcome'
      pause.setAttribute('aria-controls', scene.id)
    }
    if (status) {
      status.textContent = blocked()
        ? 'Hops serves desert margaritas while Lulu and Scout toast. Enjoy the still welcome; motion is off for your device preferences.'
        : failed ? 'Hops, Lulu and Scout welcome you in the still scene. The serving video could not load.'
        : state === 'loading' ? 'Getting Hops’s silent margarita-serving welcome ready… You can pause while it loads.'
        : state === 'playing' ? 'Hops pours and serves colorful desert margaritas. Lulu and Scout sip and toast. You can pause the welcome.'
        : state === 'paused' ? (manualPause ? 'Serving welcome paused. Select Resume welcome or replay.' : 'Serving welcome paused while out of view. It will resume when visible.')
        : state === 'completed' ? 'Cheers! Hops has served Lulu and Scout. Select the welcome button to replay.'
        : state === 'still' ? 'Enjoy Hops’s still serving welcome. Select the welcome button to try the silent video again.'
        : 'Hops serves colorful desert margaritas to Lulu and Scout. A short, silent welcome plays once when in view.'
    }
  }

  function cancelPlay() {
    attempt += 1
    pendingPlay = false
    video?.pause()
  }

  function still(videoError = false) {
    wantsPlayback = false
    interrupted = false
    manualPause = false
    failed = failed || videoError
    cancelPlay()
    scene.classList.remove('has-video-frame')
    update('still')
  }

  function seekStart() {
    if (!restartPending) return
    try {
      video.currentTime = 0
      restartPending = false
    } catch {
      // Some browsers defer seeking until loadedmetadata; keep the request.
    }
  }

  function started() {
    if (disposed) return
    if (!eligible() || !wantsPlayback) { video?.pause(); return }
    pendingPlay = false
    scene.classList.add('has-video-frame')
    update('playing')
  }

  function attemptPlay() {
    if (!eligible() || !wantsPlayback || pendingPlay || state === 'playing') return
    seekStart()
    pendingPlay = true
    const token = ++attempt
    update('loading')
    try {
      const result = video.play()
      if (result?.then) result.then(() => {
        if (disposed || token !== attempt) return
        started()
      }).catch(error => {
        if (disposed || token !== attempt) return
        // An intentional pause invalidates the token before AbortError arrives.
        still(error?.name === 'NotSupportedError')
      })
    } catch (error) {
      if (token === attempt) still(error?.name === 'NotSupportedError')
    }
  }

  function measure() {
    const box = scene.getBoundingClientRect()
    const visible = Math.max(0, Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0))
    inView = box.width > 0 && box.height > 0 && box.right > 0 && box.left < window.innerWidth && visible >= Math.min(box.height * .2, 48)
  }

  function run(restart = false) {
    if (disposed) return false
    measure()
    if (!eligible()) { update(); return false }
    consumed = true
    if (restart || video.ended || ['ready', 'completed', 'still'].includes(state)) {
      // Clear the old playing state before requesting a fresh play promise.
      state = 'ready'
      cancelPlay()
      restartPending = true
      scene.classList.remove('has-video-frame')
    } else if (wantsPlayback && ['loading', 'playing'].includes(state)) return true
    wantsPlayback = true
    manualPause = false
    interrupted = false
    if (!sourceLoaded) {
      // No source exists until an eligible in-view autoplay or manual request.
      video.src = video.dataset.src || VIDEO
      sourceLoaded = true
      video.load()
    }
    attemptPlay()
    return true
  }

  function stop(manual = false) {
    if (disposed || (!wantsPlayback && !['loading', 'playing'].includes(state))) return
    wantsPlayback = false
    manualPause = manual
    interrupted = !manual
    cancelPlay()
    update('paused')
  }

  function reconcile() {
    if (disposed) return
    if (!scene.isConnected) { dispose(); return }
    if (!eligible()) {
      if (wantsPlayback) stop(false)
      update()
    } else if (interrupted && !manualPause) run()
    else if (!consumed) run(true)
    else update()
  }

  function preferences() {
    if (blocked()) {
      consumed = true
      wantsPlayback = false
      interrupted = false
      manualPause = false
      restartPending = false
      cancelPlay()
      scene.classList.remove('has-video-frame')
      if (sourceLoaded) {
        video.removeAttribute('src')
        sourceLoaded = false
        video.load()
      }
      state = 'ready'
    }
    measure()
    reconcile()
  }

  function posterFailed() {
    if (disposed || scene.classList.contains('is-poster-failed')) return
    if (poster) poster.hidden = true
    scene.classList.add('is-poster-failed')
    const template = scene.querySelector('[data-crew-emergency]')
    const fallback = template?.content.cloneNode(true)
    fallback?.querySelectorAll('img').forEach(image => {
      listen(image, 'error', () => { image.hidden = true })
    })
    if (fallback) scene.append(fallback)
    update()
  }

  listen(poster, 'error', posterFailed)
  listen(poster, 'load', () => update())
  listen(video, 'loadedmetadata', seekStart)
  listen(video, 'canplay', attemptPlay)
  listen(video, 'playing', started)
  // All pause actions are owned by this controller. A native pause event can
  // arrive after a restart's play request, so it must not cancel that request.
  listen(video, 'ended', () => {
    if (disposed || blocked()) return
    wantsPlayback = false
    interrupted = false
    manualPause = false
    cancelPlay()
    scene.classList.remove('has-video-frame')
    update('completed')
  })
  listen(video, 'error', () => { if (sourceLoaded) still(true) })
  listen(replay, 'click', () => run(true))
  listen(pause, 'click', () => state === 'paused' ? run() : stop(true))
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
    wantsPlayback = false
    observer?.disconnect()
    removers.forEach(remove => remove())
    cancelPlay()
    if (sourceLoaded) {
      video.removeAttribute('src')
      video.load()
    }
    scene.classList.remove('is-playing', 'is-paused', 'has-video-frame')
    initialized.delete(scene)
  }
  const controller = { play: () => run(), restart: () => run(true), pause: () => stop(true), resume: () => run(), dispose }
  initialized.set(scene, controller)
  if (poster?.complete && !poster.naturalWidth) posterFailed()
  preferences()
  return controller
}
