# MusicFlow — Band / Musician (HTML)

An **artistic, dark** HTML template for bands & solo artists with an **embedded music player** and sticky mini player.

## Pages
- `index.html` — Hero + inline player + featured tracks
- `music.html` — Full player + playlist list (play/pause, prev/next, shuffle, repeat, seek, volume)
- `tour.html`, `about.html`, `contact.html`

## Features
- Vanilla JS **player** (`assets/player.js`) using the Web Audio `<audio>` element
- Playlist array (`window.MUSICFLOW_TRACKS`) — replace track metadata & URLs
- Sticky mini player present on every page
- Neon gradient accents, responsive, no build step

## Replace tracks
Edit `assets/player.js`:
```js
window.MUSICFLOW_TRACKS = [
  { id:'t1', title:'Song A', artist:'Your Name', cover:'path/to/cover.jpg', url:'path/to/song-a.mp3' },
  // ...
]
```

> Demo tracks use SoundHelix example MP3 URLs. Replace with your own before publishing.

## License
MIT — replace Unsplash placeholders and example tracks before publishing.
