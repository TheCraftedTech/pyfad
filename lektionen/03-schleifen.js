export default {
  id: 'schleifen',
  titel: 'Schleifen',
  beschreibung: 'Code wiederholen: über Sammlungen laufen, zählen, abbrechen.',
  seo: {
    titel: 'Python Schleifen: for, while, range, break – Pyfad',
    beschreibung:
      'Python-Schleifen verstehen: for, while, range(), break, continue, else, enumerate(), zip() und verschachtelte Schleifen. Mit Beispielen zum Ausführen.',
  },
  eintraege: [
    {
      id: 'for',
      titel: 'for-Schleife',
      erklaerung:
        'Eine `for`-Schleife läuft der Reihe nach über alle Elemente einer Sammlung, etwa einer Liste oder eines Strings.\n\nWas zur Schleife gehört, bestimmt die Einrückung (üblich sind vier Leerzeichen).',
      stichworte: ['wiederholen', 'iterieren', 'durchlaufen', 'einrückung'],
      syntax: String.raw`
for element in sammlung:
    anweisung
`,
      beispiel: String.raw`
tiere = ["Fuchs", "Dachs", "Eule"]

for tier in tiere:
    print("Gesehen:", tier)

for buchstabe in "Weg":
    print(buchstabe)

summe = 0
for zahl in [3, 8, 4]:
    summe += zahl
print("Summe:", summe)
`,
    },
    {
      id: 'range',
      titel: 'range()',
      erklaerung:
        '`range()` erzeugt eine Zahlenfolge zum Zählen. Ohne Angabe beginnt sie bei `0`, und das Ende gehört nicht dazu.',
      stichworte: ['zählen', 'zahlenfolge', 'start', 'stop', 'schrittweite'],
      syntax: String.raw`
range(ende)
range(start, ende)
range(start, ende, schritt)
`,
      beispiel: String.raw`
for i in range(5):
    print(i, end=" ")
print()

print(list(range(2, 8)))
print(list(range(0, 21, 5)))
print(list(range(5, 0, -1)))
`,
    },
    {
      id: 'while',
      titel: 'while-Schleife',
      erklaerung:
        'Eine `while`-Schleife läuft, solange ihre Bedingung wahr ist. Im Schleifenkörper muss sich etwas ändern, sonst endet sie nie.\n\nHängt ein Beispiel auf dieser Seite fest, hilft „Stoppen“.',
      stichworte: ['solange', 'bedingung', 'endlosschleife', 'countdown'],
      syntax: String.raw`
while bedingung:
    anweisung
`,
      beispiel: String.raw`
countdown = 3

while countdown > 0:
    print(countdown)
    countdown -= 1

print("Los!")
`,
    },
    {
      id: 'break-continue',
      titel: 'break und continue',
      erklaerung:
        '`break` verlässt die Schleife sofort. `continue` überspringt den Rest des aktuellen Durchlaufs und macht mit dem nächsten weiter.',
      stichworte: ['abbrechen', 'überspringen', 'verlassen'],
      syntax: String.raw`
for element in sammlung:
    if bedingung:
        continue   # nächster Durchlauf
    if andere_bedingung:
        break      # Schleife beenden
`,
      beispiel: String.raw`
for zahl in range(1, 20):
    if zahl % 2 == 0:
        continue
    if zahl > 9:
        break
    print(zahl)
`,
    },
    {
      id: 'schleifen-else',
      titel: 'else bei Schleifen',
      erklaerung:
        'Der `else`-Block läuft, wenn die Schleife normal zu Ende geht, also ohne `break`. Praktisch für Suchen, die nichts finden.',
      stichworte: ['for else', 'while else', 'suche', 'primzahl'],
      syntax: String.raw`
for element in sammlung:
    if gefunden:
        break
else:
    anweisung   # nur ohne break
`,
      beispiel: String.raw`
for zahl in [7, 9]:
    for teiler in range(2, zahl):
        if zahl % teiler == 0:
            print(zahl, "ist teilbar durch", teiler)
            break
    else:
        print(zahl, "ist eine Primzahl")
`,
    },
    {
      id: 'enumerate-zip',
      titel: 'enumerate() und zip()',
      erklaerung:
        '`enumerate()` liefert zu jedem Element seine Nummer. `zip()` läuft über mehrere Sammlungen gleichzeitig und endet mit der kürzesten.',
      stichworte: ['index', 'nummerieren', 'parallel', 'paare'],
      syntax: String.raw`
for nummer, element in enumerate(sammlung, start=1):
    anweisung

for a, b in zip(liste_a, liste_b):
    anweisung
`,
      beispiel: String.raw`
namen = ["Ada", "Grace", "Alan"]
punkte = [91, 87, 78]

for platz, name in enumerate(namen, start=1):
    print(f"{platz}. {name}")

for name, wert in zip(namen, punkte):
    print(f"{name}: {wert} Punkte")
`,
    },
    {
      id: 'verschachtelt',
      titel: 'Verschachtelte Schleifen',
      erklaerung:
        'Schleifen können ineinander stehen. Die innere läuft für jeden Durchlauf der äußeren komplett durch.\n\n`break` verlässt nur die Schleife, in der es steht.',
      stichworte: ['nested', 'tabelle', 'raster', 'einmaleins'],
      syntax: String.raw`
for zeile in zeilen:
    for spalte in spalten:
        anweisung
`,
      beispiel: String.raw`
for zeile in range(1, 6):
    for spalte in range(1, 6):
        print(f"{zeile * spalte:3}", end="")
    print()
`,
    },
  ],
};
