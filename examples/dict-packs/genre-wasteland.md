# Starter SysDict Story Card: Wasteland / Post-Apocalyptic Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-wasteland [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
id: genre-wasteland
version: 1.0.0
lang: *
priority: 50
mode: merge
```
- **Description:**
```yaml
# Post-Apocalyptic / Wasteland overrides for Entity-Cards & Inner-Entity
common.venues:
  + bunker
  + vault
  + silo
  + outpost
  + compound
  + scrapyard
  + salvage yard
  + refinery
  + crater
  + ruins
  + wasteland
  + overpass
  + depot
  + watering hole
  + settlement

ec.banned_entities:
  + scrap
  + salvage
  + ammo
  + ammunition
  + rads
  + radiation
  + ration
  + rations
  + water
  + fuel
  + meds
  + stim
  + caps

ec.type_aliases:
  tribe: Organization
  raiders: Organization
  caravan: Organization
  faction: Organization
  enclave: Location
  wastes: Location

ie.frames:
  scavenge: "value as survival math: salvage, rations, spare parts, burn rate, and dead weight"
  frontier: "safety as perimeter: watchfires, dry wells, trespass, sightlines, and territory"
  rust: "institutions and trust as salvage: corrosion, patched seams, brittle metal, and failure"
  water: "power as scarcity: springs, rationing, hoarding, contamination, and thirst"
  caravan: "alliances as road crews: shared load, stragglers, scouts, and who pulls weight"
  bunker: "paranoia as fortification: seals, air supply, rations, and opening the hatch"
```
