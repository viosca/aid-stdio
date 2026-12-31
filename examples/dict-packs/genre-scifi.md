# Starter SysDict Story Card: Sci-Fi Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-scifi [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: genre-scifi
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
# Sci-Fi genre overrides for Entity-Cards & Inner-Entity
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by EC & IE to recognize places/venues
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

# ec.banned_entities: nouns blocked from spawning stray Story Cards (never blocks / commands)
ec.banned_entities:
  + android
  + cyborg
  + hyperspace
  + laser
  + plasma
  - earth
  - moon
  - sun

# ec.type_aliases: maps genre/setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  megacorp: Organization
  syndicate: Organization
  sector: Location
  ship: Thing

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  signal: "communication as transmission: noise, bandwidth, interference, latency, and dead air"
  machinery: "stress and systems as engineering: load, friction, feedback loops, and tolerances"
  orbit: "relationships as astrogation: gravity wells, drift, trajectories, and escape velocity"
  telemetry: "people as readouts: anomalies, baselines, blind spots, and drift thresholds"
  firewall: "trust as security: access tiers, exploits, containment, and zero-day breaches"
  ecosystem: "factions as closed habitats: carrying capacity, leaks, symbiosis, and collapse"
```
