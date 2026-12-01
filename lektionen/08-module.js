export default {
  id: 'module',
  abschnitt: 'Aufbauen',
  titel: 'Die Standardbibliothek',
  beschreibung: 'Fertige Module nutzen: rechnen, würfeln, Zeit messen, mit Datum arbeiten und zählen.',
  seo: {
    titel: 'Python Module: math, random, datetime erklärt – Pyfad',
    beschreibung:
      'Die Python-Standardbibliothek: import, math, random, time, datetime, statistics, collections und itertools. Mit Beispielen, Aufgaben und Quiz.',
  },
  eintraege: [
    {
      id: 'import',
      titel: 'import, from und as',
      erklaerung:
        'Python bringt viele Module mit. `import math` lädt das Modul, `from math import sqrt` holt nur eine Funktion, `as` vergibt einen kürzeren Namen.',
      stichworte: ['import', 'from', 'as', 'modul', 'bibliothek', 'alias'],
      syntax: String.raw`
import modul
from modul import funktion
import modul as kurz
`,
      beispiel: String.raw`
import math
from random import choice
import datetime as dt

print(math.sqrt(81))
print(choice(["rot", "grün", "blau"]))
print(dt.date.today().year)
`,
      hinweis: '`from modul import *` lieber vermeiden: Man sieht dann nicht, woher ein Name kommt.',
    },
    {
      id: 'math',
      titel: 'math: Mathematik',
      erklaerung: 'Das Modul `math` enthält Wurzel, Rundungen, Winkelfunktionen und Konstanten wie π.',
      tabelle: {
        kopf: ['Befehl', 'Bedeutung'],
        zeilen: [
          ['`math.sqrt(x)`', 'Quadratwurzel'],
          ['`math.floor(x)`', 'abrunden'],
          ['`math.ceil(x)`', 'aufrunden'],
          ['`math.pi`', 'Kreiszahl π'],
          ['`math.gcd(a, b)`', 'größter gemeinsamer Teiler'],
          ['`math.isclose(a, b)`', 'Kommazahlen vergleichen'],
        ],
      },
      stichworte: ['math', 'sqrt', 'wurzel', 'pi', 'floor', 'ceil', 'runden', 'abrunden', 'aufrunden', 'ggt'],
      syntax: String.raw`
import math

math.sqrt(x)
math.pi
`,
      beispiel: String.raw`
import math

print(math.sqrt(2))
print(math.floor(3.7), math.ceil(3.2), round(3.5))
radius = 5
print(f"Kreisfläche: {math.pi * radius ** 2:.2f}")
print(math.gcd(48, 18))
print(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
`,
      fehler: 'Kommazahlen nie mit `==` vergleichen; nimm `math.isclose()`.',
    },
    {
      id: 'random-mehr',
      titel: 'random: auswählen und mischen',
      erklaerung: 'Neben `randint()` kann `random` ein Element wählen, mehrere ohne Wiederholung ziehen und Listen mischen.',
      stichworte: ['random', 'choice', 'shuffle', 'sample', 'uniform', 'seed', 'zufall', 'mischen', 'los'],
      syntax: String.raw`
random.choice(liste)
random.sample(liste, k)
random.shuffle(liste)
random.random()          # 0.0 bis unter 1.0
random.uniform(a, b)
`,
      beispiel: String.raw`
import random

karten = ["Ass", "König", "Dame", "Bube"]
print(random.choice(karten))
print(random.sample(range(1, 50), 6))

random.shuffle(karten)
print(karten)
print(round(random.uniform(1, 2), 3))
`,
      hinweis: '`random.seed(1)` sorgt dafür, dass bei jedem Start dieselben Zufallswerte kommen, gut zum Testen.',
    },
    {
      id: 'zeit-messen',
      titel: 'time: Zeit messen',
      erklaerung: '`time.perf_counter()` liefert eine genaue Uhr. Die Differenz zweier Aufrufe ist die verstrichene Zeit in Sekunden.',
      stichworte: ['time', 'perf_counter', 'stoppuhr', 'dauer', 'messen', 'laufzeit', 'reaktionszeit'],
      syntax: String.raw`
start = time.perf_counter()
...
dauer = time.perf_counter() - start
`,
      beispiel: String.raw`
import time

start = time.perf_counter()
summe = sum(range(1_000_000))
dauer = time.perf_counter() - start

print(summe)
print(f"Gerechnet in {dauer:.4f} Sekunden")

start = time.perf_counter()
input("Drücke so schnell wie möglich Enter ")
print(f"{time.perf_counter() - start:.2f} s")
`,
      eingabe: '\n',
      probier: 'Baue eine Stoppuhr: Enter zum Starten, Enter zum Anhalten.',
    },
    {
      id: 'datetime',
      titel: 'datetime: Datum und Uhrzeit',
      erklaerung:
        '`date` steht für einen Tag, `datetime` für Tag und Uhrzeit. Mit `strftime()` formatierst du sie, die Differenz zweier Daten ist eine Zeitspanne.',
      stichworte: ['datetime', 'date', 'datum', 'uhrzeit', 'heute', 'strftime', 'timedelta', 'kalender', 'tage'],
      syntax: String.raw`
datetime.date.today()
datum.strftime("%d.%m.%Y")
datum + datetime.timedelta(days=7)
(datum2 - datum1).days
`,
      beispiel: String.raw`
import datetime

heute = datetime.date.today()
print(heute.strftime("%d.%m.%Y"))

silvester = datetime.date(heute.year, 12, 31)
print("Tage bis Silvester:", (silvester - heute).days)

print(heute + datetime.timedelta(weeks=2))
jetzt = datetime.datetime.now()
print(f"Es ist {jetzt:%H:%M} Uhr")
`,
    },
    {
      id: 'statistics',
      titel: 'statistics: Mittelwert und Median',
      erklaerung: 'Das Modul `statistics` berechnet Kennzahlen einer Datenreihe.',
      stichworte: ['statistics', 'mean', 'median', 'mode', 'mittelwert', 'durchschnitt'],
      syntax: String.raw`
statistics.mean(daten)
statistics.median(daten)
statistics.mode(daten)
`,
      beispiel: String.raw`
import statistics

noten = [2, 3, 1, 2, 5, 2]
print(statistics.mean(noten))
print(statistics.median(noten))
print(statistics.mode(noten))
`,
    },
    {
      id: 'collections-itertools',
      titel: 'collections und itertools',
      erklaerung: '`Counter` zählt Elemente, `itertools` liefert Kombinationen und Reihenfolgen.',
      stichworte: ['counter', 'collections', 'itertools', 'kombinationen', 'permutationen', 'zählen', 'häufigkeit'],
      syntax: String.raw`
Counter(sammlung).most_common(2)
itertools.combinations(liste, 2)
itertools.product(a, b)
`,
      beispiel: String.raw`
from collections import Counter
from itertools import combinations, product

print(Counter("abrakadabra").most_common(3))

for paar in combinations(["Ada", "Bo", "Cem"], 2):
    print(paar)

print(list(product("AB", [1, 2])))
`,
    },
    {
      id: 'eigene-module',
      titel: 'Eigene Module',
      erklaerung:
        'Jede `.py`-Datei ist ein Modul. Liegt `werkzeug.py` neben deinem Programm, holst du ihre Funktionen mit `import werkzeug`.\n\n`if __name__ == "__main__":` läuft nur, wenn die Datei direkt gestartet wird, nicht beim Import.',
      stichworte: ['eigenes modul', 'import', '__name__', 'main', 'datei', 'aufteilen'],
      syntax: String.raw`
# werkzeug.py
def hallo():
    print("Hallo")

if __name__ == "__main__":
    hallo()
`,
      beispiel: String.raw`
from pathlib import Path
import sys

# Hier schreiben wir das Modul selbst als Datei
Path("werkzeug.py").write_text("def doppelt(x):\n    return 2 * x\n", encoding="utf-8")
sys.path.insert(0, ".")

import werkzeug
print(werkzeug.doppelt(21))
print(__name__)
`,
    },
    {
      art: 'frage',
      id: 'frage-math',
      titel: 'Runden',
      code: String.raw`
import math
print(math.floor(-2.5), math.ceil(-2.5), math.sqrt(49))
`,
      antwort: '-3 -2 7.0',
      erklaerung: '`floor` rundet immer nach unten (auch bei negativen Zahlen), `ceil` nach oben. `sqrt` liefert stets eine Kommazahl.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-kreis',
      titel: 'Kreis berechnen',
      erklaerung: 'Lies einen Radius ein und gib Umfang (`2·π·r`) und Fläche (`π·r²`) aus, jeweils mit zwei Nachkommastellen.',
      tipps: ['`import math` und `math.pi`.', 'Nutze `float(input())` und f-Strings mit `:.2f`.'],
      loesung: String.raw`
import math

r = float(input("Radius: "))
print(f"Umfang: {2 * math.pi * r:.2f}")
print(f"Fläche: {math.pi * r ** 2:.2f}")
`,
      pruefung: {
        code: [['math\\.pi|\\bpi\\b', 'Du benutzt π aus dem Modul math.']],
        faelle: [
          { eingaben: ['1'], erwartet: [['6\\.28', 'Der Umfang bei r = 1 ist 6.28.'], ['3\\.14', 'Die Fläche bei r = 1 ist 3.14.']] },
          { eingaben: ['2.5'], erwartet: [['15\\.71', 'Der Umfang bei r = 2.5 ist 15.71.'], ['19\\.63', 'Die Fläche bei r = 2.5 ist 19.63.']] },
        ],
      },
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-wuerfel',
      titel: 'Würfel-Statistik',
      erklaerung: 'Würfle 10-mal mit `random.randint(1, 6)`, speichere die Ergebnisse in einer Liste und gib die Liste sowie die Summe aus.',
      tipps: ['Eine Comprehension reicht: `[random.randint(1, 6) for _ in range(10)]`', 'Die Summe liefert `sum()`.'],
      loesung: String.raw`
import random

wuerfe = [random.randint(1, 6) for _ in range(10)]
print(wuerfe)
print("Summe:", sum(wuerfe))
`,
      pruefung: {
        code: [['randint\\s*\\(\\s*1\\s*,\\s*6\\s*\\)', 'Du würfelst mit random.randint(1, 6).']],
        faelle: [
          { name: 'Der Würfel zeigt abwechselnd 6 und 1', zufall: [6, 1, 6, 1, 6, 1, 6, 1, 6, 1], erwartet: [['\\[6, 1, 6, 1, 6, 1, 6, 1, 6, 1\\]', 'Die Liste soll alle zehn Würfe enthalten.'], ['\\b35\\b', 'Die Summe ist hier 35.']] },
        ],
      },
    },
  ],
};
