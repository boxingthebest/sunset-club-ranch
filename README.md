# Sunset Club Ranch Website

A custom multi-page Vite site for Sunset Club Ranch, a private five-acre estate in Indio, California.

## Routes

| Route | Purpose |
|---|---|
| `/` | Focused estate/photo homepage and direct-booking entry |
| `/stay.html` | Homes, current amenities, gallery, and recent additions |
| `/book-direct.html#availability` | Hostaway lodging calendar and Anneta Group checkout |
| `/weddings.html` | Weddings, birthdays, and celebration inquiries |
| `/corporate.html` | Corporate retreat inquiries |
| `/after-dark.html` | Clearly disclosed After Dark 2027 program concept |
| `/vision-2027.html` | Clearly disclosed barn, wellness, and landscape concepts |

## Local development

```bash
nvm use
pnpm install
pnpm dev
```

Create a production build with:

```bash
pnpm build
```

## Media

Published, optimized website media lives in `public/media/`:

- `december-2026/` contains the Anneta Group December 2026 estate photography used across the public pages (see the December 2026 section below). Only referenced photos are published.
- `og/` contains the 1200×630 social-share cards (one per public page), taken from the December 2026 set.
- `estate-overview/sunset-club-ranch-aerial-view-20261222.{webp,jpg}` is the owner-labeled drone photograph behind the estate overview and zoom viewer (December 2026).
- `event-concepts/` contains AI-assisted styling studies grounded in authentic property photographs and disclosed as concepts in the interface. The weddings gallery mixes December 2026 estate photographs (labeled “December 2026 photograph”) with styling concepts (labeled as concepts).
- `vision-2027/` contains future concept renderings for the barn and Med Spa courtyard direction.
- `video/` contains current-property footage, including `hero-day-to-night-20261222.mp4` (a silent day-to-night edit of December 2026 photographs), and clearly labeled future-direction video such as `wellness-sauna-to-courtyard-2027.mp4`.
- `guest-guide/current-listing/` holds the QR guest-guide photographs, refreshed in December 2026 with the same filenames and aspect ratios.

Original high-resolution supplied files are intentionally kept outside version control in `incoming-media/`. Run `scripts/process-media.sh` on the persistent development computer to rebuild web derivatives from those sources. Historical property photographs are intentionally excluded; active pages use only newly supplied current-property media or clearly labeled concepts.

Run `scripts/process-october-photos.sh` after adding the supplied originals to ignored `incoming-media/october-2026/`. Four patio, outdoor-kitchen, and pizza-oven views in the original delivery still show a superseded stone finish; the script deliberately **does not publish them**. The authentic `living-room-hardwood-original.png` remains private because its couch is outdated; the website instead shows a visibly labeled sofa-and-throws styling visualization that retains the real floor, rug, table, and art. Its two warm checked throws and third gray checked throw follow the owner's other fireplace-view styling reference, rather than an invented textile set. The six-person sauna is a current estate amenity; the illustrative sauna image remains a design study for the future cold-plunge, shower, and courtyard context and must not be shown as documentary photography of the installed sauna.

Run `scripts/process-event-concepts-2026.sh` after adding or replacing a reviewed concept source in ignored `incoming-media/event-concepts-2026/`. The current reviewed set covers wedding dinners, poolside cocktails, adult birthday weekends, anniversary dinners, and multigenerational recreation. The recreation concept is grounded in the owner-confirmed pickleball and sand-volleyball area, with the adjacent basketball hoop; no pool or water feature may be introduced in that scene. Do not publish a concept unless the page preserves a clear event-styling disclosure and the asset remains grounded in an authentic Sunset Club Ranch setting.

## Content integrity

Current-property photography, visualizations of completed work, event-styling concepts, and future concepts must remain visibly distinct. Completed-work visualizations must say that the feature exists today and that fresh photography is pending. Event concepts must state that they are inspirational and do not promise included decor, furniture, staffing, or services. Any planned feature, visualization, or timeline must be labeled as conceptual, under development, and not currently available until the property team confirms completion. Do not introduce stock photographs or images from another property.

