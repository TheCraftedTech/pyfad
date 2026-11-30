# Pyfad

Python-Befehle und -Konzepte zum Nachschlagen und Ausprobieren, direkt im Browser. Geordnet nach Lektionen, in der Reihenfolge, in der man sie lernt.

**Online:** <https://thecraftedtech.github.io/pyfad/>

![Pyfad mit der Lektion »Variablen & Datentypen« und einem ausgeführten Beispiel](assets/screenshot.png)

Reines HTML, CSS und JavaScript ohne Build-Schritt und ohne Backend. Python läuft mit [Pyodide](https://pyodide.org/) im Browser.

## Anleitung

| Du willst … | So geht’s |
|---|---|
| eine Lektion öffnen | links auf die Station im Pfad klicken (am Handy: **Lektionen & Suche**) |
| etwas finden | `/` drücken und tippen; `Enter` öffnet den ersten Treffer, `Esc` leert die Suche |
| ein Beispiel starten | **Ausführen** oder `Strg` + `Enter` (Mac: `Cmd` + `Enter`) |
| den Code ändern | direkt in das dunkle Feld schreiben; **Zurücksetzen** stellt das Original wieder her |
| `input()` benutzen | vor dem Start unter **Eingaben** je Aufruf eine Zeile eintragen |
| ein hängendes Programm beenden | **Stoppen** (spätestens nach 15 Sekunden bricht Pyfad selbst ab) |
| einen Eintrag weitergeben | auf seine Überschrift klicken und die Adresse kopieren |
| das Code-Feld mit der Tastatur verlassen | `Esc`, dann `Tab` |

Gut zu wissen:

- Beim ersten **Ausführen** wird Python vom Server jsDelivr geladen (mehrere Megabyte). Dafür ist eine Internetverbindung nötig.
- Jeder Start beginnt mit leeren Variablen. Es läuft immer nur ein Beispiel.
- Eigene Änderungen bleiben erhalten, bis die Seite neu geladen oder geschlossen wird.
- Nach 50 000 Zeichen Ausgabe wird ein Programm abgebrochen.

## Veröffentlichen mit GitHub Pages

Die Seite läuft direkt aus dem Stammverzeichnis, GitHub baut nichts.

1. Änderungen committen und nach `main` pushen.
2. Einmalig auf GitHub: **Settings → Pages → Build and deployment**, Quelle **Deploy from a branch**, Branch `main`, Ordner `/ (root)`, speichern.
3. Nach kurzer Zeit ist die Seite unter <https://thecraftedtech.github.io/pyfad/> erreichbar.

## Lokal starten

Die Seite nutzt JavaScript-Module. Diese lädt der Browser nicht direkt von der Festplatte (Doppelklick auf `index.html` genügt also nicht), deshalb ist ein Webserver nötig:

```bash
python -m http.server 8000
```

Danach <http://localhost:8000> öffnen.

## Inhalte erweitern

Alle Inhalte stehen im Ordner `lektionen/`. An der Oberfläche muss nichts geändert werden: Navigation, Übersicht und Suche entstehen aus diesen Daten.

### Neuer Eintrag

In der passenden Lektionsdatei ein Objekt in `eintraege` ergänzen. Die Reihenfolge in der Datei ist die Reihenfolge auf der Seite.

### Neue Lektion

1. Datei anlegen, zum Beispiel `lektionen/04-bedingungen.js`:

   ```js
   export default {
     id: 'bedingungen',
     titel: 'Bedingungen',
     beschreibung: 'Code nur unter bestimmten Voraussetzungen ausführen.',
     eintraege: [
       {
         id: 'if',
         titel: 'if, elif, else',
         erklaerung: '`if` führt einen Block nur aus, wenn die Bedingung wahr ist.\n\nEin zweiter Absatz.',
         stichworte: ['wenn', 'sonst', 'verzweigung'],
         syntax: String.raw`
   if bedingung:
       anweisung
   elif andere_bedingung:
       anweisung
   else:
       anweisung
   `,
         beispiel: String.raw`
   punkte = 72

   if punkte >= 90:
       print("sehr gut")
   elif punkte >= 50:
       print("bestanden")
   else:
       print("nicht bestanden")
   `,
       },
     ],
   };
   ```

2. In [`lektionen/index.js`](lektionen/index.js) importieren und in die Liste eintragen. Die Liste bestimmt die Reihenfolge und damit die Lektionsnummern.
3. `npm test` ausführen, lokal ansehen, committen und pushen.

### Felder eines Eintrags

| Feld | Pflicht | Inhalt |
|---|---|---|
| `id` | ja | Teil der Adresse: `a–z`, `0–9`, Bindestrich; je Lektion eindeutig |
| `titel` | ja | Überschrift und Name in der Navigation |
| `erklaerung` | ja | kurzer Text; `` `Code` `` in Backticks, Absätze mit `\n\n` |
| `syntax` | ja | allgemeine Schreibweise (wird nicht ausgeführt) |
| `beispiel` | ja | lauffähiger Python-Code |
| `stichworte` | nein | zusätzliche Suchbegriffe |
| `eingabe` | nein | vorausgefüllte Antworten für `input()`, getrennt mit `\n` |

Beim Schreiben von Code beachten:

- Code immer in ``String.raw`…` `` setzen, damit `\n` so bei Python ankommt.
- Den Code ohne zusätzliche Einrückung an den linken Rand schreiben. Leerzeilen am Anfang und Ende werden entfernt.
- Ein Backtick oder die Zeichenfolge `${` darf in diesen Blöcken nicht vorkommen.
- Die `id` einer Lektion oder eines Eintrags später nicht ändern, sonst funktionieren gespeicherte Links nicht mehr.

Fehlt ein Pflichtfeld, zeigt die Seite oben einen Hinweis und lässt den Eintrag aus.

## Testen

```bash
npm test
```

Benötigt Node.js 22 oder neuer, keine Installation von Paketen. Geprüft werden die Lektionsdaten, Suche, Highlighting und Einrückung. Ist Python installiert, werden außerdem **alle Beispiele ausgeführt**; ein Beispiel muss fehlerfrei laufen und etwas ausgeben.

## Aufbau

```
index.html            Grundgerüst der Seite
lektionen/            Inhalte, eine Datei je Lektion, Reihenfolge in index.js
css/style.css         Gestaltung (hell und dunkel nach Systemeinstellung)
js/
  app.js              Navigation, Suche, Ansichten
  inhalte.js          Prüfung der Lektionsdaten
  suche.js            Volltextsuche
  highlight.js        Syntax-Highlighting
  editor.js           Code-Feld (Tastenlogik in einruecken.js)
  beispiel.js         ausführbares Beispiel mit Ausgabe
  python.js           Start, Stopp und Zeitlimit
  py-worker.js        lädt Pyodide in einem eigenen Thread
  runner.py           führt den Code aus, leitet Ein- und Ausgabe weiter
  dom.js              kleine Helfer
assets/               Icon, Screenshot, Schriften
tests/
```

Die Pyodide-Version (und damit die Python-Version) steht oben in [`js/py-worker.js`](js/py-worker.js). Zeitlimit und Ausgabegrenze stehen in `js/python.js` und `js/runner.py`.

## Lizenz

[MIT](LICENSE) © 2026 TheCraftedTech.

Fremde Bestandteile behalten ihre eigenen Bedingungen: Die Schriften [Plus Jakarta Sans](assets/fonts/OFL-PlusJakartaSans.txt) und [IBM Plex Mono](assets/fonts/OFL-IBMPlexMono.txt) stehen unter der SIL Open Font License 1.1, [Pyodide](https://github.com/pyodide/pyodide) (zur Laufzeit geladen) unter der Mozilla Public License 2.0. „Python“ ist eine Marke der Python Software Foundation; die Lizenz gibt keine Rechte daran.

---

Gebaut von [TheCraftedTech](https://thecraftedtech.github.io/). Kein offizielles Projekt der Python Software Foundation und nicht mit ihr verbunden.
