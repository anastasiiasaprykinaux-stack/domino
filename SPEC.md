# Domino Wave — build spec for Figma Make

Read this file first. This folder is already the working app: a static site, no build step.
- `index.html` = Gallery (first screen), `game.html` = Game (`game.html?p=<pattern>&lang=en|uk`), `js/domino-app.js` = engine, `img/` = card images (`img/m/` mobile), `img/brand/logo-mark.svg`.
- Panel states, coach hints, status chip, end card, EN/UA copy (`T` objects) are already implemented. Keep this structure: edit these files, do not port them to React or any framework.
- Real hand tracking is implemented in `js/hands.js` (MediaPipe HandLandmarker, self-hosted in `vendor/mediapipe/`, model in `models/hand_landmarker.task` or Google storage as a fallback). It starts from the Gestures toggle in the gallery and carries on in the game; the game panel walks through the camera states when the camera is turned on there. Add `?debug` to see fps, hand and pose in the camera window, and `[camera]` lines in the console.
- Review-only demo controls appear only with `?demo` in the URL. Keep it that way.
Visual design: Figma file "Anastasiia-Saprykina", page "Domino — Screens".

## Hard rules
- `js/domino-app.js` is the finished 3D engine (Three.js, physics, sound, camera framing). Import it as is. Never edit, re-implement, minify or "improve" it. No other 3D library.
- Mouse and touch must always work, with or without the camera.
- Any standing domino can start a chain; a second push during a running chain must work (retrigger). Never reset or restart dominoes that are already falling.
- Two languages, EN and UA, switchable in the header. All copy is in the `T` objects of the reference files.
- No new dependencies except `@mediapipe/tasks-vision` (step 3).

## Engine API (global `DominoApp` after loading the script)
```js
const app = DominoApp.mount(stageEl, { path: 'heart', resetButton: resetEl, soundToggle: false });
// pattern ids: line, rainbow, heart, infinity, treble-clef, spiral, flower
app.input.hit(i)      // push domino i (idle → falling)
app.input.canHit(i)   // is domino i standing and pushable
app.input.stop()      // freeze the wave (open palm)      app.input.state: 'running' | 'paused'
app.input.resume(i?)  // continue the wave (push again)
app.input.reset()     // stand everything up (thumbs up / Reset)
app.dominoes[i].state // 'idle' | 'falling' | 'resting' | 'resetting'
app.hintTile          // start tile (heart 22, others 0); app.startHint = the "Start here" label
app.controls.object   // the THREE camera (for projecting a domino to screen)
app.destroy()         // unmount (call on route change)
```
Screen position of domino i (used for the fingertip cursor):
```js
const d = app.dominoes[i], V = d.root.position.constructor;
const w = d.body.getWorldPosition(new V()).project(app.controls.object);
const r = stageEl.getBoundingClientRect();
const x = r.left + (w.x + 1) / 2 * r.width, y = r.top + (1 - w.y) / 2 * r.height;
```
Event detection: poll `app.dominoes` states each animation frame (count of falling rising = a hit; all resting = finished).

## Screens
1. Gallery (first screen): on the first visit an onboarding card explains the camera (privacy note, slowly rolling pattern strip) with "Turn on camera" / "Play with mouse or touch". Header (logo, sound, Gestures toggle, EN/UA), eyebrow, title "Choose your *pattern*", 3D-looking card carousel of 7 patterns (images in `img`, mobile versions in `img/m`), pager (round chip arrows + dots, no border). The coach card and the camera window sit together in the TOP-RIGHT corner on desktop and tablet, in both the gallery and the game; each has its own × (the hint × closes only the hint, the camera × only turns gestures off). When the coach is closed the Hints chip takes the same corner, to the left of the camera window. The pager is always horizontally centred. On mobile the coach stays at the bottom (the top edge belongs to the header) and the chip is top-right. Play → game route with the pattern id.
2. Game: header (Gallery back button, pattern name + tile count, Hints chip), the engine stage, Reset pill top right (engine shows it after the first fall).
   - One panel slot (right on desktop, bottom sheet on mobile) shows, in order: intro "Push the first domino with your *finger*" → camera ask → loading → show hand → ready / blocked / no camera. "Play with mouse or touch" closes it at any point.
   - Coach hints in the bottom dock are contextual (see Gestures below) and open automatically on every pattern, in their small card form; × closes them, the Hints chip reopens them.
   - Camera window (156×156, dark) next to the coach on desktop with a short status (no landmark overlay on the live video — the skeleton only appears with `?debug`) ("Pointing", "Push!", "Stop", "Play again"); on mobile only a camera dot in the header.
   - Status chip (running: "Open palm to stop the wave", paused: "Paused · push to continue") and end card (pattern name, "45 of 45", Play again / Next pattern / Gallery; in gesture mode the three gesture hints are stacked one per row above the buttons, so the card stays as narrow as the button row).

## Tokens
bg #F2F0EC · surface #FFFFFF · chip #E5E2DD (hover #DCD8D2) · tile #F4F3F8 · ink #2A2825 · ink-2 #5E5B55 · ink-3 #8A867F · red #F33D33 · green #2FBF71 · live #3DDC84 · camera bg #121110.
Fonts: Inter (UI, 500/600) + Literata Italic (accent words in headings, pattern names, coach titles). Radii: cards 24, panel 30, header controls 12, buttons pill. Primary button = ink pill with a white circle + arrow; secondary = chip pill. No borders on buttons.
Brand: `img/brand/logo-mark.svg` + wordmark "domino wave" (Inter 600 "domino": dot of the i is a round red pip, the n and o tip over by 5° and 14°; "wave" Literata Italic). Tagline: "Play it with a wave of your hand" / «Грай помахом руки».

