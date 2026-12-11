## Todo

## Backlog

- cover/metadata rescan: new command that rescans existing albums to look for updated covers/metadata;
  if found new, update the rows. UI: will be a custom button.

- guard against interpolation sql

- player: wavebar instead of plain progress
- player: sleep
- put the list of hotkeys somewhere?

- bug: console warning about react/base-ui

- check if an album has been moved and update path in db (tbd on scan or on start?)

- tests?

- release 1:
  - scan: case-insensitive extension match (`scan.rs:147` skips `Song.MP3`)
  - README: expected folder layout (`Artist/Album/tracks`), supported formats (`mp3`, `wav`, `aac`, `m4a`),
    minimum 3 tracks per album (`TRACK_COUNT_THRESHOLD`, `scan.rs:7`), macOS only for now
  - check whether a LICENSE file exists, add one if not
  - final `pnpm tauri build` test as a fresh user (clear app data, pick folder outside `~/Music/mp3`, scan, play)
  - tag `v0.1.0`, GitHub release with the `.dmg` attached

- bundle:
  [plugin builtin:vite-reporter]
  (!) Some chunks are larger than 500 kB after minification. Consider:
  - Using dynamic import() to code-split the application
  - Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
  - Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
