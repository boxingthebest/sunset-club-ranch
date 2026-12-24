import './style.css'
import { estateOverview, initEstateOverview } from './estate-overview.js'
import { hopsWelcome, initHopsWelcome } from './hops-welcome.js'
import { bookingSection, initBookingCalendar, GUEST_CONTACT } from './booking.js'
import { creatorHome } from './home-refresh.js'
import { initBrandRefresh } from './brand-refresh.js'
import './brand-refresh.css'
import './home-focused.css'

const CONTACT_EMAIL = 'dapenza444@gmail.com'
const PHONE_DISPLAY = '203-233-1300'
const PHONE_HREF = '+12032331300'

const navItems = [
  ['Stay', '/stay.html'],
  ['Photos', '/stay.html#photos'],
  ['Book Direct', '/book-direct.html'],
  ['Weddings & Events', '/weddings.html'],
  ['Corporate Retreats', '/corporate.html'],
  ['Festival Weekends', '/festival-weekends.html'],
  ['After Dark', '/after-dark.html'],
  ['Vision 2027', '/vision-2027.html'],
]

// December 2026 owner-supplied photography of the current estate.
// Source originals live in ignored incoming-media/december-2026/ and are
// exported by scripts/process-december-photos.sh.
const dec = '/media/december-2026'
const decMainBackyard = `${dec}/01-main-backyard.webp`
const decAerialProperty = `${dec}/02-aerial-property.webp`
const decPoolFringe = `${dec}/04-pool-fringe-umbrellas.webp`
const decWellnessSpa = `${dec}/08-wellness-spa.webp`
const decLawnDinner = `${dec}/10-lawn-dinner.webp`
const decFrontDay = `${dec}/11-front-entrance-day.webp`
const decDiningScreen = `${dec}/12-dining-room-screen.webp`
const decChessNight = `${dec}/13-giant-chess-night.webp`
const decMovieTwilight = `${dec}/19-movie-screen-twilight.webp`
const decMovieNight = `${dec}/20-movie-screen-night.webp`
const decOutdoorKitchen = `${dec}/22-outdoor-kitchen-grill.webp`
const decPizzaOven = `${dec}/23-pizza-oven.webp`
const decBocceNight = `${dec}/24-bocce-beanbag-night.webp`
const decPergola = `${dec}/25-outdoor-seating-pergola.webp`
const decPoolDusk = `${dec}/27-pool-dusk.webp`
const decCourtsNight = `${dec}/29-courts-night.webp`
const decCourtsDay = `${dec}/30-courts-day.webp`
const decPoolBigScreen = `${dec}/33-pool-big-screen.webp`
const decLivingRoom = `${dec}/34-living-room.webp`
const decLivingWide = `${dec}/35-living-room-wide.webp`
const decDiningRoom = `${dec}/37-dining-room.webp`
const decKitchen = `${dec}/39-kitchen.webp`
const decMasterSuite = `${dec}/47-master-suite.webp`
const decPingPong = `${dec}/57-ping-pong.webp`
const decBunkLounge = `${dec}/62-gh1-bunk-lounge.webp`
const decAerialDusk = `${dec}/86-aerial-dusk.webp`
const installedSauna = decWellnessSpa

function logo(mark = false) {
  return `<span class="brand ${mark ? 'brand--hero' : ''}"><span>Sunset Club</span><small>Ranch</small></span>`
}

function header() {
  const ctaLabel = 'Check availability'
  const ctaHref = '/book-direct.html#availability'
  return `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header" id="site-header">
      <a class="site-logo" href="/" aria-label="Sunset Club Ranch home">${logo()}</a>
      <nav class="desktop-nav" aria-label="Primary navigation">
        <a href="/stay.html">Stay</a>
        <a href="/weddings.html">Weddings & Events</a>
        <details class="nav-group"><summary>Experiences <span aria-hidden="true">+</span></summary><div class="nav-group__links"><a href="/#experiences">Pick your pace</a><a href="/corporate.html">Corporate retreats</a><a href="/festival-weekends.html">Festival weekends</a><a href="/after-dark.html">After Dark</a><a href="/vision-2027.html">Spa Sanctuary & what’s next</a><a href="/#ranch-crew">Meet the ranch crew</a></div></details>
        <a href="/stay.html#photos">Photos</a>
      </nav>
      <a class="button button--small button--sunset desktop-cta" href="${ctaHref}">${ctaLabel}</a>
      <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-nav">
        <span></span><span></span>
      </button>
    </header>
    <div class="mobile-nav" id="mobile-nav" aria-hidden="true">
      <button class="menu-close" id="menu-close" type="button" aria-label="Close navigation">Close</button>
      <nav aria-label="Mobile navigation">
        <a href="/">Home</a>
        ${navItems.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}
        <a href="${ctaHref}">${ctaLabel}</a>
      </nav>
      <div class="mobile-nav__contact">
        <span>Guest services · Anneta Group</span>
        <a href="tel:${GUEST_CONTACT.phoneHref}">${GUEST_CONTACT.phoneDisplay}</a>
        <a href="mailto:${GUEST_CONTACT.email}">${GUEST_CONTACT.email}</a>
      </div>
    </div>`
}

function footer() {
  const ctaLabel = 'Check availability'
  const ctaHref = '/book-direct.html#availability'
  return `
    <footer class="site-footer">
      <div class="footer-brand">${logo()}</div>
      <div class="footer-grid">
        <div>
          <p class="eyebrow">Private desert estate</p>
          <p class="footer-copy">Five private acres in Indio, California, created for stays that bring people together without giving up space.</p>
        </div>
        <div>
          <p class="footer-title">Explore</p>
          ${navItems.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}
        </div>
        <div>
          <p class="footer-title">Guest services · Anneta Group</p>
          <a href="tel:${GUEST_CONTACT.phoneHref}">${GUEST_CONTACT.phoneDisplay}</a>
          <a href="mailto:${GUEST_CONTACT.email}">${GUEST_CONTACT.email}</a>
          <p class="footer-title">Events & custom inquiries</p>
          <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
          <a href="/#watch">Watch the film</a><a href="https://instagram.com/sunsetclubranch" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
      <div class="footer-base"><span>© 2026 Sunset Club Ranch</span><span>Indio · Coachella Valley · California</span></div>
    </footer>
    <a class="mobile-booking" href="${ctaHref}"><span>Private estate in Indio</span><strong>${ctaLabel}</strong></a>`
}

function picture(src, alt, className = '', loading = 'lazy') {
  return `<img class="${className}" src="${src}" alt="${alt}" loading="${loading}" decoding="async"${loading === 'eager' ? ' fetchpriority="high"' : ''} />`
}
function pageHero({ image, alt = '', eyebrow, title, copy, cta = 'Start planning', ctaHref = '#inquire', secondary = 'Explore', secondaryHref = '#story', badge = '', variant = 'classic', effect = '', motion = '' }) {
  const page = document.body.dataset.page
  const planningLabels = {
    stay: 'Ask a question',
    weddings: 'Plan your event',
    corporate: 'Plan your retreat',
    festival: 'Customize your stay',
    'after-dark': 'Build your weekend',
  }
  const calendarFirst = Object.hasOwn(planningLabels, page)
  const eventPage = ['weddings', 'corporate'].includes(page)
  if (calendarFirst) {
    cta = eventPage ? planningLabels[page] : 'Check availability'
    ctaHref = eventPage ? '#inquire' : '/book-direct.html#availability'
    secondary = eventPage ? 'Check stay dates' : planningLabels[page]
    secondaryHref = eventPage ? '/book-direct.html#availability' : '#inquire'
  }
  return `
    <section class="page-hero page-hero--${variant}">
      ${picture(image, alt, 'page-hero__image', 'eager')}
      ${motion}
      <div class="page-hero__veil"></div>
      ${effect}
      <div class="page-hero__content reveal is-visible">
        ${badge ? `<p class="concept-badge concept-badge--hero">${badge}</p>` : ''}
        <p class="eyebrow eyebrow--light">${eyebrow}</p>
        <h1>${title}</h1>
        <p class="page-hero__copy">${copy}</p>
        <div class="hero-actions">
          <a class="button" href="${ctaHref}">${cta}</a>
          <a class="${calendarFirst ? 'button button--ghost' : 'text-link text-link--light'}" href="${secondaryHref}">${secondary}${calendarFirst ? '' : '<span aria-hidden="true">↘</span>'}</a>
        </div>
        ${eventPage ? '<p class="hero-booking-note">The calendar shows lodging availability. Event approval and pricing are confirmed separately.</p>' : ''}
      </div>
      <div class="hero-facts" aria-label="Estate highlights">
        <span>5 private acres</span><span>3 homes</span><span>9 bedrooms</span><span>Indio, California</span>
      </div>
    </section>`
}

function editorialHeader(kicker, title, copy = '') {
  return `<div class="editorial-header reveal"><p class="eyebrow">${kicker}</p><h2>${title}</h2>${copy ? `<p>${copy}</p>` : ''}</div>`
}

function planningAnswers(kicker, title, answers) {
  return `<section class="planning-answers section-pad" aria-label="Planning information">
    ${editorialHeader(kicker, title)}
    <div class="planning-answers__grid">
      ${answers.map(([question, answer]) => `<article class="planning-answer reveal"><h3>${question}</h3><p>${answer}</p></article>`).join('')}
    </div>
    <a class="text-link" href="#inquire">Tell us what you’re planning <span aria-hidden="true">→</span></a>
  </section>`
}

