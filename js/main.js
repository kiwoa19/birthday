/* ===== js/main.js — behavior. Content lives in js/config.js ===== */
(function () {
  'use strict';
  var C = window.BIRTHDAY_CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== START fill content from config ===== */
  $('title').textContent = C.title;
  function setMedia(url, el, ph, dl) {
    if (!url) return;
    el.src = url; el.classList.remove('hide');
    if (ph) ph.classList.add('hide');
    dl.href = url; dl.removeAttribute('aria-disabled');
  }
  var video = $('video');
  if (C.videoPoster) video.poster = C.videoPoster;
  setMedia(C.videoUrl, video, $('videoPh'), $('videoDl'));
  $('spotify').href = C.spotifyUrl || '#';
  if (C.noteText) { $('note').textContent = C.noteText; $('note').classList.remove('hide'); }
  /* END fill content */

  /* ===== START audio tracks (one card each; only one plays at a time) ===== */
  var audios = [];
  C.tracks.forEach(function (t) {
    var card = document.createElement('div'); card.className = 'card lift track';
    var name = document.createElement('b'); name.dir = 'auto'; name.textContent = t.title; card.appendChild(name);
    if (t.src) {
      var a = document.createElement('audio');
      a.controls = true; a.preload = 'metadata'; a.src = t.src; a.style.width = '100%';
      a.addEventListener('play', function () { audios.forEach(function (o) { if (o !== a) o.pause(); }); });
      audios.push(a); card.appendChild(a);
      var dl = document.createElement('a'); dl.href = t.src; dl.download = ''; dl.textContent = 'دانلود MP3'; card.appendChild(dl);
    } else {
      var ph = document.createElement('span'); ph.className = 'ph'; ph.textContent = 'فایل MP3 شما به‌زودی اینجا قرار می‌گیرد'; card.appendChild(ph);
    }
    $('tracks').appendChild(card);
  });
  /* iOS audio unlock: first tap "primes" each audio element silently so later taps on the player always work */
  var unlocked = false;
  function unlockAudio() {
    if (unlocked) return; unlocked = true;
    audios.forEach(function (a) {
      try { a.muted = true; var p = a.play(); if (p && p.then) p.then(function () { a.pause(); a.currentTime = 0; a.muted = false; }).catch(function () { a.muted = false; }); }
      catch (e) { a.muted = false; }
    });
  }
  /* END audio tracks */

  /* ===== START stage 1: typed welcome text ===== */
  var typed = $('typed'), cue = $('cue'), opened = false;
  async function typeWelcome() {
    for (var i = 0; i < C.welcomeLines.length; i++) {
      var p = document.createElement('p'); typed.appendChild(p);
      if (reduce) { p.textContent = C.welcomeLines[i]; continue; }
      p.className = 'cur';
      var chars = Array.from(C.welcomeLines[i]);
      for (var k = 0; k < chars.length; k++) { p.textContent += chars[k]; await sleep(C.typeSpeedMs); }
      p.classList.remove('cur'); await sleep(350);
    }
    cue.classList.add('on');
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(typeWelcome);
  /* END stage 1 */

  /* ===== START stage 2: circular reveal ===== */
  var bday = $('birthday');
  function openBirthday(x, y) {
    if (opened) return; opened = true;
    unlockAudio();
    var w = innerWidth, h = innerHeight;
    if (x == null) { var r = cue.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    var rmax = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y))) + 20;
    bday.style.setProperty('--rx', x + 'px'); bday.style.setProperty('--ry', y + 'px');
    bday.getBoundingClientRect();                 // force style flush so the transition runs
    bday.classList.add('open'); bday.setAttribute('aria-hidden', 'false');
    bday.style.setProperty('--rr', rmax + 'px');
    $('welcome').classList.add('gone');
    setTimeout(startConfetti, reduce ? 0 : 600);
    setTimeout(revealText, reduce ? 0 : 900);
  }
  cue.addEventListener('click', function (e) { openBirthday(e.clientX || null, e.clientY || null); });
  /* swipe up (touch), wheel, keyboard — all ignored once opened */
  var sx = 0, sy = 0;
  addEventListener('touchstart', function (e) { if (opened) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', function (e) { if (!opened) e.preventDefault(); }, { passive: false }); // blocks pull-to-refresh/rubber-band on stage 1
  addEventListener('touchend', function (e) {
    if (opened) return; var t = e.changedTouches[0];
    if (sy - t.clientY > 40 && Math.abs(t.clientX - sx) < 120) openBirthday(t.clientX, t.clientY);
  }, { passive: true });
  addEventListener('wheel', function (e) { if (!opened && e.deltaY > 10) openBirthday(); }, { passive: true });
  addEventListener('keydown', function (e) { if (!opened && ['ArrowUp', 'ArrowDown', 'PageDown', ' '].indexOf(e.key) > -1 && e.target === document.body) openBirthday(); });
  /* END stage 2 */

  /* ===== START stage 3: title + sentence-by-sentence top text ===== */
  async function revealText() {
    $('title').classList.add('show');
    var box = $('topText');
    for (var i = 0; i < C.topLines.length; i++) {
      var p = document.createElement('p'); p.textContent = C.topLines[i]; box.appendChild(p);
      p.getBoundingClientRect(); p.classList.add('show');
      if (!reduce) await sleep(C.topLineDelayMs);
    }
  }
  /* END stage 3 */

  /* ===== START confetti (canvas, falling paper pieces) ===== */
  var cv = $('confetti'), ctx = cv.getContext('2d'), pieces = [], running = false, spawnUntil = 0, W = 0, H = 0, dpr = 1;
  function resize() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  addEventListener('resize', resize); resize();
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function makePiece(fromTop) {
    var c = C.confetti, s = rnd(c.sizeMin, c.sizeMax);
    return { x: rnd(0, W), y: fromTop ? rnd(-40, -10) : rnd(-H, 0), w: s, h: s * rnd(.4, .9), vy: rnd(.6, 1.6) * c.speed, vx: rnd(-.3, .3), sway: rnd(.5, 1.5), ph: rnd(0, 6.28), r: rnd(0, 6.28), vr: rnd(-.04, .04), col: c.colors[(Math.random() * c.colors.length) | 0] };
  }
  function startConfetti() {
    var c = C.confetti; if (!c.enabled || reduce || running) return;
    var n = Math.min(c.count, W < 500 ? 50 : c.count);
    for (var i = 0; i < n; i++) pieces.push(makePiece(false));
    spawnUntil = c.durationMs ? performance.now() + c.durationMs : Infinity; running = true; requestAnimationFrame(tick);
  }
  function tick(t) {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    for (var i = pieces.length - 1; i >= 0; i--) {
      var p = pieces[i]; p.y += p.vy; p.ph += .03; p.x += p.vx + Math.sin(p.ph) * p.sway * .5; p.r += p.vr;
      if (p.y > H + 20) { if (t < spawnUntil) pieces[i] = makePiece(true); else pieces.splice(i, 1); continue; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    }
    if (!pieces.length) { running = false; ctx.clearRect(0, 0, W, H); return; }
    requestAnimationFrame(tick);
  }
  /* requestAnimationFrame pauses by itself in hidden tabs, so no extra battery handling is needed */
  /* END confetti */
})();
