// Inhalte der Seite »Was geht in der Konsole?«. Nach Änderungen: npm run build
// `nurBrowser`: braucht Pakete oder das Netz im Browser und wird von `npm test` nicht ausgeführt.

export const MOEGLICH = [
  {
    id: 'eingabe',
    titel: 'Eingaben mit input()',
    erklaerung:
      'Das Programm hält bei `input()` an und wartet, bis du in der Konsole geantwortet hast. `Strg` + `D` beendet die Eingabe.',
    beispiel: `summe = 0

while True:
    zahl = input("Zahl (leer = fertig): ")
    if zahl == "":
        break
    summe += int(zahl)

print("Summe:", summe)`,
    eingabe: '4\n8\n\n', // die leere letzte Zeile beendet die Schleife
  },
  {
    id: 'warten',
    titel: 'Warten und animieren',
    erklaerung:
      '`time.sleep()` wartet wirklich. Mit `\\r` überschreibst du die aktuelle Zeile, `print("\\033[2J", end="")` leert die Konsole.',
    beispiel: `import time

for i in range(21):
    balken = "#" * i + "." * (20 - i)
    print(f"\\r[{balken}] {i * 5} %", end="")
    time.sleep(0.15)

print("\\nFertig!")`,
  },
  {
    id: 'standardbibliothek',
    titel: 'Die Standardbibliothek',
    erklaerung:
      'Module wie `random`, `math`, `datetime`, `json`, `re`, `collections`, `itertools`, `statistics` oder `dataclasses` sind dabei.',
    beispiel: `import datetime
import random
from collections import Counter

wuerfe = [random.randint(1, 6) for _ in range(60)]
for zahl, anzahl in sorted(Counter(wuerfe).items()):
    print(zahl, "#" * anzahl)

print("Heute:", datetime.date.today().strftime("%d.%m.%Y"))`,
  },
  {
    id: 'dateien',
    titel: 'Dateien lesen und schreiben',
    erklaerung:
      'Dein Programm hat ein eigenes Dateisystem im Browser. Die Dateien darin verschwinden, wenn du ein Programm stoppst oder die Seite verlässt. Auf Dateien deines Rechners hat es keinen Zugriff.',
    beispiel: `from pathlib import Path

notizen = Path("notizen.txt")
notizen.write_text("Milch\\nBrot\\n", encoding="utf-8")

with notizen.open(encoding="utf-8") as datei:
    for nummer, zeile in enumerate(datei, start=1):
        print(nummer, zeile.strip())`,
  },
  {
    id: 'datenbank',
    titel: 'Datenbanken mit sqlite3',
    erklaerung: 'Mit `sqlite3` übst du SQL, ohne etwas zu installieren.',
    beispiel: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE tiere (name TEXT, beine INTEGER)")
db.executemany("INSERT INTO tiere VALUES (?, ?)", [("Amsel", 2), ("Fuchs", 4), ("Spinne", 8)])

for name, beine in db.execute("SELECT * FROM tiere WHERE beine > 2"):
    print(name, beine)`,
  },
  {
    id: 'asynchron',
    titel: 'Asynchroner Code',
    erklaerung: '`asyncio` funktioniert, und `await` darf auch direkt im Programm stehen.',
    beispiel: `import asyncio

async def aufgabe(name, dauer):
    await asyncio.sleep(dauer)
    print(name, "ist fertig")

await asyncio.gather(aufgabe("langsam", 1.0), aufgabe("schnell", 0.3))`,
  },
  {
    id: 'pakete',
    titel: 'Wissenschaftliche Pakete',
    erklaerung:
      'Viele Pakete wie `numpy`, `pandas` oder `sympy` werden beim `import` automatisch nachgeladen. Beim ersten Mal dauert das etwas länger.',
    beispiel: `import numpy as np

werte = np.arange(1, 13).reshape(3, 4)
print(werte)
print("Spaltensummen:", werte.sum(axis=0))`,
    nurBrowser: true,
  },
  {
    id: 'micropip',
    titel: 'Weitere Pakete mit micropip',
    erklaerung:
      'Pakete, die nur aus Python bestehen, installierst du mit `micropip` von PyPI. Sie bleiben, bis du ein Programm stoppst oder die Seite verlässt.',
    beispiel: `import micropip

await micropip.install("snowballstemmer")

import snowballstemmer

stemmer = snowballstemmer.stemmer("german")
print(stemmer.stemWords(["Häuser", "laufen", "schönsten"]))`,
    nurBrowser: true,
  },
  {
    id: 'internet',
    titel: 'Daten aus dem Internet',
    erklaerung:
      '`requests` funktioniert bei Servern, die Zugriffe aus dem Browser erlauben (CORS). Viele Webseiten tun das nicht.',
    beispiel: `import requests

antwort = requests.get("https://cdn.jsdelivr.net/npm/pyodide@314.0.8/package.json", timeout=10)
print(antwort.status_code)
print(antwort.json()["description"])`,
    nurBrowser: true,
  },
].map((eintrag) => ({ eingabe: '', ...eintrag }));

export const GEHT_NICHT = [
  {
    titel: 'Echte Fenster und Grafik',
    text: '`tkinter` ist hier nur vereinfacht nachgebaut (Fenster, Knöpfe, Eingabefelder, Canvas). `turtle` und `pygame` funktionieren nicht.',
  },
  {
    titel: 'Diagramme anzeigen',
    text: '`matplotlib` lässt sich importieren, `plt.show()` zeigt aber nichts an.',
  },
  {
    titel: 'Threads und Prozesse',
    text: '`threading`, `multiprocessing`, `subprocess` und `os.system()` funktionieren nicht. Nimm für gleichzeitige Abläufe `asyncio`.',
  },
  {
    titel: 'Eigene Netzwerkverbindungen',
    text: '`socket` und `urllib.request` mit `https` funktionieren nicht. Nimm `requests`.',
  },
  { titel: 'Verdeckte Eingaben', text: '`getpass` funktioniert nicht. `input()` zeigt das Getippte an.' },
  {
    titel: 'Dein Rechner',
    text: 'Das Programm sieht weder deine Dateien noch installierte Programme. Eigenen Code holst du mit »Importieren« in die Konsole.',
  },
];

/** Diese Seiten soll auch die Suche finden. */
export function seitenDokumente() {
  const seite = (titel, url, ort, stichworte, text, code = '') => ({ art: 'seite', titel, url, ort, stichworte, text, code });
  return [
    seite('Freie Konsole', 'konsole/', 'Seite', ['editor', 'ausprobieren', 'programm', 'import', 'download'], 'Eigenen Python-Code schreiben, importieren und herunterladen.'),
    seite('Spickzettel', 'spickzettel/', 'Seite', ['befehle', 'syntax', 'übersicht', 'cheatsheet'], 'Alle Befehle mit ihrer Schreibweise auf einer Seite.'),
    ...MOEGLICH.map((e) =>
      seite(e.titel, `konsole/moeglichkeiten/#${e.id}`, 'Was geht in der Konsole?', [e.id], e.erklaerung.replaceAll('`', ''), e.beispiel),
    ),
  ];
}
