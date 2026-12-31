# Starter SysDict Story Card: Medical & Anatomical Framing Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: frames-medical [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: frames-medical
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
# Medical venues & conceptual metaphor frames for healers, surgeons, and plague dramas
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.venues: location nouns used by Entity-Cards & Inner-Entity to recognize places
common.venues:
  + infirmary
  + ward
  + operating theater
  + apothecary
  + quarantine
  + sickbay

# ie.frames: Lakoff/Turner metaphor domains for Inner-Entity thought framing (Notes "frames:")
ie.frames:
  anatomy: "motives and crises as the body: symptoms, fevers, pulse, scars, and remedies"
  triage: "priorities as emergency care: urgency, scarce relief, stable vs failing, and hard cuts"
  contagion: "fear, rumor, and malice as disease: carriers, vectors, exposure, and containment"
  surgery: "intervention as incision: precision, bleeding, nerves, excision, and sutures"
  convalescence: "recovery as healing: rest, relapse, fragile tissue, and slow strength"
  toxin: "deceit and resentment as poison: dosage, slow burn, antidotes, and numbness"
```
