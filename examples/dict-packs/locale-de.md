# Starter SysDict Story Card: German (`de`) Locale Pack

Copy the fields below into a Story Card in AI Dungeon (automatically activated when `Loca-LoLa` is set to German / `de`):
- **Title:** `Dict Pack: locale-de [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
id: locale-de
version: 1.0.0
lang: de
priority: 20
mode: merge
```
- **Description:**
```yaml
# German locale rules for Entity-Cards & Inner-Entity
common.honorifics:
  + hr.
  + fr.
  + dr.
  + prof.
  + herr
  + frau

common.abbreviations:
  + Hr
  + Fr
  + Dr
  + Prof
  + bzw
  + usw
  + z.B
  + d.h
  + ca
  + Nr
  + Str

common.venues:
  + taverne
  + gasthaus
  + wirtshaus
  + laden
  + markt
  + gilde
  + akademie
  + schule
  + schloss
  + burg
  + festung
  + palast
  + turm
  + tempel
  + kirche
  + schrein
  + halle
  + haus
  + werkstatt
  + schmiede
  + bibliothek
  + hafen

ec.minor_words:
  + von
  + zu
  + zum
  + zur
  + der
  + die
  + das
  + und

ec.banned_entities:
  + montag
  + dienstag
  + mittwoch
  + donnerstag
  + freitag
  + samstag
  + sonntag
  + frühling
  + sommer
  + herbst
  + winter
  + mutter
  + vater
  + mann
  + frau
  + kind
  + mensch
  + menschen
  + zeit
  + tag
  + nacht
  + weg
  + hand
  + blick
  + stimme
  + raum
  + tür

ie.filler_inputs:
  + ja
  + nein
  + doch
  + gut
  + okay
  + weiter
  + warte
  + nickt

ie.motif_stopwords:
  + dass
  + nicht
  + aber
  + oder
  + wenn
  + weil
  + noch
  + schon
  + wieder
  + immer
  + muss
  + kann
  + wird
  + hatte
  + waren
  + diese
  + dieser
  + dieses
  + seinen
  + ihrer

ie.scene_depart_verbs:
  + geht
  + ging
  + verlässt
  + verließ
  + verschwindet
  + verschwand
  + zieht ab

ie.scene_arrive_verbs:
  + kommt
  + kam
  + betritt
  + betrat
  + kehrt zurück
  + erscheint
  + erschien
  + sagt
  + sagte
  + fragt
  + fragte
  + antwortet
  + blickt
  + lächelt
  + nickt

ie.scene_hearsay_terms:
  + gerücht
  + gerüchte
  + brief
  + notiz
  + nachricht
  + tagebuch
  + bericht
  + erzählt
  + erwähnte

ie.scene_negated_phrases:
  + ist nicht hier
  + ist nicht da
  + war nicht hier
```
