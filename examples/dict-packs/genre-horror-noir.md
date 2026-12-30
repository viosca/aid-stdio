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

ie.frames:
  decay: "secrets and guilt as ruin: stains, rust, mold, damp, and creeping rot"
  labyrinth: "confusion as trapped space: dead ends, echoes, shifting walls, and threads"
  casefile: "people as evidence: motives, alibis, loose ends, red herrings, and cold trails"
  shadow: "motives as darkness: blind spots, silhouettes, corners, and things half-seen"
  parasite: "dependence as feeding: hosts, leeches, compulsion, and slow hollowing"
  undertow: "fate as dark water: quiet pull, drowning, surface calm, and dragged weight"
```
