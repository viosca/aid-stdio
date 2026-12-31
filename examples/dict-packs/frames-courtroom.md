# Starter SysDict Story Card: Courtroom & Legal Framing Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: frames-courtroom [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: frames-courtroom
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
# Courtroom & legal drama overlay for Entity-Cards & Inner-Entity (works with any genre)
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by Entity-Cards & Inner-Entity to recognize places
common.venues:
  + courtroom
  + chambers
  + docket
  + gallery
  + tribunal
  + deposition room
  + courthouse
  + jury room

# common.honorifics: rank/role titles stripped/handled during character name detection
common.honorifics:
  + judge
  + justice
  + counsel
  + prosecutor
  + bailiff
  + arbiter
  + solicitor
  + barrister

# ec.type_aliases: maps setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  tribunal: Organization
  firm: Organization
  trial: Event
  hearing: Event
  statute: Thing

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  burden: "responsibility as proof: presumptions, weight of evidence, doubts, and standards"
  precedent: "custom as case law: prior rulings, exceptions, narrow readings, and binding terms"
  cross_exam: "dialogue as questioning: traps, leading queries, contradictions, and composure"
  verdict: "conclusions as rulings: deliberation, hung minds, appeals, and final judgment"
  ledger_of_law: "justice as balance: scales, standing, restitution, and unpaid damages"
  testimony: "memory as record: sworn accounts, omissions, impeachment, and hearsay"
```
