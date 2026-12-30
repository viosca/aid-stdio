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

ie.frames:
  market: "choices as valuation: leverage, upside, sunk cost, buyouts, and volatility"
  network: "influence as connection: nodes, reach, signal, bottlenecks, and gatekeepers"
  litigation: "conflict as courtroom: burdens of proof, objections, precedent, and settlement"
  traffic: "daily pressure as flow: bottlenecks, blind spots, green lights, and gridlock"
  headline: "reputation as press: optics, framing, leaks, spin, and buried stories"
  contract: "trust as fine print: clauses, loopholes, deliverables, and breach"
```
