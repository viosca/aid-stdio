# Starter SysDict Story Card: Modern / Urban Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-modern [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: genre-modern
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
# Modern / urban genre overrides for Entity-Cards & Inner-Entity
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by EC & IE to recognize places/venues
common.venues:
  + apartment
  + condo
  + cafe
  + diner
  + bar
  + nightclub
  + mall
  + hospital
  + precinct
  + station
  + studio
  + lab

# ec.banned_entities: nouns blocked from spawning stray Story Cards (never blocks / commands)
ec.banned_entities:
  + smartphone
  + internet
  + wifi
  + email
  + text message
  + uber
  + subway

# ec.type_aliases: maps genre/setting nouns to canonical EC card types (Organization, Location, Event, Thing)
ec.type_aliases:
  corp: Organization
  agency: Organization
  precinct: Location

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  market: "choices as valuation: leverage, upside, sunk cost, buyouts, and volatility"
  network: "influence as connection: nodes, reach, signal, bottlenecks, and gatekeepers"
  litigation: "conflict as courtroom: burdens of proof, objections, precedent, and settlement"
  traffic: "daily pressure as flow: bottlenecks, blind spots, green lights, and gridlock"
  headline: "reputation as press: optics, framing, leaks, spin, and buried stories"
  contract: "trust as fine print: clauses, loopholes, deliverables, and breach"
```
