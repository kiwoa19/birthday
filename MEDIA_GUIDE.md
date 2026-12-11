# Media guide (iPhone-safe)

## Video
- Format: **MP4, H.264 video + AAC audio**. This plays on every iPhone. Avoid .mov from other tools, .webm, and HEVC-only files.
- Size: 720p–1080p, ideally under 50 MB. GitHub rejects files over 100 MB and Vercel's static limits are tight, so use cloud hosting for anything bigger.
- Local: put it at `media/birthday.mp4` and set `videoUrl: 'media/birthday.mp4'`. Lowercase names, no spaces.
- Cloud (Cloudinary etc.): use the **direct file link ending in .mp4**, not a share page. Set it as `videoUrl`.
- Inline playback is already enabled (`playsinline`), so iPhone plays it in the page instead of forcing full screen.

## MP3 songs
- Format: **MP3, 128–192 kbps** (about 1–2 MB per minute). Local: `media/dry-road.mp3`. Cloud: direct link ending in `.mp3`.
- iOS never autoplays audio: the listener must tap play. The page already primes audio on the first swipe or tap, so tapping play works reliably.

## Download behavior
- Files on your own site (local paths) download normally.
- Links on another domain may open in the browser instead of downloading, because browsers ignore the `download` attribute across sites. For Cloudinary, add `fl_attachment` to the URL (`.../upload/fl_attachment/v123/file.mp4`) to force a download.
- On iPhone, a download goes to the Files app; users can also long-press the player.

## Checklist before sending
Test the link on a real iPhone over mobile data, check sound is on (silent switch only affects some sounds), and confirm the video plays without a tap-to-load delay.
