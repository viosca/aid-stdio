# Starter SysDict Story Card: Wasteland / Post-Apocalyptic Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-wasteland [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: genre-wasteland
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
# Post-Apocalyptic / Wasteland overrides for Entity-Cards & Inner-Entity
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by EC & IE to recognize places/venues
common.venues:
  + bunker
  + vault
  + silo
  + outpost
  + compound
  + scrapyard
  + salvage yard
  + refinery
  + crater
  + ruins
  + wasteland
  + overpass
  + depot
  + watering hole
  + settlement

# ec.banned_entities: nouns blocked from spawning stray Story Cards (never blocks / commands)
ec.banned_entities:
  + scrap
  + salvage
  + ammo
  + ammunition
  + rads
  + radiation
  + ration
  + rations
  + water
  + fuel
  + meds
  + stim
  + caps

# ec.type_aliases: maps genre/setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  tribe: Organization
  raiders: Organization
  caravan: Organization
  faction: Organization
  enclave: Location
  wastes: Location

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  scavenge: "value as survival math: salvage, rations, spare parts, burn rate, and dead weight"
  frontier: "safety as perimeter: watchfires, dry wells, trespass, sightlines, and territory"
  rust: "institutions and trust as salvage: corrosion, patched seams, brittle metal, and failure"
  water: "power as scarcity: springs, rationing, hoarding, contamination, and thirst"
  caravan: "alliances as road crews: shared load, stragglers, scouts, and who pulls weight"
  bunker: "paranoia as fortification: seals, air supply, rations, and opening the hatch"
```
