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
```