The definitive interior material reference is the current linear-fireplace photograph with soft light-wood flooring. Any published interior image with a visible floor must match that renovation; otherwise crop the floor out or retire the image. Each primary landing page uses a distinct hero image and layout rather than reusing one generic treatment.

## Inquiry handling

The owner-confirmed inquiry recipient is `dapenza444@gmail.com`. The production form submits to FormSubmit's AJAX endpoint and shows a success message **only if that service confirms acceptance**. On a network error, rejection, or timeout, it preserves entered details and opens an email draft; the visitor must press Send in their email application. Direct phone and email links remain visible. FormSubmit was activated and a synthetic inquiry from the live site reached the recipient on October 5, 2026; this is a point-in-time delivery check, not an uptime guarantee. Guest details pass through FormSubmit; its privacy policy is linked at submission.

The form carries a first-touch source (UTM source / medium / campaign, referring domain, or direct) across same-tab page visits using session storage. Its message includes the source and landing-page path so campaigns can be compared without a tracking pixel. For example, share `/weddings.html?utm_source=instagram&utm_medium=social&utm_campaign=fall-weddings` or `/stay.html?utm_source=anetta&utm_medium=referral&utm_campaign=direct-stays`. Do not record guest details in campaign parameters.

`public/sitemap.xml` lists the canonical pages and `public/robots.txt` advertises it. Submit the sitemap to Google Search Console once the property owner has verified ownership. A plain HTTP client may encounter a Vercel Security Checkpoint; check the verified Googlebot experience in Search Console before changing firewall rules or claiming Google cannot crawl the site.

## Hostaway direct-booking availability

The primary **Check availability** action in the header, mobile navigation, mobile sticky control, and stay/event/festival opening content routes to `/book-direct.html#availability`. Weddings, birthdays, anniversaries, and retreats retain a separate planning inquiry. The calendar shows **lodging availability only**; an open lodging date does not approve an event, its attendance, or its pricing. On phones the calendar appears first in the availability section, and the floating availability control hides while the calendar is visible so it cannot cover date or checkout controls.

`src/booking.js` loads the official Hostaway widget script from `https://d2q3n06xhbi0am.cloudfront.net/calendar.js`, using `baseUrl: https://booking.annetagroup.com/` and Sunset Club Ranch `listingId: 603473`. The widget uses two months on desktop and one on mobile, and transfers selected dates to Anneta Group's checkout in the same tab. No dates are maintained separately in this repository. The direct-listing fallback `https://booking.annetagroup.com/listings/603473` remains visible if the widget or its network requests fail. Script errors/timeouts show a helpful fallback message; Hostaway controls its own calendar-data error UI.

Booking questions and guest services use Anneta Group's phone **+1 (442) 307-4264** and email **annetagroup@gmail.com**. Event/custom inquiry forms still submit to the owner's already-activated `dapenza444@gmail.com` FormSubmit endpoint, preserving existing delivery and campaign attribution. Do not switch that endpoint without confirmation and activation.

The manager must verify Hostaway's channel synchronization, blocked dates, rates, minimum stays, checkout/payment settings, and cancellation rules. Website integration cannot independently validate Airbnb/Booking.com channel synchronization. During the November 21, 2026 read-only preview test, Hostaway returned listing/calendar data successfully; a blocked date was ignored, available dates selected and cleared, and the checkout received the correct listing and dates. No reservation, inquiry, guest information, or payment was submitted.

## November 2026 creator-led brand refresh

`src/home-refresh.js` composes the new photo-led editorial homepage. `src/brand-refresh.css` carries the terracotta signature, cream/charcoal foundation, bold DM Sans and italic Playfair typography, pill-shaped actions, responsive layouts, and reduced-motion support across the existing public pages. `src/brand-refresh.js` adds keyboard-accessible Pool days / Play time / Slow down / Ranch nights tabs, dropdown dismissal, and dialog focus handling.