function inquirySection(intent = 'Private stay') {
  const isEvent = ['Wedding or celebration', 'Birthday', 'Corporate retreat'].includes(intent)
  const isFestival = intent === 'Festival Weekends 2027'
  const isAfterDark = intent === 'After Dark 2027'
  const isFuture = intent === 'Vision 2027 updates'
  const inquiryLabel = isFuture ? 'Future interest' : isAfterDark ? 'After Dark inquiry' : isFestival ? 'Festival-weekend inquiry' : isEvent ? 'Event inquiry' : 'Stay inquiry'
  const inquiryTitle = isFuture ? 'Stay close to<br />what comes next.' : isAfterDark ? 'Tell us about<br />your weekend.' : isFestival ? 'Tell us your<br />festival weekend.' : isEvent ? 'Tell us about<br />your gathering.' : 'Tell us when<br />you want to stay.'
  const inquiryCopy = isFuture
    ? 'Tell us what interests you. We’ll respond with the most current plans; this is an inquiry, not a confirmed reservation or automatic mailing-list signup.'
    : isAfterDark
    ? 'Share your preferred festival weekend, group size, and the experience you are looking for. We’ll respond with current availability and the clearest next step.'
    : isFestival
    ? 'Share your weekend, group size, and the kind of stay you are planning. We’ll respond with current availability and the clearest next step.'
    : isEvent
    ? 'Share the date, guest count, occasion, and planner or vendor team if you have one. We’ll review the fit and reply with the clearest next step.'
    : 'Share your dates, group size, and priorities. We’ll help you plan the right kind of stay.'
  const startLabel = isFuture ? 'Preferred start date (optional)' : isEvent ? 'Event / arrival date' : 'Arrival'
  const endLabel = isFuture ? 'Preferred end date (optional)' : isEvent ? 'End / departure date' : 'Departure'
  const guestsLabel = isEvent ? 'Expected guests' : 'Guests'
  const messagePlaceholder = isFuture
    ? 'Which planned space or program would you like to hear about?'
    : isAfterDark
    ? 'Festival weekend, group priorities, and what would make After Dark feel exceptional for your group.'
    : isFestival
    ? 'Festival weekend, group priorities, and anything that would make the stay exceptional.'
    : isEvent
    ? 'Occasion, setup ideas, overnight needs, and anything else we should know.'
    : 'Dates, priorities, questions, or anything that would make the stay exceptional.'
  const occasionOptions = [
    intent,
    ...['Private stay', 'Wedding or celebration', 'Birthday', 'Corporate retreat', 'Festival Weekends 2027', 'After Dark 2027', 'Other'].filter(option => option !== intent),
  ]
  return `
    <section class="inquiry" id="inquire">
      <div class="inquiry__intro reveal">
        <p class="eyebrow eyebrow--light">${inquiryLabel}</p>
        <h2>${inquiryTitle}</h2>
        <p>${inquiryCopy}</p>
        <div class="contact-lines"><a href="tel:${PHONE_HREF}">${PHONE_DISPLAY}</a><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></div>
      </div>
      <form class="inquiry-form reveal" data-inquiry-form>
        <input class="hp" type="text" name="company_website" tabindex="-1" autocomplete="off" aria-hidden="true" />
        <input type="hidden" name="interest" value="${intent}" />
        <input type="hidden" name="source" value="" />
        <input type="hidden" name="page" value="" />
        <div class="field field--wide"><label for="name">Name</label><input id="name" name="name" autocomplete="name" required /></div>
        <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required /></div>
        <div class="field"><label for="phone">Phone</label><input id="phone" name="phone" type="tel" autocomplete="tel" /></div>
        <div class="field"><label for="arrival">${startLabel}</label><input id="arrival" name="arrival" type="date" /></div>
        <div class="field"><label for="departure">${endLabel}</label><input id="departure" name="departure" type="date" /></div>
        <div class="field"><label for="guests">${guestsLabel}</label><input id="guests" name="guests" type="number" min="1" inputmode="numeric" /></div>
        <div class="field"><label for="occasion">Occasion</label><select id="occasion" name="occasion">${occasionOptions.map(option => `<option>${option}</option>`).join('')}</select></div>
        <div class="field field--wide"><label for="message">What should we know?</label><textarea id="message" name="message" rows="4" placeholder="${messagePlaceholder}"></textarea></div>
        <div class="field field--wide form-submit"><button class="button" type="submit">Send inquiry</button><p>Your details are emailed to us through FormSubmit. If delivery cannot be confirmed, an email draft opens for you to send instead. <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noopener noreferrer">Privacy information</a>.</p></div>
        <p class="form-status field--wide" role="status" aria-live="polite" data-inquiry-status></p>
      </form>
    </section>`
}

function homePage() {
  return creatorHome({ picture, estateOverview, hopsWelcome })
}

// Every outdoor amenity, each shown with December 2026 photography (available now).
function outdoorAmenitiesSection() {
  const img = name => `${dec}/${name}.webp`
  const groups = [
    ['Pool & spa', 'Water and shade', [
      [img('27-pool-dusk'), 'Heated pool & spa', 'Heated pool and spa with waterfall features, cabana loungers and fringe umbrellas, photographed at dusk.'],
      [img('33-pool-big-screen'), '158-inch outdoor screen', 'The outdoor media wall by the pool, for daytime sports and evening movies.'],
      [img('28-backyard-dusk'), 'Pool deck at dusk', 'Lounge seating around the heated pool as the string lights come on.'],
      [img('08-wellness-spa'), 'Sauna, hammock lounge, outdoor shower & fire pit', 'The six-person sauna with hammock lounge, fire pit and outdoor shower in the wellness corner.'],
      [img('92-outside-bathroom'), 'Restroom by the wellness corner', 'A dedicated outdoor restroom next to the sauna and hammock lounge.'],
    ]],
    ['Kitchen & bar', 'Food, drinks, sunset', [
      [img('21-outdoor-kitchen-pergola'), 'Outdoor kitchen', 'A full outdoor kitchen under the covered pergola, steps from the pool.'],
      [img('23-pizza-oven'), 'Grills & pizza oven', 'Grill counters and the pizza oven on the covered kitchen patio.'],
      [img('76-outdoor-bar'), 'Outdoor bar', 'A bar with stools by the pool for drinks and gathering.'],
      [img('78-beer-taps'), 'Beer taps', 'Beer taps at the outdoor bar (bring your own keg or growlers; no bar service included).'],
      [img('77-palapa-putting-green'), 'Palapa bar', 'A palapa bar on the putting green, with lawn seating.'],
      [img('25-outdoor-seating-pergola'), 'Covered dining pergola', 'A long table under the shaded pergola for group dinners outside.'],
    ]],
    ['Sport & lawn games', 'Courts, field, lawn', [
      [img('30-courts-day'), 'Pickleball & basketball', 'A pickleball court with an adjacent basketball hoop; lit for evening play.'],
      [img('31-volleyball-court'), 'Sand volleyball', 'A sand volleyball court on the lawn, with night lighting.'],
      [img('88-soccer-field-day'), 'Soccer field', 'A backyard soccer field with goals behind the Main House.'],
      [img('89-soccer-field-dusk'), 'Soccer field at dusk', 'The soccer field under its evening glow lighting.'],
      [img('14-giant-chess-day'), 'Giant lawn chess', 'An oversized chess set on the great lawn.'],
      [img('24-bocce-beanbag-night'), 'Bocce & beanbag toss', 'Bocce and cornhole with beanbag seating, lit for the evening.'],
      [img('26-putting-green'), 'Putting green', 'A putting green under the string lights.'],
      [img('57-ping-pong'), 'Ping-pong patio', 'A covered ping-pong patio shared by the Main House and Guest House 1.'],
    ]],
    ['Fire, lights & arrival', 'Ranch evenings', [
      [img('20-movie-screen-night'), 'Outdoor movie nights', 'The 158-inch outdoor screen by the pool after dark.'],
      [img('32-backyard-fireplace'), 'Outdoor fireplace & pergola', 'A backyard fireplace and pergola with seating and string lights.'],
      [img('07-front-entrance-night'), 'Tree-lit arrival', 'The front entrance and driveway glowing under the lit trees.'],
      [img('16-gate'), 'Gated entrance', 'A gated, private entrance with the stone gate pillar.'],
      [img('17-sign-day'), 'Sunset Club Ranch sign', 'The Sunset Club Ranch sign at the entrance.'],
    ]],
  ]
  const tile = ([src, name, copy], i) => `<button class="outdoor-tile reveal${i === 0 && name !== 'Outdoor kitchen' ? ' outdoor-tile--wide' : ''}" type="button" data-lightbox="${src}" data-alt="${name} at Sunset Club Ranch" aria-label="Enlarge: ${name}">
            <span class="outdoor-tile__media">${picture(src, name + ' at Sunset Club Ranch')}</span>
            <span class="outdoor-tile__copy"><strong>${name}</strong><small>${copy}</small></span>
          </button>`
  return `<section class="outdoor-amenities section-pad" id="outdoor-amenities">
        ${editorialHeader('Outside on the estate', 'Every outdoor amenity. All yours.', 'Pool and spa, kitchen, bars, courts, soccer, lawn games, fire-lit evenings and the wellness corner—all across the five acres, and all available now. Tap any photo to enlarge.')}
        <div class="outdoor-groups">
          ${groups.map(([kicker, title, tiles]) => `<div class="outdoor-group">
            <div class="outdoor-group__head reveal"><p class="eyebrow">${kicker}</p><h3>${title}</h3><p class="status-badge">Available now</p></div>
            <div class="outdoor-grid">${tiles.map(tile).join('')}</div>
          </div>`).join('')}
        </div>
        <p class="outdoor-amenities__note reveal">Every photo on this section was taken at Sunset Club Ranch in December 2026. Equipment is shared; lights, the pizza oven and media wall are operated per the host instructions.</p>
      </section>`
}

