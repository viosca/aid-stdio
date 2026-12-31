# Starter SysDict Story Card: Historical Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-historical [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: genre-historical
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
# Historical / Period Drama overrides for Entity-Cards & Inner-Entity
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by EC & IE to recognize places/venues
common.venues:
  + courtyard
  + abbey
  + monastery
  + cathedral
  + bastion
  + garrison
  + barracks
  + harbor
  + port
  + bazaar
  + forum
  + amphitheater
  + parlor
  + drawing room
  + carriage house
  + chancellery

# common.honorifics: titles stripped/handled during character name detection
common.honorifics:
  + lord
  + lady
  + sir
  + dame
  + baron
  + count
  + duke
  + magistrate
  + consul
  + senator

# ec.banned_entities: nouns blocked from spawning stray Story Cards (never blocks / commands)
ec.banned_entities:
  + empire
  + kingdom
  + decree
  + tax
  + taxes
  + coin
  + ration
  + rations

# ec.type_aliases: maps genre/setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  house: Organization
  dynasty: Organization
  legion: Organization
  regiment: Organization
  parish: Location
  province: Location

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  anatomy: "unrest and illness as the body: symptoms, fevers, pulse, scars, and remedies"
  seamanship: "risk and command as sailing: tides, ballast, shoals, rigging, and harbor"
  court: "ambition as etiquette: rank, precedent, petitions, favor, and quiet exile"
  forge: "discipline as smithing: tempering, hammer blows, fractures, slag, and edge"
  lineage: "duty as inheritance: bloodlines, heirlooms, tarnished names, and legacy"
  harvest: "effort as stewardship: sowing, blight, lean winters, tithes, and granaries"
```