The homepage includes authentic property footage, current-estate photography, the existing interactive estate overview, and the approved eight-second Stirrup/Lulu/Scout welcome prominently within the opening hero on desktop, tablet and mobile. The old fixed home greeting is no longer rendered because it obstructed the mobile headline and experience controls. QR guest-guide behavior and personalized welcome data are unchanged.

Primary navigation groups Corporate Retreats, Festival Weekends, After Dark, Spa Sanctuary / Vision 2027, and the crew under Experiences; existing routes remain accessible. Event-page opening actions lead with the event inquiry and retain lodging-date checks. Hostaway listing 603473, calendar logic, Anneta Group checkout, contact ownership, FormSubmit, campaign attribution, and current-versus-planned disclosures are preserved. Instagram links are website pathways, not an embedded live feed; no Instagram profile or posts were changed.

Release checks: production build and JavaScript syntax; 1440px desktop, 890px tablet, and 390px mobile; experience switching and arrow-key controls; mobile menu and photo lightbox; all public main-page routes; homepage media loading; crew replay/pause; and calendar rendering with visible checkout and fallback links. No booking, payment, or inquiry was submitted.

## Private-resort cinematic opening — November 23, 2026

The full-bleed homepage pairs “Your people. Your private resort.” editorial typography with genuine ranch photography. A compact cream welcome card puts Stirrup, Lulu and Scout in the first screen, with the existing eight-second silent animation, replay, pause and contained confetti. No duplicate character-video IDs or fixed overlays were added. QR guest-guide assets and personalized greetings are unchanged.

The hero’s earlier silent day-to-night photo film (four actual ranch photographs, no audio) has since been retired from the homepage; Photo 01 is now a still hero with the flagship promotional film (see below). Its portable CDN URL is kept for reuse: `https://files.manuscdn.com/user_upload_by_module/session_file/106775517/RsBtbTlFCAWjcavE.mp4` (1280×720, H.264, 24fps, approximately 12.7 seconds, 1.36MB, no audio).

The “Check availability” and celebration inquiry remain separate first-screen actions. Existing Hostaway calendar and checkout source, FormSubmit, contacts, attribution, original media URLs and current/planned amenity disclosures are preserved. Resort reference sites informed image scale and editorial/booking hierarchy only; no reference-property images or service claims are used.

## Owner-filmed silent excerpts — November 23, 2026

The homepage’s “Room to roam. Space to reset.” section now presents two full-frame portrait edits from owner-supplied phone footage, with gentle joins: grounds/lawn/palms (approximately 5.2 seconds) and sauna interior/controls (approximately 6.8 seconds). Encoded as 540×960 square-pixel H.264 at 24fps, with faststart and **no audio stream**, not merely a muted soundtrack. The combined video payload is approximately 1.74MB, loaded only when clips enter view. Each has play/pause, keyboard support, offscreen/background pause, reduced-motion/data-saving autoplay suppression and an actual-frame still fallback. `src/property-snippets.js` controls these cards separately from the unchanged hero/crew.

Grounds: `https://files.manuscdn.com/user_upload_by_module/session_file/106775517/zVaduTFbiZAadCau.mp4`; poster `https://files.manuscdn.com/user_upload_by_module/session_file/106775517/YraATjVDujGlgSyc.webp`. Sauna: `https://files.manuscdn.com/user_upload_by_module/session_file/106775517/lCVGDSYgPRvmsYPN.mp4`; poster `https://files.manuscdn.com/user_upload_by_module/session_file/106775517/hYamglTZvkieaiaE.webp`. Sources: `20261121_091651.mp4` at 0–2.2s and 7–10.2s; `20261121_095826.mp4` at 84–87s and 93–97s. The supplied originals were not altered. Shaky/instructional/unfinished footage and the branded teaser’s future-amenity concepts were intentionally not used as documentary clips. Current/planned amenity labels, the top-of-page trio, QR welcome, all routes and booking/inquiry integrations are unchanged.

