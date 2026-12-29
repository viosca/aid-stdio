# Starter SysDict Story Card: Horror / Noir Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-horror-noir [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
id: genre-horror-noir
version: 1.0.0
lang: *
priority: 50
mode: merge
```
- **Description:**
```yaml
# Horror / Mystery / Noir overrides for Entity-Cards & Inner-Entity
common.venues:
  + precinct
  + morgue
  + asylum
  + sanatorium
  + chapel
  + crypt
  + mausoleum
  + cellar
  + basement
  + attic
  + alley
  + speakeasy
  + diner
  + motel
  + penthouse
  + warehouse
  + pier

common.honorifics:
  + detective
  + inspector
  + lieutenant
  + sergeant
  + coroner
  + father
  + sister

ec.banned_entities:
  + shadow
  + shadows
  + clue
  + clues
  + blood
  + dread
  + sanity
  + static
  + fog
  + rain

ec.type_aliases:
  syndicate: Organization
  precinct: Organization
  cult: Organization
  case: Event
  incident: Event
  crime scene: Location
```
