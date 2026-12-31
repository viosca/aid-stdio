# Starter SysDict Story Card: Occult & Ritual Framing Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: frames-occult [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: frames-occult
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
# Occult & ritual mystery overlay for Entity-Cards & Inner-Entity (works with any genre)
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by Entity-Cards & Inner-Entity to recognize places
common.venues:
  + sanctum
  + reliquary
  + catacomb
  + vestry
  + altar
  + scriptorium
  + seance parlor
  + ossuary

# common.honorifics: rank/role titles stripped/handled during character name detection
common.honorifics:
  + acolyte
  + oracle
  + exorcist
  + hierophant
  + medium
  + seer
  + inquisitor

# ec.type_aliases: maps setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  coven: Organization
  cabal: Organization
  cult: Organization
  grimoire: Thing
  relic: Thing
  ritual: Event

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  veil: "truth and secrecy as boundary: thinning edges, glimpses, curtains, and forbidden sight"
  sigil: "intent as mark: glyphs, names of power, binding lines, and broken seals"
  offering: "cost as sacrifice: tithes, bargains, blood-price, altars, and unpaid dues"
  possession: "obsession as haunting: borrowed voices, hollow eyes, anchors, and expulsion"
  prophecy: "fear of the future as omen: echoes, misread signs, inevitability, and loops"
  ward: "protection as circle: salt lines, thresholds, breaches, and watchful boundaries"
```
