export default {
  id: 'bedingungen-schleifen',
  titel: 'Bedingungen, Module & Schleifen',
  beschreibung: 'Bedingungen verknüpfen, Zufallszahlen nutzen, Code wiederholen und Fehler abfangen.',
  seo: {
    titel: 'Python Schleifen: while, for, break, try/except – Pyfad',
    beschreibung:
      'Python lernen: and und or, das Modul random, while- und for-Schleifen mit range(), try/except, break und continue. Mit Beispielen und Ratespiel-Aufgaben.',
  },
  eintraege: [
    {
      id: 'and-or',
      titel: 'Bedingungen verknüpfen: and und or',
      erklaerung:
        'Mehrere Bedingungen verknüpfst du mit `and`, wenn alle erfüllt sein müssen, und mit `or`, wenn eine davon reicht.',
      stichworte: ['and', 'or', 'und', 'oder', 'mehrere bedingungen', 'logik'],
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
    },
    {
      id: 'module-random',
      titel: 'Module importieren: random',
      erklaerung:
        'Module sind fertige Bausteine, die du bei Bedarf mit `import` einbindest. Das Modul `random` erzeugt Zufallswerte.\n\nDie Funktion `randint()` liefert eine ganze Zufallszahl in einem Bereich. Den Funktionsnamen hängst du mit einem Punkt an den Modulnamen.',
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
    },
    {
      id: 'while',
      titel: 'while-Schleife',
      erklaerung:
        'Schleifen wiederholen Programmabschnitte. `while` führt die eingerückten Anweisungen so lange aus, wie die Bedingung zutrifft.',
      hinweis: 'Ändert sich in der Schleife nichts an der Bedingung, läuft sie endlos. Mit »Stoppen« brichst du sie ab.',
      stichworte: ['while', 'schleife', 'wiederholen', 'solange', 'endlosschleife'],
      syntax: String.raw`
while Bedingung:
    Anweisungen
`,
      beispiel: String.raw`
Eingabe = ""

while Eingabe != "stop":
    Eingabe = input("Tippe etwas (stop beendet): ")
    print("Du hast getippt:", Eingabe)

print("Die Schleife ist beendet.")
`,
      eingabe: 'Hallo\nstop',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-zahlen-raten',
      titel: 'Zahlen raten',
      erklaerung: 'Programmiere ein Ratespiel.',
      punkte: [
        'Der Computer denkt sich eine Zufallszahl zwischen 1 und 1000 aus.',
        'Der Spieler gibt so lange Zahlen ein, bis er die Zahl erraten hat.',
        'Nach jeder Eingabe antwortet der Computer mit „Zahl ist kleiner“, „Zahl ist größer“ oder „Gewonnen, Du hast die Zahl erraten.“',
        'Das Programm zählt die Versuche mit und gibt sie am Ende aus.',
      ],
    },
    {
      id: 'try-except',
      titel: 'Fehler abfangen: try und except',
      erklaerung:
        'Eine falsche Eingabe kann dein Programm abstürzen lassen. Mit `try` und `except` fängst du solche Fehler ab.\n\nPython führt den eingerückten Code unter `try:` aus. Tritt dabei ein Fehler auf, springt das Programm zu `except:` und macht dort weiter.',
      hinweis:
        '`except:` ohne Zusatz fängt jeden Fehler ab. Genauer ist `except ValueError:`, wenn es nur um eine Eingabe geht, die keine Zahl ist.',
      stichworte: ['try', 'except', 'fehler', 'ausnahme', 'absturz', 'valueerror', 'fehlerbehandlung'],
      syntax: String.raw`
try:
    Anweisungen
except:
    Anweisungen bei einem Fehler
`,
      beispiel: String.raw`
try:
    Eingabe = int(input("Gib eine ganze Zahl ein! "))
    print("Das Doppelte ist", Eingabe * 2)
except:
    print("Das ist keine ganze Zahl")
`,
      eingabe: 'abc',
    },
    {
      id: 'break-continue',
      titel: 'break und continue',
      erklaerung:
        '`break` beendet eine Schleife sofort.\n\n`continue` springt direkt zurück an den Anfang der Schleife, zum Beispiel um nach einer falschen Eingabe neu zu fragen, ohne den Rest auszuführen.',
      stichworte: ['break', 'continue', 'abbrechen', 'überspringen', 'schleife beenden'],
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
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-ratespiel-erweitern',
      titel: 'Ratespiel erweitern',
      erklaerung: 'Mache dein Ratespiel aus der Aufgabe „Zahlen raten“ robuster.',
      punkte: [
        'Gibt der Spieler Buchstaben ein, erscheint „Das ist keine ganze Zahl“ und das Spiel läuft weiter.',
        'Die Eingabe `0` beendet das Spiel, auch wenn die Zahl noch nicht erraten ist.',
        'Bei einer negativen Zahl oder einer Zahl über 1000 erscheint „Die Zahl liegt außerhalb des Zahlenbereichs!“',
      ],
    },
    {
      id: 'for-range',
      titel: 'for-Schleife und range()',
      erklaerung:
        'Die `for`-Schleife ist eine Zählschleife: Sie läuft eine festgelegte Anzahl von Durchläufen. Eine `while`-Schleife läuft dagegen, solange eine Bedingung gilt.\n\n`range()` legt die Anzahl fest. Die Zählvariable, meist `i`, beginnt bei 0.',
      tabelle: {
        kopf: ['Durchlauf bei `range(3)`', 'Wert von `i`'],
        zeilen: [
          ['1.', '`0`'],
          ['2.', '`1`'],
          ['3.', '`2`'],
        ],
      },
      stichworte: ['for', 'range', 'zählschleife', 'durchlauf', 'schleife', 'zählen'],
      syntax: String.raw`
for i in range(3):
    Programmblock
`,
      beispiel: String.raw`
for i in range(3):
    print("Durchlauf mit i =", i)

for i in range(10):
    print("*", end="")
print()
`,
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-drei-versuche',
      titel: 'Drei Versuche',
      erklaerung: 'Eine Variante des Ratespiels mit begrenzten Versuchen. Tipp: eine `for`-Schleife über `range(3)`.',
      punkte: [
        'Die Zufallszahl liegt zwischen 1 und 10, der Spieler hat genau 3 Versuche.',
        'Vor jeder Eingabe zeigt das Programm, der wievielte Versuch es ist.',
        'Bei einer falschen Zahl erscheint „Daneben!“, bei der richtigen „Gewonnen“.',
        'Ist die Zahl erraten, endet die Schleife sofort mit `break`, auch wenn noch Versuche übrig sind.',
      ],
    },
  ],
};
