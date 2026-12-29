# Starter SysDict Story Card: Spanish (`es`) Locale Pack

Copy the fields below into a Story Card in AI Dungeon (automatically activated when `Loca-LoLa` is set to Spanish / `es`):
- **Title:** `Dict Pack: locale-es [ON]`
- **Type:** `SysDict`
- **Keys:** *(leave empty)*
- **Entry:**
```text
id: locale-es
version: 1.0.0
lang: es
priority: 20
mode: merge
```
- **Description:**
```yaml
# Spanish locale rules for Entity-Cards & Inner-Entity
common.honorifics:
  + sr.
  + sra.
  + srta.
  + dr.
  + dra.
  + don
  + doña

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

ec.minor_words:
  + de
  + del
  + la
  + las
  + el
  + los
  + y
  + e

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

ie.scene_negated_phrases:
  + no está aquí
  + no está presente
  + no estaba aquí
```
