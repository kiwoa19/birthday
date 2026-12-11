# birthday (Page 2)

Static site, no build step. Structure:
```
index.html        page skeleton (sections marked START/END)
css/styles.css    fonts, colors, layout, motion
js/config.js      ALL text, media links, confetti settings  <- edit this most
js/main.js        behavior (typing, swipe, circular reveal, confetti, audio)
fonts/            your attached .woff files
media/            optional: your own video / mp3 (create the folder)
```

## 1. Deploy and keep the permanent URL
1. Create a new GitHub repo `birthday`, upload everything in this folder (keep the folders).
2. vercel.com → Add New → Project → import the repo → Framework "Other" → Deploy.
3. Your URL is `https://<project>.vercel.app` (Settings → Domains to rename it before printing). It never changes when you update files.
4. Any commit to `main` redeploys in about a minute.

## 2. Fonts
- Files: `fonts/Shazde-Medium.woff` (body, welcome, top text) and `fonts/HastiFaNum-Heavy.woff` (title).
- To swap: put the new file in `fonts/`, edit the `url()` and name in the two `@font-face` rules at the top of `css/styles.css`, and update the matching `<link rel="preload">` lines in `index.html`.
- To choose which font does what: change the four variables in `:root` (`--font-title`, `--font-greeting`, `--font-top`, `--font-body`). Use the same family in all four to unify.
- `.woff2` is smaller and preferred if you have it: use `format('woff2')`.

## 3. Edit texts
All in `js/config.js`: `welcomeLines` (4–5 typed lines), `title`, `topLines` (appear sentence by sentence), `noteText` (small bottom note; leave `''` to hide). Edit directly on GitHub (pencil icon → Commit).
- Speed: `typeSpeedMs`, `topLineDelayMs`.
- The page is `lang="fa" dir="rtl"`. An English line inside Persian text still displays correctly.

## 4. Add or change video, songs, Spotify after deploy
Edit `js/config.js` on GitHub and commit; the same URL updates:
- `videoUrl`: `'media/birthday.mp4'` (uploaded to the repo) or a direct https link (Cloudinary etc.). `videoPoster` is optional.
- `tracks`: `{ title: 'Name', src: 'media/song.mp3' }`; add more objects for more songs.
- `spotifyUrl`: Spotify → playlist → Share → Copy link.
See `MEDIA_GUIDE.md` for sizes, formats and iPhone notes.

## 5. Confetti and sections
`confetti` block in `config.js`: `count`, `colors`, `speed`, `sizeMin/sizeMax`, `durationMs` (0 = never stops), `enabled: false` to turn off. Shapes and motion are in the "confetti" section of `js/main.js` (`makePiece`, `tick`). Each section in HTML, CSS and JS is wrapped in `START` / `END` comments, so you can search for a name (e.g. `spotify`) to find all three places.
