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

## Usage

### 1. Ecosystem Role (`aid-modules`)
`AID-Stdio` is embedded directly into [`aid-modules`](https://github.com/viosca/aid-modules) (as well as `Entity-Cards` and `Inner-Entity`) to power Unix-style FD redirections (`0>null`, `>toast`, `>toast(actor)`, `>llm`, `>-toast`, `>+action`, `2>null`, `>>card`, `4>card`) and multiplayer roster discovery (`AIDMp`).

### 2. Standalone Usage in Your Own Script
To add stdio redirection syntax to any standalone AI Dungeon script, bundle [library-aid-stdio.js](library-aid-stdio.js) into your **Shared Library** (or add this repo as a git submodule) and wire the 4 lifecycle helpers:

```js
// Shared Library: paste library-aid-stdio.js above your script
const MOD_ID = "my-script";

// onInput(text):
const turnCtx = AIDStdio.beginModuleInput(MOD_ID, text, { state, info, storyCards });
if (turnCtx.isSlash && /^\/mycmd\b/i.test(turnCtx.cleanCommand)) {
  const stdout = handleMyCommand(turnCtx.cleanArgs);
  const res = AIDStdio.commitModuleCommand(MOD_ID, turnCtx, { stdout, env: { state, info, storyCards } });
  text = res.text; // suppresses input echo (e.g. "\u200B") when 0>null or >-toast is used
}

// onModelContext(text, stop):
const ctxRes = AIDStdio.flushModuleContext(MOD_ID, text, stop, { state, info, storyCards });
text = ctxRes.text;
stop = ctxRes.stop;

// onOutput(text):
const outRes = AIDStdio.flushModuleOutput(MOD_ID, text, { state, info, storyCards });
if (outRes.handled) {
  text = outRes.text;
}
```

### 3. Working with `aid-modules` in a Multi-Slot Waterfall
In AI Dungeon, each script slot runs in its own isolated QuickJS VM, so `globalThis.AIDStdio` is not shared across slots. Instead, slots coordinate over `state._aid_fd` and CSCP (`setShellTurn` / `getShellTurn` + `shell-llm` task lock):

- **Full support (standalone + waterfall):** Bundle `library-aid-stdio.js` in your slot and call the `AIDStdio` boundary helpers above. `beginModuleInput` / `commitModuleCommand` automatically pick up CSCP shell turns and coordinate `state._aid_fd` with `aid-modules` regardless of slot order.
- **Minimal footprint (`~15 lines`, requires `aid-modules` upstream):** If you want to keep your slot tiny (like `aid-lsi`), register your command prefix with CSCP/`state._aid_modules` and check `state._aid_fd` directly:
  ```js
  const fd = state?._aid_fd?.ownerMod === MOD_ID ? state._aid_fd : null;
  const cmd = fd?.cleanCommand || text;
  // ...produce reply...
  if (fd) fd.stdout = reply;
  else state.message = reply;
  ```

## Build & Test
```bash
npm test
```
