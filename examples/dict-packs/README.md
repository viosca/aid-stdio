# Starter `SysDict` Packs — Quick Reference

Copy any starter pack into an AI Dungeon Story Card with **Type:** `SysDict` and **Keys:** *(empty)* so it leaks **0 tokens** into the LLM prompt. Toggle a pack anytime by changing `[ON]` to `[OFF]` in its Title.

> **Note:** `frames-core.md` is embedded into `Inner-Entity` at build time (comments and blank lines are automatically stripped). All other packs are standalone templates you can paste directly — `AIDDict` ignores `#` comment lines at runtime.

## Pack Index

| File | Category | `lang` | `priority` | Purpose |
| --- | --- | --- | --- | --- |
| [`frames-core.md`](frames-core.md) | Core Framing | `*` | `40` | 8 embodied senses + 23 universal Lakoff/Turner metaphor frames (auto-seeded by `Inner-Entity`) |
| [`frames-medical.md`](frames-medical.md) | Framing Overlay | `*` | `50` | Medical/healer venues + 6 anatomical/triage/contagion frames |
| [`frames-maritime.md`](frames-maritime.md) | Framing Overlay | `*` | `50` | Nautical venues, ranks, fleet/vessel aliases, 6 voyage/storm frames |
| [`frames-espionage.md`](frames-espionage.md) | Framing Overlay | `*` | `50` | Covert venues, operative ranks, cell/dossier aliases, 6 cipher/cover frames |
| [`frames-courtroom.md`](frames-courtroom.md) | Framing Overlay | `*` | `50` | Legal venues, court titles, trial/statute aliases, 6 precedent/verdict frames |
| [`frames-occult.md`](frames-occult.md) | Framing Overlay | `*` | `50` | Ritual venues, mystic titles, coven/relic aliases, 6 veil/sigil frames |
| [`frames-academia.md`](frames-academia.md) | Framing Overlay | `*` | `50` | Scholarly venues, academic titles, thesis/faculty aliases, 6 canon/hypothesis frames |
| [`frames-culinary.md`](frames-culinary.md) | Framing Overlay | `*` | `50` | Kitchen/hearth venues, craft titles, feast/recipe aliases, 6 simmer/ferment frames |
| [`genre-fantasy.md`](genre-fantasy.md) | Genre | `*` | `50` | Fantasy venues, banned species/terms, type aliases, 6 frames |
| [`genre-historical.md`](genre-historical.md) | Genre | `*` | `50` | Period drama venues, honorifics, banned nouns, aliases, 6 frames |
| [`genre-horror-noir.md`](genre-horror-noir.md) | Genre | `*` | `50` | Horror/mystery/noir venues, honorifics, banned nouns, aliases, 6 frames |
| [`genre-isekai-litrpg.md`](genre-isekai-litrpg.md) | Genre | `*` | `50` | LitRPG venues, multi-lang UI bans (`en`/`ja`/`es`), aliases, 6 frames |
| [`genre-modern.md`](genre-modern.md) | Genre | `*` | `50` | Modern/urban venues, banned tech nouns, aliases, 6 frames |
| [`genre-scifi.md`](genre-scifi.md) | Genre | `*` | `50` | Sci-fi venues, banned sci-fi nouns (unbans earth/moon/sun), aliases, 6 frames |
| [`genre-wasteland.md`](genre-wasteland.md) | Genre | `*` | `50` | Post-apocalyptic venues, banned survival nouns, aliases, 6 frames |
| [`locale-es.md`](locale-es.md) | Locale Template | `es` | `20` | Spanish honorifics, abbreviations, venues, bans, and IE scene rules |
| [`locale-de.md`](locale-de.md) | Locale Template | `de` | `20` | German honorifics, abbreviations, venues, bans, and IE scene rules |

## Story Card Fields (`SysDict`)

| Field | Value |
| --- | --- |
| **Title** | `Dict Pack: <id> [ON]` (switch to `[OFF]` to disable without deleting) |
| **Type** | `SysDict` (keeps pack protected and hidden from the LLM) |
| **Keys** | *(leave empty — 0 prompt leakage)* |
| **Entry** | Metadata: `id`, `version`, `lang`, `priority`, `mode` |
| **Description** | YAML-like pack body (`#` comments are ignored) |

### Entry Metadata Fields

- `id`: unique slug (e.g., `genre-fantasy`).
- `version`: semver string for tracking pack revisions.
- `lang`: `*` for always active, or an ISO language code (`es`, `de`, `ja`) so the pack activates only when that story language is active.
- `priority`: integer controlling conflict resolution — **higher wins** (typical tiers: core defaults `~15`, locales `~20`, genres `~50`, personal overrides `60+`).
- `mode`: `merge` (default — combines with lower-priority packs) or `replace` (overwrites whole sections from lower-priority packs).

