# tds-ai-chatgpt-gpt

Custom GPT **Tracht Digital Redaktion**: Ratgeber-Artikel und Shop-Produkte von Tracht
Digital in ChatGPT als Entwürfe schreiben und überarbeiten.

Der GPT nutzt die KI-Werkzeuge der TDS-API über Aktionen. Ihre Beschreibung kommt live von
`https://api.tracht-digital.de/ai/v1/openapi.json`; neue Werkzeuge erscheinen nach erneutem
Import ohne Änderung hier.

## Einrichten

1. Im Admin-Panel unter *Einstellungen → KI-Zugänge* einen Token ausstellen.
2. In ChatGPT: *GPTs erkunden → Erstellen → Konfigurieren*.
3. Name, Beschreibung, Gesprächsaufhänger und Fähigkeiten aus
   [`gpt/settings.md`](gpt/settings.md) übernehmen, die Anweisungen aus
   [`gpt/instructions.md`](gpt/instructions.md) einfügen.
4. *Neue Aktion erstellen → Von URL importieren*:
   `https://api.tracht-digital.de/ai/v1/openapi.json`.
5. Authentifizierung: *API-Schlüssel*, Typ *Bearer*, den Token eintragen.
6. Sichtbarkeit *Nur ich* und speichern.

ChatGPT fragt vor jeder schreibenden Aktion nach Bestätigung.

## Was geht, was nicht

- Lesen: Ratgeber-Artikel, Shop-Produkte und -Kategorien.
- Schreiben: Entwürfe anlegen und Entwürfe ändern.
- Mit dem Recht „Veröffentlichte bearbeiten“: Text und Felder veröffentlichter Artikel
  und freigegebener Produkte ändern, sofort live. Der GPT tut das nur auf ausdrücklichen
  Auftrag und zeigt jede Änderung vorher.
- Nicht: veröffentlichen, zurückziehen, löschen, Preise oder Angebote ändern. Das bleibt
  im Panel.

## Entwicklung

`node scripts/check.mjs` prüft Länge und Textregeln der Anweisungen (läuft in CI).
Releases über den Workflow „Release“ hängen beide Dateien an.
