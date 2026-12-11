## Todo

## Backlog

- cover/metadata rescan: new command that rescans existing albums to look for updated covers/metadata;
  if found new, update the rows. UI: will be a custom button.

- guard against interpolation sql

- player: wavebar instead of plain progress
- player: sleep
- put the list of hotkeys somewhere?

- bug: console warning about react/base-ui

- tests?

- release 1:
  - asset protocol scope hardcoded to `$HOME/Music/mp3` (`tauri.conf.json`, `capabilities/default.json`);
    audio/covers outside it likely fail in release build. Also update stale doc comment in `scan.rs`.
  - check if an album has been moved and update path in db (tbd on scan or on start?)
  - validate music path with zod (`useMusicPath.ts`, `db/settings.ts`)
  - macOS signing/notarization
