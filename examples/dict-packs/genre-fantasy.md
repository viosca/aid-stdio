# Starter SysDict Story Card: Fantasy Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-fantasy [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: genre-fantasy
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
# Fantasy genre overrides for Entity-Cards & Inner-Entity
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by EC & IE to recognize places/venues
common.venues:
  + guildhall
  + spire
  + citadel
  + sanctum
  + keep
  + stronghold
  + catacomb
  - office

# ec.banned_entities: nouns blocked from spawning stray Story Cards (never blocks / commands)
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

# ec.type_aliases: maps genre/setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  sect: Organization
  coven: Organization
  order: Organization
  realm: Location

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  alchemy: "change and character as transmutation: dross, crucibles, catalysts, and volatility"
  covenant: "loyalty as sacred pact: vows, bindings, blood-price, heresy, and grace"
  loom: "fate and intrigue as weaving: threads, knots, tension, fraying, and pattern"
  forge: "hardship as smithing: heat, hammer blows, tempering, slag, and keen edge"
  omen: "events as portent: signs, echoes, thresholds, thinning veils, and reckoning"
  wilds: "survival as untamed land: territory, winter stores, trails, and pack order"
```
