# Starter SysDict Story Card: Fantasy Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-fantasy [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
id: genre-fantasy
version: 1.0.0
lang: *
priority: 50
mode: merge
```
- **Description:**
```yaml
# Fantasy genre overrides for Entity-Cards & Inner-Entity
common.venues:
  + guildhall
  + spire
  + citadel
  + sanctum
  + keep
  + stronghold
  + catacomb
  - office

ec.banned_entities:
  + elf
  + elves
  + elven
  + dwarf
  + dwarves
  + dwarven
  + orc
  + goblin
  + mana
  - dragon

ec.type_aliases:
  sect: Organization
  coven: Organization
  order: Organization
  realm: Location

ie.frames:
  alchemy: "change and character as transmutation: dross, crucibles, catalysts, and volatility"
  covenant: "loyalty as sacred pact: vows, bindings, blood-price, heresy, and grace"
  loom: "fate and intrigue as weaving: threads, knots, tension, fraying, and pattern"
  forge: "hardship as smithing: heat, hammer blows, tempering, slag, and keen edge"
  omen: "events as portent: signs, echoes, thresholds, thinning veils, and reckoning"
  wilds: "survival as untamed land: territory, winter stores, trails, and pack order"
```