### Description Syntax

- `+ item` — add an item to a list section.
- `- item` — remove an item inherited from a lower-priority pack (e.g., `- dragon` unbans `dragon`).
- `key: value` — set or override a map entry (e.g., `ec.type_aliases`, `ie.frames`, `ie.senses`).
- `section [lang]:` — restrict a single section to one language inside a multi-language pack (e.g., `ec.banned_entities [ja]:`).
- `# ...` — comment line (standalone line; ignored by `AIDDict`).

## Section Reference

| Section | Type | Used By | Purpose |
| --- | --- | --- | --- |
| `common.venues` | list | EC, IE | Location nouns for place/venue recognition |
| `common.honorifics` | list | EC, IE | Titles stripped/handled during character name detection |
| `common.abbreviations` | list | EC, IE | Dotted abbreviations that should not split sentences |
| `ec.minor_words` | list | EC | Lowercase connectors skipped in Title Case entity names |
| `ec.banned_entities` | list | EC | Nouns/UI words blocked from spawning stray Story Cards (never blocks `/` commands) |
| `ec.type_aliases` | map | EC | Maps setting nouns to canonical card types (`Organization`, `Location`, `Event`, `Thing`) |
| `ie.senses` | map | IE | Embodied sensory channels (referenced by `senses:` in character Story Card Notes) |
| `ie.frames` | map | IE | Lakoff/Turner metaphor domains (referenced by `frames:` in character Story Card Notes) |
| `ie.filler_inputs` | list | IE | Short player replies that skip generating a full NPC thought turn |
| `ie.motif_stopwords` | list | IE | Common words excluded from recurring theme/motif tracking |
| `ie.scene_depart_verbs` | list | IE | Verbs detecting when an NPC leaves a scene |
| `ie.scene_arrive_verbs` | list | IE | Verbs detecting when an NPC enters or speaks in a scene |
| `ie.scene_hearsay_terms` | list | IE | Words indicating secondhand mention rather than physical presence |
| `ie.scene_negated_phrases` | list | IE | Phrases indicating an NPC is explicitly absent |
| `ec.ui` | map | EC | Localized progress/completion notices, boot toast, and optional `help: \|` text |
| `ie.ui` | map | IE | Localized boot toast, brain-operation labels (`op_thought`, `op_memory`, etc.), and optional `help: \|` text |
| `am.ui` | map | AM | Localized boot toast and optional `help: \|` text |
| `lola.language` | map | LL | Custom/fictional language registration (emits `> Language Code: x-*`) |

---

## Create & Install Your Own Freestanding Pack

Any creator or player can author a custom `SysDict` pack — **no script edits or `Entity-Tune` registration required**. Freestanding packs work automatically with `Entity-Cards`, `Inner-Entity`, `Loca-LoLa`, and `AID-Modules`, and automatically appear under **`Other SysDict cards`** in `/et list` when `Entity-Tune` is loaded.

### 1. Create the Story Card in AI Dungeon
- **Title:** `Dict Pack: <your-id> [ON]` *(change `[ON]` to `[OFF]` anytime to disable without deleting)*
- **Type:** `SysDict` *(protects the card from accidental edits/writes and keeps it hidden from the LLM)*
- **Keys (Triggers):** *(leave completely empty — **0 prompt token leakage**)*

### 2. Paste This Starter Template

**Entry:**
```text
# Change [ON] to [OFF] in the Title to pause this pack without deleting it.
id: my-world
version: 1.0.0
# lang: "*" = always active; ISO code (e.g., es, de, ja, x-elvish) = active only for that language
lang: *
# priority: 20-30 locale tweaks | 50 genre parity | 60+ override built-in packs
priority: 60
# mode: merge (default — combines with lower-priority packs) | replace (overwrites whole sections)
mode: merge
```

**Description:**
```yaml
# Remove any section you do not need. Lines starting with "#" are ignored.

# Location nouns for Entity-Cards & Inner-Entity place detection
common.venues:
  + skyship
  + cloudport
  - office

# Role/rank titles stripped during character name detection
common.honorifics:
  + captain
  + navigator

# Nouns blocked from spawning stray Story Cards (never blocks / commands)
ec.banned_entities:
  + aether
  - dragon

# Optional language-scoped section (only active when story language is Spanish)
ec.banned_entities [es]:
  + éter

# Map setting nouns to canonical Entity-Cards types (Organization, Location, Event, Thing)
ec.type_aliases:
  armada: Organization
  airship: Thing

# Custom Lakoff/Turner metaphor frames for Inner-Entity (referenced in character Notes: "frames:")
ie.frames:
  horizon: "ambition as sky travel: altitude, headwinds, ballast, drift, and cloudbanks"
  compass: "trust as navigation: bearings, false north, charted lanes, and dead reckoning"

# Optional custom UI / toast override (any omitted key falls back to English)
# See "UI & Toast Key Reference" below for all supported keys & placeholders.
# ec.ui:
#   gen_done: "Logged \"{title}\"{type} (100%) in the ship's manifest."
```

