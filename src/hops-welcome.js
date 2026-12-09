import './hops-welcome.css'
import { crewSceneMarkup, initCrewScene } from './crew-scene.js'

const initializedSections = new WeakMap()

/** Public-homepage welcome. The shared scene owns artwork and welcome effects. */
export function hopsWelcome() {
  return `
    <section id="meet-hops" class="stw-welcome" data-hops-welcome aria-labelledby="hops-welcome-heading">
      <div class="stw-layout">
        <figure class="stw-artwork">
          <div class="stw-scene">
            ${crewSceneMarkup({ id: 'hops-home-scene', loading: 'eager' })}
          </div>
          <figcaption class="stw-caption"><span class="stw-caption-rule" aria-hidden="true"></span>Hops · Your ranch bartender<span class="stw-caption-rule" aria-hidden="true"></span></figcaption>
        </figure>
        <div class="stw-speech-card">
          <p class="stw-eyebrow">Your welcome committee</p>
          <h2 id="hops-welcome-heading" class="stw-heading">Hops, Lulu &amp; Scout.</h2>
          <p class="stw-tagline">Desert margaritas, served with a ranch welcome.</p>
          <p class="stw-message">Welcome to Sunset Club Ranch! I’m Hops, your jackrabbit bartender. I pour and serve colorful desert margaritas while Lulu the Roadrunner and Scout the Owl sip and toast. Make yourself at home.</p>
          <div class="stw-controls" aria-label="Ranch crew welcome controls">
            <button class="stw-replay" type="button" data-stw-replay aria-controls="hops-home-scene" aria-describedby="hops-welcome-status" disabled>Serve up a welcome<span aria-hidden="true"> ↻</span></button>
            <button class="stw-pause" type="button" data-stw-pause aria-controls="hops-home-scene" aria-describedby="hops-welcome-status" hidden>Pause welcome</button>
          </div>
          <p id="hops-welcome-status" class="stw-status" data-stw-status role="status" aria-live="polite" aria-atomic="true">Getting Hops’s silent margarita-serving welcome ready.</p>
          <p class="stw-disclosure">A short, silent serving welcome from Hops, Lulu &amp; Scout.</p>
        </div>
      </div>
    </section>`
}

/** Call after inserting the markup. Returns an idempotent teardown function. */
export function initHopsWelcome() {
  if (typeof document === 'undefined') return () => {}
  const section = document.querySelector('[data-hops-welcome]')
  if (!section) return () => {}
  if (initializedSections.has(section)) return initializedSections.get(section)

  const scene = section.querySelector('[data-crew-scene]')
  const replay = section.querySelector('.stw-replay')
  const pause = section.querySelector('.stw-pause')
  const status = section.querySelector('.stw-status')
  if (!scene || !replay || !pause || !status) return () => {}

  // The shared controller owns button listeners, readiness, preferences and status.
  const controller = initCrewScene({ scene, replay, pause, status, autoplay: true })
  let disposed = false
  const dispose = () => {
    if (disposed) return
    disposed = true
    controller?.dispose()
    initializedSections.delete(section)
  }
  initializedSections.set(section, dispose)
  return dispose
}
