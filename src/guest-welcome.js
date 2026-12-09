import './guest-welcome.css'
import { crewSceneMarkup, initCrewScene } from './crew-scene.js'

const CONFIG_URL = '/guest-welcome.json?v=20261209-hops-serving'
const CONFIG_TIMEOUT_MS = 2500
const BURST_MS = 4200
const PARTICLES_PER_SIDE = 40
const pendingMounts = new WeakMap()

const DEFAULTS = Object.freeze({
  birthday: { headline: 'Happy birthday!', message: 'Another year, a little more desert magic.' },
  wedding: { headline: 'To your happily ever after!', message: 'Love looks lovely in the desert.' },
  anniversary: { headline: 'Happy anniversary!', message: 'Here’s to your next beautiful chapter.' },
  retreat: { headline: 'Room to reconnect.', message: 'Slow down. Settle in. Find your desert rhythm.' },
  stay: { headline: 'Welcome to Sunset Club Ranch', message: 'We’re excited to host you. Settle in—your desert escape starts here.' },
  festival: { headline: 'Your festival weekend starts here.', message: 'Welcome to your desert home base.' },
  corporate: { headline: 'Welcome to your ranch retreat.', message: 'Great people. A fresh perspective. Room to connect.' },
})

const MASCOTS = Object.freeze({
  birthday: ['guest-guide/celebrations/lulu-birthday.webp', 'guest-guide/celebrations/scout-birthday.webp'],
  wedding: ['mascots/lulu-3d.webp', 'mascots/scout-tuxedo-3d.webp'],
  anniversary: ['mascots/lulu-3d.webp', 'mascots/scout-tuxedo-3d.webp'],
  retreat: ['mascots/lulu-spa-recovery-3d.webp', 'mascots/scout-spa-recovery-3d.webp'],
  festival: ['mascots/lulu-festival-3d.webp', 'mascots/scout-festival-3d.webp'],
  corporate: ['mascots/lulu-business-suit-3d.webp', 'mascots/scout-3d.webp'],
  stay: ['mascots/lulu-3d.webp', 'mascots/scout-3d.webp'],
})

// Keep the legacy theme key compatible with saved guest configurations.
const THEME_MASCOTS = Object.freeze({
  cabana: ['mascots/lulu-3d.webp', 'mascots/scout-3d.webp'],
})

function compactText(value, limit) {
  return typeof value === 'string'
    ? Array.from(value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, limit).join('')
    : ''
}