## Gestures (steps 3–4, MediaPipe HandLandmarker, VIDEO mode, 1 hand, mirrored)
Landmarks: 0 wrist, 4 thumb tip, 8 index tip, 12 middle tip, 16 ring tip, 20 pinky tip; a finger is extended when tip is farther from the wrist than its PIP joint (6, 10, 14, 18).
- Point: only index extended → move fingertip cursor (smooth with a 0.35 lerp), target = nearest standing domino to the cursor on screen (within 60 px), highlight it.
- Push: while pointing, the index tip moves toward the camera fast: hand scale (distance 0→9) grows > 12 % within 250 ms, or tip z drops by > 0.06 → `app.input.hit(target)` (or `resume(target)` when paused). Cooldown 600 ms.
- Wipe (gallery): palm towards the camera gliding right → left (like wiping the screen) = the gallery scrolls left; back of the hand gliding left → right = it scrolls right. The return stroke of a wipe is ignored. One wipe sets the carousel gliding slowly (0.5 cards/s); another wipe the same way speeds it up a little (×1.25, max 1.5 cards/s).
- Open palm held ≥ 250 ms: in the gallery it glides the scrolling to a stop on the next card; in the game it freezes the wave (`app.input.stop()`). Works at any moment.
- Point (index finger only): stops the scrolling and selects the centre card in the gallery; in the game it moves the fingertip cursor and highlights the nearest standing domino.
- Flick («щиголь»): the index tip rests against the thumb (reads as a fist), then snaps away fast (release ≤ ~260 ms, > 3.2 hand-lengths/s). In the gallery it opens the selected pattern; in the game it pushes the highlighted domino (`app.input.hit`) or resumes a paused wave. This replaces the old push-toward-camera gesture.
- Fist held ≥ 600 ms: in the game, when the wave is paused, it resumes it (`app.input.resume()`). Works any time while paused.
- Thumbs up held 400 ms, when nothing is running → `app.input.reset()` (on the end card: "Play again").
- End card (game, gesture mode) understands three gestures, listed right on the card: thumbs up = play again; a wipe right-to-left = next pattern, a wipe left-to-right = back to the gallery (page-turning, forward and back). Both work at ANY moment of the game; a «Далі: <next> →» pill sits in the desktop header too (hidden on phones, where the header is already full). After a wipe the new page shows a 4-second toast «Тепер: <pattern>» with a «← <previous>» button, so leaving a pattern is always undoable; an open palm pulled back from the camera toward you (end-card label: «долоню від камери до себе — галерея») (the hand shrinks > 26 % in ≤ 650 ms while staying in place, `palm-away`) = back to the gallery.
- Onboarding (gallery, first visit): a card with a slowly rolling strip of the 7 patterns, a privacy note and two buttons (camera / mouse).
- Contextual coach (both pages): the coach never counts steps — it always shows the next useful action for what is happening right now, and reopens on every new visit (closing it with × quiets it for the session; the Hints chip brings it back). Gallery: idle → "sweep to scroll" · gliding → "open palm — stop" · stopped → "poke to open" (so wiping again after a stop brings the stop hint straight back). Game: idle with no cursor → "point to aim" (a cursor appears on a domino) · cursor on a domino → "snap to push" (press the fingertip to the thumb, snap it forward; never called «щиголь» in the UI — UA copy says «клацни») · wave running → "open palm — stop" · paused → "fist to go on". The stop-hint tile is a plain palm, no arrows; the sweep hint no longer mentions the back of the hand or re-sweeping.
- Poke to open (gallery): holding the index finger up for ~300 ms opens the centre card (pointing at a moving gallery just stops it). The flick still works but is no longer taught here.
- Palm stop reliability: besides the one-shot palm event, the gallery watches raw frames — an open palm held still for ~7 frames (and no wipe in the last 450 ms) always stops the glide, so a stop right after a wipe cannot be swallowed.
- Sounds (`js/sfx.js`): a soft wind whoosh on every scroll step (mouse drag, wheel, arrows, keys, gestures — throttled to one per 300 ms) and on the end-card wipe/palm-away; `DWSfx.shuffle()` — a quick riffle of cards stacking up — on the card fill-in after onboarding; a short wooden tock (no ringing tail) when a pattern opens — `DWSfx.clickKind` can switch back to the glass 'chime'. The engine's own domino sounds need a real user gesture to unlock the browser audio: game.html calls `app.audio.unlock()` on the first click/key anywhere, so gesture-driven falls are audible.
- Hand lost > 1 s → camera status "Hand not visible", cursor hidden. Camera off or denied → mouse mode, everything still playable.

## Hand tracking files (do not move or rename)
- `vendor/mediapipe/vision_bundle.js` + `vendor/mediapipe/wasm/*` — MediaPipe Tasks Vision 0.10.14, self-hosted. `models/hand_landmarker.bin` — the hand model (the official hand_landmarker.task, renamed so every host serves it).
- `js/hands.js` tries these project files first and the public CDN second, GPU first and CPU second. If everything fails the camera stays on and the UI shows "Hand tracking didn't start" with the reason (never "Camera is blocked" — that is only for a denied permission).
- Debug: `?debug` shows fps / hand / pose / palm|back and draws the landmark overlay in the camera window (the overlay is debug-only by design); `?mp=cpu` forces the CPU delegate.


## v13 — interaction model (what changed and why)