function stayPage() {
  const gallery = [
    [decMainBackyard, 'Main backyard with the heated pool, cabanas, coral parasols and 158-inch outdoor media wall'],
    [decPoolFringe, 'Pool deck with fringe umbrellas and the main house behind'],
    [decPoolBigScreen, 'Pool deck and the outdoor media wall at dusk'],
    [decWellnessSpa, 'Wellness corner with the six-person sauna, hammock lounge, fire pit and outdoor shower'],
    [decCourtsDay, 'Pickleball and basketball court'],
    [decCourtsNight, 'Illuminated pickleball and basketball court after dark'],
    [decChessNight, 'Giant lawn chess under string lights'],
    [decLawnDinner, 'Long-table dinner on the great lawn'],
    [decOutdoorKitchen, 'Outdoor kitchen with grills under the pergola'],
    [decPizzaOven, 'Outdoor pizza oven'],
    [decDiningScreen, 'Main House dining room with leather chairs and the media wall'],
    [decLivingWide, 'Main House living room with the linear fireplace, wood floors and 90-inch TV'],
    [decKitchen, 'Main House kitchen with island seating'],
    [decMasterSuite, 'Main House master suite bedroom'],
    [decBunkLounge, 'Guest House 1 bunk room with lounge, arcade and shuffleboard'],
    [`${dec}/68-gh2-living.webp`, 'Guest House 2 living room'],
    [`${dec}/18-game-room-pool-table.webp`, 'Main House game room with pool table and media wall'],
    [`${dec}/26-putting-green.webp`, 'Putting green under string lights'],
    [`${dec}/88-soccer-field-day.webp`, 'Backyard soccer field behind the main house'],
    [decAerialDusk, 'Aerial view of the five-acre estate at dusk'],
    [decMovieNight, 'Outdoor movie night by the pool'],
  ]
  return `
    <main id="main">
      ${pageHero({image: decLivingRoom, alt:'Main House living room with the linear fireplace and 90-inch TV at Sunset Club Ranch', eyebrow:'The private estate', title:'Come inside.<br /><em>Stay a while.</em>', copy:'A fireplace-lit social room with a 90-inch TV, three private homes, and five acres that give the whole group room to settle into its own rhythm.', cta:'Request dates', secondary:'See the homes', variant:'interior', motion:'<canvas class="page-natural-motion" data-natural-motion="fire" aria-hidden="true"></canvas>', effect:'<div class="stay-hearth-glow page-impact" aria-hidden="true"><span></span><i></i></div>'})}
      <section class="section-pad" id="story">
        ${editorialHeader('The homes', 'Together, without being on top of one another.', 'Three distinct homes share one relaxed design language: warm wood, clean white walls, collected art, shaded thresholds, and an easy connection to the grounds.')}
        <div class="home-cards">
          ${[
            ['01', 'The social heart', 'A fireplace-lit living room with a 90-inch TV, plus a game room with a pool table, for movie nights and shared meals.', decLivingWide, 'Main House living room'],
            ['02', 'Around the table', 'A bright kitchen and dining room with caramel leather chairs makes it easy to bring everyone together.', decDiningRoom, 'Main House dining room'],
            ['03', 'A place to retreat', 'Nine bedrooms across three homes—including a bunk room in Guest House 1—give the group space to settle in at the end of the day.', decMasterSuite, 'Main House master suite'],
          ].map(([n, title, copy, image, label]) => `<article class="home-card reveal"><figure>${picture(image, title)}${label ? `<figcaption>${label}</figcaption>` : ''}</figure><div><span>${n}</span><h3>${title}</h3><p>${copy}</p></div></article>`).join('')}
        </div>
        <p class="home-cards__note reveal">All photography on this page was taken at the estate in December 2026 and shows the current interiors, furniture and amenities.</p>
      </section>
      <section class="amenity-editorial">
        <figure class="amenity-editorial__image reveal">${picture(decMainBackyard, 'Sunset Club Ranch resort pool deck with cabanas, coral parasols, and the 158-inch outdoor media wall')}</figure>
        <div class="amenity-editorial__copy reveal"><p class="eyebrow eyebrow--light">Outside, all day</p><h2>Pool water.<br />Warm shade.<br />No agenda.</h2><p>Move from the heated pool and spa with waterfall features to the 158-inch outdoor media wall, cabana loungers, the hammock lounge and sauna, and fire-lit evenings.</p><ul><li>Heated pool, spa, and waterfall features</li><li>158-inch outdoor media wall</li><li>Six-person sauna, hammock lounge &amp; outdoor shower</li><li>Outdoor kitchen, pizza oven and outdoor bar</li></ul><a class="button amenity-editorial__cta" href="#outdoor-amenities">See every outdoor amenity</a></div>
      </section>
      ${outdoorAmenitiesSection()}
      <section class="lawn-film" id="the-lawn">
        <video autoplay muted loop playsinline preload="metadata" poster="${decAerialDusk}" aria-label="The expansive lawn and mountain view at Sunset Club Ranch">
          <source src="/media/video/lawn-current.mp4" type="video/mp4" />
        </video>
        <div class="lawn-film__veil"></div>
        <div class="lawn-film__copy reveal"><p class="status-badge">Current property footage</p><p class="eyebrow eyebrow--light">Five open acres</p><h2>Room to exhale.<br />Space to play.</h2><p>The lawn gives the estate its sense of scale—palms, mountain views, and room for the group to find its own pace.</p></div>
      </section>
      <section class="new-estate section-pad">
        ${editorialHeader('New on the estate', 'More ways to spend the day.', 'Recent additions bring fresh energy outside and a quieter kind of comfort indoors. These amenities are now part of the Sunset Club Ranch stay.')}
        <div class="upgrade-list reveal">
          <div><span>01</span><strong>Pickleball court</strong></div>
          <div><span>02</span><strong>Sand volleyball</strong></div>
          <div><span>03</span><strong>Basketball hoop</strong></div>
          <div><span>04</span><strong>158-inch outdoor media wall</strong></div>
          <div><span>05</span><strong>Pool waterfall features</strong></div>
          <div><span>06</span><strong>Fire pits</strong></div>
          <div><span>07</span><strong>One outdoor kitchen + pizza oven</strong></div>
          <div><span>08</span><strong>Two indoor kitchens</strong></div>
          <div><span>09</span><strong>Six-person sauna</strong></div>
          <div><span>10</span><strong>Koolfog misting</strong></div>
          <div><span>11</span><strong>New fireplace + floors</strong></div>
          <div><span>12</span><strong>Property-wide Wi-Fi</strong></div>
          <div><span>13</span><strong>Updated HVAC & plumbing</strong></div>
          <div><span>14</span><strong>Hammock lounge, outdoor shower & fire pit</strong></div>
          <div><span>15</span><strong>Soccer field</strong></div>
          <div><span>16</span><strong>Giant lawn chess & bocce</strong></div>
          <div><span>17</span><strong>Outdoor bar with beer taps</strong></div>
          <div><span>18</span><strong>Palapa bar at the putting green</strong></div>
          <div><span>19</span><strong>Game room with pool table</strong></div>
          <div><span>20</span><strong>Bunk room, shuffleboard & arcade</strong></div>
          <div><span>21</span><strong>Restroom by the wellness corner</strong></div>
        </div>
        <p class="new-estate__note reveal">All listed additions are complete and available today, shown in December 2026 photography.</p>
      </section>
      <section class="current-upgrades-showcase" id="current-upgrades">
          <div class="current-upgrades-showcase__copy reveal"><p class="status-badge">Completed · available today</p><p class="eyebrow eyebrow--light">The estate, newly finished</p><h2>More glow.<br />More ways to gather.</h2><p>The 158-inch outdoor media wall sets the tone for a true resort day: pool, cabanas, coral parasols, waterfall features, sauna time, and all the space your group needs to stay out a little longer.</p><p class="fine-print fine-print--light">The six-person sauna, new kitchen seating, media wall, pool upgrades, fire pits, and outdoor recreation amenities are already part of the property.</p></div>
          <div class="current-upgrades-showcase__media reveal">
          <figure>${picture(decMainBackyard,'Sunset Club Ranch pool deck with cabanas, coral parasols, and the 158-inch outdoor media wall')}<figcaption>158-inch outdoor media wall · December 2026 photograph</figcaption></figure>
          <figure>${picture(decWellnessSpa,'Wellness corner with the installed six-person sauna, hammock lounge, fire pit and outdoor shower')}<figcaption>Sauna, hammock lounge &amp; shower · available now</figcaption></figure>
          <figure>${picture(decDiningRoom,'Main House dining room with caramel leather chairs')}<figcaption>Dining room · current photograph</figcaption></figure>
          <figure>${picture(decOutdoorKitchen,'Outdoor kitchen with grills under the pergola at Sunset Club Ranch')}<figcaption>Outdoor kitchen · grills + pizza oven</figcaption></figure>
          <figure>${picture(decPingPong,'Ping-pong table on the covered patio at Sunset Club Ranch')}<figcaption>Ping-pong patio · current photograph</figcaption></figure>
          <figure>${picture(decAerialDusk,'Aerial view of the Sunset Club Ranch estate at dusk')}<figcaption>Arrival and grounds · December 2026 photograph</figcaption></figure>
          <figure>${picture(decPoolFringe,'Sunset Club Ranch pool with fringe umbrellas')}<figcaption>Pool day · current photograph</figcaption></figure>
          <figure>${picture(decCourtsNight,'Illuminated pickleball and basketball court at Sunset Club Ranch')}<figcaption>Recreation after dark · current photograph</figcaption></figure>
        </div>
      </section>
      <section class="section-pad" id="photos">
        ${editorialHeader('A closer look', 'Details make the stay.')}
        <div class="gallery-grid">
          ${gallery.map(([src, alt]) => `<button class="gallery-item reveal" type="button" data-lightbox="${src}" data-alt="${alt}" aria-label="Open ${alt.toLowerCase()}">${picture(src, alt)}</button>`).join('')}
        </div>
      </section>
      ${estateOverview()}
      ${planningAnswers('Plan your stay', 'A private estate stay in Indio, made simple.', [
        ['Can our group stay together?', 'The estate brings together three homes and nine bedrooms on five private acres. Tell us your group size and dates so we can confirm the best fit.'],
        ['What can we enjoy on property now?', 'The pool and spa with waterfall features, a six-person sauna with a hammock lounge, fire pit and outdoor shower, the 158-inch outdoor media wall, pickleball and basketball courts, sand volleyball, a soccer field, putting green, giant chess, bocce, an outdoor bar, a game room, a bunk room with shuffleboard and arcade, one outdoor kitchen with pizza oven, two indoor kitchens, and refreshed interiors are all part of the current estate. The planned barn, cold plunge, and expanded wellness courtyard are not yet guest amenities.'],
        ['How do we check dates and book?', 'Select Check availability to see the estate’s Hostaway lodging calendar. Choose your dates and continue to Anneta Group’s checkout to review the guest count, final price, and policies. For events or custom arrangements, share your plans in the inquiry below; event approval is separate from lodging availability.'],
      ])}
      ${inquirySection('Private stay')}
    </main>`
}

