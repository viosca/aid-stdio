# Starter SysDict Story Card: Spanish (`es`) Locale Pack

Copy the fields below into a Story Card in AI Dungeon (automatically activated when `Loca-LoLa` is set to Spanish / `es`):
- **Title:** `Dict Pack: locale-es [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
# Change [ON] to [OFF] in the Title above to disable this pack without deleting it.
# id: unique pack slug
id: locale-es
version: 1.0.0
# lang: ISO code — active only when story language matches Spanish ("es"); "*" = always active
lang: es
# priority: higher wins when packs overlap (core ~15, locales ~20, genres ~50)
priority: 20
# mode: "merge" combines with lower-priority packs; "replace" overwrites whole sections
mode: merge
```
- **Description:**
```yaml
# Spanish locale rules for Entity-Cards & Inner-Entity
# Syntax: "+ item" adds to a list, "- item" removes from a lower-priority list,
# "key: value" sets/overrides a map entry, "section [lang]:" scopes a section to one language.

# common.honorifics: titles stripped/handled during character name detection
common.honorifics:
  + sr.
  + sra.
  + srta.
  + dr.
  + dra.
  + don
  + doña

# common.abbreviations: dotted abbreviations that should not split sentences
common.abbreviations:
  + Sr
  + Sra
  + Srta
  + Dr
  + Dra
  + Ud
  + Uds
  + pág
  + etc

# common.venues: location nouns used by EC & IE to recognize places/venues
common.venues:
  + taberna
  + posada
  + tienda
  + mercado
  + gremio
  + academia
  + escuela
  + castillo
  + fortaleza
  + palacio
  + torre
  + templo
  + iglesia
  + santuario
  + sala
  + casa
  + taller
  + biblioteca
  + puerto

# ec.minor_words: lowercase connectors skipped in Title Case entity names
ec.minor_words:
  + de
  + del
  + la
  + las
  + el
  + los
  + y
  + e

# ec.banned_entities: common nouns blocked from spawning stray Story Cards (never blocks / commands)
ec.banned_entities:
  + lunes
  + martes
  + miércoles
  + jueves
  + viernes
  + sábado
  + domingo
  + primavera
  + verano
  + otoño
  + invierno
  + mamá
  + papá
  + tú
  + usted
  + él
  + ella

# ie.filler_inputs: short player replies that skip generating a full NPC thought turn
ie.filler_inputs:
  + sí
  + si
  + no
  + vale
  + claro
  + bueno
  + bien
  + ok
  + continúa
  + continuar
  + espera
  + asiente

# ie.motif_stopwords: common words excluded from recurring theme/motif tracking
ie.motif_stopwords:
  + para
  + como
  + pero
  + porque
  + cuando
  + donde
  + mientras
  + sobre
  + entre
  + hasta
  + desde
  + todo
  + toda
  + esta
  + este
  + esto
  + tiene
  + puede
  + debe

# ie.scene_depart_verbs: verbs detecting when an NPC leaves a scene
ie.scene_depart_verbs:
  + sale
  + salió
  + se va
  + se fue
  + se marcha
  + se marchó
  + parte
  + partió
  + desaparece
  + desapareció

# ie.scene_arrive_verbs: verbs detecting when an NPC enters or speaks in a scene
ie.scene_arrive_verbs:
  + llega
  + llegó
  + entra
  + entró
  + regresa
  + regresó
  + vuelve
  + volvió
  + dice
  + dijo
  + pregunta
  + preguntó
  + responde
  + respondió
  + mira
  + miró
  + sonríe
  + asiente

# ie.scene_hearsay_terms: words indicating secondhand mention rather than physical presence
ie.scene_hearsay_terms:
  + rumor
  + rumores
  + carta
  + nota
  + mensaje
  + diario
  + informe
  + cuenta
  + contó
  + menciona
  + mencionó

# ie.scene_negated_phrases: phrases indicating an NPC is explicitly absent
ie.scene_negated_phrases:
  + no está aquí
  + no está presente
  + no estaba aquí

# --- Optional UI & Toast Localization Examples ---
# Any omitted key falls back to English. Multi-line help text supports "help: |" block scalars.
# (Loca-LoLa's built-in regional packs already include these for 14 languages; use this when
# adding a new language, overriding wording, or localizing a custom/conlang pack.)

# ec.ui: localized progress/completion notices & boot toast for Entity-Cards
ec.ui:
  boot_loaded: "[Entity-Cards] Ver.{version} ({git}) cargado"
  gen_done: "Generado \"{title}\"{type} (100%): ¡Tarjeta añadida!"
  gen_done_generic: "¡Tarjeta de historia generada (100%)!"
  ready_next: "[Entity-Cards] {done} Listo para tu siguiente acción."
  # Multi-line block scalar example (optional):
  # help: |
  #   Uso: /ec [opciones]
  #   --card-lang <auto|english>  Idioma de los valores generados

# ie.ui: localized boot toast & brain-operation labels for Inner-Entity
ie.ui:
  boot_loaded: "[Inner-Entity] {version} ({git}) cargado"
  op_thought: "PENSAMIENTO"
  op_memory: "RECUERDO"
  op_goal: "META"
  op_rename: "RENOMBRAR"
  op_forget: "OLVIDAR"

# am.ui: localized boot toast for AID-Modules
am.ui:
  boot_loaded: "aid-modules v{version}{git} cargado"
```