- **Safe area instead of moving the UI.** `--safe-t` / `--safe-b` are measured from the dock every 400 ms and applied to `.stage`; the engine's own ResizeObserver re-frames the pattern inside the space that is left, so no pattern is ever covered by the hint or the camera. Before this, 8–12 % of the wide patterns sat under the dock on desktop and 20 % of «Лінія» on mobile — including the first domino and its «Почни тут» marker.
- **Gestures live on the controls they mirror.** Each gesture that has an on-screen equivalent is drawn as a small glyph on that control, like a keyboard shortcut next to a menu item: «Галерея» and «Далі:» get the sweep hand (arcs trailing right = right-to-left wipe, arcs trailing left = the other way), «Ще раз» gets the thumbs-up, the paused status chip gets the fist. The glyphs show only in gesture mode (`body.gest`). The end card therefore carries no gesture text at all any more.
- **Teach, then remind.** Every time a hint is followed, its counter grows in `sessionStorage['domino.seen']`; from the third time the card collapses to a one-row pill floating beside the camera (`.coach.mini` + `.dock.mini-on`). While a wave is running only the words dim (`body.wave .coach`), never the camera — that is live feedback.
- **Onboarding shows the gesture.** The decorative marquee was replaced by a looping demo: a white hand sweeps right-to-left across three pattern cards and the cards slide with it, captioned «Так ти гортаєш візерунки — помахом долоні». Under the buttons: «Браузер запитає доступ до камери — натисни „Дозволити“. Передумаєш — перемкнеш у хедері.» (permission priming + a reversible-choice reassurance).
- **A snap with nothing aimed at** answers «Спершу наведи» instead of pretending it worked.
- **Mobile keeps a 64 px camera preview** in the dock — without it a gesture player has no way to tell whether their hand is in frame.
- **Bug fixed:** the hint's icon could stay invisible after a step change. The GSAP timeline animated `#cTile svg`, a selector resolved when the timeline was built, but `paint()` swaps that `<svg>` node mid-timeline; the fade-in then ran on a detached node. It now animates the stable `#cTile` container.

## v14
- Camera: one tracker for the whole visit. With the camera on, the pattern opens in a frame over the gallery (DWShell), so the camera and hand tracking never reconnect. The model is cached (Cache Storage) and warms up during onboarding.
- Pointing: index-finger pose uses 3D landmarks, accepts index+middle, tolerates 220 ms of flicker; cursor larger, follows the finger faster; tip shown if no cursor appears for 6 s.
- Onboarding: one centred axis; the same card walks through permission → loading → show your palm → "I see your hand!" (or blocked/no camera/8 s fallback). Shown on first visit only.
- Hints: "?" cheat sheet with all gestures next to the camera (gallery + game); thumbs-up on "Ще раз" is larger and animated.

## v15
- Scene is full-screen again: no safe-area reframing; hints float over it. Framed pages fade in/out together (no jumps).
- Push gesture: aim with the index finger (cursor), then move the finger towards the camera like pressing a button. Only the domino under the cursor falls (no aim → "Спершу наведи"). Thresholds: window.DW_PUSH {grow, score, lat}; ?debug shows grow/dz/lat.
- End state: hints are back (thumbs-up = again, wave = next); header Назад/Далі hide while the end card carries them.
- "All gestures" sheet opens below the camera, never over it.
- Onboarding headline: «Керуй хвилею доміно помахом руки».

## v17 — hint system and layout
- Hints are ONE component: a white card, fixed size, never translucent, never shrinking. A step shows while it is new; after the person has actually done the move twice it steps aside. The full list always lives behind "?" (bottom-right). Live feedback lives only inside the camera window. Black toasts are gone (the remaining ones use the same white surface).
- "Next pattern" sits bottom-left (where "Далі" also is after the wave); "Gallery" stays pinned top-left.
- Game is hidden from the first line of <head> while framed in the gallery (no flash between patterns).
- Cursor: light ring + centre dot, centred on the fingertip; when it locks onto a domino it grows and takes that domino's colour.
- Scene keeps a margin below the header; the rainbow is additionally pulled in from the sides.

## v18
- Gallery hints use the same component as the game: 390 px white card, no shrunk pill; a step steps aside after two real successes; "?" is the only way back.
- Mouse mode: hint text "Click the domino under the arrow or any other one to start the chain reaction." (touch: "Tap…"). Space = pause / continue, Enter = continue; a Pause / Play button (bottom centre) for touch. Hints for pause and continue follow the wave state.
- Camera steps back (zoom 0.92 for all patterns, 0.87 for the rainbow) instead of insetting the stage — no faded edges; the fall itself is untouched. Reset moved to the bottom row.

## v19
- Camera: the old `camera.zoom` trick is replaced by a real dolly-out plus a viewing angle about 6° lower (the pattern no longer looks seen from above). The camera measures the projected size of the dominoes and backs off until the pattern fills ~62% of the width / ~60% of the height on desktop (~84% / ~74% on phones) — the same rule for every pattern; it re-runs on resize. The fall itself is untouched; `domino-app.js` is unchanged.
- Sound on mobile: the audio context is woken on every touch/click/key, on return to the tab and on `statechange`, with a silent keep-alive loop, so the fall no longer plays "every other time". `sfx.js` does the same.
- Mobile end card: `max-width` removed on phones, so it has equal 16px margins left and right.
- Mobile onboarding: the demo animation keeps running with iOS "Reduce Motion"; the EN/UA switch is a normal row above the title; the gallery can no longer widen the page (html/stage `overflow:hidden`).

## v20
- Framing: per-pattern multiplier on the auto-fit (line and treble clef ×1.10 / ×1.08 slightly larger; rainbow ×0.93 slightly farther). On phones the pattern target width is 78% so shadows are never cut at the edges.
- Sound off is remembered (`localStorage domino.muted`) and shared by gallery and game; it also silences the tap/whoosh sounds (DWSfx). Before, every new page created a fresh un-muted audio engine.
- Phones: the camera tile sits at the top right under the title (fixed, 88px) instead of the bottom, the scene starts below it (safe-top 148px while the camera is on); the "?" help button is shown bottom-right above the hint card (hidden on the end card); its cheat sheet opens above it.