function weddingsPage() {
  return `
    <main id="main">
      ${pageHero({image: decLawnDinner, alt:'Long-table dinner on the great lawn at Sunset Club Ranch', eyebrow:'Weddings & celebrations', title:'Gather beautifully.<br /><em>Stay completely.</em>', copy:'A private desert estate for wedding weekends, milestone birthdays, anniversaries, and the gatherings that deserve more than one night.', cta:'Inquire about your date', secondary:'Imagine the weekend', badge:'Photograph · the great lawn', variant:'event-concept', motion:'<canvas class="page-natural-motion" data-natural-motion="wedding-water" aria-hidden="true"></canvas>', effect:'<div class="wedding-petal-lights page-impact" aria-hidden="true"><span></span><i></i><b></b></div>'})}
      <section class="intro split" id="story"><div class="intro__copy reveal"><p class="eyebrow">The occasion</p><h2>Not a ballroom.<br />A place that feels like yours.</h2><p class="lead">Celebrate under open sky, gather around the table, and let the weekend unfold without separating everyone at the end of the night.</p><p>From South Asian and Indian wedding weekends and bar or bat mitzvahs to birthdays, anniversaries, reunions, and family milestones, every thoughtful private celebration begins with a date-specific conversation with our team and your planner.</p><p class="fine-print">Under the current Indio STR ordinance, this parcel may host a gathering of up to 40 persons without a special-event permit. A gathering of 41 or more requires a special-event permit and City approval, alongside applicable insurance, parking, noise, availability, and property requirements.</p></div><figure class="editorial-image editorial-image--portrait reveal">${picture(decChessNight, 'Giant lawn chess under string lights at Sunset Club Ranch')}<figcaption>Five acres for a more personal kind of gathering</figcaption></figure></section>
      <section class="chapter-section section-pad"><div class="chapter-grid">
        ${[
          ['01','Arrive','Settle into three private homes and give the gathering room to begin naturally.'],
          ['02','Celebrate','Shape a ceremony, birthday, dinner, or milestone around the estate’s open-air spaces.'],
          ['03','Stay','Keep the people who matter close, with private rooms and shared spaces across the property.'],
        ].map(([n,t,c])=>`<article class="chapter reveal"><span>${n}</span><h3>${t}</h3><p>${c}</p></article>`).join('')}
      </div></section>
      <section class="event-concepts" id="event-ideas">
        <div class="event-concepts__intro reveal"><p class="concept-badge">Estate views & event styling concepts</p><p class="eyebrow">Picture your people here</p><h2>Designed around<br />the way you gather.</h2><p>An authentic view of the estate alongside AI-assisted styling studies shows how real Sunset Club Ranch settings can hold different kinds of gatherings. Styling images are inspiration—not documentation of a past event or a promise of included decor, furniture, staffing, or services.</p></div>
        <div class="event-concepts__grid">
          <figure class="reveal">${picture(decAerialDusk,'Aerial view of the five-acre Sunset Club Ranch grounds at dusk')}<figcaption>Five-acre grounds · December 2026 photograph</figcaption></figure>
          <figure class="reveal">${picture('/media/event-concepts/poolside-cocktails-2026.webp','Event styling concept showing a cocktail gathering beside the Sunset Club Ranch pool')}<figcaption>Poolside cocktails · styling concept</figcaption></figure>
          <figure class="reveal">${picture('/media/event-concepts/evening-pool.webp','Event styling concept showing friends gathering around the real Sunset Club Ranch pool at blue hour')}<figcaption>Birthday weekend · styling concept</figcaption></figure>
        </div>
      </section>
      <section class="celebration-stories" id="celebrations">
        <div class="celebration-stories__intro reveal"><p class="concept-badge concept-badge--light">Celebration styling concepts</p><p class="eyebrow eyebrow--light">Beyond the wedding day</p><h2>Every reason to<br /><em>bring your people together.</em></h2><p>From a wedding weekend to a milestone birthday, anniversary, bar or bat mitzvah, or the kind of family gathering that becomes tradition, the estate gives every generation room to make the occasion its own.</p></div>
        <div class="celebration-stories__grid">
          <article class="celebration-story reveal"><figure>${picture('/media/event-concepts/south-asian-wedding-weekend-concept.webp','South Asian and Indian wedding-weekend styling concept on the Sunset Club Ranch lawn at sunset')}<figcaption>South Asian & Indian wedding weekend · styling concept</figcaption></figure><div><p class="eyebrow eyebrow--light">South Asian & Indian weddings</p><h3>A whole weekend to celebrate.</h3><p>Welcome dinners, time by the pool, long-table gatherings, and room for the family to stay close across the celebration.</p></div></article>
          <article class="celebration-story reveal"><figure>${picture('/media/event-concepts/bar-bat-mitzvah-weekend-concept.webp','Multigenerational family celebration styling concept on the Sunset Club Ranch lawn at sunset')}<figcaption>Family celebration weekend · styling concept</figcaption></figure><div><p class="eyebrow eyebrow--light">Bar & bat mitzvahs</p><h3>One home base for the whole family.</h3><p>Bring generations together for a meaningful weekend with space to gather, reset, and make the celebration your own.</p></div></article>
          <article class="celebration-story reveal"><figure>${picture('/media/event-concepts/milestone-weekend-concept.webp','Milestone birthday or anniversary weekend styling concept at the Sunset Club Ranch pool')}<figcaption>Milestone weekend · styling concept</figcaption></figure><div><p class="eyebrow eyebrow--light">Birthdays & anniversaries</p><h3>The celebration, extended.</h3><p>Make the toast by the water, linger over dinner, and keep the people you love close for the whole weekend.</p></div></article>
          <article class="celebration-story reveal"><figure>${picture('/media/event-concepts/family-reunion-courts-2026.webp','Celebration styling concept of a multigenerational family weekend at Sunset Club Ranch recreation courts')}<figcaption>Family milestone · styling concept</figcaption></figure><div><p class="eyebrow eyebrow--light">Family milestones</p><h3>Something for every generation.</h3><p>Pool time, pickleball, volleyball, long lunches, and enough room for everyone to be together without being on top of one another.</p></div></article>
        </div>
        <p class="celebration-stories__note">These images are inspirational styling concepts, not records of past events or a promise of included decor, furniture, staffing, cultural services, or other vendor services. Every celebration begins with a date-specific inquiry and individual review.</p>
      </section>
      <section class="full-bleed-statement">${picture(decMovieTwilight, 'The 158-inch outdoor media wall at twilight at Sunset Club Ranch')}<div><p class="eyebrow eyebrow--light">By private inquiry</p><h2>Your date.<br />Your people.<br />Your version.</h2></div></section>
      ${planningAnswers('Planning a gathering', 'Weddings and celebrations in the Coachella Valley.', [
        ['Can guests stay at the estate?', 'Check availability to view lodging dates for the three-home, nine-bedroom estate. Before booking a wedding, birthday, anniversary, or other event weekend, use Plan your event to share your date and guest count. Open lodging dates do not confirm event approval, attendance, or event pricing.'],
        ['How is event attendance determined?', 'This five-acre parcel may host a gathering of up to 40 persons under the current STR ordinance without a special-event permit. For a gathering of 41 or more, share your date, expected attendance, and planner or vendor team so we can discuss the special-event permit process and City-approved capacity for your specific event.'],
        ['Are packages and pricing listed?', 'We do not advertise a one-size-fits-all event package or promise a date online. Send an inquiry and we’ll discuss what is feasible, available, and appropriate for your plans.'],
      ])}
      ${inquirySection('Wedding or celebration')}
    </main>`
}

function corporatePage() {
  return `
    <main id="main">
      ${pageHero({image: decPergola, alt:'Covered pergola with long-table seating at dusk at Sunset Club Ranch', eyebrow:'Corporate retreats', title:'Better ideas need<br /><em>better room.</em>', copy:'Trade the ballroom for five private acres, three homes, open-air conversations, and a setting built for teams to reconnect.', cta:'Plan a retreat', secondary:'See the format', variant:'retreat', effect:'<div class="corporate-horizon-lines page-impact" aria-hidden="true"><span></span><i></i></div><div class="corporate-shooting-stars page-impact" aria-hidden="true"><i></i><b></b><span></span></div>'})}
      <section class="section-pad" id="story">${editorialHeader('A different off-site', 'Think clearly. Gather naturally.', 'Build a focused retreat around privacy, indoor-outdoor work sessions, shared meals, and time that does not feel scheduled down to the minute.')}
        <div class="feature-grid">
          ${[
            ['01','Private by design','Reserve the estate around your team rather than sharing the experience with another group.'],
            ['02','Room to reset','Move between focused sessions, open lawns, pool time, and relaxed conversation.'],
            ['03','Built around the team','Use one inquiry to shape lodging, gathering priorities, and the pace of the stay.'],
          ].map(([n,t,c])=>`<article class="feature-card reveal"><span>${n}</span><h3>${t}</h3><p>${c}</p></article>`).join('')}
        </div>
      </section>
      <section class="corporate-program">
        <div class="corporate-program__grid">
          <figure class="corporate-program__image reveal">${picture(decDiningScreen, 'Main House dining room with leather chairs and the media wall at Sunset Club Ranch')}<figcaption>Main House dining room · December 2026 photograph</figcaption></figure>
          <div class="corporate-program__copy reveal"><p class="concept-badge">Current estate</p><p class="eyebrow">Bring the right people together</p><h2>Beyond the<br /><em>boardroom.</em></h2><p>Use the Ranch as a private, elevated setting for the work that benefits from clear heads, unhurried meals, and a little more space between conversations.</p><div class="corporate-program__types"><article><span>01</span><h3>Technology & leadership off-sites</h3><p>Strategy sessions, executive alignment, and team retreats with a more human rhythm.</p></article><article><span>02</span><h3>Creative & brand retreats</h3><p>Campaign conversations, creator weekends, and teams building their next idea together.</p></article><article><span>03</span><h3>Founder & client gatherings</h3><p>Private dinners, investor conversations, intimate launches, and relationship-led weekends.</p></article></div><p class="fine-print">The photograph above shows the current Main House dining room. Session setup, equipment and any vendor services are arranged individually for your retreat.</p></div>
        </div>
      </section>
      <section class="work-play split split--dark"><figure class="editorial-image reveal">${picture(decDiningRoom, 'Main House dining room for group meals and conversation at Sunset Club Ranch')}</figure><div class="intro__copy reveal"><p class="eyebrow eyebrow--light">Beyond the agenda</p><h2>Work that leaves room for the people doing it.</h2><p class="lead">Morning conversation. A long table. Time outside. A retreat should create momentum without recreating the office.</p></div></section>
      ${planningAnswers('Corporate retreat planning', 'A private Indio estate for the team.', [
        ['Is overnight lodging available?', 'The estate has three homes and nine bedrooms. Share your dates and team size so we can review accommodations and the right use of the property.'],
        ['Can we plan outdoor sessions?', 'The property includes open lawns, shaded gathering areas, and indoor dining and living spaces. Tell us what your group needs and we’ll discuss the setup.'],
        ['How do we get a proposal?', 'Use the retreat inquiry below with your preferred dates, approximate guest count, and goals. We’ll follow up with availability and next steps rather than promising an instant reservation.'],
      ])}
      ${inquirySection('Corporate retreat')}
    </main>`
}

