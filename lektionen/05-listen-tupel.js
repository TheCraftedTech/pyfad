export default {
  id: 'listen-tupel',
  abschnitt: 'Aufbauen',
  titel: 'Listen meistern & Tupel',
  beschreibung: 'Sortieren, ausschneiden, auswerten, Listen in einer Zeile bauen und feste Gruppen mit Tupeln.',
  seo: {
    titel: 'Python Listen: sort, pop, Comprehension, Tupel – Pyfad',
    beschreibung:
      'Listen in Python meistern: insert, pop, sort, sorted, Slicing, min, max, sum, List Comprehension, verschachtelte Listen und Tupel. Mit Aufgaben.',
  },
  eintraege: [
    {
      id: 'methoden',
      titel: 'insert(), pop(), index(), count()',
      erklaerung: 'Neben `append()` gibt es weitere Werkzeuge, um Listen zu verändern und zu durchsuchen.',
      tabelle: {
        kopf: ['Befehl', 'Wirkung'],
        zeilen: [
          ['`liste.insert(i, x)`', 'x an Position i einfügen'],
          ['`liste.pop()`', 'letztes Element entfernen und zurückgeben'],
          ['`liste.pop(i)`', 'Element an Position i entfernen'],
          ['`del liste[i]`', 'Element löschen'],
          ['`liste.index(x)`', 'Position von x'],
          ['`liste.count(x)`', 'wie oft x vorkommt'],
          ['`liste.extend(andere)`', 'andere Liste anhängen'],
          ['`liste.clear()`', 'alles löschen'],
        ],
      },
      stichworte: ['insert', 'pop', 'index', 'count', 'del', 'extend', 'clear', 'liste', 'einfügen', 'entfernen', 'stapel'],
      syntax: String.raw`
liste.insert(0, wert)
letzter = liste.pop()
position = liste.index(wert)
`,
      beispiel: String.raw`
reihe = ["Ben", "Cem", "Dia"]
reihe.insert(0, "Ada")
print(reihe)

dran = reihe.pop(0)
print(dran, "ist dran. Es warten:", reihe)

print(reihe.index("Dia"), reihe.count("Ben"))
reihe.extend(["Eva", "Finn"])
print(reihe)
`,
      fehler: '`remove()` und `index()` geben einen `ValueError`, wenn der Wert nicht vorkommt. Prüfe vorher mit `in`.',
    },
    {
      id: 'sortieren',
      titel: 'Sortieren: sort() und sorted()',
      erklaerung:
        '`sort()` sortiert die Liste selbst. `sorted()` lässt sie in Ruhe und liefert eine sortierte Kopie. Mit `reverse=True` wird absteigend sortiert, mit `key` bestimmst du, wonach.',
      stichworte: ['sort', 'sorted', 'reverse', 'sortieren', 'reihenfolge', 'key', 'alphabetisch', 'umdrehen'],
      syntax: String.raw`
liste.sort()
neu = sorted(liste, reverse=True)
sorted(liste, key=len)
`,
      beispiel: String.raw`
zahlen = [5, 2, 9, 1]
print(sorted(zahlen))
print(zahlen)

zahlen.sort(reverse=True)
print(zahlen)

namen = ["Maximilian", "Bo", "Clara"]
print(sorted(namen))
print(sorted(namen, key=len))
`,
      fehler: '`x = liste.sort()` speichert `None`. Nimm `x = sorted(liste)`.',
    },
    {
      id: 'min-max-sum',
      titel: 'min(), max() und sum()',
      erklaerung: 'Für Listen mit Zahlen liefern diese Funktionen den kleinsten Wert, den größten und die Summe. Zusammen mit `len()` berechnest du den Durchschnitt.',
      stichworte: ['min', 'max', 'sum', 'summe', 'durchschnitt', 'mittelwert', 'größter', 'kleinster', 'len'],
      syntax: String.raw`
min(liste)
max(liste)
sum(liste) / len(liste)
`,
      beispiel: String.raw`
temperaturen = [14.5, 17.0, 12.2, 19.8]

print("Min:", min(temperaturen))
print("Max:", max(temperaturen))
print(f"Schnitt: {sum(temperaturen) / len(temperaturen):.1f}")
`,
      fehler: 'Bei einer leeren Liste teilt `sum(l) / len(l)` durch null. Prüfe vorher `if liste:`.',
    },
    {
      id: 'listen-slicing',
      titel: 'Listen ausschneiden und kopieren',
      erklaerung:
        'Slicing funktioniert bei Listen wie bei Texten. Wichtig: `b = a` macht keine Kopie, beide Namen zeigen auf dieselbe Liste. Eine Kopie erhältst du mit `a.copy()` oder `a[:]`.',
      stichworte: ['slicing', 'kopie', 'copy', 'referenz', 'ausschnitt', 'teilliste', 'liste kopieren'],
      syntax: String.raw`
teil = liste[1:4]
kopie = liste.copy()
`,
      beispiel: String.raw`
a = [1, 2, 3, 4, 5]
print(a[1:3], a[:2], a[-2:])

b = a
c = a.copy()
a.append(6)

print("a:", a)
print("b:", b)
print("c:", c)
`,
      hinweis: 'Ändert sich eine Liste „von selbst“, zeigen meist zwei Namen auf dasselbe Objekt.',
    },
    {
      art: 'frage',
      id: 'frage-kopie',
      titel: 'Kopie oder nicht?',
      code: String.raw`
x = [1, 2]
y = x
y.append(3)
print(x)
`,
      optionen: ['`[1, 2]`', '`[1, 2, 3]`', '`[3]`', 'Eine Fehlermeldung'],
      richtig: 1,
      erklaerung: '`y = x` kopiert nicht. Beide Namen meinen dieselbe Liste, also zeigt auch `x` die neue 3.',
    },
    {
      id: 'comprehension',
      titel: 'List Comprehension',
      erklaerung:
        'Eine List Comprehension baut eine neue Liste in einer Zeile: erst der Ausdruck, dann `for`, optional ein `if` zum Filtern.',
      stichworte: ['comprehension', 'listenabstraktion', 'filtern', 'umformen', 'einzeiler', 'for', 'liste erzeugen'],
      syntax: String.raw`
[ausdruck for x in sammlung]
[ausdruck for x in sammlung if bedingung]
`,
      beispiel: String.raw`
quadrate = [n * n for n in range(1, 8)]
print(quadrate)

gerade = [n for n in quadrate if n % 2 == 0]
print(gerade)

namen = ["ada", "alan"]
print([name.title() for name in namen])
`,
      schritte: [
        ['[n * n for n in range(1, 8)]', 'Für jedes n von 1 bis 7 kommt n·n in die neue Liste.'],
        ['if n % 2 == 0', 'Nur Elemente mit Rest 0 beim Teilen durch 2 werden übernommen.'],
      ],
      probier: 'Schreibe eine Comprehension für alle Zahlen von 1 bis 30, die durch 5 teilbar sind.',
    },
    {
      id: 'verschachtelte-listen',
      titel: 'Listen in Listen',
      erklaerung: 'Listen können selbst Listen enthalten, etwa für ein Spielfeld. Der erste Index wählt die Zeile, der zweite die Spalte.',
      stichworte: ['2d', 'matrix', 'spielfeld', 'tabelle', 'verschachtelt', 'zeile', 'spalte', 'raster'],
      syntax: String.raw`
feld = [[1, 2], [3, 4]]
feld[zeile][spalte]
`,
      beispiel: String.raw`
feld = [["-"] * 3 for _ in range(3)]
feld[1][1] = "X"
feld[0][2] = "O"

for zeile in feld:
    print(" ".join(zeile))
`,
      fehler: '`[["-"] * 3] * 3` erzeugt dreimal dieselbe Zeile. Nutze eine Comprehension.',
    },
    {
      id: 'tupel',
      titel: 'Tupel und Entpacken',
      erklaerung:
        'Ein Tupel ist wie eine Liste, aber unveränderlich. Es steht in runden Klammern. Beim Entpacken verteilst du die Werte auf mehrere Variablen.',
      stichworte: ['tupel', 'tuple', 'entpacken', 'unveränderlich', 'paar', 'tauschen', 'mehrere variablen'],
      syntax: String.raw`
punkt = (3, 5)
x, y = punkt
a, b = b, a
`,
      beispiel: String.raw`
punkt = (3, 5)
x, y = punkt
print(x, y)

a, b = 1, 2
a, b = b, a
print(a, b)

kopf, *rest = [10, 20, 30, 40]
print(kopf, rest)
`,
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-noten',
      titel: 'Noten auswerten',
      erklaerung: 'Lies Noten ein, bis eine leere Eingabe kommt. Gib dann die beste Note, die schlechteste Note und den Durchschnitt mit zwei Nachkommastellen aus.',
      punkte: ['Noten sind ganze Zahlen von 1 (beste) bis 6.', 'Beispiel für die Ausgabe: `Beste: 1`, `Schlechteste: 4`, `Schnitt: 2.33`'],
      tipps: ['Sammle `int(eingabe)` in einer Liste.', 'Die beste Note ist die kleinste: `min(noten)`.', 'Der Durchschnitt: `f"{sum(noten) / len(noten):.2f}"`'],
      loesung: String.raw`
noten = []
while True:
    eingabe = input("Note (leer = fertig): ")
    if eingabe == "":
        break
    noten.append(int(eingabe))

print("Beste:", min(noten))
print("Schlechteste:", max(noten))
print(f"Schnitt: {sum(noten) / len(noten):.2f}")
`,
      pruefung: {
        faelle: [
          { eingaben: ['2', '4', '1', ''], erwartet: [['beste\\D*1\\b', 'Beste Note ist 1.'], ['schlechteste\\D*4\\b', 'Schlechteste Note ist 4.'], ['2\\.33', 'Der Durchschnitt ist 2.33.']] },
          { eingaben: ['3', '3', ''], erwartet: [['beste\\D*3', 'Beste Note ist 3.'], ['3\\.00', 'Der Durchschnitt ist 3.00.']] },
        ],
      },
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-gerade',
      titel: 'Gerade Zahlen filtern',
      erklaerung: 'Lies eine Zeile mit Zahlen ein, die durch Leerzeichen getrennt sind. Gib eine Liste aus, die nur die geraden Zahlen enthält.',
      punkte: ['Beispiel: Aus `3 8 11 4` wird `[8, 4]`.'],
      tipps: ['`input().split()` liefert eine Liste von Texten.', '`[int(t) for t in teile if int(t) % 2 == 0]`'],
      loesung: String.raw`
teile = input("Zahlen: ").split()
gerade = [int(t) for t in teile if int(t) % 2 == 0]
print(gerade)
`,
      pruefung: {
        code: [['\\.split\\s*\\(', 'Du zerlegst die Eingabe mit split().']],
        faelle: [
          { eingaben: ['3 8 11 4'], erwartet: [['\\[8, 4\\]', 'Erwartet wird [8, 4].']] },
          { eingaben: ['1 3 5'], erwartet: [['\\[\\]', 'Ohne gerade Zahlen bleibt die Liste leer: []']] },
          { eingaben: ['10 20'], erwartet: [['\\[10, 20\\]', 'Erwartet wird [10, 20].']] },
        ],
      },
    },
  ],
};
