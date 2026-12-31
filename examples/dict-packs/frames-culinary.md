# Starter SysDict Story Card: Culinary & Hearth Framing Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: frames-culinary [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: frames-culinary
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
# Culinary & hearth craft overlay for Entity-Cards & Inner-Entity (works with any genre)
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by Entity-Cards & Inner-Entity to recognize places
common.venues:
  + kitchen
  + pantry
  + cellar
  + hearth
  + bakery
  + tasting room
  + banquet hall
  + larder
  + scullery

# common.honorifics: rank/role titles stripped/handled during character name detection
common.honorifics:
  + chef
  + baker
  + sommelier
  + steward
  + maitre d'
  + butcher
  + brewer

# ec.type_aliases: maps setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  brigade: Organization
  feast: Event
  banquet: Event
  recipe: Thing

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  simmer: "tension and patience as slow heat: low flame, lids, rising steam, and boiling over"
  ferment: "resentment and ideas as aging: starters, cellars, souring, warmth, and potency"
  recipe: "plans as preparation: mise en place, ratios, substitutions, and ruined batches"
  appetite: "desire as hunger: cravings, restraint, indulgence, palate, and bitter aftertaste"
  salt: "candor and memory as seasoning: sharp edge, preservation, restraint, and stinging truth"
  reduction: "clarity as boiling down: skimming noise, concentrated essence, and scorched bottoms"
```