## Focused homepage after resort audit — November 23, 2026

The homepage now follows opening → homes/photos → experiences → compact estate overview → stay/celebration/festival paths → availability and questions. The cinematic hero and first-screen Stirrup/Lulu/Scout welcome are retained. The hero’s secondary action now jumps directly to the early homes section; `View photos` and explicit Photos navigation lead to `/stay.html#photos`, an anchored, working photo gallery. Early estate facts show three homes, nine bedrooms, six bathrooms, and five private acres. The Main House, Guest House 1, and Guest House 2 labels show the confirmed bedroom/bathroom split.

The two silent portrait clips are integrated into the experience section without a separate large introductory section. The standalone After Dark and Spa Sanctuary panels are consolidated into the corresponding experience tabs and their existing detail-page links. Current/planned disclosures remain visible. `src/home-focused.css` scopes the new layout to the focused homepage except the photo anchor’s scroll offset; existing page-brand and motion styles remain intact.

`estateOverview({ compact: true })` is used on the homepage, retaining an uncropped expandable map, illustrative/planned disclosures, and current-versus-in-development labels while removing repeated house descriptions. The default full overview, three-house details, and interactive viewer are available on `/stay.html#explore-estate`. Default guest-guide mode, QR personalization, viewer zoom/keyboard controls, and lazy full-resolution loading are unchanged. Main House is used consistently in the component instead of The Ranch House.

The full homepage inquiry form is replaced with explicit links to `/stay.html#inquire` and `/weddings.html#inquire`; the homepage `#inquire` anchor still lands at this questions area. FormSubmit, recipient ownership, attribution, and all detail-page inquiry forms remain unchanged. Instagram remains accessible in the footer. Fixed desktop and mobile availability controls, Hostaway listing 603473, Anneta checkout, date handling, and event approval boundaries are preserved. No new media or stock-property imagery was introduced.

Same-viewport hydrated preview measurements: 6,612px at 1440×900 and 7,429px at 390×844, approximately 36% shorter than the live audit baseline of 10,367px and 11,643px. The homes now begin at roughly 964px desktop and 857px mobile instead of 3,605px and 3,991px. Responsive checks also covered 890px and 320px, persistent availability hit targets, photo lightboxes and gallery anchors, full Stay/event inquiry destinations, media controls/fallbacks, and native estate-viewer keyboard/zoom behavior. No booking, payment, or inquiry was submitted.

The unchanged original full-resolution estate illustration is hosted at `https://files.manuscdn.com/user_upload_by_module/session_file/106775517/XGSKPHRbsbYiloVy.jpg` for reliable deferred viewer delivery. It was verified to decode and zoom on desktop and mobile; its illustrative/planned disclosures remain visible. The small original map preview is unchanged.

## Hops and the redesigned sunset bar — December 9, 2026

The earlier crew descriptions above are historical. The former horse character and its prior bar artwork are retired from the publicly served site. `src/hops-welcome.js` and the shared `src/crew-scene.js` replace that welcome on both the homepage and QR guest guide with Hops the desert jackrabbit, Lulu the Roadrunner and Scout the Owl at the newly designed curved terracotta-and-turquoise sunset bar.

The optimized new WebP background and transparent Hops layer are separate from the existing Lulu/Scout artwork. A short CSS welcome performance supports replay/pause, once-in-view play, offscreen/background pause, reduced-motion and save-data settings, plus a text/illustration fallback. No retired movie or artwork is requested as a fallback, and the old public horse/bar assets are removed. This is an illustrated mascot scene, not actual property photography.

The QR headline remains exactly “Welcome to Sunset Club Ranch”; no prior guest names are restored. Its configuration request is no-store and versioned for this release. Existing authentic ranch media, site routes, estate overview, Hostaway listing 603473, Anneta checkout, inquiry forms, contact ownership and current/planned amenity disclosures remain unchanged.

