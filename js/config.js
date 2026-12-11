/* ===== js/config.js — EDIT CONTENT HERE (this is the only file you need to touch for text/media) =====
   Use '' for "none". Persian and English both work. */
window.BIRTHDAY_CONFIG = {

  /* START welcome text — 4-5 lines, typed one after another before the swipe */
  welcomeLines: [
    'سلام عزیزم.',
    'امروز یه کم با روزهای دیگه فرق داره.',
    'یه چیزی فقط برای تو ساختم.',
    'یه ویدیو، یه آهنگ و یه پلی‌لیست توشه.',
    'وقتی آماده بودی، بکش بالا.'
  ],
  typeSpeedMs: 55,            // delay per character
  /* END welcome text */

  /* START birthday title + top text (shown sentence by sentence) */
  title: 'تولدت مبارک آیدا',
  topLines: [
    'این جمله اول متن بالای صفحه است.',
    'این جمله دوم است و بعداً ویرایش می‌شود.',
    'این جمله سوم است.',
    'این جمله چهارم است.',
    'این جمله پنجم است.'
  ],
  topLineDelayMs: 1400,       // gap between sentences
  /* END birthday title + top text */

  /* START media — local path ('media/birthday.mp4') or a direct https link */
  videoUrl: '',
  videoPoster: '',            // optional image shown before play
  spotifyUrl: 'https://open.spotify.com/',
  tracks: [                   // one or many: { title, src }
    { title: 'Dry Road', src: '' }
  ],
  /* END media */

  /* START bottom note (hidden when empty) */
  noteText: '',
  /* END bottom note */

  /* START confetti tuning */
  confetti: {
    enabled: true,
    count: 70,                // pieces on screen (mobile is capped at 50)
    colors: ['#FF8FB8','#FFE29A','#BFE8FF','#D9C2FF','#FFFFFF','#FFB3D1'],
    speed: 1,                 // 0.5 slower ... 2 faster
    sizeMin: 6, sizeMax: 12,  // piece size in px
    durationMs: 14000         // how long new pieces spawn; 0 = never stop
  }
  /* END confetti tuning */
};
