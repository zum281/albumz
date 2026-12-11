## Todo

- validate music path with zod (`useMusicPath.ts`, `db/settings.ts`)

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
  - macOS signing/notarization

- bundle:
  [plugin builtin:vite-reporter]
  (!) Some chunks are larger than 500 kB after minification. Consider:
  - Using dynamic import() to code-split the application
  - Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
  - Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