function festivalPage() {
  return `
    <main id="main" class="festival-page">
      ${pageHero({image: decPoolDusk, alt:'Sunset Club Ranch pool and spa at dusk', eyebrow:'Festival weekends · 2027', title:'The desert is calling.<br /><em>Keep the whole place.</em>', copy:'Reserve the private five-acre estate as your festival-weekend stay—room for the group, poolside recovery, and a calmer place to come home to after the desert energy.', cta:'Ask about a weekend', secondary:'Choose your weekend', secondaryHref:'#weekends', badge:'Coachella Weekend One · Weekend Two · Stagecoach', variant:'festival', motion:'<canvas class="page-natural-motion" data-natural-motion="pool-water" aria-hidden="true"></canvas>', effect:'<div class="festival-sunburst" aria-hidden="true"><span></span><i></i></div>'})}
      <section class="festival-weekends section-pad" id="weekends">
        ${editorialHeader('Choose your weekend', 'Three weekends. One private basecamp.', 'Whether your people are headed to Coachella Weekend One, Coachella Weekend Two, or Stagecoach, begin with your dates and group priorities. We will reply with current availability and the right next step.')}
        <div class="festival-weekends__grid">
          ${[
            ['01', 'Coachella<br />Weekend One', 'A private home base for the first weekend of the desert season.'],
            ['02', 'Coachella<br />Weekend Two', 'The second-weekend reset: pool days, easy meals, and room for the full group.'],
            ['03', 'Stagecoach', 'A private ranch-inspired stay with space to recharge between the music and the dust.'],
          ].map(([number, title, copy]) => `<a class="festival-weekend reveal" href="#inquire"><span>${number}</span><h3>${title}</h3><p>${copy}</p><b>Ask about dates <i aria-hidden="true">→</i></b></a>`).join('')}
        </div>
      </section>
      <section class="festival-stay-choice"><div class="festival-stay-choice__inner reveal"><p class="eyebrow eyebrow--light">Your stay, your call</p><h2>A festival stay<br /><em>without a program.</em></h2><div><p>Festival Weekends are regular private stays at Sunset Club Ranch during Coachella and Stagecoach. Reserve the estate, enjoy the pool, sauna, media wall, and five private acres, then make the weekend entirely your own.</p><p>If you want more, <a href="/after-dark.html">After Dark</a> is an optional, custom-designed festival experience. It is never required for a festival-weekend stay.</p></div></div></section>
      <section class="split split--dark festival-rhythm"><figure class="editorial-image reveal">${picture(decWellnessSpa, 'Wellness corner with the six-person sauna, hammock lounge, fire pit and outdoor shower at Sunset Club Ranch')}</figure><div class="intro__copy reveal"><p class="status-badge">Available now</p><p class="eyebrow eyebrow--light">Recovery, your way</p><h2>Festival energy.<br />A real reset.</h2><p class="lead">Start slowly. Come home to water, a hot sauna, a hammock under the trees, open sky, and space that belongs only to your group.</p><p class="fine-print fine-print--light">The sauna, hammock lounge, outdoor shower and fire pit are available now. The cold plunge and expanded wellness courtyard are planned additions and are not yet guest amenities.</p></div></section>
      ${planningAnswers('Festival-weekend planning', 'The details begin with your dates.', [
        ['How do festival weekends work?', 'Festival Weekends are private stays at the Ranch during Coachella and Stagecoach. Select Check availability to see lodging dates, then continue to Anneta Group’s checkout to review the guest count, price, and stay rules. Use Customize your stay for questions or optional arrangements.'],
        ['Are tickets, transportation, or a package included?', 'No. Festival tickets, transportation, venue access, partners, special services, and After Dark programming are not included with a regular festival-weekend stay. Any optional arrangements are discussed individually and confirmed in writing.'],
        ['Can we add After Dark?', 'Yes. After Dark is an optional, custom-designed festival experience for guests who want us to build a more end-to-end program around their weekend. Tell us which weekend interests you and what would make the stay exceptional.'],
      ])}
      ${inquirySection('Festival Weekends 2027')}
    </main>`
}

function directBookingPage() {
  return `
    <main id="main">
      ${pageHero({image: decAerialDusk, alt:'Aerial view of the five-acre Sunset Club Ranch estate at dusk', eyebrow:'Direct booking · private estate stay', title:'The whole estate.<br /><em>Your desert weekend.</em>', copy:'Choose your dates and continue to Anneta Group’s booking checkout for a private stay at Sunset Club Ranch in Indio.', cta:'Check availability', ctaHref:'#availability', secondary:'Explore the estate', secondaryHref:'#direct-stay', badge:'Five private acres · three homes · nine bedrooms', variant:'festival', motion:'<canvas class="page-natural-motion" data-natural-motion="pool-water" aria-hidden="true"></canvas>', effect:'<div class="festival-sunburst" aria-hidden="true"><span></span><i></i></div>'})}
      ${bookingSection()}
      <section class="booking-chooser" id="direct-stay">
        <div class="booking-chooser__intro reveal"><p class="eyebrow">A direct stay</p><h2>Simple to begin.<br />Personal from there.</h2><p>Check your dates in the calendar, review the booking details with Anneta Group, and contact the team if your stay needs something extra.</p></div>
        <div class="booking-chooser__paths">
          <article class="booking-choice reveal"><span>01</span><div><p>Choose your dates</p><h3>Find your window</h3><small>Arrival · Departure · Calendar availability</small></div></article>
          <article class="booking-choice reveal"><span>02</span><div><p>Review your stay</p><h3>See the details</h3><small>Guest count · Price · Booking policies</small></div></article>
          <article class="booking-choice reveal"><span>03</span><div><p>Complete checkout</p><h3>Book with Anneta</h3><small>Booking confirmation · Guest support</small></div></article>
        </div>
      </section>
      <section class="intro split" id="story">
        <div class="intro__copy reveal"><p class="eyebrow">Why the Ranch</p><h2>Space for the group.<br />Room for the moment.</h2><p class="lead">Sunset Club Ranch brings three homes together across five private acres in Indio. Pool and spa time, the 158-inch outdoor media wall, pickleball and sand volleyball, open-air cooking, fire pits, and the installed six-person sauna create a complete private-estate stay without spreading your group across separate addresses.</p><a class="text-link" href="/stay.html">Explore the stay <span aria-hidden="true">→</span></a></div>
        <figure class="editorial-image editorial-image--portrait reveal">${picture(decAerialProperty, 'Aerial view of the Sunset Club Ranch estate with the pool, courts and great lawn')}<figcaption>Private estate stay · Indio, California</figcaption></figure>
      </section>
      ${planningAnswers('Direct stay questions', 'Everything starts with an honest availability check.', [
        ['How do I book dates directly?', 'Choose your check-in and check-out dates in the calendar above, then select Book now to continue to Anneta Group’s booking checkout. Review the guest count, final price, and policies there. Selecting dates alone is not a confirmed reservation.'],
        ['Is the entire property private?', 'Sunset Club Ranch is a private five-acre estate with three homes and nine bedrooms. Share your group details so we can discuss the right use of the property for your stay.'],
        ['Can we stay for Coachella or Stagecoach?', 'Check your preferred festival dates in the booking calendar, or contact the team if you need help with a custom stay. Explore Festival Weekends or After Dark for planning ideas. Tickets, transportation, and programming are not included unless individually confirmed.'],
        ['What about a wedding, celebration, or retreat?', 'You can check lodging dates here for wedding weekends, birthdays, anniversaries, and retreats. Before booking for an event, share the date, expected attendance, and plans on the dedicated event or retreat page. Open lodging dates do not confirm event approval, event pricing, or planning requirements.'],
      ])}
      <section class="split split--dark"><figure class="editorial-image reveal">${picture(decOutdoorKitchen, 'Open-air outdoor kitchen with grills and pizza oven at Sunset Club Ranch')}</figure><div class="intro__copy reveal"><p class="eyebrow eyebrow--light">Made for more than sleeping</p><h2>The stay is<br />the destination.</h2><p class="lead">Whether it’s a family escape, a friends’ weekend, a team reset, or a festival return, a private estate gives every part of the group room to settle in and come together.</p><div class="hero-actions"><a class="button" href="/festival-weekends.html">Explore festival stays</a><a class="text-link text-link--light" href="/weddings.html">Plan a celebration <span aria-hidden="true">→</span></a></div></div></section>
      ${inquirySection('Private stay')}
    </main>`
}

function afterDarkPage() {
  return `
    <main id="main" class="night-page">
      <div class="after-dark-fireworks" data-after-dark-fireworks aria-hidden="true"><video muted playsinline preload="auto" data-after-dark-fireworks-video><source src="/media/video/after-dark-fireworks-display.mp4" type="video/mp4" /></video></div>
      ${pageHero({image: decMovieNight, alt:'Outdoor movie night by the pool at Sunset Club Ranch', eyebrow:'A custom festival-week experience', title:'After Dark<br /><em>made for your group.</em>', copy:'A private desert weekend shaped around your group: pool days, the 158-inch outdoor screen, recovery time, and the kind of return from the grounds that feels like part of the plan.', cta:'Build your weekend', secondary:'See the experience', badge:'Coachella weekends · Stagecoach · tailored by inquiry', variant:'night'})}
      <section class="festival-calendar" aria-label="Suggested 2027 Coachella and Stagecoach stay windows" data-firework-scene="festival-calendar">
        <div class="festival-calendar__inner">
          <div class="festival-calendar__heading reveal"><p class="eyebrow eyebrow--light">The 2027 spring run</p><h2>Three long stays.<br /><em>One exceptional reset.</em></h2><p>Don’t rush home after the final set. Build in the pool day, the long brunch, and the extra night that turns a festival weekend into a real desert escape.</p></div>
          <div class="festival-calendar__grid">
            <article class="festival-calendar__weekend reveal"><p>Suggested stay · April 9–12</p><h3>Coachella<br />Weekend One</h3><span>Art-forward desert energy</span><small>Stay through Monday for a private poolside reset, room for every friend, and an easy return under the palms.</small></article>
            <article class="festival-calendar__weekend reveal"><p>Suggested stay · April 16–20</p><h3>Coachella<br />Weekend Two</h3><span>Sound, style, and starlight</span><small>Keep the estate a little longer: slow mornings, the outdoor screen, and a full reset before everyone heads home.</small></article>
            <article class="festival-calendar__weekend reveal"><p>Suggested stay · April 23–27</p><h3>Stagecoach</h3><span>Country afterglow</span><small>Extend the ranch return with boots-off sunset, long-table meals, quiet mornings, and plenty of desert sky.</small></article>
          </div>
          <p class="festival-calendar__note reveal">These are recommended Sunset Club Ranch stay windows, not festival dates. Sunset Club Ranch is an independent private property; tickets, transportation, venue access, programming, and special services are not included or guaranteed. Every stay is discussed and confirmed individually.</p>
        </div>
      </section>
      <section class="section-pad night-intro" id="story" data-firework-scene="arrival">${editorialHeader('The idea', 'When the festival comes home.', 'After Dark is a tailored way to do the desert: a private estate, an unhurried return after the grounds, and a team ready to discuss what would make the weekend exceptional for your group.')}
        <div class="pillars">
          ${[
            ['01','The estate','A private five-acre compound with three distinct homes and room to reset between festival days.'],
            ['02','The custom rhythm','Coachella Weekend One, Weekend Two, and Stagecoach stays begin with your dates, group, and what matters most to the weekend.'],
            ['03','The plan','Pool time, recovery, private meals, and any date-specific requests are discussed individually—never assumed or promised online.'],
            ['04','The recovery','Poolside mornings, shared meals, and enough quiet to do it all again.'],
          ].map(([n,t,c])=>`<article class="pillar reveal"><span>${n}</span><h3>${t}</h3><p>${c}</p></article>`).join('')}
        </div>
        <div class="disclosure disclosure--dark reveal"><strong>Every weekend is date-specific.</strong><p>Program details, access, partners, inclusions, pricing, and availability are confirmed only through an individual inquiry. Joining the inquiry list does not guarantee a reservation or any specific service.</p></div>
      </section>
      <section class="full-bleed-statement full-bleed-statement--night" data-firework-scene="basecamp">${picture(decBocceNight, 'Bocce court and palapa bar under string lights at night at Sunset Club Ranch')}<div><p class="eyebrow eyebrow--light">Coachella · Stagecoach · 2027</p><h2>A very different<br />festival basecamp.</h2></div></section>
      ${inquirySection('After Dark 2027')}
    </main>`
}

