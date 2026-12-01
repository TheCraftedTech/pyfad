# Pyfad

Python auf Deutsch lernen und nachschlagen, direkt im Browser: Lektionen mit ausführbaren Beispielen, Aufgaben mit automatischer Prüfung, Quizfragen und eine Suche über alles.

**Online:** <https://thecraftedtech.github.io/pyfad/> · [Spickzettel](https://thecraftedtech.github.io/pyfad/spickzettel/) · [Freie Konsole](https://thecraftedtech.github.io/pyfad/konsole/) · [Was geht in der Konsole?](https://thecraftedtech.github.io/pyfad/konsole/moeglichkeiten/)

![Eine gelöste Aufgabe in Pyfad](assets/screenshots/aufgabe.png)

Reines HTML, CSS und JavaScript ohne Abhängigkeiten und ohne Backend. Python läuft mit [Pyodide](https://pyodide.org/) im Browser.

## Lektionen

| Abschnitt | Nr. | Lektion |
|---|---|---|
| Grundlagen | 1 | Erste Schritte: Variablen, Datentypen, `print`, `input`, Rechnen, f-Strings, `if` |
| | 2 | Bedingungen, Module & Schleifen: `and`/`or`, `random`, `while`, `try`, `break`, `for` |
| | 3 | Listen & boolean-Variablen: Listen, `time.sleep`, Wahrheitswerte |
| Aufbauen | 4 | Texte bearbeiten |
| | 5 | Listen meistern & Tupel |
| | 6 | Eigene Funktionen |
| | 7 | Wörterbücher & Mengen |
| | 8 | Die Standardbibliothek |
| Fortgeschritten | 9 | Fehler verstehen & beheben |
| | 10 | Dateien lesen & schreiben |
| | 11 | Klassen & Objekte |
| Fenster-Programme | 12 | Erste Fenster mit tkinter |
| | 13 | Layout, Zeichnen & Projekte |

## Anleitung

### Lernen

- **Lesen und ausprobieren:** Jeder Eintrag erklärt einen Befehl, zeigt die Schreibweise und hat ein Beispiel, das man ändern und ausführen kann. Oft gibt es dazu „Zeile für Zeile“, „Typischer Fehler“ und „Probier mal“.
- **Fragen:** „Was gibt dieser Code aus?“ eintippen oder auswählen und **Prüfen**. Nach zwei Fehlversuchen lässt sich die Antwort anzeigen.
- **Aufgaben:** Programm schreiben und **Lösung prüfen**. **Tipp zeigen** hilft schrittweise. Die **Musterlösung** gibt es nach der ersten Prüfung.
- **Fortschritt:** Gelöstes wird im Pfad abgehakt. Er liegt nur in diesem Browser; auf der Übersicht lässt er sich löschen.

### Suchen

`Strg` + `F` öffnet die Suche. Sie versteht Alltagsbegriffe („Schleife“ findet `while`, `for` und `break`), verzeiht Tippfehler und findet auch Zeichen wie `==`. Nochmal `Strg` + `F` öffnet die Suche des Browsers.

### Tastenkürzel

| Taste | Wirkung |
|---|---|
| `Strg` + `F`, `Strg` + `K`, `/` | Suchen |
| `↑` `↓` `Enter` | Treffer wählen und öffnen |
| `J` / `K` | nächster / voriger Eintrag |
| `W` / `Z` | nächste / vorige Lektion |
| `H` / `C` / `S` | Übersicht / Konsole / Spickzettel |
| `D` | hell oder dunkel |
| `Strg` + `Enter` | Code ausführen |
| `Strg` + `Umschalt` + `Enter` | Lösung prüfen |
| `Esc`, dann `Tab` | Code-Feld verlassen |
| `?` | alle Kürzel anzeigen |

Am Mac gilt `Cmd` statt `Strg`. Einzelne Buchstaben wirken nur, wenn man in kein Feld tippt.

### Ausführen

- Beim ersten Ausführen wird Python vom Server jsDelivr geladen (mehrere Megabyte). Dafür ist eine Internetverbindung nötig.
- `input()` wartet auf eine Antwort in der Konsole, `time.sleep()` wartet wirklich. `Strg` + `D` beendet die Eingabe.
- **Live-Eingabe und Fenster** brauchen Chrome oder Edge ab Version 137, Firefox ab 153 oder Safari ab 27. Ältere Browser können Beispiele ausführen und Lösungen prüfen; Antworten für `input()` trägt man dort vorab ein.
- Die Konsole zeigt die letzten 2000 Zeilen (höchstens 100 000 Zeichen). Das Programm läuft weiter, **Stoppen** beendet es.
- In der freien Konsole lassen sich `.py`-Dateien **importieren** und **herunterladen** (`Strg` + `S`).

## Fenster-Programme (tkinter)

Im Browser gibt es kein echtes `tkinter`. Pyfad bringt deshalb einen **vereinfachten Nachbau** mit ([`py/tkinter/`](py/tkinter/__init__.py)). Programme, die hier laufen, laufen auch mit dem echten tkinter auf dem Rechner; umgekehrt gilt das nicht immer.

| Nachgebaut | Nicht nachgebaut (Auswahl) |
|---|---|
| `Tk`, `Frame`, `Label`, `Button`, `Entry`, `Checkbutton`, `Scale`, `Canvas` | `Text`, `Listbox`, `Menu`, `Radiobutton`, `Toplevel`, `ttk` |
| `pack`, `grid`, `place`, `config`, `bind` (`<Return>`, `<Button-1>`), `after` | Bilder, Drag-and-drop, weitere Ereignisse |
| `StringVar`, `IntVar`, `DoubleVar`, `BooleanVar`, `messagebox` | `filedialog`, `trace` |

Das Aussehen weicht vom echten Fenster ab.

## Veröffentlichen mit GitHub Pages

Die Seite läuft direkt aus dem Stammverzeichnis. Die erzeugten Seiten sind eingecheckt, GitHub baut nichts.

1. `npm run build` und `npm test` ausführen.
2. Änderungen committen und nach `main` pushen.
3. Einmalig auf GitHub: **Settings → Pages**, Quelle **Deploy from a branch**, Branch `main`, Ordner `/ (root)`.

## Lokal starten

```bash
python -m http.server 8000
```

Danach <http://localhost:8000> öffnen (ein Doppelklick auf `index.html` genügt nicht). Für `npm` braucht es Node.js 22 oder neuer, ohne Pakete.

## Ändern und bauen

`index.html`, `404.html`, alles in `python/`, `spickzettel/` und `konsole/`, `sitemap.xml` und `site.webmanifest` werden **erzeugt**. Nicht von Hand ändern, sondern:

| Was ändern | Wo | Danach |
|---|---|---|
| Lektionen, Aufgaben, Fragen | `lektionen/` | `npm run build` |
| Suchbegriffe, die zueinander gehören | `js/synonyme.js` | – |
| Seite »Was geht in der Konsole?« | `js/moeglichkeiten.js` | `npm run build` |
| Aufbau der Seiten | `tools/vorlage.mjs` | `npm run build` |
| Adresse, Datum der Sitemap, Weiterleitungen | `tools/site.config.mjs` | `npm run build` |
| Logo, Vorschaubilder, Screenshots | `assets/favicon.svg`, `tools/bilder.mjs` | `npm run bilder` |

`npm run bilder` braucht Edge oder Chrome und eine Internetverbindung.

## Inhalte schreiben

Jede Datei in `lektionen/` ist eine Lektion; [`lektionen/index.js`](lektionen/index.js) bestimmt die Reihenfolge. Eine Lektion hat `id`, `abschnitt`, `titel`, `beschreibung`, `seo` (`titel` bis 65, `beschreibung` 80 bis 200 Zeichen) und `eintraege`.

Es gibt vier Arten von Einträgen (`art`):

### Theorie (ohne `art`)

```js
{
  id: 'upper',                      // Teil der Adresse, je Lektion eindeutig
  titel: 'upper()',
  erklaerung: '`upper()` macht alles groß.\n\nZweiter Absatz.',
  stichworte: ['großbuchstaben'],   // zusätzliche Suchbegriffe
  syntax: String.raw`
text.upper()
`,
  beispiel: String.raw`
print(input("Wort: ").upper())
`,
  eingabe: 'hallo',                 // Antworten für input(), nötig für die Tests
  hinweis: 'Merksatz',              // optional, ebenso:
  schritte: [['text.upper()', 'Erklärung zu dieser Zeile.']],
  fehler: 'Typischer Fehler',
  probier: 'Kleine Übung',
  tabelle: { kopf: ['A', 'B'], zeilen: [['1', '2']] },
}
```

### Frage

```js
// Ausgabe eintippen: npm test vergleicht `antwort` mit dem, was Python wirklich ausgibt
{ art: 'frage', id: 'frage-plus', titel: 'Plus', code: String.raw`
print(1 + 2)
`, antwort: '3', erklaerung: 'Warum das so ist.' }

// Auswählen
{ art: 'frage', id: 'frage-wahl', frage: 'Welche Antwort stimmt?', optionen: ['A', 'B'], richtig: 1, erklaerung: '…' }
```

### Aufgabe

```js
{
  art: 'aufgabe',
  id: 'aufgabe-summe',
  titel: 'Summe',                   // die Nummer wird automatisch gezählt
  erklaerung: 'Lies zwei Zahlen ein und gib die Summe aus.',
  punkte: ['Anforderung'],
  start: '# Code, der anfangs im Feld steht\n',
  tipps: ['Erster Tipp', 'Zweiter Tipp'],
  loesung: String.raw`
a = int(input())
b = int(input())
print(a + b)
`,
  pruefung: {
    code: [['int\\s*\\(', 'Wandle die Eingaben mit int() um.']],
    faelle: [
      { eingaben: ['2', '3'], erwartet: [['\\b5\\b', '2 + 3 ergibt 5.']] },
    ],
  },
}
```

`art: 'folgt'` erzeugt einen Platzhalter ohne Code.

Beim Code beachten: in ``String.raw`…` `` setzen, ohne zusätzliche Einrückung; kein Backtick und kein `${` darin. Die `id` einer veröffentlichten Lektion möglichst nicht ändern, sonst unter `weiterleitungen` in `tools/site.config.mjs` eintragen.

### Wie die Prüfung arbeitet

Ohne KI, nur durch Beobachten ([`js/pruefen.js`](js/pruefen.js)):

- `code`: reguläre Ausdrücke, die im Programm vorkommen müssen. Kommentare und Textinhalte zählen nicht.
- `faelle`: Das Programm läuft je Fall einmal. `erwartet` sind Muster, die **in dieser Reihenfolge** in der Ausgabe stehen müssen (Groß- und Kleinschreibung egal), `verboten` darf nicht vorkommen.
- `eingaben` beantworten `input()`, `zufall` legt die Werte von `random.randint` fest, `pausen` die gesamte Wartezeit (`time.sleep` wird übersprungen).
- `ereignisse` bedienen Fenster: `{ art: 'eingabe', nummer: 0, wert: '5' }` füllt das erste Eingabefeld, `{ art: 'klick', text: 'plus' }` drückt den Knopf mit dieser Aufschrift.
- Nach 8 Sekunden gilt ein Programm als Endlosschleife.

**Grenze:** Die Prüfung sieht nur Verhalten und Bausteine. Eine richtige Lösung mit anderer Formulierung kann abgelehnt werden; deshalb nennt die Aufgabenstellung die erwarteten Texte genau.

## Suchmaschinen

Jede Lektion, der Spickzettel und die Konsole sind eigene Seiten mit Titel, Beschreibung, Vorschaubild und strukturierten Daten; Erklärungen und Code stehen direkt im HTML. Dazu Sitemap mit Bildern.

Von Hand zu erledigen: In der [Google Search Console](https://search.google.com/search-console) `pyfad/sitemap.xml` einreichen und in der `robots.txt` der Hauptseite `Sitemap: https://thecraftedtech.github.io/pyfad/sitemap.xml` ergänzen.

## Bilder zum Weiterverwenden

`assets/screenshots/` (Übersicht, Lektion, Aufgabe, Fenster, Suche, Konsole, dunkel, Handy), `assets/social/` (1200 × 630 je Seite), `assets/icons/` (Logo als PNG).

## Testen

```bash
npm test
```

Mit installiertem Python wird alles ausgeführt: jedes Beispiel (außer solchen, die Netz oder Pakete brauchen), die Antworten der Fragen, jede Musterlösung gegen ihre Prüfung (und das leere Gerüst, das durchfallen muss), die Fenster-Programme mit Nachbau **und** echtem tkinter. Außerdem Suche, Seiten, Links und die übrigen Bausteine.

## Aufbau

```
lektionen/            Inhalte
python/, spickzettel/, konsole/    erzeugte Seiten
css/style.css         Gestaltung, hell und dunkel
js/
  app.js              verbindet alles auf der Seite
  inhalte.js          Prüfung der Lektionsdaten
  suche.js            Suche (synonyme.js, suchfenster.js)
  tasten.js           Tastenkürzel
  frage.js            Quizfragen
  aufgabe.js          Prüfen, Tipps, Lösung (Bewertung in pruefen.js)
  fortschritt.js      merkt Gelöstes
  beispiel.js         ausführbarer Block (editor.js, konsole.js, fenster.js)
  python.js           Verbindung zum Worker (py-worker.js)
  runner.py           führt den Code aus
py/tkinter/           Nachbau von tkinter
tools/                erzeugt Seiten und Bilder
tests/
```

## Lizenz

[MIT](LICENSE) © 2026 TheCraftedTech.

Fremde Bestandteile behalten ihre eigenen Bedingungen: Die Schriften [Plus Jakarta Sans](assets/fonts/OFL-PlusJakartaSans.txt) und [IBM Plex Mono](assets/fonts/OFL-IBMPlexMono.txt) stehen unter der SIL Open Font License 1.1, [Pyodide](https://github.com/pyodide/pyodide) (zur Laufzeit geladen) unter der Mozilla Public License 2.0. „Python“ ist eine Marke der Python Software Foundation; die Lizenz gibt keine Rechte daran.

---

Gebaut von [TheCraftedTech](https://thecraftedtech.github.io/). Kein offizielles Projekt der Python Software Foundation und nicht mit ihr verbunden.
