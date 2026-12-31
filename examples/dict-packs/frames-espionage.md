# Starter SysDict Story Card: Espionage & Covert Framing Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: frames-espionage [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: frames-espionage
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
# Espionage & covert intrigue overlay for Entity-Cards & Inner-Entity (works with any genre)
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by Entity-Cards & Inner-Entity to recognize places
common.venues:
  + safehouse
  + embassy
  + dead drop
  + briefing room
  + listening post
  + checkpoint
  + consulate
  + interrogation room

# common.honorifics: rank/role titles stripped/handled during character name detection
common.honorifics:
  + agent
  + handler
  + operative
  + attaché
  + director
  + envoy

# ec.type_aliases: maps setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  cell: Organization
  bureau: Organization
  directorate: Organization
  dossier: Thing
  cipher: Thing

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  cover: "identity as legend: personas, hairline cracks, slips, exposure, and going dark"
  cipher: "speech and motives as code: keys, plain text, misdirection, and reading between lines"
  dead_drop: "trust as indirect handoff: blind exchanges, signals, cutouts, and timed pickups"
  burn: "betrayal as compromise: blown assets, scorched trails, disavowal, and extraction"
  double_agent: "divided loyalty as espionage: handlers, leverage, mirrored stories, and quiet turns"
  surveillance: "attention as watchcraft: tails, sightlines, sweep patterns, and blind spots"
```
