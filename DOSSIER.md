# شناسنامه جامع پروژه — صفحه ۲ (`birthday`)

**Purpose:** a birthday gift page with a permanent URL (own GitHub repo + Vercel), printable now, filled in over 3–4 days. Separate from Page 1 `lastone`; same modular, commented structure.

## Visual system
Stage 1 cream `#FFF6EE`; birthday view pastel pink `#FFD6E7`; ink `#4A2B3A`. Cards cream, 24px radius, soft shadow. No language switcher; entire page is `lang="fa" dir="rtl"`. Fonts: HastiFaNum Heavy (title), Shazde Medium (everything else), set by four CSS variables.

## Motion flow
1. Fonts load, then welcome lines are typed character by character with a caret.
2. "بکش بالا" fades in: plain text, no box, no shadow, no lift; hover only shifts color/opacity, with a focus outline.
3. Swipe up (40px), wheel, click, or key triggers a circular reveal from the touch point into the pink view (1.4s).
4. Confetti falls (canvas, `pointer-events:none`, capped at 50 pieces on phones, 2x pixel-ratio cap) and stops after `durationMs`.
5. Title fades in, then top text appears sentence by sentence.
6. Video, Spotify, and audio cards lift 4px with a deeper shadow on hover/focus only.

## iOS details
`100dvh`, `env(safe-area-inset-*)`, `overscroll-behavior:none` and touchmove blocking on stage 1 (no pull-to-refresh), `playsinline`, silent audio priming on the first gesture, no horizontal overflow. Reduced-motion users get near-instant transitions and no confetti.

## Files
`index.html`, `css/styles.css`, `js/config.js`, `js/main.js`, `fonts/`, `README.md`, `MEDIA_GUIDE.md`, `DOSSIER.md`, optional `media/`.

## Configuration points
`js/config.js` (texts, title, note, video, tracks, Spotify, confetti), `:root` variables and `@font-face` in `styles.css`.

## Tested
Chromium at iPhone 13 and 1280×800 desktop sizes: no console errors, both fonts loaded, swipe and click reveal work, all five lines appear, no horizontal overflow. Not tested: real Safari on a physical iPhone, and real video/MP3 files (placeholders only).