function visionPage() {
  const concepts = [
    ['/media/vision-2027/exterior.webp','Proposed barn exterior concept'],
    ['/media/vision-2027/great-room.webp','Proposed barn great room concept'],
    ['/media/vision-2027/fitness-arcade.webp','Proposed barn fitness and arcade concept'],
    ['/media/vision-2027/bedroom.webp','Proposed barn bedroom concept'],
  ]
  return `
    <main id="main">
      ${pageHero({image:installedSauna, alt:'Wellness corner with the six-person sauna, hammock lounge, fire pit and outdoor shower at Sunset Club Ranch', eyebrow:'Wellness, now', title:'A reset has<br /><em>already arrived.</em>', copy:'The six-person sauna, hammock lounge, fire pit and outdoor shower are installed and available today. The wider wellness courtyard evolves next—with every future element clearly labeled as it takes shape.', cta:'Ask about a stay', secondary:'See what is planned', badge:'Sauna & hammock lounge · available now', variant:'future', effect:'<div class="vision-sauna-steam page-impact" aria-hidden="true"><span></span><i></i><b></b></div>'})}
      <section class="vision-principles section-pad" id="story">
        ${editorialHeader('Vision 2027', 'Show the future. Label it honestly.', 'The current wellness corner is real and ready to use. The visualizations below express future design intent—not current amenities. Timelines, scope, finishes, and availability may change as planning and construction progress.')}
        <div class="vision-timeline"><article class="reveal"><span>Available now</span><h3>Sauna &amp; hammock lounge</h3><p>The six-person sauna, hammock lounge, fire pit and outdoor shower are installed on the estate today, alongside the pool, spa, outdoor living, lawns, games, and a growing art collection.</p></article><article class="reveal"><span>Wellness plans</span><h3>Courtyard expansion</h3><p>A cold plunge, planted courtyard, shade and related wellness infrastructure are still under development and are not yet guest amenities.</p></article><article class="reveal"><span>Planned 2027</span><h3>The Barn</h3><p>A reimagining of the existing approximately 2,500-square-foot structure, with an early plan that may include added bedrooms, bathrooms, flexible gathering space, fitness, and play.</p></article></div>
      </section>
      <section class="underway-section" id="sauna-now"><div class="underway-section__copy reveal"><p class="concept-badge">Available now</p><p class="eyebrow eyebrow--light">The wellness reset</p><h2>Heat. Stillness.<br />Desert air.</h2><p>The real sauna and hammock lounge bring a quieter counterpoint to pool days, outdoor games, and long evenings with the group, with a fire pit for cool desert nights and an outdoor shower beside them.</p><p class="fine-print fine-print--light">Current December 2026 photograph of the wellness corner at Sunset Club Ranch.</p></div><div class="underway-section__media underway-section__media--single reveal"><figure>${picture(installedSauna, 'Wellness corner with the six-person sauna, hammock lounge, fire pit and outdoor shower at Sunset Club Ranch')}<figcaption>Sauna, hammock lounge, fire pit &amp; outdoor shower · current photograph</figcaption></figure></div></section>
      <section class="future-medspa-direction"><div class="future-medspa-direction__copy reveal"><p class="concept-badge concept-badge--light">Design direction · target 2027</p><p class="eyebrow eyebrow--light">The Med Spa courtyard</p><h2>The wellness corner,<br /><em>with its next chapter.</em></h2><p>The sauna, hammock lounge, fire pit and outdoor shower are already installed. This is the future courtyard direction around them: a cold plunge, shaded recovery space, planted desert garden, and room to linger after the heat.</p><p class="fine-print fine-print--light">Concept visualization for future planning only. The cold plunge, expanded shade structure, landscaping, and recovery furnishings shown are not current guest amenities and may change before completion.</p></div><figure class="future-medspa-direction__image reveal">${picture('/media/vision-2027/med-spa-courtyard-direction.webp', 'Concept visualization of a future Sunset Club Ranch Med Spa courtyard with the installed sauna, cold plunge, hammocks, shower, and shaded recovery space')}<figcaption>Med Spa courtyard · future design direction</figcaption></figure></section>
      <section class="concept-film">
        <div class="concept-film__copy reveal"><p class="eyebrow eyebrow--light">The wellness courtyard</p><h2>What comes<br />next.</h2><p>Start with the real installed sauna and hammock lounge, then see the direction taking shape around them: a planted outdoor retreat with a proposed cold plunge and related wellness features.</p></div>
        <div class="concept-film__media reveal"><video controls playsinline preload="metadata" poster="${installedSauna}" aria-label="Eight-second visual transition from the installed Sunset Club Ranch sauna to the future Med Spa courtyard direction"><source src="/media/video/wellness-sauna-to-courtyard-2027.mp4" type="video/mp4" /></video><p>The film begins with the current, installed sauna and ends in a conceptual visualization of its future setting. The cold plunge, expanded shade, planted courtyard, and related infrastructure shown after the transition are future plans—not current guest amenities.</p></div>
      </section>
      <section class="section-pad">
        ${editorialHeader('The Barn', 'A flagship gathering space in the making.', 'The existing barn is the starting point. The design is under development, with a planned expansion focused on flexible gathering, overnight comfort, fitness, and play.')}
        <div class="concept-grid">${concepts.map(([src,alt],i)=>`<figure class="concept-card reveal"><div class="concept-badge">Concept rendering</div>${picture(src,alt)}<figcaption>${['Exterior arrival study','Flexible gathering room','Fitness and games study','Additional bedroom study'][i]}</figcaption></figure>`).join('')}</div>
      </section>
      <section class="concept-disclosure"><div><p class="eyebrow">Planning note</p><h2>Nothing here is pretending to be finished.</h2></div><p>The six-person sauna, hammock lounge, fire pit, outdoor shower and restroom are installed and available now. The cold plunge, expanded courtyard, barn scope, timelines, and availability remain future plans and may change. Visualizations on this page are not photographs of future completed amenities.</p></section>
      ${inquirySection('Vision 2027 updates')}
    </main>`
}

function homeMascotWelcome() {
  return `<aside class="home-welcome" data-home-welcome aria-hidden="true">
    <div class="home-welcome__mascot home-welcome__mascot--lulu">
      <span class="home-welcome__glow home-welcome__glow--lulu"></span>
      <img src="/media/mascots/lulu-3d.webp" alt="" decoding="async" />
      <span class="home-welcome__hi home-welcome__hi--lulu">Hi</span>
      <span class="home-welcome__intro home-welcome__intro--lulu"><small>Meet your host</small><strong>Hi, I’m Lulu.</strong><em>Your golden-hour host</em></span>
    </div>
    <div class="home-welcome__mascot home-welcome__mascot--scout">
      <span class="home-welcome__glow home-welcome__glow--scout"></span>
      <img src="/media/mascots/scout-3d.webp" alt="" decoding="async" />
      <span class="home-welcome__hi home-welcome__hi--scout">Hi</span>
      <span class="home-welcome__intro home-welcome__intro--scout"><small>Meet your host</small><strong>And I’m Scout.</strong><em>Your starlight host</em></span>
    </div>
  </aside>`
}

function mascotLayer(pageName) {
  // The refreshed homepage gives the crew its own interactive section.
  // A fixed legacy greeting would cover the headline and experience controls.
  if (pageName === 'home') return ''
  const hostsByPage = {
    stay: [['lulu', 'Lulu', 'Stay host', 'For fireside movies on the 90-inch TV, long-table meals, and the comfortable final chapter of the day.', 'lulu-stay-lounge']],
    weddings: [['scout', 'Scout', 'Black-tie host', 'For the toast, the glow, and the part of the night nobody wants to end.', 'scout-tuxedo']],
    corporate: [['lulu', 'Lulu', 'Retreat host', 'For clear thinking, bright ideas, and the best kind of team reset.', 'lulu-business-suit']],
    direct: [['lulu', 'Lulu', 'Golden-hour host', 'For a beautiful arrival, a poolside afternoon, and the private estate stay your group has been looking for.', 'lulu']],
    festival: [['lulu', 'Lulu', 'Festival host', 'For the glow before the gates and every poolside reset.', 'lulu-festival'], ['scout', 'Scout', 'Festival host', 'For the after-hours chapter of festival weekend.', 'scout-festival']],
    'after-dark': [['lulu', 'Lulu', 'Festival host', 'For the glow before the gates and the best return after dark.', 'lulu-festival']],
    vision: [['lulu', 'Lulu', 'Recovery host', 'For the slower exhale, the sauna glow, and a truly unhurried reset.', 'lulu-spa-recovery'], ['scout', 'Scout', 'Wellness host', 'For the calm-down ritual, the warm wrap, and the recovery chapter of the stay.', 'scout-spa-recovery']],
  }
  const hosts = hostsByPage[pageName] || hostsByPage.home
  return `<aside class="mascot-layer" aria-label="Sunset Club Ranch hosts">
    ${hosts.map(([key, name, role, copy, asset = key]) => `
      <button class="mascot-dock mascot-dock--${key}" type="button" data-mascot-dock aria-expanded="false" aria-controls="mascot-note-${key}-${pageName}" aria-label="Meet ${name}, your ${role}">
        <span class="mascot-dock__glow" aria-hidden="true"></span>
        <img class="mascot-dock__image" src="/media/mascots/${asset}-3d.webp" alt="" aria-hidden="true" loading="eager" decoding="async" />
        <span class="mascot-dock__note" id="mascot-note-${key}-${pageName}" role="tooltip"><small>Meet your host</small><strong>${name}</strong><em>${role}</em><span>${copy}</span></span>
      </button>`).join('')}
  </aside>`
}

