# Starter SysDict Story Card: Sci-Fi Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-scifi [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
id: genre-scifi
version: 1.0.0
lang: *
priority: 50
mode: merge
```
- **Description:**
```yaml
# Sci-Fi genre overrides for Entity-Cards & Inner-Entity
common.venues:
  + starport
  + spaceport
  + hangar
  + bridge
  + medbay
  + airlock
  + quarters
  + reactor
  + observatory
  + station
  + outpost

ec.banned_entities:
  + android
  + cyborg
  + hyperspace
  + laser
  + plasma
  - earth
  - moon
  - sun

ec.type_aliases:
  megacorp: Organization
  syndicate: Organization
  sector: Location
  ship: Thing
```
