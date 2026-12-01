export default {
  id: 'bedingungen-schleifen',
  abschnitt: 'Grundlagen',
  titel: 'Bedingungen, Module & Schleifen',
  beschreibung: 'Bedingungen verknüpfen, Zufallszahlen nutzen, Code wiederholen und Fehler abfangen.',
  seo: {
    titel: 'Python Schleifen: while, for, break, try/except – Pyfad',
    beschreibung:
      'Python lernen: and und or, das Modul random, while- und for-Schleifen mit range(), try/except, break und continue. Mit Ratespiel-Aufgaben und Quiz.',
  },
  eintraege: [
    {
      id: 'and-or',
      titel: 'Bedingungen verknüpfen: and und or',
      erklaerung:
        'Mehrere Bedingungen werden mit `and` verknüpft, wenn beide erfüllt sein müssen, und mit `or`, wenn es reicht, dass eine erfüllt ist.',
      tabelle: {
        kopf: ['A', 'B', '`A and B`', '`A or B`'],
        zeilen: [
          ['wahr', 'wahr', 'wahr', 'wahr'],
          ['wahr', 'falsch', 'falsch', 'wahr'],
          ['falsch', 'wahr', 'falsch', 'wahr'],
          ['falsch', 'falsch', 'falsch', 'falsch'],
        ],
      },
      stichworte: ['and', 'or', 'und', 'oder', 'mehrere bedingungen', 'logik', 'bedingung'],
      syntax: String.raw`
if Bedingung1 and Bedingung2:
    Anweisungen

if Bedingung1 or Bedingung2:
    Anweisungen
`,
      beispiel: String.raw`
Zahl = int(input("Gib eine Zahl zwischen 1 und 10 ein: "))

if Zahl < 1 or Zahl > 10:
    print("falscher Zahlenbereich")

if Zahl >= 1 and Zahl <= 5:
    print("Die Zahl liegt in der unteren Hälfte.")

print("Fertig")
`,
      eingabe: '4',
      fehler: '`if x == 1 or 2:` ist immer wahr. Schreibe `if x == 1 or x == 2:`.',
      probier: '`1 <= Zahl <= 10` ist eine Kurzform für `Zahl >= 1 and Zahl <= 10`. Probiere sie aus.',
    },
    {
      id: 'not-in',
      titel: 'not und in',
      erklaerung:
        '`not` dreht eine Bedingung um: Aus wahr wird falsch. Mit `in` prüfst du, ob etwas in einem Text oder einer Liste enthalten ist.',
      stichworte: ['not', 'in', 'nicht', 'enthalten', 'not in', 'bedingung', 'logik'],
      syntax: String.raw`
if not Bedingung:
    Anweisungen

if Wert in Sammlung:
    Anweisungen
`,
      beispiel: String.raw`
Antwort = input("Möchtest du weitermachen? (ja/j) ")

if Antwort in ["ja", "j"]:
    print("Weiter geht's!")

if "a" not in Antwort:
    print("Deine Antwort enthält kein a.")

regnet = False
if not regnet:
    print("Wir gehen raus.")
`,
      eingabe: 'j',
    },
    {
      art: 'frage',
      id: 'frage-logik',
      titel: 'and, or, not',
      code: String.raw`
x = 7
print(x > 5 and x < 7)
print(x > 5 or x < 7)
print(not x == 7)
`,
      antwort: 'False\nTrue\nFalse',
      erklaerung: '`x < 7` ist falsch, weil 7 nicht kleiner als 7 ist. Bei `or` reicht die erste, wahre Seite. `not` dreht `True` zu `False`.',
    },
    {
      id: 'module-random',
      titel: 'Module importieren: random',
      erklaerung:
        'Python stellt über Module fertige Bausteine bereit, die du bei Bedarf mit `import` einbindest. Das Modul `random` erzeugt Zufallswerte.\n\nDie Funktion `randint()` liefert eine ganze Zufallszahl in einem Bereich. Der Funktionsname wird mit einem Punkt an den Modulnamen gehängt.',
      hinweis: 'Bei `randint(1, 6)` gehören beide Grenzen dazu: Möglich sind 1 bis 6.',
      stichworte: ['import', 'modul', 'random', 'randint', 'zufall', 'zufallszahl', 'würfel'],
      syntax: String.raw`
import random

Zufallszahl = random.randint(1, 1000)
`,
      beispiel: String.raw`
import random

Wuerfel = random.randint(1, 6)
print("Gewürfelt:", Wuerfel)

Zufallszahl = random.randint(1, 1000)
print("Zufallszahl:", Zufallszahl)
`,
      fehler: 'Nennst du deine eigene Datei `random.py`, importiert Python diese Datei statt des Moduls.',
      probier: 'Führe das Beispiel mehrmals aus. Baue dann eine Münze, die „Kopf“ oder „Zahl“ ausgibt.',
    },
    {
      id: 'while',
      titel: 'while-Schleife',
      erklaerung:
        'Schleifen wiederholen Programmabschnitte. `while` wiederholt den eingerückten Abschnitt, solange die Bedingung erfüllt ist. Sobald sie nicht mehr zutrifft, geht es darunter weiter.',
      hinweis: 'Ändert sich in der Schleife nichts an der Bedingung, läuft sie endlos. Mit »Stoppen« brichst du sie ab.',
      stichworte: ['while', 'schleife', 'wiederholen', 'solange', 'endlosschleife', 'zähler'],
      syntax: String.raw`
Eingabe = -1
Zufallszahl = 53
while Eingabe != Zufallszahl:
    Anweisungen
`,
      beispiel: String.raw`
Zaehler = 1

while Zaehler <= 5:
    print("Runde", Zaehler)
    Zaehler = Zaehler + 1

Eingabe = ""
while Eingabe != "stop":
    Eingabe = input("Tippe etwas (stop beendet): ")

print("Die Schleife ist beendet.")
`,
      eingabe: 'Hallo\nstop',
      schritte: [
        ['Zaehler = 1', 'Vor der Schleife bekommt die Variable ihren Startwert.'],
        ['while Zaehler <= 5:', 'Vor jedem Durchlauf wird die Bedingung geprüft.'],
        ['Zaehler = Zaehler + 1', 'Ohne diese Zeile bliebe `Zaehler` immer 1: eine Endlosschleife.'],
      ],
      probier: 'Lass die Schleife rückwärts von 10 bis 1 zählen.',
    },
    {
      art: 'frage',
      id: 'frage-while',
      titel: 'while mitrechnen',
      code: String.raw`
n = 10
while n > 3:
    n = n - 3
print(n)
`,
      antwort: '1',
      erklaerung: 'n wird 7, dann 4, dann 1. Bei 4 ist `4 > 3` noch wahr, deshalb läuft die Schleife ein letztes Mal.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-zahlen-raten',
      titel: 'Zahlen raten',
      erklaerung: 'Programmiere ein Ratespiel.',
      punkte: [
        'Der Computer denkt sich mit `random.randint(1, 1000)` eine Zahl aus.',
        'Der Spieler gibt so lange Zahlen ein, bis er sie erraten hat.',
        'Ist die gesuchte Zahl größer als der Tipp, antwortet der Computer „Zahl ist größer“, ist sie kleiner, „Zahl ist kleiner“.',
        'Beim richtigen Tipp erscheint „Gewonnen, Du hast die Zahl erraten.“',
        'Das Programm zählt die Versuche mit und gibt sie am Ende aus.',
      ],
      tipps: [
        'Starte mit `Eingabe = -1` und `Versuche = 0`, dann `while Eingabe != Zufallszahl:`',
        'In der Schleife: Eingabe lesen und umwandeln, `Versuche` um 1 erhöhen, dann mit `if` / `elif` / `else` antworten.',
      ],
      loesung: String.raw`
import random

Zufallszahl = random.randint(1, 1000)
Eingabe = -1
Versuche = 0

while Eingabe != Zufallszahl:
    Eingabe = int(input("Dein Tipp: "))
    Versuche = Versuche + 1
    if Eingabe < Zufallszahl:
        print("Zahl ist größer")
    elif Eingabe > Zufallszahl:
        print("Zahl ist kleiner")
    else:
        print("Gewonnen, Du hast die Zahl erraten.")

print("Versuche:", Versuche)
`,
      pruefung: {
        code: [
          ['randint\\s*\\(\\s*1\\s*,\\s*1000\\s*\\)', 'Du erzeugst die Zahl mit random.randint(1, 1000).'],
          ['\\bwhile\\b', 'Du benutzt eine while-Schleife.'],
        ],
        faelle: [
          {
            name: 'Gesucht ist 500; getippt wird 200, 800, 500',
            zufall: [500],
            eingaben: ['200', '800', '500'],
            erwartet: [
              ['gr(ö|oe)(ß|ss)er', 'Nach 200 soll »Zahl ist größer« erscheinen.'],
              ['kleiner', 'Nach 800 soll »Zahl ist kleiner« erscheinen.'],
              ['gewonnen', 'Nach 500 soll »Gewonnen …« erscheinen.'],
              ['\\b3\\b', 'Am Ende soll die Zahl der Versuche (3) erscheinen.'],
            ],
          },
          {
            name: 'Gleich beim ersten Versuch richtig',
            zufall: [7],
            eingaben: ['7'],
            erwartet: [['gewonnen', 'Beim richtigen Tipp soll »Gewonnen« erscheinen.'], ['\\b1\\b', 'Die Zahl der Versuche ist hier 1.']],
          },
        ],
      },
    },
    {
      id: 'try-except',
      titel: 'Fehler abfangen: try und except',
      erklaerung:
        'Fehlerhafte Eingaben können dein Programm abstürzen lassen. Mit `try` und `except` fängst du solche Fehler ab.\n\nPython führt den eingerückten Code unter `try:` aus. Tritt dabei ein Fehler auf, springt das Programm zu `except:` und führt dort die Alternative aus.',
      hinweis: '`except:` ohne Zusatz fängt jeden Fehler ab. Genauer ist `except ValueError:`, wenn es nur um eine Eingabe geht, die keine Zahl ist.',
      stichworte: ['try', 'except', 'fehler', 'ausnahme', 'absturz', 'valueerror', 'fehlerbehandlung', 'abfangen'],
      syntax: String.raw`
try:
    Eingabe = int(input("Gib eine ganze Zahl ein! "))
except:
    print("Das ist keine ganze Zahl")
`,
      beispiel: String.raw`
try:
    Eingabe = int(input("Gib eine ganze Zahl ein! "))
    print("Das Doppelte ist", Eingabe * 2)
except:
    print("Das ist keine ganze Zahl")

print("Das Programm läuft weiter.")
`,
      eingabe: 'abc',
      schritte: [
        ['Eingabe = int(input(...))', 'Bei Buchstaben scheitert `int()`. Der Rest des `try`-Blocks wird übersprungen.'],
        ['except:', 'Hier landet das Programm nach einem Fehler.'],
        ['print("Das Programm läuft weiter.")', 'Nach `try`/`except` geht es in jedem Fall normal weiter.'],
      ],
      probier: 'Führe das Beispiel einmal mit einer Zahl und einmal mit einem Wort aus.',
    },
    {
      id: 'break-continue',
      titel: 'break und continue',
      erklaerung:
        '`break` beendet eine Schleife sofort an der aktuellen Stelle.\n\n`continue` springt direkt zurück an den Schleifenanfang, zum Beispiel um nach einer fehlerhaften Eingabe neu zu fragen, ohne den Rest auszuführen.',
      stichworte: ['break', 'continue', 'abbrechen', 'überspringen', 'schleife beenden', 'schleife', 'while true'],
      syntax: String.raw`
while Bedingung:
    if Sonderfall:
        continue    # zurück zum Anfang
    if Ende:
        break       # Schleife verlassen
    Anweisungen
`,
      beispiel: String.raw`
while True:
    Eingabe = input("Tippe ein Wort (ende beendet): ")

    if Eingabe == "ende":
        break

    if Eingabe == "":
        print("Du hast nichts eingegeben.")
        continue

    print("Dein Wort:", Eingabe)

print("Programm beendet")
`,
      eingabe: 'Baum\n\nende',
      hinweis: '`while True:` läuft immer, bis ein `break` die Schleife verlässt.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-ratespiel-erweitern',
      titel: 'Ratespiel erweitern',
      erklaerung: 'Mache dein Ratespiel aus „Zahlen raten“ robuster. Kopiere es hierher und ergänze:',
      punkte: [
        'Gibt der Spieler Buchstaben ein, erscheint „Das ist keine ganze Zahl“ und das Spiel läuft weiter.',
        'Die Eingabe `0` beendet das Spiel freiwillig, auch ohne erratene Zahl.',
        'Bei einer negativen Zahl oder einer Zahl über 1000 erscheint „Die Zahl liegt außerhalb des Zahlenbereichs!“',
      ],
      tipps: [
        'Lies die Eingabe in einem `try`-Block und springe im `except`-Fall mit `continue` zurück.',
        'Prüfe direkt danach: `if Eingabe == 0: break`, dann den Zahlenbereich.',
      ],
      loesung: String.raw`
import random

Zufallszahl = random.randint(1, 1000)
Versuche = 0

while True:
    try:
        Eingabe = int(input("Dein Tipp (0 beendet): "))
    except ValueError:
        print("Das ist keine ganze Zahl")
        continue
    if Eingabe == 0:
        print("Spiel beendet.")
        break
    if Eingabe < 0 or Eingabe > 1000:
        print("Die Zahl liegt außerhalb des Zahlenbereichs!")
        continue
    Versuche += 1
    if Eingabe < Zufallszahl:
        print("Zahl ist größer")
    elif Eingabe > Zufallszahl:
        print("Zahl ist kleiner")
    else:
        print("Gewonnen, Du hast die Zahl erraten.")
        break

print("Versuche:", Versuche)
`,
      pruefung: {
        code: [
          ['\\btry\\b', 'Du fängst falsche Eingaben mit try und except ab.'],
          ['\\bexcept\\b', 'Zu try gehört except.'],
        ],
        faelle: [
          {
            name: 'Buchstaben, zu große und negative Zahl, dann richtig',
            zufall: [42],
            eingaben: ['abc', '2000', '-5', '42'],
            erwartet: [
              ['keine ganze Zahl', 'Bei Buchstaben soll »Das ist keine ganze Zahl« erscheinen.'],
              ['au(ß|ss)erhalb', 'Bei 2000 soll der Hinweis zum Zahlenbereich erscheinen.'],
              ['au(ß|ss)erhalb', 'Auch bei -5 soll der Hinweis zum Zahlenbereich erscheinen.'],
              ['gewonnen', 'Bei 42 soll das Spiel gewonnen sein.'],
            ],
          },
          { name: 'Mit 0 aufgeben', zufall: [42], eingaben: ['10', '0'], erwartet: [['gr(ö|oe)(ß|ss)er', 'Nach 10 soll »größer« erscheinen.']], verboten: [['gewonnen', 'Bei 0 endet das Spiel ohne Gewinn.']] },
        ],
      },
    },
    {
      id: 'for-range',
      titel: 'for-Schleife und range()',
      erklaerung:
        'Die `for`-Schleife ist eine Zählschleife: Sie läuft eine festgelegte Anzahl von Durchläufen. Eine `while`-Schleife läuft dagegen, solange eine Bedingung gilt.\n\n`range()` gibt die Anzahl vor. Die Zählvariable, meist `i`, beginnt bei 0.',
      tabelle: {
        kopf: ['Schreibweise', 'Zahlen'],
        zeilen: [
          ['`range(3)`', '0, 1, 2'],
          ['`range(2, 6)`', '2, 3, 4, 5'],
          ['`range(0, 10, 3)`', '0, 3, 6, 9'],
          ['`range(5, 0, -1)`', '5, 4, 3, 2, 1'],
        ],
      },
      stichworte: ['for', 'range', 'zählschleife', 'durchlauf', 'schleife', 'zählen', 'schrittweite'],
      syntax: String.raw`
for i in range(3):
    Programmblock

for i in range(start, ende, schritt):
    Programmblock
`,
      beispiel: String.raw`
for i in range(3):
    print("Durchlauf mit i =", i)

for i in range(1, 6):
    print(i, end=" ")
print()

for buchstabe in "Weg":
    print(buchstabe)
`,
      fehler: 'Das Ende gehört nicht dazu: `range(1, 5)` liefert 1 bis 4.',
      probier: 'Gib alle geraden Zahlen von 2 bis 20 aus.',
    },
    {
      id: 'verschachtelt',
      titel: 'Verschachtelte Schleifen',
      erklaerung:
        'Schleifen können ineinander stehen. Für jeden Durchlauf der äußeren Schleife läuft die innere komplett durch.',
      hinweis: '`break` verlässt nur die Schleife, in der es steht.',
      stichworte: ['verschachtelt', 'schleife', 'zwei schleifen', 'raster', 'einmaleins', 'for'],
      syntax: String.raw`
for zeile in range(3):
    for spalte in range(3):
        Programmblock
`,
      beispiel: String.raw`
for zeile in range(1, 6):
    for spalte in range(1, 6):
        print(f"{zeile * spalte:3}", end="")
    print()

for hoehe in range(1, 5):
    print("*" * hoehe)
`,
    },
    {
      art: 'frage',
      id: 'frage-for',
      titel: 'for und range',
      code: String.raw`
summe = 0
for i in range(1, 5):
    summe += i
print(summe, i)
`,
      antwort: '10 4',
      erklaerung: '`range(1, 5)` liefert 1, 2, 3, 4. Ihre Summe ist 10, und `i` behält nach der Schleife den letzten Wert.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-drei-versuche',
      titel: 'Drei Versuche',
      erklaerung: 'Eine Variante des Ratespiels mit begrenzten Versuchen.',
      punkte: [
        'Die Zufallszahl liegt zwischen 1 und 10, der Spieler hat genau 3 Versuche.',
        'Vor jeder Eingabe zeigt das Programm, der wievielte Versuch es ist.',
        'Bei einer falschen Zahl erscheint „Daneben!“, bei der richtigen „Gewonnen“.',
        'Ist die Zahl erraten, endet das Programm sofort, auch wenn Versuche übrig sind.',
      ],
      tipps: ['Nimm eine `for`-Schleife über `range(1, 4)`; dann ist die Zählvariable gleich die Versuchsnummer.', 'Nach „Gewonnen“ beendet `break` die Schleife.'],
      loesung: String.raw`
import random

Zahl = random.randint(1, 10)

for Versuch in range(1, 4):
    print("Versuch", Versuch)
    Tipp = int(input("Deine Zahl: "))
    if Tipp == Zahl:
        print("Gewonnen")
        break
    print("Daneben!")
`,
      pruefung: {
        code: [
          ['randint\\s*\\(\\s*1\\s*,\\s*10\\s*\\)', 'Du erzeugst die Zahl mit random.randint(1, 10).'],
          ['\\bfor\\b|\\bwhile\\b', 'Du benutzt eine Schleife.'],
        ],
        faelle: [
          {
            name: 'Beim zweiten Versuch richtig',
            zufall: [7],
            eingaben: ['3', '7'],
            erwartet: [
              ['1', 'Vor der ersten Eingabe soll die Versuchsnummer 1 erscheinen.'],
              ['daneben', 'Nach dem falschen Tipp soll »Daneben!« erscheinen.'],
              ['2', 'Vor der zweiten Eingabe soll die Versuchsnummer 2 erscheinen.'],
              ['gewonnen', 'Beim richtigen Tipp soll »Gewonnen« erscheinen.'],
            ],
          },
          {
            name: 'Dreimal daneben',
            zufall: [7],
            eingaben: ['1', '2', '3'],
            erwartet: [['daneben[\\s\\S]*daneben[\\s\\S]*daneben', 'Nach drei falschen Tipps soll dreimal »Daneben!« erschienen sein.']],
            verboten: [['gewonnen', 'Ohne richtigen Tipp darf nicht »Gewonnen« erscheinen.']],
          },
        ],
      },
    },
  ],
};