/** Treat the name field as a first name only, never a full name or a date. */
export function firstNameOnly(value) {
  const first = compactText(value, 80).split(' ')[0]
  return /^[\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*$/u.test(first)
    ? Array.from(first).slice(0, 28).join('')
    : ''
}

/** Disabled / invalid config produces no banner. Names stay first-name-only; display copy is plain text. */
export function normalizeGuestWelcome(config) {
  if (!config || typeof config !== 'object' || Array.isArray(config) || config.enabled !== true) return null
  const requestedOccasion = compactText(config.occasion, 24).toLowerCase()
  const aliases = { birthdays: 'birthday', weddings: 'wedding', anniversaries: 'anniversary', retreats: 'retreat' }
  const occasion = aliases[requestedOccasion] || requestedOccasion
  const kind = Object.hasOwn(DEFAULTS, occasion) ? occasion : 'stay'
  const requestedTheme = compactText(config.theme, 24).toLowerCase()
  const theme = Object.hasOwn(THEME_MASCOTS, requestedTheme) ? requestedTheme : 'default'
  const names = Array.isArray(config.names) ? config.names.slice(0, 4).map(firstNameOnly).filter(Boolean) : []
  const name = names.length ? names.join(' & ') : firstNameOnly(config.name)
  const rawMilestone = compactText(config.milestone, 12).toLowerCase()
  const milestone = /^\d{1,3}(st|nd|rd|th)$/.test(rawMilestone) ? rawMilestone : ''
  let headline = DEFAULTS[kind].headline
  if (kind === 'birthday') headline = `Happy ${milestone ? `${milestone} Birthday` : 'Birthday'}${name ? `, ${name}` : ''}!`
  if (kind === 'wedding' && name) headline = `Cheers to ${name}!`
  if (kind === 'anniversary') headline = `Happy ${milestone ? `${milestone} ` : ''}anniversary${name ? `, ${name}` : ''}!`
  if (kind === 'stay' && name) headline = `Welcome, ${name}!`
  const group = compactText(config.group, 40)
  const welcome = name ? `Welcome, ${name}${group ? `, ${group}` : ''}, to Sunset Club Ranch.` : DEFAULTS[kind].message
  return {
    name,
    occasion: kind,
    theme,
    milestone,
    headline: compactText(config.headline, 80) || headline,
    message: compactText(config.message, 140) || welcome,
    signoff: compactText(config.signoff, 80) || 'A welcome from Hops, Lulu & Scout',
  }
}

async function loadConfig() {
  const controller = new AbortController()
  let timeout
  // Racing also bounds environments where a mocked fetch ignores AbortSignal.
  const deadline = new Promise((_, reject) => {
    timeout = setTimeout(() => {
      controller.abort()
      reject(new Error('Welcome config timed out'))
    }, CONFIG_TIMEOUT_MS)
  })
  try {
    const request = (async () => {
      const response = await fetch(CONFIG_URL, { cache: 'no-store', signal: controller.signal })
      if (!response.ok) return null
      return normalizeGuestWelcome(await response.json())
    })()
    return await Promise.race([request, deadline])
  } catch {
    return null
  } finally {
    clearTimeout(timeout)
  }
}

function element(tag, className, text) {
  const node = document.createElement(tag)
  node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

/** The shared crew scene owns readiness, animation, controls, and motion preferences. */
function createCabanaScene(region, replay, status) {
  const fallback = element('div', 'rk-guest-welcome__scene-fallback')
  fallback.hidden = true
  fallback.append(element('p', 'rk-guest-welcome__fallback-copy', 'Hops the desert jackrabbit is your bartender, serving colorful desert drinks to Lulu the Roadrunner and Scout the Owl at the redesigned sunset bar.'))
  const fallbackMascots = element('div', 'rk-guest-welcome__fallback-mascots')
  const fallbackImages = THEME_MASCOTS.cabana.map((asset, index) => {
    const image = element('img', 'rk-guest-welcome__fallback-image')
    image.alt = index === 0 ? 'Lulu the Roadrunner' : 'Scout the Owl'
    image.width = 144
    image.height = 156
    image.decoding = 'async'
    image.draggable = false
    image.addEventListener('error', () => { image.hidden = true }, { once: true })
    fallbackMascots.append(image)
    return { image, asset }
  })
  fallback.append(fallbackMascots)
  region.prepend(fallback)

  const controls = element('div', 'rk-guest-welcome__controls')
  const pause = element('button', 'rk-guest-welcome__pause', 'Pause animation')
  pause.type = 'button'
  pause.hidden = true
  replay.disabled = true
  status.textContent = 'The welcome animation is loading.'
  replay.setAttribute('aria-describedby', status.id)
  replay.before(controls)
  controls.append(replay, pause)

  let scene
  let controller
  let started = false
  let disposed = false
  let failed = false

  function showFallback() {
    if (disposed || failed) return
    failed = true
    controller?.dispose()
    if (scene) scene.hidden = true
    region.classList.remove('has-crew-scene')
    fallback.hidden = false
    fallbackImages.forEach(({ image, asset }) => { image.src = `/media/${asset}` })
    replay.disabled = true
    pause.hidden = true
    status.textContent = 'Hops, Lulu, and Scout welcome you. The crew illustration could not load.'
    replay.setAttribute('aria-describedby', status.id)
  }

  function artworkFailed(event) {
    if (event.target?.tagName === 'IMG') showFallback()
  }

  try {
    const template = document.createElement('template')
    template.innerHTML = crewSceneMarkup({ id: 'hops-guest-scene', loading: 'eager' })
    scene = template.content.querySelector('.rc-scene[data-crew-scene]')
    if (!scene) throw new Error('Welcome crew scene is unavailable')
    scene.classList.add('rk-guest-welcome__scene')
    scene.setAttribute('role', 'img')
    scene.setAttribute('aria-label', 'Hops the desert jackrabbit bartender pours and serves colorful desert margaritas to Lulu the Roadrunner and Scout the Owl, who sip and toast at the redesigned sunset bar.')
    scene.addEventListener('error', artworkFailed, true)
    pause.setAttribute('aria-controls', scene.id)
    replay.setAttribute('aria-controls', scene.id)
    region.prepend(scene)
    region.classList.add('has-crew-scene')
  } catch {
    showFallback()
  }

  return {
    start: () => {
      if (started || disposed || failed) return
      started = true
      try {
        controller = initCrewScene({ scene, replay, pause, status, autoplay: true })
        // A cached asset can already have failed before its error listener was attached.
        if ([...scene.querySelectorAll('img')].some(image => image.complete && !image.naturalWidth)) showFallback()
      } catch {
        showFallback()
      }
    },
    dispose: () => {
      if (disposed) return
      disposed = true
      scene?.removeEventListener('error', artworkFailed, true)
      if (!failed) controller?.dispose()
    },
  }
}

function createBanner(config) {
  const region = element('section', 'rk-guest-welcome')
  region.dataset.guestWelcome = ''
  region.dataset.occasion = config.occasion
  region.dataset.theme = config.theme
  region.setAttribute('role', 'region')
  region.setAttribute('aria-labelledby', 'rk-guest-welcome-heading')

  const copy = element('div', 'rk-guest-welcome__copy')
  const heading = element('h2', 'rk-guest-welcome__heading', config.headline)
  heading.id = 'rk-guest-welcome-heading'
  copy.append(
    heading,
    element('p', 'rk-guest-welcome__message', config.message),
    element('p', 'rk-guest-welcome__signoff', config.signoff),
  )

  const replay = element('button', 'rk-guest-welcome__replay', config.theme === 'cabana' ? 'Pour another round' : config.occasion === 'stay' ? 'Replay welcome' : 'Celebrate again')
  replay.type = 'button'
  const motionNote = element('span', 'rk-guest-welcome__sr-only', 'Celebration animation is off while reduced motion is enabled.')
  motionNote.id = 'rk-guest-welcome-motion-note'

  if (config.theme === 'cabana') {
    region.append(copy, replay, motionNote)
    const cabana = createCabanaScene(region, replay, motionNote)
    return { region, startImages: cabana.start, dispose: cabana.dispose }
  }

  const motion = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null
  let autoplayConsumed = Boolean(motion?.matches)
  let cleanupTimer
  let movementTimer
  let stopObserving = () => {}
  const lanes = []
  const images = []
  const particleColors = ['#e4b85d', '#f29b8d', '#fffaf2']

  function clearBurst() {
    clearTimeout(cleanupTimer)
    clearTimeout(movementTimer)
    cleanupTimer = undefined
    region.classList.remove('is-celebrating')
    lanes.forEach(lane => lane.replaceChildren())
  }

  function celebrate() {
    if (motion?.matches || !region.isConnected) return false
    clearBurst()
    // Restart the same short mascot performance when the guest taps replay.
    void region.offsetWidth
    region.classList.add('is-celebrating')
    for (const [side, lane] of lanes.entries()) {
      const fragment = document.createDocumentFragment()
      const bannerBox = region.getBoundingClientRect()
      const mascotBox = images[side].image.getBoundingClientRect()
      lane.style.setProperty('--gw-origin-x', `${mascotBox.left - bannerBox.left + mascotBox.width * (side === 0 ? .75 : .25)}px`)
      lane.style.setProperty('--gw-origin-y', `${mascotBox.top - bannerBox.top + mascotBox.height * .34}px`)
      const ring = element('span', 'rk-guest-welcome__burst-ring')
      fragment.append(ring)
      for (let index = 0; index < PARTICLES_PER_SIDE; index += 1) {
        const particle = element('i', 'rk-guest-welcome__particle')
        const angle = Math.PI * 2 * index / PARTICLES_PER_SIDE + Math.random() * .25
        const radius = 65 + Math.random() * 120
        const dx = Math.cos(angle) * radius + (side === 0 ? 35 : -35)
        const dy = Math.sin(angle) * radius - 55
        particle.style.setProperty('--gw-dx', `${dx.toFixed(1)}px`)
        particle.style.setProperty('--gw-dy', `${dy.toFixed(1)}px`)
        particle.style.setProperty('--gw-fall', `${(dy + 110 + Math.random() * 70).toFixed(1)}px`)
        particle.style.setProperty('--gw-turn', `${(Math.random() * 1080 - 540).toFixed(1)}deg`)
        particle.style.setProperty('--gw-size', `${(4 + Math.random() * 6).toFixed(1)}px`)
        particle.style.setProperty('--gw-delay', `${(index % 2 ? 160 : 0) + Math.floor(Math.random() * 65)}ms`)
        particle.style.setProperty('--gw-color', particleColors[index % particleColors.length])
        fragment.append(particle)
      }
      lane.append(fragment)
    }
    // Two close launch waves bloom immediately, then fall away before cleanup.
    cleanupTimer = setTimeout(() => lanes.forEach(lane => lane.replaceChildren()), BURST_MS)
    movementTimer = setTimeout(() => region.classList.remove('is-celebrating'), 5600)
    return true
  }

  function loaded() {
    if (autoplayConsumed) return
    autoplayConsumed = true
    celebrate()
  }

  function mascot(side, name, preferred, fallback) {
    const wrapper = element('div', `rk-guest-welcome__mascot rk-guest-welcome__mascot--${side}`)
    const image = element('img', 'rk-guest-welcome__image')
    image.alt = name
    image.width = 144
    image.height = 156
    image.decoding = 'async'
    image.draggable = false
    const lane = element('div', 'rk-guest-welcome__confetti')
    lane.setAttribute('aria-hidden', 'true')
    let usedFallback = false
    image.addEventListener('load', loaded, { once: true })
    image.addEventListener('error', () => {
      if (!usedFallback) {
        usedFallback = true
        image.src = fallback
      } else {
        image.hidden = true // Keep the reserved layout; never leave a broken image icon.
      }
    })
    wrapper.append(image)
    region.append(lane)
    lanes.push(lane)
    images.push({ image, preferred })
    return wrapper
  }

  const [luluAsset, scoutAsset] = MASCOTS[config.occasion]
  region.append(
    mascot('left', 'Lulu the Roadrunner', `/media/${luluAsset}`, '/media/mascots/lulu-3d.webp'),
    copy,
    mascot('right', 'Scout the Owl', `/media/${scoutAsset}`, '/media/mascots/scout-3d.webp'),
    replay,
    motionNote,
  )

  function syncMotionPreference() {
    const reduced = Boolean(motion?.matches)
    replay.disabled = reduced
    if (reduced) {
      autoplayConsumed = true
      clearBurst()
      replay.setAttribute('aria-describedby', motionNote.id)
    } else {
      replay.removeAttribute('aria-describedby')
    }
  }
  replay.addEventListener('click', () => {
    autoplayConsumed = true // A replay before image loading also counts as the initial burst.
    celebrate()
  })
  syncMotionPreference()
  if (motion?.addEventListener) {
    motion.addEventListener('change', syncMotionPreference)
    stopObserving = () => motion.removeEventListener('change', syncMotionPreference)
  } else if (motion?.addListener) {
    motion.addListener(syncMotionPreference)
    stopObserving = () => motion.removeListener(syncMotionPreference)
  }

  return {
    region,
    startImages: () => { images.forEach(({ image, preferred }) => { image.src = preferred }) },
    dispose: () => { clearBurst(); stopObserving() },
  }
}

/**
 * Import after the existing guide module, then await mountGuestWelcome().
 * Resolves to the inserted section (or null when absent, disabled, or failed).
 * Image loading and the bounded burst do not delay mounting; repeated / concurrent calls are idempotent.
 */
export async function mountGuestWelcome() {
  if (typeof document === 'undefined') return null
  const host = document.querySelector('.rk-arrival-hero__content')
  if (!host) return null
  const existing = host.querySelector('[data-guest-welcome]')
  if (existing) return existing
  if (pendingMounts.has(host)) return pendingMounts.get(host)

  const mount = (async () => {
    const config = await loadConfig()
    if (!config || !host.isConnected) return null
    let banner
    try {
      banner = createBanner(config)
      host.prepend(banner.region)
      banner.startImages()
      return banner.region
    } catch {
      banner?.dispose()
      banner?.region.remove()
      return null
    }
  })()
  pendingMounts.set(host, mount)
  try {
    return await mount
  } finally {
    pendingMounts.delete(host)
  }
}
