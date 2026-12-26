---
name: ui-motion-playbook
description: UI design and animation inspiration library for building or redesigning websites and web apps. Use for logins, forms, OTP, buttons, menus, navigation, loaders, cards, dashboards, micro-interactions, or when asked to make a UI feel premium or animated.
---
# UI Motion Playbook
Collected from a reel compilation saved by the owner. Recreate the ideas with original code and styling. Timings below are suggested defaults, not taken from the reels.

## How to use
1. Name the screen and the user's main action.
2. Pick ONE signature effect per screen plus small feedback effects. Do not use everything.
3. Pick one visual style and keep it.
4. Build mobile first, then check the rules at the end.

## Styles
- Liquid / frosted glass: blur, thin light border, soft glow, rich background behind
- Dark tactile 3D: charcoal, one orange accent, chunky toggles, deep shadows
- Soft neumorphic: dark widgets, inset and raised shadows, blue glow
- Clean light cards: white, black pill buttons, green success
- Editorial: huge type, serif italic accent word, numbered sections
- Glass depth ladder: blur, border, highlight, refraction, colour dispersion, frost and light. Use low levels for everyday UI; high levels for hero pieces (heavy)
- CSS blur vs real liquid glass: blur can turn muddy over busy backgrounds; refraction bends them. Test on the real backdrop
- UI eras (labelled 2007, glossy, flat, material, neumorphic, glass): use to give a retro or modern mood

## Buttons
- Magnetic: leans toward the pointer (desktop only)
- Liquid fill, 3D press, morph to circle, elastic bounce, border chase
- Text roll, ripple, split reveal (View | Details), spotlight
- Hold to confirm (destructive actions)
- Button to progress to success (download, upload, submit)
- Shine: light sweeps across; for the main call to action
- Lift and squish: rises on hover, compresses on press; general feedback
- Send, Copy, Follow morphs: label and icon change to show it worked

## Controls and feedback
- Toggle squash: knob stretches while moving
- Tab pill glide: active pill slides between tabs
- Velocity tilt: slider value bubble swings with drag speed
- Search expand: icon grows into field
- Origin-aware menu: grows from the button that opened it
- Skeleton handoff: shimmer, then content in the same layout
- Liquid heart for likes; pulse or drawn check to confirm success
- Themed toggles: the track illustrates the setting (incognito teleport, water fill, page flip to a tick, aeroplane with clouds); for one or two key settings only
- Toggle timing feel: linear, ease out, ease in-out, spring, bounce. Ease out is a safe default; spring or bounce for playful screens
- Icon morphs: menu to close, play to pause, add to tick, show to hide, mute; when one button has two states
- Action icons: copy, download, send, pin, bookmark, delete, refresh animate on tap
- Liquid glass controls: day/night toggle, stepper, tick-mark slider, colour swatches, music player, search with send button; over rich backgrounds
- Loader types: spinner, bar wave, dot grid, infinity, tiles, pulse, liquid fill; match to brand, show only while waiting
- Small state animations: warning, notification bell, star rating, unlock, voice input, AI typing, face scan, shutter, add to cart, gift box
- Toast: confirm without blocking; tooltip: explain an icon

## Forms and sign-in
- OTP boxes drawn with light, or grouped pill digits with sliding highlight
- Clear error line with attempts left; "Paste code"; resend countdown
- Success: card turns into a large animated tick
- Password strength feedback while typing, with a helpful hint
- Glass login card over soft 3D spheres or a photo
- Playful only, never for real sign-in: runaway button, password "thrown out"
- Stepper: split long forms into visible steps
- Autofill from a short entry (postcode lookup): less typing
- Inline edit: fix text where it is
- Upload drop zone with percentage progress
- ⚠ Gimmick: password dots fall off on a wrong password (can confuse; keep a clear error message)
- ⚠ Gimmick: throw the file into a basketball hoop to upload (always offer a normal Browse button)

## Navigation
- Bottom bar: glass lens, hop, liquid notch, expanding name pill
- Side menu: overlay, push, reveal, icon rail, expanding, accordion, two-level, floating
- Full-screen mobile menu: circle reveal, curtain drop, blinds, push back, big type, liquid blob, tile grid, pill expand
- Gooey menu: buttons split from the main one like drops; a few quick actions
- Fold down: rows unfold like paper; category lists
- Kebab popover: the three dots fly out into menu icons; row actions
- Button to panel: New grows into a create menu
- Command palette: type to jump anywhere; large desktop apps
- Mobile patterns: bottom sheet (more options), swipe actions (list items), pull to refresh (live feeds), carousel (featured picks), speed dial (one key action)

## Showpieces
- Tilting membership card with a glossy orb
- Stacked swatch cards
- WebGL glass that refracts the page (heavy; needs fallback)
- Dashboard cards that lift on hover
- Drag and drop planner (drag an item onto a day); offer a tap alternative
- Product film structure: problem, promise, product, features, payoff, outro

## Scroll effects
Use on landing and story pages, sparingly on task screens.
- Zoom out: hero shrinks as you leave it
- Blur in: content sharpens as it arrives
- Snap: one section per swipe
- Stacking cards: each lands on the last; features or steps
- Shrink header: saves space on long pages
- Tilt in: cards straighten as they enter
- Count up: numbers climb; stats

## Layouts and app patterns
- Creative layouts: card fan, stair steps, golden spiral, iso layers, zigzag path, radial ring, page flip, ripple grid, depth tunnel, paper fold, window blinds, falling blocks; for showcase sections
- Web app patterns: sidebar, confirm modal (risky actions), side drawer (details without leaving), kanban (stages), data table (compare), bulk actions (edit many)
- Dashboards: CRM, finance with AI insight card, fitness rings and charts

## Speed (tips to ask a developer or AI for)
- Fix N+1 database queries
- Add indexes for common lookups
- Cache data that rarely changes
- Lazy-load images below the fold

## UX rules
1. Pulse to confirm
2. Expand the same element instead of swapping
3. Crossfade icons with scale and blur
4. Rubber band past scroll edges
5. Reveal with masks, not only fades
6. Stage the focus: dim everything else
7. The more often it is used, the less it animates
8. Fitts: big, close targets
9. Hick: fewer choices
10. Doherty: respond within 400 ms (optimistic UI, then roll back on failure)
11. Let the next card peek so people know to swipe
12. Don't style important notices like ads; they get skipped
13. Don't make people type what you can fill in
14. Join steps with a line so they read as one group
15. Keep the main button in the same spot on every step
16. Put labels above inputs
17. Nested rounded corners: outer radius = inner radius + gap

## Technique
- CSS transitions for hover and press (120-250 ms); transform and opacity first
- Framer Motion (React) shared layout for pill glide and expand; GSAP for sequences
- Plain HTML/CSS/JS is enough for most items; View Transitions as an enhancement
- clip-path for reveals, backdrop-filter for glass, stroke-dashoffset for drawn ticks
- Honour prefers-reduced-motion; keep keyboard focus visible; 44 px touch targets
- Hover effects need a tap equivalent; test on a mid-range phone

## Ready prompts
- "Use the UI motion playbook. Audit my page and suggest 5 effects, ranked by user benefit. Don't change code yet."
- "Redesign this login/OTP screen in frosted glass with error, loading and success states. Mobile first."
- "Make my submit button morph into progress, then a drawn tick. Show failure and retry too."
- "Add a gliding tab pill and a bottom bar with expanding name pill. Keep my colours and logic."
- "Show 3 style directions for this screen as small demos before applying one."
- "Polish only: add micro-interactions, change no features, respect reduced motion."
