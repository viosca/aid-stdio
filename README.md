# AID-Stdio

![AID-Stdio Hero Banner](assets/aid-stdio-banner.jpg)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-success.svg)]()

Shared Unix-style `FD 0–4` I/O redirection, Story Card target routing (`>card(...)`, `>>card(...)`), targeted `state.message` toast emission (`>toast(...)`), and Multiplayer player-roster discovery (`src/aid-mp.js`) for AI Dungeon scripts.

## Modules
- `src/aid-mp.js` (`AIDMp`):
  - `cleanPlayerName(name)`
  - `discoverRoster({ info, storyCards })`
  - `resolveToastTargets(rawTargets, roster, actor)`
  - `isPlayerCharacter(name, roster)`
- `src/stdio.js` (`AIDStdio`):
  - `unwrapCommandInputWithActor(rawInput, roster)` / `unwrapCommandInput(rawInput)`
  - `parseRedirections(rawInput)` (`FD 0–4`, `&>`, `>&N`, `>toast(...)`, `>storycard(...)` / `>card(...)`, fail-closed errors)
  - `emitToast(msg, env, opts)` (single-player string + MP `AidToastEntry[]` coalescing)
  - `writeStoryCardTarget(cardSpec, text, opts)` (system/LSIv2 blacklist, `Brain` card skip, CSCP stamp preservation)
  - `routeOutput(streams, fd, ctx)` (same-card coalescing for `&>card(...)`)
  - `formatPrintf(rawArgs)`
  - Boundary helpers: `beginModuleInput`, `commitModuleCommand`, `flushModuleContext`, `flushModuleOutput`

## Build & Test
```bash
npm test
```
