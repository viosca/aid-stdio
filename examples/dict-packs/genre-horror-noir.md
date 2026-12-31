# Starter SysDict Story Card: Horror / Noir Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-horror-noir [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: genre-horror-noir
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
# Horror / Mystery / Noir overrides for Entity-Cards & Inner-Entity
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by EC & IE to recognize places/venues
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

# common.honorifics: titles stripped/handled during character name detection
common.honorifics:
  + detective
  + inspector
  + lieutenant
  + sergeant
  + coroner
  + father
  + sister

# ec.banned_entities: nouns blocked from spawning stray Story Cards (never blocks / commands)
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

# ec.type_aliases: maps genre/setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  syndicate: Organization
  precinct: Organization
  cult: Organization
  case: Event
  incident: Event
  crime scene: Location

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  decay: "secrets and guilt as ruin: stains, rust, mold, damp, and creeping rot"
  labyrinth: "confusion as trapped space: dead ends, echoes, shifting walls, and threads"
  casefile: "people as evidence: motives, alibis, loose ends, red herrings, and cold trails"
  shadow: "motives as darkness: blind spots, silhouettes, corners, and things half-seen"
  parasite: "dependence as feeding: hosts, leeches, compulsion, and slow hollowing"
  undertow: "fate as dark water: quiet pull, drowning, surface calm, and dragged weight"
```
