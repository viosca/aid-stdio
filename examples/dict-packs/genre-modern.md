# Starter SysDict Story Card: Modern / Urban Genre Pack

Copy the fields below into a Story Card in AI Dungeon:
- **Title:** `Dict Pack: genre-modern [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
id: genre-modern
version: 1.0.0
lang: *
priority: 50
mode: merge
```
- **Description:**
```yaml
# Modern / urban genre overrides for Entity-Cards & Inner-Entity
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

ec.banned_entities:
  + smartphone
  + internet
  + wifi
  + email
  + text message
  + uber
  + subway

ec.type_aliases:
  corp: Organization
  agency: Organization
  precinct: Location
```