const renderers = {
  home: homePage,
  stay: stayPage,
  weddings: weddingsPage,
  corporate: corporatePage,
  direct: directBookingPage,
  festival: festivalPage,
  'after-dark': afterDarkPage,
  vision: visionPage,
}

const page = document.body.dataset.page || 'home'
document.body.classList.add('brand-refresh')
const app = document.querySelector('#app')
app.innerHTML = `${header()}${(renderers[page] || homePage)()}${footer()}${mascotLayer(page)}<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Estate photograph" aria-hidden="true"><button type="button" aria-label="Close image">Close</button><img alt="" /></div>`
initEstateOverview()
initBookingCalendar()
if (page === 'home') initHopsWelcome()
initBrandRefresh()

if (window.location.hash) {
  requestAnimationFrame(() => {
    try { document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView() } catch { /* Ignore invalid hash fragments. */ }
  })
}

const siteHeader = document.querySelector('#site-header')
const menuToggle = document.querySelector('#menu-toggle')
const menuClose = document.querySelector('#menu-close')
const mobileNav = document.querySelector('#mobile-nav')
const mascotDocks = [...document.querySelectorAll('[data-mascot-dock]')]
const homeWelcome = document.querySelector('[data-home-welcome]')
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function initHomeWaterMotion() {
  const canvas = document.querySelector('[data-home-water-motion]')
  const hero = document.querySelector('.home-hero')
  const image = hero?.querySelector('.home-hero__image')
  if (!canvas || !hero || !image || reduceMotion) return

  const ctx = canvas.getContext('2d', { alpha: true })
  const waterRegions = [
    [[1265, 744], [1510, 720], [1795, 724], [1985, 772], [2115, 828], [2000, 896], [1725, 903], [1450, 873], [1260, 808]],
    [[1605, 847], [2020, 829], [2247, 883], [2195, 1045], [2060, 1145], [1850, 1116], [1630, 1005], [1538, 935]],
    [[2035, 777], [2295, 802], [2325, 878], [2208, 930], [2070, 881], [1985, 824]],
  ]
  let viewport = { width: 0, height: 0, dpr: 0 }
  let waterMask = null
  let active = true
  let raf = 0
  let lastFrame = 0

  const sourceReady = () => image.complete && image.naturalWidth > 0
  const mapPath = (points, scale, xOffset, yOffset) => {
    const path = new Path2D()
    points.forEach(([x, y], index) => {
      const px = xOffset + x * scale
      const py = yOffset + y * scale
      if (index === 0) path.moveTo(px, py)
      else path.lineTo(px, py)
    })
    path.closePath()
    return path
  }

  function resize() {
    const { width, height } = hero.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    if (width === viewport.width && height === viewport.height && dpr === viewport.dpr) return
    viewport = { width, height, dpr }
    canvas.width = Math.max(1, Math.round(width * dpr))
    canvas.height = Math.max(1, Math.round(height * dpr))
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    waterMask = null
  }

  function buildWaterMask(scale, xOffset, yOffset) {
    const mask = document.createElement('canvas')
    mask.width = canvas.width
    mask.height = canvas.height
    const maskCtx = mask.getContext('2d', { willReadFrequently: true })
    maskCtx.setTransform(viewport.dpr, 0, 0, viewport.dpr, 0, 0)
    waterRegions.forEach(region => {
      maskCtx.save()
      maskCtx.clip(mapPath(region, scale, xOffset, yOffset))
      maskCtx.drawImage(image, xOffset, yOffset, image.naturalWidth * scale, image.naturalHeight * scale)
      maskCtx.restore()
    })
    try {
      const pixels = maskCtx.getImageData(0, 0, mask.width, mask.height)
      for (let index = 0; index < pixels.data.length; index += 4) {
        const red = pixels.data[index]
        const green = pixels.data[index + 1]
        const blue = pixels.data[index + 2]
        const alpha = pixels.data[index + 3]
        const blueWater = alpha > 0 && blue > 104 && green > 92 && blue > red * 1.07 && green > red * 1.03
        pixels.data[index + 3] = blueWater ? 255 : 0
      }
      maskCtx.putImageData(pixels, 0, 0)
    } catch {
      // If a browser blocks canvas pixel reads, retain the geometry-only mask rather than suppressing the real-water motion.
    }
    waterMask = mask
  }

  function draw(time) {
    if (!active || !sourceReady()) return
    resize()
    const { width, height, dpr } = viewport
    const sourceWidth = image.naturalWidth
    const sourceHeight = image.naturalHeight
    const scale = Math.max(width / sourceWidth, height / sourceHeight)
    const drawWidth = sourceWidth * scale
    const drawHeight = sourceHeight * scale
    const xOffset = (width - drawWidth) / 2
    const yOffset = (height - drawHeight) / 2
    const waveTime = time * .001

    if (!waterMask || waterMask.width !== canvas.width || waterMask.height !== canvas.height) buildWaterMask(scale, xOffset, yOffset)

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    waterRegions.forEach((region, regionIndex) => {
      ctx.save()
      ctx.clip(mapPath(region, scale, xOffset, yOffset))
      ctx.globalAlpha = .78
      const firstY = Math.max(0, Math.floor((Math.min(...region.map(point => point[1])) - 25) / 8) * 8)
      const lastY = Math.min(sourceHeight, Math.ceil((Math.max(...region.map(point => point[1])) + 25) / 8) * 8)
      for (let sourceY = firstY; sourceY < lastY; sourceY += 8) {
        const primaryWave = Math.sin(sourceY * .045 + waveTime * 2.8 + regionIndex) * 3.85
        const fineWave = Math.sin(sourceY * .105 - waveTime * 4.4 + regionIndex * 2) * 1.65
        const offsetX = (primaryWave + fineWave) * scale
        const offsetY = Math.sin(sourceY * .025 + waveTime * 3.2) * 1.15 * scale
        ctx.drawImage(image, 0, sourceY, sourceWidth, 9, xOffset + offsetX, yOffset + sourceY * scale + offsetY, drawWidth, 9 * scale + 1)
      }
      ctx.restore()
    })
    ctx.save()
    ctx.globalCompositeOperation = 'destination-in'
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.drawImage(waterMask, 0, 0)
    ctx.restore()
  }

  function tick(time) {
    if (active && time - lastFrame > 32) {
      lastFrame = time
      draw(time)
    }
    raf = window.requestAnimationFrame(tick)
  }

  const visibility = new IntersectionObserver(entries => {
    active = entries.some(entry => entry.isIntersecting)
  }, { threshold: .02 })
  visibility.observe(hero)
  window.addEventListener('resize', resize, { passive: true })
  image.addEventListener('load', resize, { once: true })
  resize()
  raf = window.requestAnimationFrame(tick)
  window.addEventListener('pagehide', () => {
    visibility.disconnect()
    window.cancelAnimationFrame(raf)
  }, { once: true })
}

initHomeWaterMotion()