### 3. Verify & Share
- **Verify with `Entity-Tune` (if installed):**
  - Run `/et list` — your card should appear under `Other SysDict cards: my-world [ON]`.
  - Run `/et explain aether` (or any term you added/removed) — confirms `ACTIVE [+my-world]` or `removed [-my-world]` and shows priority resolution order.
- **Verify without `Entity-Tune`:**
  - Any `Entity-Cards` / `Inner-Entity` turn reads `SysDict` cards directly via `AIDDict` (check `/ec -i` or `/ie -i` if needed).
- **Sharing with scenario players:**
  - Include the `SysDict` card directly in your published **scenario's Story Cards** — players get your custom rules automatically on Turn 1 with zero setup!
- **Choosing `priority`:**
  - `20–30`: single-language locale tweaks or custom `lola.language` conlangs.
  - `50`: community genre/overlay packs matching the built-in pack tier.
  - `60+`: scenario-specific or personal overrides meant to win over built-in packs.

---

## UI & Toast Key Reference

Any omitted key falls back cleanly to English. Multi-line `help` overrides support YAML block scalars (`help: |`). Diagnostic commands (`-i`, `-v`, error traces) intentionally remain in English for consistent bug reports.

### `ec.ui` (`Entity-Cards`)

| Key | Placeholders | Default (English) |
| --- | --- | --- |
| `boot_loaded` | `{version}`, `{git}` | `[Entity-Cards] Ver.{version} ({git}) loaded` |
| `gen_done` | `{title}`, `{type}` | `Generated "{title}"{type} (100%): Card added to Story Cards!` |
| `gen_done_generic` | *(none)* | `Generated Story Card (100%)!` |
| `comp_done` | `{title}` | `Compressed memories for "{title}" (100%)!` |
| `comp_done_generic` | *(none)* | `Compressed card memories (100%)!` |
| `ready_next` | `{done}` | `[Entity-Cards] {done} Ready for your next action.` |
| `inline_next` | `{done}` | `>>> {done} You may now take your next action (Do, Say, Story). <<<` |
| `generating_prefix` | `{title}`, `{type}` | `Generating "{title}"{type}: ` |
| `compressing_prefix` | `{title}`, `{type}` | `Compressing "{title}"{type}: ` |
| `progress_toast` | `{prefix}`, `{percent}` | `[Entity-Cards] {prefix}Progress: {percent}% (Click Continue)` |
| `progress_inline` | `{prefix}`, `{percent}` | `>>> {prefix}please select "continue" ({percent}%) <<<` |
| `cmd_trigger_set` | `{trigger}` | `Card creation trigger set to: {trigger}` |
| `cmd_card_lang_set` | `{lang}` | `Card value language set to: {lang}` |
| `cmd_mode_set` | `{mode}` | `Switched to {mode}` |
| `cmd_preset_set` | `{preset}` | `Set to {preset}` |
| `cmd_abort_done` | `{title}` | `Card generation for "{title}" was aborted.` |
| `cmd_abort_idle` | *(none)* | `No card generation or compression is currently in progress.` |
| `help` | *(none)* | Built-in `/ec -h` help text *(supports `help: \|`)* |

### `ie.ui` (`Inner-Entity`)

| Key | Placeholders | Default (English) |
| --- | --- | --- |
| `boot_loaded` | `{version}`, `{git}` | `[Inner-Entity] {version} ({git}) loaded` |
| `op_thought` | *(none)* | `THOUGHT` *(dynamic `op_<op>` lookup)* |
| `op_memory` | *(none)* | `MEMORY` |
| `op_goal` | *(none)* | `GOAL` |
| `op_rename` | *(none)* | `RENAME` |
| `op_forget` | *(none)* | `FORGET` |
| `help` | *(none)* | Built-in `/ie -h` help text *(supports `help: \|`)* |

### `am.ui` (`AID-Modules`)

| Key | Placeholders | Default (English) |
| --- | --- | --- |
| `boot_loaded` | `{version}`, `{git}` | `aid-modules v{version}{git} loaded` |
| `help` | *(none)* | Built-in `/aid-modules -h` help text *(supports `help: \|`)* |

### `lola.ui` (`Loca-LoLa`) & `et.ui` (`Entity-Tune`)

| Namespace | Key | Default |
| --- | --- | --- |
| `lola.ui` | `help` | Built-in `/lola -h` help text *(supports `help: \|`)* |
| `et.ui` | `help` | Built-in `/et -h` help text *(supports `help: \|`)* |
