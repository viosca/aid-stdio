# Starter SysDict Story Card: Isekai / LitRPG Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-isekai-litrpg [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: genre-isekai-litrpg
version: 1.0.0
# lang: "*" = always active; ISO code (e.g., es, de) = active only for that language
lang: *
# priority: higher wins when packs overlap (core ~15, locales ~20, genres ~50)
priority: 50
# mode: "merge" combines with lower-priority packs; "replace" overwrites whole sections
mode: merge
```
- **Description:**
```yaml
# Isekai / LitRPG overrides (multi-language safe — does NOT affect / commands)
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by EC & IE to recognize places/venues
common.venues:
  + guildhall
  + dungeon
  + floor
  + boss room
  + safe zone
  + academy
  + smithy
  + coliseum

# ec.banned_entities: block noisy system/UI nouns from generating stray Story Cards (never blocks / commands)
ec.banned_entities:
  + status
  + level
  + skill
  + skills
  + mana
  + hp
  + mp
  + xp
  + exp
  + quest
  + quests
  + inventory
  + system
  + stats
  + attribute
  + title
  + rank
  + class
  + party
  + buff
  + debuff
  + cooldown

# Language-scoped section: only active when story language is Japanese (ja)
ec.banned_entities [ja]:
  + ステータス
  + スキル
  + レベル
  + クエスト
  + インベントリ
  + マナ

# Language-scoped section: only active when story language is Spanish (es)
ec.banned_entities [es]:
  + estado
  + nivel
  + habilidad
  + misión
  + inventario
  + maná

# ec.type_aliases: maps genre/setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  guild: Organization
  party: Organization
  clan: Organization
  dungeon: Location
  floor: Location

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  system: "life as mechanics: bottlenecks, buffs, debuffs, cooldowns, scaling, and win conditions"
  raid: "teamwork as boss fight: roles, positioning, wipe risks, phase shifts, and timing"
  craft: "mastery as progression: mats, recipes, failure rates, upgrades, and synergy"
  aggro: "social risk as threat: who draws fire, stealth, kiting, taunts, and peel"
  economy: "opportunity as loot loop: drop rates, arbitrage, hoarding, sinks, and scarcity"
  boss: "major threats as encounters: telegraphs, weak points, enrage timers, and preparation"
```