### Serving interaction — December 9, 2026

The Hops welcome is being refined from the earlier lightweight character motion into a silent, illustrated serving scene: Hops is the sole bartender behind the redesigned bar, pouring and serving colorful desert margaritas to Lulu and Scout, who sip and toast as his guests. Their recognizable identities and the new bar design are retained. The visible bartender caption remains Hops, and no retired horse name or artwork is restored.

The shared 16:9 scene uses `hops-serving-crew-20261209.mp4` with `hops-serving-crew-20261209-poster.webp`, and the existing approved new-bar layers only as an emergency illustration fallback. The player defers the MP4 until eligible in-view play, runs once without looping, supports replay and pause/resume, pauses offscreen or in a background tab, and stays on the new serving poster for reduced-motion or save-data preferences. Playback failure keeps the still scene rather than a blank video. Both homepage and QR guest guide share the same player; the QR greeting stays generic. This section supersedes the CSS welcome performance described above.

## December 2026 photo refresh — December 22, 2026

Source: Dropbox folder `2026 December Updated Sunset Club Ranch / Anneta Group Dec 2026 Photos` (91 files, Photo 01–92; Photo 87 was not supplied). Originals are downloaded with `scripts/fetch-dropbox-photos.py` into ignored `incoming-media/december-2026/`; `scripts/process-december-photos.sh` exports web derivatives (max 2400px, WebP quality 84) to `public/media/december-2026/NN-slug.webp`, the page OG cards to `public/media/og/`, the labeled aerial (preview, full JPG for the viewer, ratio 3:2) to `public/media/estate-overview/`, and the guest-guide replacements in `public/media/guest-guide/current-listing/`. `scripts/make-hero-film.sh` built a silent 1280×720 day-to-night film from Photos 01 → 27 → 20 → 24 (frames rendered with bicubic subpixel transforms in `scripts/render_hero_film.py`; the earlier ffmpeg `zoompan` version stepped the zoom by whole pixels, which made the hero look like it was shaking). That film has since been retired from the homepage, but the hero still opens on Photo 01, the Main Backyard still, so the first photo visitors see on desktop and mobile is Photo 01.

What changed:

- Every public page (`/`, stay, weddings, corporate, festival-weekends, after-dark, vision-2027, book-direct) now uses December 2026 photography for its hero, OG image, preload and JSON-LD image. Hero images remain distinct per page: home 01, stay 34, weddings 10, corporate 25, festival 27, after-dark 20, book-direct 86, vision-2027 08.
- The stay page has a new 21-photo gallery, editorial home images (35, 47, 37, 39), and a 21-item “New on the estate” list built from the current set. The old Airbnb-gallery, October 2026 study and current-upgrade visualization files are removed; only referenced photos are published.
- Owner-labeled aerial (Photo 03) replaces the illustrated estate map in the overview and zoom viewer. Its caption states it is a labeled aerial photograph, December 2026, and that labels are not a survey map.
- The owner’s aerial labels confirm these are installed now: six-person sauna, hammock lounge, outdoor shower, fire pit, restroom by the wellness corner, soccer field, giant chess, bocce, outdoor bar, palapa bar at the putting green, game room, bunk/shuffleboard/arcade room, koolfog misting and property-wide Wi-Fi. Copy that previously called the hammocks, outdoor shower, soccer or restroom “planned” now lists them as available. The cold plunge and the expanded planted courtyard remain planned, and the barn remains a vision-2027 concept. All pages state this split.
- Guest guide: same filenames and aspect ratios, new December photography, updated alt text, a restroom-by-the-sauna note, and the sauna card retitled “Sauna & hammock lounge”.
- Photo 10 (a lawn long-table dinner with guests) is used only with the label “Photograph · the great lawn”; it is not presented as included staffing or catering. The weddings page keeps its event-styling concept disclosures.
- Small design fix: on desktop festival pages, Lulu’s host mascot sits bottom-right so it no longer covers the hero copy.

