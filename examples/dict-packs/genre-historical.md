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
```
