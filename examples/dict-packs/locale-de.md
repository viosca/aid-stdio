# Starter SysDict Story Card: German (`de`) Locale Pack

Copy the fields below into a Story Card in AI Dungeon (automatically activated when `Loca-LoLa` is set to German / `de`):
- **Title:** `Dict Pack: locale-de [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: locale-de
version: 1.0.0
# lang: ISO code — active only when story language matches German ("de"); "*" = always active
lang: de
# priority: higher wins when packs overlap (core ~15, locales ~20, genres ~50)
priority: 20
# mode: "merge" combines with lower-priority packs; "replace" overwrites whole sections
mode: merge
```
- **Description:**
```yaml
# German locale rules for Entity-Cards & Inner-Entity
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.honorifics: titles stripped/handled during character name detection
common.honorifics:
  + hr.
  + fr.
  + dr.
  + prof.
  + herr
  + frau

# common.abbreviations: dotted abbreviations that should not split sentences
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

# common.venues: location nouns used by EC & IE to recognize places/venues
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

# ec.minor_words: lowercase connectors skipped in Title Case entity names
ec.minor_words:
  + von
  + zu
  + zum
  + zur
  + der
  + die
  + das
  + und

# ec.banned_entities: common nouns blocked from spawning stray Story Cards (never blocks / commands)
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

# ie.filler_inputs: short player replies that skip generating a full NPC thought turn
ie.filler_inputs:
  + ja
  + nein
  + doch
  + gut
  + okay
  + weiter
  + warte
  + nickt

# ie.motif_stopwords: common words excluded from recurring theme/motif tracking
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

# ie.scene_depart_verbs: verbs detecting when an NPC leaves a scene
ie.scene_depart_verbs:
  + geht
  + ging
  + verlässt
  + verließ
  + verschwindet
  + verschwand
  + zieht ab

# ie.scene_arrive_verbs: verbs detecting when an NPC enters or speaks in a scene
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

# ie.scene_hearsay_terms: words indicating secondhand mention rather than physical presence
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

# ie.scene_negated_phrases: phrases indicating an NPC is explicitly absent
ie.scene_negated_phrases:
  + ist nicht hier
  + ist nicht da
  + war nicht hier

# --- Optional UI & Toast Localization Examples ---
# Any omitted key falls back to English. Multi-line help text supports "help: |" block scalars.
# (Loca-LoLa's built-in regional packs already include these for 14 languages; use this when
# adding a new language, overriding wording, or localizing a custom/conlang pack.)

# ec.ui: localized progress/completion notices & boot toast for Entity-Cards
ec.ui:
  boot_loaded: "[Entity-Cards] Ver.{version} ({git}) geladen"
  gen_done: "\"{title}\"{type} erstellt (100%): Karte hinzugefügt!"
  gen_done_generic: "Story-Karte erstellt (100%)!"
  ready_next: "[Entity-Cards] {done} Bereit für deine nächste Aktion."
  # Multi-line block scalar example (optional):
  # help: |
  #   Verwendung: /ec [Optionen]
  #   --card-lang <auto|english>  Sprache der erzeugten Kartenwerte

# ie.ui: localized boot toast & brain-operation labels for Inner-Entity
ie.ui:
  boot_loaded: "[Inner-Entity] {version} ({git}) geladen"
  op_thought: "GEDANKE"
  op_memory: "ERINNERUNG"
  op_goal: "ZIEL"
  op_rename: "UMBENENNEN"
  op_forget: "VERGESSEN"

# am.ui: localized boot toast for AID-Modules
am.ui:
  boot_loaded: "aid-modules v{version}{git} geladen"
```
