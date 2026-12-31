# Starter SysDict Story Card: Maritime & Nautical Framing Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: frames-maritime [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: frames-maritime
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
# Maritime & nautical overlay for Entity-Cards & Inner-Entity (works with any genre)
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by Entity-Cards & Inner-Entity to recognize places
common.venues:
  + deck
  + galley
  + cargo hold
  + drydock
  + quay
  + lighthouse
  + brig
  + quarterdeck
  + crow's nest
  + helm

# common.honorifics: rank/role titles stripped/handled during character name detection
common.honorifics:
  + captain
  + admiral
  + bosun
  + quartermaster
  + navigator
  + commodore
  + first mate

# ec.type_aliases: maps setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  fleet: Organization
  crew: Organization
  vessel: Thing
  galleon: Thing

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  voyage: "life and plans as sea passage: charts, horizons, leeway, landfall, and open water"
  ballast: "stability as ship weight: trim, keel, shifting cargo, listing, and righting"
  tempest: "crisis as storm at sea: squalls, swells, battered rigging, and riding it out"
  anchor: "commitment as mooring: heavy iron, slack chain, dragging bottom, and cutting loose"
  dead_reckoning: "judgment under fog as navigation: bearings, drift, guesswork, and soundings"
  salvage: "loss as wreckage: flotsam, recovery, hull breaches, and what stays afloat"
```