### Every outdoor amenity — December 22, 2026

The stay page adds `#outdoor-amenities` ("Every outdoor amenity. All yours."), four photo groups covering 24 outdoor amenities: pool & spa, 158-inch outdoor screen, pool deck, sauna/hammock lounge/outdoor shower/fire pit and the wellness restroom; outdoor kitchen, grills & pizza oven, outdoor bar, beer taps, palapa bar and the covered dining pergola; pickleball & basketball, sand volleyball, soccer field (day and dusk), giant chess, bocce & beanbag toss, putting green and ping-pong patio; outdoor movie nights, backyard fireplace & pergola, tree-lit arrival, gated entrance and the Sunset Club Ranch sign. Each tile is a lightbox photo taken in December 2026. The homepage Pool days and Play time moods link here. Use `scripts/export-december-photo.sh NN ...` to publish any other photo from the set with the same export settings.

Hostaway listing 603473, Anneta Group checkout, FormSubmit to `dapenza444@gmail.com`, contacts, campaign attribution and QR guest-guide behavior are unchanged. No booking, payment or inquiry was submitted during QA. QA: production build, desktop (1440) and mobile (390) full-page screenshots of all public pages, broken-image and console-error crawl of the built site, and lightbox/gallery checks.

## Flagship promotional film — December 23, 2026

The homepage now carries the owner's flagship promo film, edited in a separate task and finished with the owner's TikTok soundtrack. The original (1920×1080, 25fps, 89 seconds, AAC stereo) is kept outside version control as `incoming-media/flagship/sunset-club-ranch-flagship-original.mp4`. `scripts/process-flagship-film.sh` builds the web version (`public/media/video/sunset-club-ranch-flagship-film.mp4`, 720p H.264, ~12MB, audio kept, faststart) and the poster frame from 1:24 (`sunset-club-ranch-flagship-poster.webp`).

Placement: the top of the homepage, inside the hero (`#watch`). Photo 01 stays the full-bleed hero photograph; on the right is an obvious 16:9 film window (cream card, poster from 1:24, red live dot, "The whole ranch. 89 seconds.", pulsing play button, "Watch the film · 1:29" badge). Hops, Lulu and Scout swoop in around the window on load (Hops bottom-left, Lulu bottom-right, Scout top-right). Hops wears his bartender outfit; Lulu is dressed as the resort poolside host (turquoise hibiscus cover-up, bougainvillea lei, coral sunglasses) and Scout as the poolside concierge (turquoise palm shirt, straw boater, towel and flamingo float), so the crew reads as year-round resort staff rather than a festival theme. Outfits were generated from the original character art with the faces, poses and art style kept identical; web files are `public/media/mascots/lulu-resort-host.webp` and `scout-resort-host.webp` (900px tall, trimmed, transparent). The original 3D outfits remain in use on the mascot docks and other pages. with a short idle float afterwards; they are decorative (`pointer-events: none`) and static under reduced motion. The film never autoplays: pressing the window opens a black layer over the hero with the native player and sound. On phones (under 700px) it opens in fullscreen. The close button (or the end of the film) returns to the Photo 01 hero, and the film pauses when the hero is scrolled away. Directly after the ticker, `#meet-hops` introduces the crew (Hops the jackrabbit, Lulu the roadrunner, Scout the owl) with the illustrated serving scene and its "Serve us a welcome" control. The footer "Watch the film" link on every page jumps to `/#watch`. `index.html` carries a `VideoObject` JSON-LD entry for search. `src/home-refresh.js` holds the hero and crew-band markup, `initFlagshipFilm()` in `src/brand-refresh.js` the behavior, and the rules at the end of `src/brand-refresh.css` the styling and swoop keyframes.

The film's captions (3 homes, 9 bedrooms, 19 beds; "The entire estate. Just yours."; the end card "Book your stay · sunsetclubranch.com") match the site facts. No booking, payment or inquiry was submitted.