## v21
- Pattern no longer jumps: the stage margin on phones is one constant (top 120 / bottom 120 px) — it used to follow the hint/camera state (84 ↔ 148) and resized the stage on every action. The framing (34° viewing angle + dolly-out) is now applied INSIDE the engine's own re-fit (controls `change`, before the frame is drawn), so the engine's own framing is never seen first.
- Page turns: removed the cross-document `@view-transition` (it cross-faded the old page with the raw new one) and the start-up panel that blinked before JS closed it. Every page starts invisible on the page colour and fades in after the first frame; leaving fades out. Back-forward cache restores cleanly.
- Mouse mode: a page turn (next pattern / gallery) plays the same whoosh as a swipe, exactly once; the page waits 420 ms (fade) so the sound is not cut by the navigation.
- Hints button (lightbulb) in the header next to Sound / Gestures: lit while a hint is on screen; closes it, or brings it back (and restarts the lesson for the current mode). Dimmed when there is nothing to teach (end of a run in mouse mode).
- Reset on phones: bottom-left, same row as Pause/Play and "?", never under the camera tile. The camera status dot in the header is hidden on phones (the camera tile already shows it).
- Gallery glide / carousel motion now also runs with iOS "Reduce Motion" (it is the direct result of the person's swipe). Decorative animation still respects the setting; `?static` turns all motion off.
- Treble clef a touch larger again (×1.22 desktop, ×1.10 phones).
- Sound on phones: engine per-frame cap 4 → 16 and voice cap 12 → 28 (at a low frame rate many hits fall into one frame and were being dropped). Note: iOS mutes Web Audio when the silent switch is on.

## v22
- Camera: viewing angle 34° → 28° (flatter ellipse, the first red domino is larger and easier to hit); the per-pattern framing, the dolly-out and the "no jump" rule are unchanged.
- Gallery: a Hints (lightbulb) button in the header, same behaviour as in the game (lit while a hint is on screen; closes it / brings it back). On phones the wordmark text is hidden (the mark stays) so the header fits 360–430 px.
- Gallery icons always show the real state: sound, language and the Gestures switch are re-read from the shared store on focus, tab return, back/forward-cache restore, storage events and after the framed game closes. Root cause of "sound icon active but sound off": the gallery read `domino.muted` only once at load.
- Hints: Enter removed everywhere — Space alone pauses and continues. Gesture wording: swipe right → left = next pattern, left → right = back to the gallery (cheat sheet has two separate rows with arrow icons, the thumbs-up step explains both). Gallery cheat sheet lists the same swipes.
- Phones: the hint card and the camera tile are ONE white card at the top under the title (like the web); the camera window is big again (clamp(104px, 31vw, 124px)); in gesture mode the card shows the full sentence (icon + title on the first row, text below). Reset / Pause / "?" stay on the bottom row, the status chip sits above them. The stage margin is one constant (top 244 / bottom 84) — nothing resizes when a hint appears or closes.
- Sound: a muted state left over from an earlier page could make the next pattern start silent while the icon looked "on"; fixed by the shared-state sync above. Stress test (slow CPU ×4): every hit/landing played, 0 dropped / 0 merged / 0 capped.

## v23
- Hints: «hints off» is now one shared, remembered choice (`localStorage domino.hints = '0'`) read by the gallery AND every pattern, on phones and desktop. Turning hints off in a pattern keeps them off in the gallery and in the next patterns until the lightbulb is pressed again (turning them on restarts the lesson for the current mode). Re-read on focus, storage events and back/forward-cache restore. Root cause: the gallery and each page kept this in a page variable that restarted as «on» on every new page.
- Sound, root cause: browsers keep an AudioContext asleep until a real tap/click/key. In hands-free (camera) mode nothing ever taps, and every pattern page created its OWN audio context, so the sound icon said «on» while the context was suspended — the fall played into a sleeping context (or was queued and burst out late). One tap on the sound button woke it, which is why that «fixed» it.
  - ONE audio context per visit: the gallery's `DWSfx` context is shared with the framed pattern page, and the engine is handed it too (a wrapper around `window.AudioContext` before `DominoApp.mount`; `close()` is neutralised so the engine cannot close the shared context). The engine file is unchanged.
  - Hits are only scheduled while the context is RUNNING (`_canStart` wrapper) — while it is asleep they are dropped, never queued, so nothing bursts out late on the next tap.
  - Unlock on every kind of gesture (pointerdown/up, touchstart/end, click, keydown, focus, visibility, pageshow), plus a silent keep-alive loop and a statechange re-wake (iOS interruption after the camera starts); `navigator.audioSession.type = 'playback'` so the iOS silent switch does not mute the page.
  - Hands-free mode with sound on and the context still asleep shows a chip «Click anywhere / Tap to turn sound on» and pulses the sound button; any tap/click/key removes it. Mouse mode never shows it (the first click on the pattern unlocks).
  - `DWSfx.whoosh / click / shuffle` only play when the context is running (or wakes within 400 ms).
- Phones, gallery: the wordmark is stacked again — «domino» with «wave» under it.
- Tests (headless Chrome, `--autoplay-policy=document-user-activation-required`, AudioWorklet peak meter on the engine output): suspended before the tap, running after it, 45/45 hits played with signal on the output; mute / unmute keeps the context state right; hints persistence 45/45 checks (desktop + phone, mouse + camera). Real-device caveat: iOS silent switch and the browser's own «autoplay» settings cannot be tested here.

## v24
- **Preloader.** Both pages show, from the first paint, a row of seven dominoes tipping over one after another with «Розставляємо доміно…» / «Setting up the dominoes…» (language from ?lang → domino.lang → browser). It sits on the page colour above everything and leaves when the page's first frame is ready (`html.ready`): the game after the first pattern frame, the gallery once the first card pictures are in (1.8 s at most). Reduced motion: static tiles. Not shown with `?shot`. Google Fonts CSS no longer blocks rendering (`media=print` + onload swap).
- **Hand-tracking model is lazy.** The gallery no longer warms the tracker when the onboarding opens. MediaPipe (library + ≈8 MB model) is fetched only when «Увімкнути жести» is hovered/touched or gestures are turned on. Mouse/touch players download nothing.
- **One name: «Жести» / «Gestures».** Onboarding button «Увімкнути жести» / «Turn on gestures» (the browser permission screens still say «камеру» — that is the permission itself). End card: «Готово! {pattern}» / «Done! {pattern}» (seven pattern names have different genders).
- **Touch wording.** `(pointer:coarse)`: gallery hints «Свайпни вбік» + «Торкнися картки»; no wheel / arrows / Enter / Space / «(M)» anywhere; game orbit line «щипок — масштаб».
- **Contrast.** `--ink-3` #8A867F → #67635C (5.25:1 on the page colour, 4.6:1 on chips); the coach label «Підказка» #ADA69D → #67635C. All visible text audited ≥ 4.5:1 on both pages (desktop + mobile).

## v25
- **Preloader = physics.** The seven dominoes now tip one after another and lean on each other: every tile's angle is simulated frame by frame (tile k+1 is pushed only as far as needed so the two shapes never overlap), baked into CSS keyframes (runs on the compositor, so it keeps animating while the main thread is busy). All tiles stand up together at the end.
- **Gallery.** No frame around the centre card (the active card is the carousel's focus). Mouse hints say «Клікни на картку» / «Click the card» (gesture hints keep «Тицни пальцем»). After onboarding the header, title and hints are there from the first frame and the centre card is «Серце» from the start (it used to spin in from two cards back).
- **Phones.** One inner padding (16 px) for the hint card and the end card. Language is one 44 px button below 480 px (it shows the language you can switch to); header fits down to 320 px (below 345 px the wordmark text gives way to the mark). Cards keep their width-based size on short screens — the picture gives up height first — so the 13 px text stays ≈ 11 px. The card name has its own row (no «Нескін…»). Landscape phones (≤ 500 px high): compact title left, compact hint card right, the pager no longer climbs into the header. Game scene margin on phones: 200 px at the top (was 244).
- **Touch targets ≥ 44 px:** header buttons, language, carousel dots (26 × 44), the close «×» (30 px visible, 44 px hit area).
- **Game.** Touch = `(pointer:coarse)` only (never the window width). Status when a chain is cut: «Залишилось N з M · …». The pause / continue tips are remembered across sessions (localStorage `domino.seen`) and step aside after being shown twice. The start tooltip is hidden while the hint card is open (they said the same thing). «Грати дотиком» on phones; «Торкнися» everywhere. aria-label on the Gestures toggle.

## v26 (на базі v25; Figma Make-правки не враховані)
- Іконка застосунку (Figma «Favicon 512 · F1 Trio on paper»): favicon.ico (16/32/48), favicon-32.png, apple-touch-icon 180 (без прозорості, #F2F0EC), icon-192/512, icon-maskable-512 (у безпечній зоні 80%), `site.webmanifest`; посилання з `?v=26`. Шляхи абсолютні (`/…`) — сайт має лежати в корені домену.
- Телефон: підказка-док внизу й у галереї, і в грі (над нижніми кнопками, компактна). `--safe-t` ≈104, `--safe-b` = 84 + виміряна висота доку; плавний re-frame ~350 мс. Планшет 761–900: підказка галереї знизу по центру.
- Тексти: «курсор» → «кільце-приціл» / "ring"; `ghostQ` з `location.host`; окремий `step1` для touch; «Продовжити» / "Resume"; `<title>` і description/og/twitter (UA/EN). og:image → `img/social-image.png` (файл потрібно додати).
- Прелоадер: плитки встають (3.2 с), reduced-motion — усі вертикально.
- Вступ галереї: підписи після розкладання карток; стрілки під час вступу ставляться в чергу.
- A11y/touch: ×≥44px, focus trap + Escape в онбордингу, tap-highlight, NBSP перед «← →», viewport-fit=cover + env(safe-area-inset-bottom).
- `hands.js` вантажиться ліниво (`js/hands-lazy.js`) — лише коли жести ввімкнені або `domino.gestures==='1'`.

## v27 (на базі v26)
- **Картка «Готово!» (варіант «Центр»)**: заголовок по центру (Literata italic 34px), під ним зелена галочка + «Лінія · 22 з 22»; дві кнопки однакової ширини (`minmax(0,1fr)`) — «Ще раз» (primary) і «Далі: <назва> →». Жест-піктограма в кінці кнопки. Якщо довга назва не вміщується (напр. «Скрипковий ключ»), кнопки самі стають одна під одною (`fitEnd()` додає `.stack`). Десктоп 440px, телефон — на всю ширину, кнопки в колонку. Кнопка «Далі» більше не виходить за картку.
- **Галерея (варіант C)**: повернуто вступне прокручування (картки в’їжджають із двох позицій назад, 1.6с); підписи з’являються на 2.1с. Картки більші: телефон `vw*.90/cw`, планшет `min(1.25, vw*.66/cw)`, десктоп `min(1.34, …*1.26)`. Landscape-телефон без змін (S ≤ .7).
- **Мобільна підказка — накладка**: сцена нерухома, резерв під нею фіксований (56px при висоті ≥700, інакше 88px). Підказка лежить поверх низу сцени, лише текст: 14/20 тіло, 16/22 заголовок, padding 16, gap 12; кліп 4 рядки (3 при висоті <700). У галереї пейджер має фіксований резерв, тож екран більше не стрибає.
- **Камера в куті**: окреме вікно 104×132, за замовчуванням праворуч угорі. Користувач може перетягнути; при відпусканні вікно «прилипає» до найближчого кута (tl/tr/bl/br) і запам’ятовується в `localStorage['dw.cam']`. Нижні кути стоять над доком/статусом/карткою завершення (`camLimit()`).
- Рушій `js/domino-app.js` не змінювався (cmp з v18 ОК).
- Відомо: ширина ≥1024 у режимі камери — док може торкатися H1 галереї (було і у v26); og:image-файл досі відсутній; шляхи іконок абсолютні.

## v28 (на базі v27; лише правки, які обрала Настя)
- **Ключ (веб)**: камера для скрипкового ключа на десктопі — 40° (було 28°), ключ видно високим і цілим. Телефони та інші візерунки лишились на 28°.
- **Картка «Готово!»**: однакові бічні поля 20px у обох кнопок; коли жести увімкнені, жест (великий палець / свайп) стоїть замість іконки перед текстом, 24px — іконка й жест більше не стоять разом і не тиснуть на текст. Без жестів кнопки як раніше.
- **Мобільна галерея (B)**: резерв під підказку лишається лише коли підказка видна (клас `with-coach`) — після закриття / двох виконаних жестів картка росте на всю висоту (фото ключа повністю). Компактна шапка на телефоні: без «Галерея · 7 візерунків», h1 34px, top 72px. Пояснення «іншого онбордингу»: підказка зникає сама після двох виконаних рухів або по ×; повернути — кнопкою 💡.
- **Смужка «Залишилось…» (A, телефони)**: широка картка `calc(100vw − 32px)`, відступи 12/16, іконка 36px, два рядки: «Залишилось N з M» і підказка. Десктоп — один рядок із « · ».
- **Вікно камери 132×132** (було 104×132): квадрат; кути/перетягування перераховані з `CAMW`.
- **Пауза (A)**: без жестів — «⏸ Пауза · Залишилось N з M» (стан замість хибної інструкції «штовхни», бо без жестів продовжує лише кнопка «Продовжити»). З жестами — «Пауза · кулак — далі» як було. EN: «Paused · N of M still standing».
- **Камера підключається швидше**: (1) модель (≈8 МБ) і wasm-рантайм (≈9 МБ) тепер вантажаться ПАРАЛЕЛЬНО (раніше — одне за одним, час складався); wasm іде у Cache Storage (`dw-hand-wasm-1`) і віддається MediaPipe як blob: URL, повторні візити — без завантаження; (2) на першому екрані (онбординг) трекер починає завантажуватись через ~0,9с після першого кадру, а не лише при hover/touch (на телефоні hover немає — тап і був стартом завантаження). Пропускається при `saveData` та 2G/3G. Мережа 20 Мбіт/с, 40мс: тап → камера готова було 8,7с (читала картку 10с) → 0,6с; при тапі через 1с 9,2 → 8,1с (впирається в канал).
- Рушій `js/domino-app.js` не змінювався (cmp з v18 ОК).
- Відомо: вікно камери 132 у верхньому правому куті частково перекриває підпис «Почни тут…» над першим доміно (його можна перетягнути); ширина ≥1024 у режимі камери — док може торкатися H1 галереї (було і у v26); og:image-файл досі відсутній; шляхи іконок абсолютні.

## v29 (на базі v28; лише мобільна, веб не чіпали)
- **Сцена на весь екран (≤760px)**: `.stage` = весь екран (safe-t/b = 0), полотно йде під шапку й низ, бежевих смуг нема. Фігуру вписує `fitOnce()` у «регіон» `REG` (верх 88px, низ 76+40/72px + safe-area) і центрує view-offset-ом камери (`setViewOffset`) — пікінг і підказка «Почни тут» користуються тією ж проєкцією. Веб — без змін.
- **Верх (C)**: без смуги, заголовок «Назва · N доміно» у матовій пілюлі (blur 12, bg rgba(242,240,236,.74)); кнопки мають власний фон. Низ повністю прозорий.
- **«Готово!» накладається**: сцена не залежить від картки — фігура не стрибає (позиція доміно до/після однакова). `--safe-b` більше не включає висоту картки.
- **Кут ключа 40°** і на телефоні (`EL_CLEF_WEB` без умови ширини); інші фігури 28°.
- **Фігури до відступів 16px**: на телефоні ціль — ширина `stage − 32` (+36px запас на ширину доміно в розрахунку) або вся висота регіону; камера наближається, якщо фігура менша (раніше лише віддалялась). kf-коефіцієнти — лише для веба.
- **Галерея (телефон)**: резерв під підказку = реальна висота картки + її bottom + 4px (було фіксовані 136px); проміжок картка→пейджер 10px (було 18). Картка 291→320px (390×673), 408→451px (390×844).
- Рушій `js/domino-app.js` не змінювався (cmp з v18 ОК). Швидше підключення камери (v28) без змін.
- Відомо: вікно камери та статус-картка лежать поверх сцени й можуть закривати нижню частину фігури; на кінці гри нижню частину фігури закриває картка «Готово!».

## v30 (на базі v29; вибір Насті: підказка про камеру — B)
- **Верх (C) і на вебі**: `.stage` на весь екран для всіх ширин (було inset 52/14 px); `REG=[52,14]` на десктопі зберігає позицію фігури (`fitOnce` для всіх ширин використовує view-offset; формула десктопа рахується від `RH = висота − 66`). Коли відкрита бічна панель, сцена має старі відступи (`body.panel-open .stage{top:52px;bottom:14px}`). Заголовок — матова пілюля на всіх ширинах.
- **Вікно камери перетягується й на вебі/планшеті**: `position:fixed`, 156×156 (телефон 132), чотири кути (`tl/tr/bl/br`), запам'ятовується в `dw.cam`. Картка-підказка зсувається ліворуч (`body.cam-tr`) лише коли камера в правому верхньому куті. Кнопка × на вікні працює (drag її ігнорує). Виправлено баг: `placeCam()` викликався кожні 400 мс і «відкидав» вікно під час перетягування — тепер не чіпає вікно, поки `.drag`. Дотик без руху (<4px) не змінює кут.
- **Підказка B (разово)**: на 1.2 с після появи вікна камери — темна бульбашка «Перетягни камеру в зручний кут» + пунктирні контури трьох інших кутів. Показується перші 2 рази (`dw.camtip`), зникає за 5 с або при першому перетягуванні (тоді лічильник = 2). `?camtip` примусово показує. Тексти: `T[lang].camDrag`.
- **Лічильник «Залишилось N з M»** — завжди, поки хвиля біжить / пауза / ланцюжок зупинився; обидва режими вводу; більше не ховається за карткою-підказкою (на телефоні лежить над нею: `--status-b` уже враховує док). Рахує `idle` (ті, що ще стоять), оновлюється під час падіння; ключ дедуплікації `kind+lang+gestures+resting/idle`.
- **Фіт на телефоні по реальному силуету**: `meas()` для ≤760px проектує 8 кутів `geometry.boundingBox` кожного тіла доміно (раніше — центри + 36px). Ціль: ширина `stage−32` (відступ 16px від самої фігури), висота `RH−24`; лінія — 74% `RH` (≈ як на скріні Насті). Десктоп — без змін.
- **Картки мобільної галереї**: `img/m/line.webp` (камера ×1.22) і `img/m/treble-clef.webp` (×1.15) перерендерені з більшим відступом (решта карток — без змін).
- Рушій `js/domino-app.js` не змінювався (cmp з v18 ОК).
- Відомо: перетягування вікна пальцем перевірено в десктопному браузері мишею (puppeteer), не на фізичному телефоні.


## v31 — search visibility + analytics events (nothing visual changed)

Changed only `<head>`, one visually-hidden text block and analytics calls. `js/domino-app.js` is byte-identical (`cmp` OK); CSS, layout, camera, physics untouched. v30 vs v31 screenshots (gallery, heart, treble clef · 1440 and 390) and `getBoundingClientRect` of key elements: rects identical, pixel difference within the noise between two v30 renders.

**`<head>`**
- `index.html`: `<link rel="canonical" href="https://dominowave.figma.site/">` (update if a custom domain is added) + JSON-LD `WebApplication` (free, en/uk, GameApplication).
- `game.html`: canonical is set by JS per pattern (`origin + pathname + ?p=<id>`) — each pattern is its own page for search, not a copy of the gallery. `<title>` and description per pattern/language already swapped by `applyLang()`.
- Removed the broken relative `og:image` / `twitter:image` (`img/social-image.png` never existed). The share image is set in Figma Make → Settings → Social image (see `social-image.png`, 1200×630, delivered next to the zip).
- `index.html`: `<div class="sr" id="about">` right after `<body>` — an h2 and two short paragraphs (en + uk) for crawlers and screen readers, clipped 1×1px (not `display:none`), so no layout effect.

**GA4 events** (helper `track()`; uses the GA tag Figma Make injects from «Google Analytics ID»; silently does nothing without it; never sends anything personal; muted with `?shot`)
| Event | Where | Params |
|---|---|---|
| `pattern_selected` | gallery, `openPattern()` | pattern, input (mouse/gestures), language |
| `game_open` | game, 0.9 s after load, once | pattern, input, device, language |
| `page_view` | game, only when running in the gallery frame (GA would never see it) | page_title, page_location, page_path |
| `camera_ready` | game, first time the tracker reports `tracking` | pattern, device |
| `camera_blocked` / `camera_nocam` | game, when that panel opens, once | pattern |
| `chain_started` | game, first time a domino is falling, once | pattern, input, device |
| `finished` | game, first time all dominoes rest, once | pattern, input, device |

Mark `chain_started` and `finished` as **Key events** in GA4 (Admin → Events) to see the funnel gallery → game_open → chain_started → finished.

## v32 — one source for page meta (nothing visual changed)

Figma Make injects its own `description` / `og:title` / `og:description` from the publish settings, so our static copies produced duplicates and the first one (ours, Ukrainian) won for crawlers. Removed from `index.html` and `game.html`: `meta description`, `og:title`, `og:description`, `twitter:title`, `twitter:description` and the JS loop that swapped them per language. Kept: canonical, JSON-LD, `og:type`, `og:site_name`, `twitter:card`, per-pattern `<title>` in the game. Title / description / language (`en`) / social image now live only in Make → publish settings.

## v33 + v34 — landscape phones, tablets, one bottom bar (each point approved by Nastya from an options page)

Changed: `index.html` and `game.html` only (CSS + a few lines of page JS). `js/domino-app.js`, `js/hands*.js`, `js/sfx.js`, the models and `vendor/` are byte-identical to v32 (`cmp` OK): no physics, no engine, no camera-tracking change.

**Gallery (`index.html`)**
- **One bottom bar** (`#bar`): the pager, the author credit and the social links share one CSS grid, so they never sit on top of each other or on the cards. The cards are fitted above the bar's top edge. No blur behind the credit or the icons. Phone: the credit stands on four lines («Designed & built by» / «Anastasiia Saprykina» / «UI/UX designer» / «AI-assisted development»); the title is 22 px higher.
- **Tablet held upright:** the card stretches across the screen down to the pager, like on a phone.
- **Tablet held sideways (901–1039 px):** with the hint card in the top-right corner the credit and the links stay.
- **Phone held sideways (≤ 760 × ≤ 500):** the swipe hint does not open by itself (the lamp opens it at any moment; switching the camera gestures on opens the gesture lessons as usual); when opened it is ONE slim strip where the title is, so the cards and the pager keep their size; the bottom bar shows the pager only.

**Game (`game.html`)**
- **Intro panel on a phone held sideways (≤ 500 px high):** compact, two gesture cards side by side, both buttons («Увімкнути жести» / «Грати дотиком») on screen without scrolling; on the smallest phone (≤ 340 px high, 568×320) no eyebrow and no pictures in the two cards.
- **Tablet held sideways (≥ 740 px high, 761–1100 px wide, e.g. 1024×768):** the panel stands on the right (400 px) like on a laptop, above the «?» button; the figure keeps the left side.
- **Help («?») on a low window:** starts under the header, two columns, the author credit stays in view.
- **v34 — title on a phone held sideways, 700–760 px wide (740×360, 736×414):** the game title stands in the header next to «Back» (24 px), exactly as from 780 px up; it used to be centred under the header and the right panel covered it. One rule at the end of the v33 block. Checked at 740×360, 736×414, 700×360 (the longest name «Скрипковий ключ» fits, no clipping); 844×390 and 667×375 unchanged.

## v35 — landscape first-run card and gallery size after onboarding (both chosen by Nastya: «Запуск: B, картки: B»)

Changed: `index.html` only. `game.html`, `js/` (physics included), models and `vendor/` are unchanged.

- **First-run card on a phone held sideways (height ≤ 500 px):** compact single column (thin pattern strip, 2-line title, 46 px button), everything above the fold with no scrolling; on height ≤ 340 px the rule and the three ticks are hidden. Portrait, tablets and desktop are untouched.
- **Gallery cards after onboarding:** `layout()` is held back while the intro animation runs (`layoutLater`) and run once when it ends. Before, it measured the cards mid-flight (70 px low, tilted) and shrank the whole row. After the fix the sizes right after onboarding equal the sizes after a window resize.

## v36 — the site follows the updated Figma screens (Domino Wave 2 + Domino · UI Kit 2, Nov 28–29)
- **Primary button (Button / Primary in the kit):** the arrow is the kit's Icon / Arrow — 30 px in the 40 px circle (12.5 px glyph, 2 px line), 24 px in a 32 px circle; the retry icon keeps its size. The label is centred across the whole button; a shrinkable spacer on the left gives way first where the button is narrow. Phones held sideways (panels with 44 px buttons) use the kit's Size M: 32 px circle. Gallery onboarding button: the same arrow and centred label.
- **«Camera blocked» on a phone held sideways (variant A, chosen by Nastya):** a compact panel at the bottom-right that fits without scrolling — no big icon, text on the left, smaller steps, no address pill, the two 44 px buttons in one row. Only this view; the other panels are unchanged.
- **Social links:** Remix line icons (behance-line, linkedin-line, instagram-line), 20 px, in the gallery bar and the game «?» panel.
- **Gallery hints on a touch screen:** the hint starts at «Торкнися картки» / «Tap the card» — the «Гортай» (swipe) lesson is skipped; gesture hints unchanged.
- **Upright tablet 761–900 px (768×1024):** the hint card + camera stand top-right (top 92, right 24) like on 1024, the camera alone stays there too; while a hint is open the title and the eyebrow step aside; the cards start 16 px below the card and the whole row shrinks evenly (layout: `dockUp`); the credit and the links stay in the bar. Any upright window with the card at the top gets the same fit.
- **«?» (all gestures) in the gallery:** with the camera on, the social links step left so the button no longer covers them (it did on every width).
- `js/domino-app.js` and the hand-tracking files are untouched. Checked at 1440×900, 1024×1366, 1024×768, 768×1024, 844×390, 740×360, 667×375, 390×844: no console errors, panels fit without scrolling.

## v37 — touch screens never mention the mouse (asked by Nastya after checking 844 «Камеру заблоковано»)
- with `pointer:coarse` every text is rewritten once at start (`touchify`): «грай мишею чи дотиком» → «грай дотиком», «Грати мишею або дотиком» → «Грати дотиком», «Жести вимкнено — грай мишею» → «… грай дотиком», EN «with mouse or touch» / «with the mouse» → «by touch», «Click the lock icon» → «Tap …». Desktop texts unchanged.
- «Камеру заблоковано», step 1 on touch: «aA» (Safari) is now written in Latin letters (it was Cyrillic «аА», same look).
- Changed: `index.html`, `game.html` (texts only). Figma: the touch camera-blocked screens (768, 390, 844) show the same texts.

## v38 — «Ще раз» in the end card centred again
- The v36 centring of primary-button labels (left spacer + centred label) now applies only to buttons with the arrow / retry circle (`.btn-primary:has(> .go)`). In v36–v37 it also caught «Ще раз» / «Again» in the end card and pushed its icon to the left edge and the label to the right; now the icon and the label sit together in the centre, exactly like «Далі: …». Changed: `game.html` (CSS only).

## v39 — the gallery's opening animation and its sound, found missing on some phones and in Safari (reported by Nastya)
Two separate causes behind one visible symptom (the cards-pile-up-then-fan-out intro looking frozen / silent):

- **The sound almost never had a chance to play.** The intro fires `DWSfx.shuffle()`/`whoosh()` the instant the page paints — before any tap has happened. A brand-new `AudioContext` always starts `suspended` until a real user gesture resumes it (a platform rule, not a bug), and `sfx.js` only waited 400 ms for that to happen before giving up for good — plenty of margin for an ordinary mid-session whoosh (the user is already interacting by then) but far too short for the very first sound on the page. Chrome can mask this: its autoplay policy grants a site that has been used a lot (Media Engagement Index) a context that is already allowed to run, so repeated testing in one desktop Chrome profile quietly stopped reproducing it there. Safari has no such allowance — desktop or mobile, every fresh page load needs its own real tap — and a phone visited for the first time (no engagement history yet, whichever browser) is in the same position. Fix: `sfx.js`'s `run()` now takes an optional `wait`, and the intro's two calls pass `wait: 4000` / `3200` — long enough to catch the person's first real tap or swipe (which, landing on the gallery, usually comes within a second or two) without reviving the old "sound turns up seconds later, after the next tap" bug that the 400 ms default still guards against everywhere else (ordinary flips/clicks are untouched).
- **On a phone, the animation itself could drop frames.** A returning visitor who had switched gestures (camera) on before has a *cold* hand-tracker: `setGestures()` called `DWHands.start()` immediately, which pulls in MediaPipe's WASM + model and spins up the camera — on the same main thread/GPU the gallery's GSAP intro tween is animating on. A desktop CPU shrugs this off; a phone's does not, and the dropped frames made the tween look like it skipped straight from the stacked starting pose to the final fanned-out layout. A first-time visitor never hits this (their camera is already warm by the time `intro()` runs — it started back in the onboarding step, well before). Fix: that one cold-start call is now deferred (`camStartLater`) until the intro's timeline actually completes (or, with Reduce Motion / `?static`, immediately — both paths flush it). Every other way the tracker can start — the onboarding flow itself, `?gest=1`/`?static`/`from=cam`, a manual tap on the camera toggle — starts it exactly as before, unchanged.
- Verified headless (desktop + iPhone-13 viewport/touch emulation): the cold-start case now calls `DWHands.start()` only once the intro's `gsap.timeline` finishes (~2.5 s), while `?gest=1` still starts it immediately; a simulated tap arriving mid-intro (1.5 s in) now successfully triggers the shuffle's audio nodes once the context wakes, which the old 400 ms window would have missed entirely.
- Changed: `index.html` (the `intro()`/`setGestures()` wiring), `js/sfx.js` (`run()` gains the optional `wait`). `game.html` and the hand-tracking files are untouched.
