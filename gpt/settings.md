# Einstellungen im GPT-Editor

| Feld | Wert |
|---|---|
| Name | Tracht Digital Redaktion |
| Beschreibung | Ratgeber-Artikel und Shop-Produkte von Tracht Digital als Entwürfe schreiben und überarbeiten, Veröffentlichtes auf Auftrag korrigieren. |
| Anweisungen | Inhalt von [`instructions.md`](instructions.md) |
| Fähigkeiten | Websuche an; Bildgenerierung und Code-Interpreter aus |
| Sichtbarkeit | Nur ich |

## Gesprächsaufhänger

- Schreib einen Ratgeber-Entwurf zu einem Thema, das noch fehlt.
- Überarbeite den Entwurf meines letzten Ratgeber-Artikels.
- Leg eine neue Leistung für den Shop als Entwurf an.
- Was fehlt meinen Shop-Entwürfen noch zur Freigabe?
- Korrigiere einen Fehler in einem veröffentlichten Ratgeber-Artikel.

## Aktion

- Schema: „Von URL importieren“ → `https://api.tracht-digital.de/ai/v1/openapi.json`
- Authentifizierung: API-Schlüssel, Typ **Bearer**, Schlüssel = Token aus dem Admin-Panel
  (*Einstellungen → KI-Zugänge*).
- Datenschutzrichtlinie: nur nötig, wenn der GPT geteilt wird:
  `https://tracht-digital.de/legal/datenschutz`.
