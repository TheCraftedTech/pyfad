export default {
  id: 'dateien',
  abschnitt: 'Fortgeschritten',
  titel: 'Dateien lesen & schreiben',
  beschreibung: 'Daten dauerhaft speichern: Textdateien, Zeilen, CSV-Tabellen und JSON.',
  seo: {
    titel: 'Python Dateien lesen und schreiben: open, JSON – Pyfad',
    beschreibung:
      'Dateien in Python: open, with, read, write, Zeilen lesen, anhängen, pathlib, CSV und JSON. Mit Beispielen zum Ausführen, Aufgaben und Quiz.',
  },
  eintraege: [
    {
      id: 'schreiben',
      titel: 'Dateien schreiben: open() und with',
      erklaerung:
        '`open()` öffnet eine Datei. Der Modus `"w"` schreibt sie neu. Mit `with` wird sie am Ende des Blocks sicher geschlossen.',
      hinweis: 'Im Browser landen Dateien in einem eigenen Speicher und verschwinden mit »Stoppen« oder beim Verlassen der Seite. Auf deinem Rechner bleiben sie.',
      stichworte: ['open', 'with', 'write', 'schreiben', 'datei', 'speichern', 'encoding', 'utf-8'],
      syntax: String.raw`
with open("datei.txt", "w", encoding="utf-8") as datei:
    datei.write("Text\n")
`,
      beispiel: String.raw`
with open("gruss.txt", "w", encoding="utf-8") as datei:
    datei.write("Hallo Datei!\n")
    datei.write("Zweite Zeile\n")

with open("gruss.txt", encoding="utf-8") as datei:
    print(datei.read())
`,
      fehler: '`"w"` löscht den bisherigen Inhalt. Zum Ergänzen nimmst du `"a"`.',
    },
    {
      id: 'lesen',
      titel: 'Zeilenweise lesen',
      erklaerung: 'Eine geöffnete Datei kannst du mit `for` Zeile für Zeile durchlaufen. `strip()` entfernt den Zeilenumbruch am Ende.',
      stichworte: ['read', 'readline', 'readlines', 'zeilen', 'lesen', 'for', 'strip', 'datei'],
      syntax: String.raw`
with open("datei.txt", encoding="utf-8") as datei:
    for zeile in datei:
        print(zeile.strip())
`,
      beispiel: String.raw`
with open("obst.txt", "w", encoding="utf-8") as f:
    f.write("Apfel\nBirne\nKiwi\n")

with open("obst.txt", encoding="utf-8") as f:
    for nummer, zeile in enumerate(f, start=1):
        print(nummer, zeile.strip())

with open("obst.txt", encoding="utf-8") as f:
    print(f.read().splitlines())
`,
    },
    {
      id: 'anhaengen',
      titel: 'An eine Datei anhängen',
      erklaerung: 'Im Modus `"a"` (append) wird hinten angehängt. Existiert die Datei nicht, wird sie angelegt.',
      stichworte: ['append', 'anhängen', 'modus a', 'logbuch', 'datei'],
      syntax: String.raw`
with open("datei.txt", "a", encoding="utf-8") as datei:
    datei.write("neue Zeile\n")
`,
      beispiel: String.raw`
def merken(text):
    with open("tagebuch.txt", "a", encoding="utf-8") as f:
        f.write(text + "\n")

merken("Montag: Python gelernt")
merken("Dienstag: Dateien verstanden")

with open("tagebuch.txt", encoding="utf-8") as f:
    print(f.read(), end="")
`,
    },
    {
      id: 'pathlib',
      titel: 'pathlib: prüfen und kurz schreiben',
      erklaerung: '`Path` beschreibt einen Dateipfad. Er kann prüfen, ob die Datei existiert, und sie in einem Schritt lesen oder schreiben.',
      stichworte: ['pathlib', 'path', 'exists', 'read_text', 'write_text', 'ordner', 'mkdir', 'datei vorhanden'],
      syntax: String.raw`
from pathlib import Path

p = Path("datei.txt")
p.exists()
p.write_text("Inhalt", encoding="utf-8")
p.read_text(encoding="utf-8")
`,
      beispiel: String.raw`
from pathlib import Path

ordner = Path("daten")
ordner.mkdir(exist_ok=True)
datei = ordner / "info.txt"

if not datei.exists():
    datei.write_text("neu angelegt", encoding="utf-8")

print(datei.read_text(encoding="utf-8"))
print(datei.name, datei.suffix)
print(sorted(p.name for p in ordner.iterdir()))
`,
    },
    {
      art: 'frage',
      id: 'frage-modus',
      titel: 'Schreibmodus',
      code: String.raw`
with open("t.txt", "w") as f:
    f.write("A")
with open("t.txt", "w") as f:
    f.write("B")
with open("t.txt", "a") as f:
    f.write("C")
print(open("t.txt").read())
`,
      antwort: 'BC',
      erklaerung: 'Das zweite `"w"` überschreibt „A“ mit „B“. `"a"` hängt „C“ an.',
    },
    {
      id: 'fehlende-datei',
      titel: 'Fehlende Dateien abfangen',
      erklaerung: 'Öffnest du eine Datei zum Lesen, die es nicht gibt, entsteht ein `FileNotFoundError`.',
      stichworte: ['filenotfounderror', 'datei nicht gefunden', 'try', 'except'],
      syntax: String.raw`
try:
    with open("datei.txt") as f:
        ...
except FileNotFoundError:
    ...
`,
      beispiel: String.raw`
try:
    with open("gibtsnicht.txt", encoding="utf-8") as f:
        print(f.read())
except FileNotFoundError:
    print("Die Datei gibt es noch nicht.")
`,
    },
    {
      id: 'csv',
      titel: 'CSV-Tabellen',
      erklaerung: 'CSV-Dateien sind einfache Tabellen mit Trennzeichen. Das Modul `csv` liest und schreibt sie.',
      stichworte: ['csv', 'tabelle', 'excel', 'reader', 'writer', 'dictreader', 'semikolon'],
      syntax: String.raw`
csv.writer(datei, delimiter=";").writerow(liste)
for zeile in csv.DictReader(datei, delimiter=";"):
    ...
`,
      beispiel: String.raw`
import csv

with open("noten.csv", "w", newline="", encoding="utf-8") as f:
    schreiber = csv.writer(f, delimiter=";")
    schreiber.writerow(["name", "note"])
    schreiber.writerow(["Ada", 1])
    schreiber.writerow(["Bo", 3])

with open("noten.csv", newline="", encoding="utf-8") as f:
    for zeile in csv.DictReader(f, delimiter=";"):
        print(zeile["name"], zeile["note"])
`,
    },
    {
      id: 'json',
      titel: 'JSON: Daten speichern',
      erklaerung: 'Mit `json` speicherst du Listen und Wörterbücher so, dass du sie später genauso wieder laden kannst.',
      stichworte: ['json', 'dump', 'load', 'dumps', 'loads', 'spielstand', 'speichern'],
      syntax: String.raw`
json.dump(daten, datei)
daten = json.load(datei)
text = json.dumps(daten)
`,
      beispiel: String.raw`
import json

stand = {"name": "Ada", "level": 3, "items": ["Karte", "Lampe"]}

with open("spielstand.json", "w", encoding="utf-8") as f:
    json.dump(stand, f, ensure_ascii=False, indent=2)

with open("spielstand.json", encoding="utf-8") as f:
    geladen = json.load(f)

print(geladen["level"], geladen["items"])
print(json.dumps(geladen, ensure_ascii=False))
`,
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-notizen',
      titel: 'Notizbuch',
      erklaerung: 'Lies Notizen ein, bis eine leere Eingabe kommt, und schreibe jede in eine eigene Zeile der Datei `notizen.txt`. Lies die Datei danach wieder und gib die Zeilen nummeriert aus, zum Beispiel `1. Milch kaufen`.',
      tipps: ['Öffne die Datei einmal mit `"w"` und schreibe in der Schleife `notiz + "\\n"`.', 'Beim Lesen: `for nr, zeile in enumerate(datei, start=1):`'],
      loesung: String.raw`
with open("notizen.txt", "w", encoding="utf-8") as datei:
    while True:
        notiz = input("Notiz: ")
        if notiz == "":
            break
        datei.write(notiz + "\n")

with open("notizen.txt", encoding="utf-8") as datei:
    for nr, zeile in enumerate(datei, start=1):
        print(f"{nr}. {zeile.strip()}")
`,
      pruefung: {
        code: [['open\\s*\\(|write_text', 'Du speicherst in eine Datei.'], ['read|for\\s+.*\\bin\\b', 'Du liest die Datei wieder ein.']],
        faelle: [
          { eingaben: ['Milch kaufen', 'Üben', ''], erwartet: [['1\\. Milch kaufen', 'Erwartet: 1. Milch kaufen'], ['2\\. Üben', 'Erwartet: 2. Üben']] },
          { eingaben: ['nur eine', ''], erwartet: [['1\\. nur eine', 'Erwartet: 1. nur eine']], verboten: [['^2\\.', 'Es darf nur eine Zeile geben.']] },
        ],
      },
    },
  ],
};
