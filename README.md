# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg"><img src="docs/logo.svg" alt="" width="32" height="32" align="absmiddle"></picture> BluAlbum

[![Proudly Vibe Coded](https://vibecoded.fyi/badges/flat/main/proudly-vibe-coded.svg)](https://vibecoded.fyi/) [![UI tests](https://github.com/ogig33/blu-album/actions/workflows/ui-tests.yml/badge.svg?branch=main)](https://github.com/ogig33/blu-album/actions/workflows/ui-tests.yml) [![Lint](https://github.com/ogig33/blu-album/actions/workflows/lint.yml/badge.svg?branch=main)](https://github.com/ogig33/blu-album/actions/workflows/lint.yml) [![Format](https://github.com/ogig33/blu-album/actions/workflows/format.yml/badge.svg?branch=main)](https://github.com/ogig33/blu-album/actions/workflows/format.yml) [![CodeQL](https://github.com/ogig33/blu-album/actions/workflows/github-code-scanning/codeql/badge.svg?branch=main)](https://github.com/ogig33/blu-album/actions/workflows/github-code-scanning/codeql)

**Album player for BluOS devices.** A single HTML file that turns the local music library of a BluOS player (Bluesound, NAD) into an album wall: browse your albums by cover, search them, filter them, look at the details and play them, right from your browser.

![BluAlbum: album wall filtered by CD quality, with the player bar at the bottom](docs/screenshots/light-main-view.jpg)

## Features

- **Browse** your BluOS player's local music library (network share and USB drive), loaded lazily
- **Filter:** albums by All, Favourites, New, quality (HD, CD, MQA), decades, genres, playlists
- **Search:** for album titles, track artists, album artists, composers
- **Sort:** albums by album title, album artist, release year or randomly
- **Quick album actions:** play, add to the queue, mark as favourite
- **Random album:** play or add to queue for whole collection and any filter
- **Album details:** year, quality, format, bit depth, sample rate, average bitrate, artist per track, number of tracks, playing time, breakdown of multi-disc albums
- **Playlists:** BluOS and library playlists play, add to queue, list tracks; favourite library playlists also in Favourites
- **Queue:** shuffle, repeat, reorder tracks by drag and drop, remove tracks, clear; adjustable panel width
- **Player bar:** play/pause, previous/next, seek, volume, show current player listening mode
- **Full-screen view:** focus on album art and current track; any album cover in full screen from its popup
- **Settings:** select music sources, enable filtering options, cover size, appearance, split artist names

## Use it

1. Download the latest release
2. Open it in your browser. Phones and tablets cannot open a local HTML file: serve it from a web server in your home network, e.g. a NAS or `python3 -m http.server` on a computer, and open `http://<server>:<port>/blualbum.html`.
3. Enter the IP address of your player, e.g. `192.168.1.50`, and press **Connect**.
   You find the address in the BluOS Controller app under **Settings > Diagnostics**
   or in your router's device list.

BluAlbum talks to the player directly in your home network (`http://<player>:11000`).
Nothing is installed and no data leaves your network, except when you click
**Check for updates** in the about popup: then BluAlbum asks GitHub for the latest release.
Settings such as the last IP address and the design are kept in the browser's local storage.

## Requirements

- A BluOS player in your local network
- a local music library (network share and/or a USB drive) setup at your player with proper tagging: see the [library guidance](docs/blu-album-library-guidance.md)
- A current browser: Safari, Chrome, Edge or Firefox on a computer; Safari on iPhone and iPad

Tested with BluOS 4.18.26 on a Bluesound Powernode, with Safari, Chrome, Microsoft Edge and Firefox on macOS, Windows and Linux, and with Safari on iPhone and iPad ([tests](tests/README.md)).

## Development

Everything is in [`blualbum.html`](blualbum.html): CSS, HTML and plain JavaScript, no build
step and no dependencies. The script is split into modules, listed at its top.

Tests and checks: UI tests (Playwright, against a mock player), API tests (against a real player), and lint, format and CodeQL on GitHub. Test concept, environments and how to run them: [`tests/README.md`](tests/README.md).

## License

[MIT](LICENSE) © 2026 Ingmar Gebert
