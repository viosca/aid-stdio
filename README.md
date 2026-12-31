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
- `src/container.js` (`Container`):
  - Generic delimiter wrapping (`{}`, `[]`, `<>`, custom) + `wrapContextLore`
- `src/aid-dict.js` (`AIDDict`):
  - Modular Dictionary Pack registry & lazy per-namespace resolver (`getList`, `getSet`, `getMap`, `has`, `getRegex`, `setActiveLang`, `getActiveLang`, `listPacks`, `explain`)
  - Shared `SysDict` Story Card lifecycle helpers (`findPackCard`, `seedPacks`, `setPackEnabled`, `resetPack`, `getCatalogStatus`) used by `Inner-Entity`, `Loca-LoLa`, and `Entity-Tune`
  - Canonical `common.*` baseline (`common.venues`, `common.honorifics`, `common.abbreviations`, `common.ooc_markers`, `common.pe_headings`, `common.non_person_types`, `common.reserved_cards`)
  - Strict subset-YAML (`+` / `-` / `k: v`, per-section `[lang]` tags, `key: |` block scalars) and JSON opt-in parser for plaintext `type: "SysDict"` Story Cards (`keys: ""` = zero LLM leakage)
  - Starter templates & quick-reference index in [examples/dict-packs/README.md](examples/dict-packs/README.md) (`frames-core.md`, `frames-medical.md`, `frames-maritime.md`, `frames-espionage.md`, `frames-courtroom.md`, `frames-occult.md`, `frames-academia.md`, `frames-culinary.md`, `genre-fantasy.md`, `genre-modern.md`, `genre-scifi.md`, `genre-isekai-litrpg.md`, `genre-historical.md`, `genre-horror-noir.md`, `genre-wasteland.md`, `locale-es.md`, `locale-de.md`)
  - Cognitive metaphor & sensory namespaces (`ie.frames`, `ie.senses`) consumed by `Inner-Entity` when framing is enabled
- `src/stdio.js` (`AIDStdio`):
  - `unwrapCommandInputWithActor(rawInput, roster)` / `unwrapCommandInput(rawInput)`
  - `parseRedirections(rawInput)` (`FD 0–4`, `&>`, `>&N`, `>toast(...)`, `>storycard(...)` / `>card(...)`, fail-closed errors)
  - `emitToast(msg, env, opts)` (single-player string + MP `AidToastEntry[]` coalescing)
  - `writeStoryCardTarget(cardSpec, text, opts)` (system/LSIv2 blacklist, `Brain` card skip, CSCP stamp preservation)
  - `routeOutput(streams, fd, ctx)` (same-card coalescing for `&>card(...)`)
  - `formatPrintf(rawArgs)`
  - Boundary helpers: `beginModuleInput`, `commitModuleCommand`, `flushModuleContext`, `flushModuleOutput`

## In-Game Usage (Players & DMs)

During gameplay, any supported slash command (such as `/ie`, `/ec`, `/aid-modules`, `/print`, or `/printf`) can use Unix-style FD redirections at the end of the command. This is especially useful in **Multiplayer** or **DM-led** adventures where a DM wants to inspect state, trigger card generation, or whisper/route notes without cluttering the story log.

### FD `0–4` Reference

| FD | Stream | Default | Common Targets / Helpers |
| :--- | :--- | :--- | :--- |
| **`0`** | **Input (`stdin`)** | `default` (`action`) | `0>null` (suppress `> You /cmd` echo with `\u200B`), `0>action` |
| **`1`** | **Command Output (`stdout`)** | `default` (`action`) | `>toast`, `>toast(actor)`, `>action`, `>llm`, `>null`, `>card("Title", field)`, `>>card(...)` |
| **`2`** | **Errors / Warnings (`stderr`)** | `default` (`toast`) | `2>toast`, `2>toast(actor)`, `2>action`, `2>llm`, `2>null`, `2>&1`, `2>card(...)` |
| **`3`** | **LLM Context (`stdllm`)** | `llm` | `3>llm`, `3>toast`, `3>action`, `3>null`, `3>card(...)` |
| **`4`** | **AI Continuation (`llmOut`)** | *(AI turn only)* | `4>card("Title", field)`, `4>>card(...)`, `4>toast(...)`, `4>null` |

**Shorthands & Helpers:**
- `>-toast` (`0>null >toast`) — Suppresses the player input echo and delivers output privately as a toast.
- `>+action` (`0>null >action`) — Suppresses the input echo and prints only the command output into the story.
- `&>target` — Redirects both `FD 1` and `FD 2` to `target` (e.g., `&>null`, `&>toast`, `&>>card("DM Log", notes)`).
- `storycard(...)` is an alias for `card(...)`; fields can be `entry` (default) or `notes` (`description`).

### Gameplay & DM Examples
- **Silent diagnostics (no story clutter):**
  ```text
  /ie -i >-toast
  ```
- **DM-only toast to a specific player (or group) in Multiplayer:**
  ```text
  /ec -i >toast(Sam)
  /printf "Check your inventory." >-toast(Sam, Alex)
  ```
- **Whisper a note to the Story LLM without printing it in the story:**
  ```text
  /printf "Remember that the vault door is rigged." 0>null >llm
  ```
- **Log command output or AI continuation directly into a Story Card:**
  ```text
  /ie -s >>card("DM Notes", notes)
  /ie --think "Elena" 4>>card("Scene Log", entry)
  ```
- **Silence everything (both output and errors):**
  ```text
  /ec -p "Guard" 0>null &>null
  ```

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
