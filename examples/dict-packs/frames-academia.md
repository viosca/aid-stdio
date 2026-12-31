# Starter SysDict Story Card: Academia & Scholarly Framing Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: frames-academia [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: frames-academia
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
# Academia & scholarly intrigue overlay for Entity-Cards & Inner-Entity (works with any genre)
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by Entity-Cards & Inner-Entity to recognize places
common.venues:
  + lecture hall
  + archive
  + observatory
  + seminary
  + library
  + laboratory
  + dean's office
  + quad
  + reading room

# common.honorifics: rank/role titles stripped/handled during character name detection
common.honorifics:
  + professor
  + dean
  + provost
  + fellow
  + archivist
  + chancellor
  + rector

# ec.type_aliases: maps setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  faculty: Organization
  society: Organization
  institute: Organization
  thesis: Thing
  colloquium: Event

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  canon: "orthodoxy as syllabus: texts, footnotes, apocrypha, revision, and banned chapters"
  marginalia: "subtext as side-notes: whispers in margins, crossed-out lines, and quiet glosses"
  hypothesis: "belief as conjecture: tests, outliers, revisions, falsification, and proof"
  peer_review: "reputation as critique: committees, citations, rival schools, and quiet dismissal"
  thesis: "ambition as argument: premises, counter-examples, defense, and lasting credit"
  ivory_tower: "detachment as height: distance from the street, curated air, and blind windows"
```
