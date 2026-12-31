# Starter `SysDict` Packs — Quick Reference

Copy any starter pack into an AI Dungeon Story Card with **Type:** `SysDict` and **Keys:** *(empty)* so it leaks **0 tokens** into the LLM prompt. Toggle a pack anytime by changing `[ON]` to `[OFF]` in its Title.

> **Note:** `frames-core.md` is embedded into `Inner-Entity` at build time (comments and blank lines are automatically stripped). All other packs are standalone templates you can paste directly — `AIDDict` ignores `#` comment lines at runtime.

## Pack Index

| File | Category | `lang` | `priority` | Purpose |
| --- | --- | --- | --- | --- |
| [`frames-core.md`](frames-core.md) | Core Framing | `*` | `40` | 8 embodied senses + 23 universal Lakoff/Turner metaphor frames (auto-seeded by `Inner-Entity`) |
| [`frames-medical.md`](frames-medical.md) | Framing Pack | `*` | `50` | Medical/healer venues + 6 anatomical/triage/contagion frames |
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
