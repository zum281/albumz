# Albumz

I quit Spotify and wanted something to track/rate my music. This scans a provided directory, then lists albums, and lets you rate them and mark as listened.

## Screenshots

![Albumz library](screenshots/albumz.png)
![Albumz player](screenshots/player.png)

## Quick start

```sh
pnpm install
pnpm tauri dev
```

Build:

```sh
pnpm tauri build
```

## Music library

The app expects the scanned directory to have this layout (it's the default output of [MusicBrainz Picard](https://picard.musicbrainz.org/)):

```
Music/
  Artist/
    Album/
      01 Track.mp3
      02 Track.mp3
      03 Track.mp3
```

- Supported formats: `mp3`, `wav`, `aac`, `m4a`.
- Albums with fewer than 3 tracks are skipped.
- `Various Artists` directory is skipped.

## Platform support

macOS only for now.

## macOS

The app is not notarized by Apple.