function initPageNaturalMotion() {
  const canvas = document.querySelector('[data-natural-motion]')
  const hero = canvas?.closest('.page-hero')
  const image = hero?.querySelector('.page-hero__image')
  const mode = canvas?.dataset.naturalMotion
  if (!canvas || !hero || !image || reduceMotion) return

  const configurations = {
    'pool-water': {
      regions: [
        [[1275, 720], [1560, 684], [1850, 700], [2100, 755], [2315, 820], [2295, 1010], [2100, 1126], [1810, 1096], [1580, 1000], [1390, 892], [1270, 798]],
        [[2040, 776], [2315, 802], [2340, 884], [2220, 940], [2075, 884], [1988, 820]],
      ],
      colorTest: (red, green, blue) => blue > 105 && green > 92 && blue > red * 1.07 && green > red * 1.03,
      opacity: .78,
      xOffset: (y, time, index) => Math.sin(y * .045 + time * 2.8 + index) * 3.85 + Math.sin(y * .105 - time * 4.4 + index * 2) * 1.65,
      yOffset: (y, time) => Math.sin(y * .025 + time * 3.2) * 1.15,
    },
    'wedding-water': {
      regions: [
        [[1010, 472], [1620, 462], [2110, 484], [2399, 530], [2399, 758], [2210, 826], [1780, 842], [1350, 762], [1110, 672]],
      ],
      colorTest: (red, green, blue) => blue > 92 && green > 75 && blue > red * 1.13 && green > red * 1.03,
      opacity: .7,
      xOffset: (y, time) => Math.sin(y * .055 + time * 2.45) * 2.65 + Math.sin(y * .13 - time * 4) * 1.1,
      yOffset: (y, time) => Math.sin(y * .03 + time * 3) * .72,
    },
    fire: {
      regions: [
        [[1385, 614], [2205, 614], [2205, 782], [1385, 782]],
      ],
      colorTest: (red, green, blue) => red > 150 && green > 60 && green < 225 && blue < 140 && red > green * 1.08,
      opacity: .9,
      xOffset: (y, time) => Math.sin(y * .19 + time * 8.8) * 2.1 + Math.sin(y * .067 - time * 5.2) * 1.15,
      yOffset: (y, time) => -Math.abs(Math.sin(y * .13 + time * 7.4)) * 2.15,
    },
  }
  const config = configurations[mode]
  if (!config) return

  const ctx = canvas.getContext('2d', { alpha: true })
  let viewport = { width: 0, height: 0, dpr: 0 }
  let motionMask = null
  let active = true
  let raf = 0
  let lastFrame = 0

  const sourceReady = () => image.complete && image.naturalWidth > 0
  const mapPath = (points, scale, xOffset, yOffset) => {
    const path = new Path2D()
    points.forEach(([x, y], index) => {
      const px = xOffset + x * scale
      const py = yOffset + y * scale
      if (index === 0) path.moveTo(px, py)
      else path.lineTo(px, py)
    })
    path.closePath()
    return path
  }

  function resize() {
    const { width, height } = hero.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    if (width === viewport.width && height === viewport.height && dpr === viewport.dpr) return
    viewport = { width, height, dpr }
    canvas.width = Math.max(1, Math.round(width * dpr))
    canvas.height = Math.max(1, Math.round(height * dpr))
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    motionMask = null
  }

  function buildMask(scale, xOffset, yOffset) {
    const mask = document.createElement('canvas')
    mask.width = canvas.width
    mask.height = canvas.height
    const maskCtx = mask.getContext('2d', { willReadFrequently: true })
    maskCtx.setTransform(viewport.dpr, 0, 0, viewport.dpr, 0, 0)
    config.regions.forEach(region => {
      maskCtx.save()
      maskCtx.clip(mapPath(region, scale, xOffset, yOffset))
      maskCtx.drawImage(image, xOffset, yOffset, image.naturalWidth * scale, image.naturalHeight * scale)
      maskCtx.restore()
    })
    try {
      const pixels = maskCtx.getImageData(0, 0, mask.width, mask.height)
      for (let index = 0; index < pixels.data.length; index += 4) {
        const red = pixels.data[index]
        const green = pixels.data[index + 1]
        const blue = pixels.data[index + 2]
        pixels.data[index + 3] = pixels.data[index + 3] > 0 && config.colorTest(red, green, blue) ? 255 : 0
      }
      maskCtx.putImageData(pixels, 0, 0)
    } catch {
      // Retain the geographically limited mask if browser canvas reads are unavailable.
    }
    motionMask = mask
  }

  function draw(timeMs) {
    if (!active || !sourceReady()) return
    resize()
    const { width, height, dpr } = viewport
    const heroRect = hero.getBoundingClientRect()
    const imageRect = image.getBoundingClientRect()
    const sourceWidth = image.naturalWidth
    const sourceHeight = image.naturalHeight
    const scale = Math.max(imageRect.width / sourceWidth, imageRect.height / sourceHeight)
    const drawWidth = sourceWidth * scale
    const drawHeight = sourceHeight * scale
    const xOffset = imageRect.left - heroRect.left + (imageRect.width - drawWidth) / 2
    const yOffset = imageRect.top - heroRect.top + (imageRect.height - drawHeight) / 2
    const time = timeMs * .001
    if (!motionMask || motionMask.width !== canvas.width || motionMask.height !== canvas.height) buildMask(scale, xOffset, yOffset)

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    config.regions.forEach((region, regionIndex) => {
      ctx.save()
      ctx.clip(mapPath(region, scale, xOffset, yOffset))
      ctx.globalAlpha = config.opacity
      const firstX = Math.max(0, Math.floor((Math.min(...region.map(point => point[0])) - 18) / 7) * 7)
      const lastX = Math.min(sourceWidth, Math.ceil((Math.max(...region.map(point => point[0])) + 18) / 7) * 7)
      const firstY = Math.max(0, Math.floor((Math.min(...region.map(point => point[1])) - 24) / 7) * 7)
      const lastY = Math.min(sourceHeight, Math.ceil((Math.max(...region.map(point => point[1])) + 24) / 7) * 7)
      for (let sourceY = firstY; sourceY < lastY; sourceY += 7) {
        const xMotion = config.xOffset(sourceY, time, regionIndex) * scale
        const yMotion = config.yOffset(sourceY, time, regionIndex) * scale
        ctx.drawImage(image, firstX, sourceY, lastX - firstX, 8, xOffset + firstX * scale + xMotion, yOffset + sourceY * scale + yMotion, (lastX - firstX) * scale, 8 * scale + 1)
      }
      ctx.restore()
    })
    ctx.save()
    ctx.globalCompositeOperation = 'destination-in'
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.drawImage(motionMask, 0, 0)
    ctx.restore()
  }

  function tick(time) {
    if (active && time - lastFrame > 32) {
      lastFrame = time
      draw(time)
    }
    raf = window.requestAnimationFrame(tick)
  }

  const visibility = new IntersectionObserver(entries => {
    active = entries.some(entry => entry.isIntersecting)
  }, { threshold: .02 })
  visibility.observe(hero)
  window.addEventListener('resize', resize, { passive: true })
  image.addEventListener('load', resize, { once: true })
  resize()
  raf = window.requestAnimationFrame(tick)
  window.addEventListener('pagehide', () => {
    visibility.disconnect()
    window.cancelAnimationFrame(raf)
  }, { once: true })
}

initPageNaturalMotion()

if (homeWelcome) {
  const images = [...homeWelcome.querySelectorAll('img')]
  const imageReady = image => image.complete
    ? Promise.resolve()
    : new Promise(resolve => {
      image.addEventListener('load', resolve, { once: true })
      image.addEventListener('error', resolve, { once: true })
    })
  Promise.all(images.map(imageReady)).then(() => {
    if (reduceMotion) homeWelcome.classList.add('is-ready')
    else window.setTimeout(() => homeWelcome.classList.add('is-ready'), 350)
  })
}

function closeMascotDocks(except = null) {
  mascotDocks.forEach(dock => {
    if (dock === except) return
    dock.classList.remove('is-open')
    dock.setAttribute('aria-expanded', 'false')
  })
}

mascotDocks.forEach(dock => dock.addEventListener('click', event => {
  const open = !dock.classList.contains('is-open')
  closeMascotDocks(open ? dock : null)
  dock.classList.toggle('is-open', open)
  dock.setAttribute('aria-expanded', String(open))
  event.stopPropagation()
}))
document.addEventListener('click', () => closeMascotDocks())

function setMenu(open) {
  mobileNav.classList.toggle('is-open', open)
  mobileNav.setAttribute('aria-hidden', String(!open))
  menuToggle.setAttribute('aria-expanded', String(open))
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  document.body.classList.toggle('menu-open', open)
  if (open) menuClose.focus()
  else menuToggle.focus()
}
menuToggle.addEventListener('click', () => setMenu(true))
menuClose.addEventListener('click', () => setMenu(false))
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)))

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) setMenu(false)
  if (event.key === 'Escape') closeMascotDocks()
})

window.addEventListener('scroll', () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 30), { passive: true })

if (reduceMotion) {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'))
} else {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' })
	document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => observer.observe(el))
}

function initAfterDarkFireworks() {
  const layer = document.querySelector('[data-after-dark-fireworks]')
  const video = document.querySelector('[data-after-dark-fireworks-video]')
  if (!layer || !video || reduceMotion) return

  let isPlaying = false
  function playDisplay() {
    if (isPlaying) return
    isPlaying = true
    layer.classList.add('is-playing')
    video.currentTime = 0
    const playback = video.play()
    if (playback) playback.catch(() => {
      isPlaying = false
      layer.classList.remove('is-playing')
    })
  }

  video.addEventListener('ended', () => {
    isPlaying = false
    layer.classList.remove('is-playing')
  })
  video.addEventListener('error', () => {
    isPlaying = false
    layer.classList.remove('is-playing')
  })
  if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
    window.setTimeout(playDisplay, 380)
  } else {
    video.addEventListener('canplay', () => window.setTimeout(playDisplay, 380), { once: true })
  }

  const sceneObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.dataset.fireworkPlayed) return
      entry.target.dataset.fireworkPlayed = 'true'
      playDisplay()
    })
  }, { threshold: .38 })
  document.querySelectorAll('[data-firework-scene]').forEach(scene => sceneObserver.observe(scene))
}

initAfterDarkFireworks()

function firstTouchSource() {
  try {
    const previous = sessionStorage.getItem('scr_first_touch')
    if (previous) return previous
  } catch { /* Private browsing may disable session storage. */ }
  const params = new URLSearchParams(window.location.search)
  const campaign = ['utm_source', 'utm_medium', 'utm_campaign']
    .map(key => params.get(key)?.trim().slice(0, 100))
    .filter(Boolean).join(' / ')
  let source = campaign ? `Campaign: ${campaign}` : 'Direct / untagged'
  if (!campaign && document.referrer) {
    try {
      const referringHost = new URL(document.referrer).hostname
      if (referringHost && referringHost !== window.location.hostname) source = `Referral: ${referringHost}`
    } catch { /* Ignore malformed or unavailable referrers. */ }
  }
  try { sessionStorage.setItem('scr_first_touch', source) } catch { /* Optional attribution only. */ }
  return source
}

const leadSource = firstTouchSource()
document.querySelectorAll('[data-inquiry-form]').forEach(form => {
  form.elements.source.value = leadSource
  form.elements.page.value = window.location.pathname
  form.addEventListener('submit', async event => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(form))
    if (data.company_website) return
    const button = form.querySelector('[type=submit]')
    const status = form.querySelector('[data-inquiry-status]')
    if (button.disabled) return
    button.disabled = true
    status.textContent = 'Sending your inquiry…'
    const destination = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`
    const subject = encodeURIComponent(`Sunset Club Ranch inquiry — ${data.occasion || data.interest}`)
    const body = encodeURIComponent([
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Interest: ${data.interest}`,
      `Occasion: ${data.occasion || 'Not specified'}`,
      `Arrival: ${data.arrival || 'Flexible'}`,
      `Departure: ${data.departure || 'Flexible'}`,
      `Guests: ${data.guests || 'Not specified'}`,
      `Source: ${data.source}`,
      `Landing page: ${data.page}`,
      '',
      data.message || 'No additional message.',
    ].join('\n'))
    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 12000)
      let response
      try {
        response = await fetch(destination, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: data.name, email: data.email, phone: data.phone,
            interest: data.interest, occasion: data.occasion,
            arrival: data.arrival, departure: data.departure,
            guests: data.guests, message: data.message,
            source: data.source, page: data.page,
            _url: window.location.origin + window.location.pathname,
            _subject: `Sunset Club Ranch inquiry — ${data.occasion || data.interest}`,
            _honey: '',
          }),
          signal: controller.signal,
        })
      } finally { clearTimeout(timeout) }
      const result = await response.json()
      if (!response.ok || (result.success !== true && result.success !== 'true')) throw new Error('Delivery unconfirmed')
      status.textContent = 'Thank you. Your inquiry was accepted; we will follow up by email.'
      form.reset()
      form.elements.source.value = leadSource
      form.elements.page.value = window.location.pathname
    } catch {
      status.textContent = 'We could not confirm delivery. An email draft is opening; please press Send in your email app. You can also call or email us using the links beside this form.'
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    } finally {
      button.disabled = false
    }
  })
})

const lightbox = document.querySelector('#lightbox')
const lightboxImage = lightbox.querySelector('img')
const lightboxClose = lightbox.querySelector('button')
let previousFocus = null
function closeLightbox() {
  lightbox.classList.remove('is-open')
  lightbox.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('lightbox-open')
  previousFocus?.focus()
}
document.querySelectorAll('[data-lightbox]').forEach(button => button.addEventListener('click', () => {
  previousFocus = button
  lightboxImage.src = button.dataset.lightbox
  lightboxImage.alt = button.querySelector('img')?.alt || 'Sunset Club Ranch photograph'
  lightbox.classList.add('is-open')
  lightbox.setAttribute('aria-hidden', 'false')
  document.body.classList.add('lightbox-open')
  lightboxClose.focus()
}))
lightboxClose.addEventListener('click', closeLightbox)
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox() })
document.addEventListener('keydown', event => { if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox() })
