# Pyfad

Python-Befehle und -Konzepte zum Nachschlagen und Ausprobieren, direkt im Browser. Geordnet nach Lektionen, in der Reihenfolge, in der man sie lernt.

**Online:** <https://thecraftedtech.github.io/pyfad/> · [Freie Konsole](https://thecraftedtech.github.io/pyfad/konsole/) · [Was geht in der Konsole?](https://thecraftedtech.github.io/pyfad/konsole/moeglichkeiten/)

![Pyfad mit der Lektion »Variablen & Datentypen« und einem ausgeführten Beispiel](assets/screenshots/lektion.png)

Reines HTML, CSS und JavaScript ohne Abhängigkeiten und ohne Backend. Python läuft mit [Pyodide](https://pyodide.org/) im Browser.

## Anleitung

| Du willst … | So geht’s |
|---|---|
| eine Lektion öffnen | links auf die Station im Pfad klicken (am Handy: **Lektionen & Suche**) |
| etwas finden | `/` drücken und tippen; `Enter` öffnet den ersten Treffer, `Esc` leert die Suche |
| ein Beispiel starten | **Ausführen** oder `Strg` + `Enter` (Mac: `Cmd` + `Enter`) |
| den Code ändern | direkt in das Code-Feld schreiben; **Zurücksetzen** stellt das Original wieder her |
| auf `input()` antworten | in der Konsole tippen und `Enter` drücken; `Strg` + `D` beendet die Eingabe |
| ein Programm beenden | **Stoppen** |
| eigenen Code schreiben | [**Freie Konsole**](https://thecraftedtech.github.io/pyfad/konsole/) unten in der Seitenleiste |
| ein Programm vom Rechner öffnen | in der freien Konsole **Importieren** (`.py`, `.pyw` oder `.txt`, höchstens 200 000 Zeichen) |
| dein Programm speichern | **Herunterladen** oder `Strg` + `S`; der Name steht im Feld **Datei** |
| zwischen hell und dunkel wechseln | Mond bzw. Sonne neben dem Logo; ohne eigene Wahl gilt die Systemeinstellung |
| einen Eintrag weitergeben | auf seine Überschrift klicken und die Adresse kopieren |
| das Code-Feld mit der Tastatur verlassen | `Esc`, dann `Tab` |

Gut zu wissen:

- Beim ersten Ausführen wird Python vom Server jsDelivr geladen (mehrere Megabyte). Dafür ist eine Internetverbindung nötig.
- Die Konsole arbeitet live: `input()` wartet auf dich, `time.sleep()` wartet wirklich, `\r` überschreibt die aktuelle Zeile.
- **Live-Eingabe** braucht Chrome oder Edge ab Version 137, Firefox ab 153 oder Safari ab 27. Ältere Browser zeigen stattdessen ein Feld, in das man die Antworten vor dem Start einträgt.
- Jeder Start beginnt mit leeren Variablen. Es läuft immer nur ein Beispiel.
- Eigene Änderungen an Beispielen bleiben erhalten, bis der Tab geschlossen wird. Der Code der freien Konsole bleibt im Browser gespeichert.
- Die Konsole zeigt die letzten 2000 Zeilen (höchstens 100 000 Zeichen). Ältere Ausgabe fällt heraus, das Programm läuft weiter; sehr schnelle Ausgabe wird gebremst, damit **Stoppen** sofort reagiert.
- In der freien Konsole wachsen Code-Feld und Konsole mit dem Inhalt, und die Seite scrollt mit. Wer hochscrollt, bleibt dort, bis er wieder unten ist.
- Was im Browser geht und was nicht (zum Beispiel kein `tkinter`), steht mit Beispielen unter [Was geht in der Konsole?](https://thecraftedtech.github.io/pyfad/konsole/moeglichkeiten/)

## Veröffentlichen mit GitHub Pages

Die Seite läuft direkt aus dem Stammverzeichnis. Die erzeugten Seiten sind eingecheckt, GitHub baut nichts.

1. `npm run build` und `npm test` ausführen.
2. Änderungen committen und nach `main` pushen.
3. Einmalig auf GitHub: **Settings → Pages → Build and deployment**, Quelle **Deploy from a branch**, Branch `main`, Ordner `/ (root)`.

## Lokal starten

Die Seite nutzt JavaScript-Module. Diese lädt der Browser nicht direkt von der Festplatte (Doppelklick auf `index.html` genügt also nicht), deshalb ist ein Webserver nötig:

```bash
python -m http.server 8000
```

Danach <http://localhost:8000> öffnen. Für die Befehle mit `npm` braucht es Node.js 22 oder neuer, eine Installation von Paketen ist nicht nötig.

## Ändern und bauen

`index.html`, `404.html`, alles in `python/` und `konsole/`, `sitemap.xml` und `site.webmanifest` werden **erzeugt**. Nicht von Hand ändern, sondern:

| Was ändern | Wo | Danach |
|---|---|---|
| Lektionen und Einträge | `lektionen/` | `npm run build` |
| Seite »Was geht in der Konsole?« | `js/moeglichkeiten.js` | `npm run build` |
| Aufbau der Seiten, Texte außerhalb der Lektionen | `tools/vorlage.mjs` | `npm run build` |
| Adresse, Datum der Sitemap | `tools/site.config.mjs` | `npm run build` |
| Logo | `assets/favicon.svg` | `npm run bilder` |
| Icons, Vorschaubilder, Screenshots | `tools/bilder.mjs` | `npm run bilder` |

`npm run bilder` braucht Edge oder Chrome und eine Internetverbindung.

## Inhalte erweitern

Alle Inhalte stehen im Ordner `lektionen/`. Navigation, Übersicht, Suche, die einzelnen Seiten und die Sitemap entstehen aus diesen Daten.

### Neuer Eintrag

In der passenden Lektionsdatei ein Objekt in `eintraege` ergänzen. Die Reihenfolge in der Datei ist die Reihenfolge auf der Seite.

### Neue Lektion

1. Datei anlegen, zum Beispiel `lektionen/04-bedingungen.js`:

   ```js
   export default {
     id: 'bedingungen',
     titel: 'Bedingungen',
     beschreibung: 'Code nur unter bestimmten Voraussetzungen ausführen.',
     seo: {
       titel: 'Python if, elif, else mit Beispielen – Pyfad',
       beschreibung:
         'Bedingungen in Python verstehen: if, elif und else kurz erklärt, mit Syntax und Beispielen, die du direkt im Browser ausführen kannst.',
     },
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
   punkte = int(input("Punkte: "))

   if punkte >= 90:
       print("sehr gut")
   elif punkte >= 50:
       print("bestanden")
   else:
       print("nicht bestanden")
   `,
         eingabe: '72',
       },
     ],
   };
   ```

2. In [`lektionen/index.js`](lektionen/index.js) importieren und in die Liste eintragen. Die Liste bestimmt die Reihenfolge und damit die Lektionsnummern.
3. `npm run bilder` (erzeugt auch das Vorschaubild der neuen Lektion und baut die Seiten).
4. `npm test`, lokal ansehen, in `tools/site.config.mjs` das Datum anpassen, `npm run build`, committen und pushen.

### Felder

| Feld | Pflicht | Inhalt |
|---|---|---|
| `id` | ja | Teil der Adresse: `a–z`, `0–9`, Bindestrich; eindeutig |
| `titel` | ja | Überschrift und Name in der Navigation |
| `erklaerung` | ja | kurzer Text; `` `Code` `` in Backticks, Absätze mit `\n\n` |
| `syntax` | ja | allgemeine Schreibweise (wird nicht ausgeführt) |
| `beispiel` | ja | lauffähiger Python-Code |
| `stichworte` | nein | zusätzliche Suchbegriffe |
| `eingabe` | nein | Beispielantworten für `input()`, getrennt mit `\n`; nötig, damit `npm test` das Beispiel ausführen kann |
| `seo` (Lektion) | empfohlen | `titel` (höchstens 65 Zeichen) und `beschreibung` (80 bis 200 Zeichen) für Suchmaschinen |

Beim Schreiben von Code beachten:

- Code immer in ``String.raw`…` `` setzen, damit `\n` so bei Python ankommt.
- Den Code ohne zusätzliche Einrückung an den linken Rand schreiben. Leerzeilen am Anfang und Ende werden entfernt.
- Ein Backtick oder die Zeichenfolge `${` darf in diesen Blöcken nicht vorkommen.
- Die `id` einer Lektion oder eines Eintrags später nicht ändern: Sie steht in der Adresse, die Suchmaschinen und gespeicherte Links kennen.

## Suchmaschinen

Vorhanden: eine eigene Seite je Lektion, für die Konsole und für »Was geht in der Konsole?«, jeweils mit eigenem Titel, Beschreibung, Vorschaubild und strukturierten Daten. Erklärungen und Code stehen direkt im HTML. Dazu Sitemap mit Bildern und Favicons.

Einmalig von Hand zu erledigen:

1. In der [Google Search Console](https://search.google.com/search-console) die Property `https://thecraftedtech.github.io/` öffnen. Ist sie als URL-Präfix bestätigt, gehört `pyfad/` bereits dazu.
2. Unter **Sitemaps** `pyfad/sitemap.xml` eintragen.
3. Optional die Startadresse oben in die **URL-Prüfung** einfügen und **Indexierung beantragen**.
4. `robots.txt` gilt nur im Stammverzeichnis einer Domain. Deshalb liegt hier keine. Im Repository der Hauptseite diese Zeile ergänzen:
   `Sitemap: https://thecraftedtech.github.io/pyfad/sitemap.xml`
5. Von der Hauptseite (z. B. der Projektübersicht) auf Pyfad verlinken.

Wird Pyfad als eigene Property angelegt, den Bestätigungs-Code in `tools/site.config.mjs` unter `googleVerifikation` eintragen und neu bauen.

## Bilder zum Weiterverwenden

| Ordner | Inhalt |
|---|---|
| `assets/screenshots/` | Übersicht, Lektion, Konsole, dunkles Design (je 1920 × 1200), Handy (780 × 1600) |
| `assets/social/` | Vorschaubilder 1200 × 630, je Seite eines |
| `assets/icons/`, `assets/favicon.svg` | Logo als SVG und in PNG-Größen bis 512 |

## Testen

```bash
npm test
```

Geprüft werden die Lektionsdaten, Suche, Highlighting, Einrückung, Konsolen-Steuerzeichen und Datei-Import, außerdem ob die erzeugten Seiten aktuell sind, Titel und Beschreibungen haben und kein interner Link ins Leere führt. Ist Python installiert, werden **die Beispiele ausgeführt**; ein Beispiel muss fehlerfrei laufen und etwas ausgeben. Ausgenommen sind die mit `nurBrowser` markierten, die Pakete oder das Netz brauchen.

## Aufbau

```
lektionen/            Inhalte, eine Datei je Lektion, Reihenfolge in index.js
python/, konsole/     erzeugte Seiten
css/style.css         Gestaltung, hell und dunkel
js/
  app.js              Beispiele, Suche, Menü
  thema.js            Umschalten zwischen hell und dunkel
  moeglichkeiten.js   Inhalte von »Was geht in der Konsole?«
  dateien.js          Import und Download in der freien Konsole
  inhalte.js          Prüfung der Lektionsdaten, Adressen
  suche.js            Volltextsuche
  highlight.js        Syntax-Highlighting
  editor.js           Code-Feld (Tastenlogik in einruecken.js)
  beispiel.js         ausführbares Beispiel
  konsole.js          Ausgabe und Live-Eingabe (Steuerzeichen in steuerzeichen.js)
  speicher.js         merkt eigene Änderungen
  python.js           Start, Eingabe und Stopp
  py-worker.js        lädt Pyodide in einem eigenen Thread
  runner.py           führt den Code aus, leitet Ein- und Ausgabe weiter
tools/                Erzeugen von Seiten und Bildern
assets/               Logo, Icons, Bilder, Schriften
tests/
```

Die Live-Eingabe nutzt „JavaScript Promise Integration“ (WebAssembly JSPI): Python hält mitten im Programm an, bis die Seite die Antwort liefert. Dafür sind weder ein Server noch besondere HTTP-Header nötig. Die Pyodide-Version (und damit die Python-Version) steht oben in [`js/py-worker.js`](js/py-worker.js).

## Lizenz

[MIT](LICENSE) © 2026 TheCraftedTech.

Fremde Bestandteile behalten ihre eigenen Bedingungen: Die Schriften [Plus Jakarta Sans](assets/fonts/OFL-PlusJakartaSans.txt) und [IBM Plex Mono](assets/fonts/OFL-IBMPlexMono.txt) stehen unter der SIL Open Font License 1.1, [Pyodide](https://github.com/pyodide/pyodide) (zur Laufzeit geladen) unter der Mozilla Public License 2.0. „Python“ ist eine Marke der Python Software Foundation; die Lizenz gibt keine Rechte daran.

---

Gebaut von [TheCraftedTech](https://thecraftedtech.github.io/). Kein offizielles Projekt der Python Software Foundation und nicht mit ihr verbunden.
