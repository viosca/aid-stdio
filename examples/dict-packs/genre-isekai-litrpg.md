# Starter SysDict Story Card: Isekai / LitRPG Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-isekai-litrpg [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
id: genre-isekai-litrpg
version: 1.0.0
lang: *
priority: 50
mode: merge
```
- **Description:**
```yaml
# Isekai / LitRPG overrides (multi-language safe — does NOT affect / commands)
common.venues:
  + guildhall
  + dungeon
  + floor
  + boss room
  + safe zone
  + academy
  + smithy
  + coliseum

# Block noisy system/UI nouns from generating stray Story Cards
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

ec.banned_entities [ja]:
  + ステータス
  + スキル
  + レベル
  + クエスト
  + インベントリ
  + マナ

ec.banned_entities [es]:
  + estado
  + nivel
  + habilidad
  + misión
  + inventario
  + maná

ec.type_aliases:
  guild: Organization
  party: Organization
  clan: Organization
  dungeon: Location
  floor: Location

ie.frames:
  system: "life as mechanics: bottlenecks, buffs, debuffs, cooldowns, scaling, and win conditions"
  raid: "teamwork as boss fight: roles, positioning, wipe risks, phase shifts, and timing"
  craft: "mastery as progression: mats, recipes, failure rates, upgrades, and synergy"
  aggro: "social risk as threat: who draws fire, stealth, kiting, taunts, and peel"
  economy: "opportunity as loot loop: drop rates, arbitrage, hoarding, sinks, and scarcity"
  boss: "major threats as encounters: telegraphs, weak points, enrage timers, and preparation"
```
