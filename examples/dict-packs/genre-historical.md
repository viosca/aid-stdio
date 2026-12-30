# Starter SysDict Story Card: Historical Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-historical [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
id: genre-historical
version: 1.0.0
lang: *
priority: 50
mode: merge
```
- **Description:**
```yaml
# Historical / Period Drama overrides for Entity-Cards & Inner-Entity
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

ec.banned_entities:
  + empire
  + kingdom
  + decree
  + tax
  + taxes
  + coin
  + ration
  + rations

ec.type_aliases:
  house: Organization
  dynasty: Organization
  legion: Organization
  regiment: Organization
  parish: Location
  province: Location

ie.frames:
  anatomy: "unrest and illness as the body: symptoms, fevers, pulse, scars, and remedies"
  seamanship: "risk and command as sailing: tides, ballast, shoals, rigging, and harbor"
  court: "ambition as etiquette: rank, precedent, petitions, favor, and quiet exile"
  forge: "discipline as smithing: tempering, hammer blows, fractures, slag, and edge"
  lineage: "duty as inheritance: bloodlines, heirlooms, tarnished names, and legacy"
  harvest: "effort as stewardship: sowing, blight, lean winters, tithes, and granaries"
```
