export default {
  id: 'woerterbuecher',
  abschnitt: 'Aufbauen',
  titel: 'Wörterbücher & Mengen',
  beschreibung: 'Werte unter einem Namen ablegen und nachschlagen, Dinge zählen und Doppelte entfernen.',
  seo: {
    titel: 'Python Dictionary und Set mit Beispielen – Pyfad',
    beschreibung:
      'Wörterbücher (dict) und Mengen (set) in Python: anlegen, nachschlagen, get, items, zählen, Schnittmenge und Vereinigung. Mit Aufgaben und Quiz.',
  },
  eintraege: [
    {
      id: 'dict',
      titel: 'Wörterbücher (dict)',
      erklaerung:
        'Ein Wörterbuch speichert Paare aus Schlüssel und Wert in geschweiften Klammern. Statt über eine Nummer greifst du über den Schlüssel zu.',
      stichworte: ['dict', 'dictionary', 'wörterbuch', 'schlüssel', 'wert', 'key', 'value', 'zuordnung', 'geschweifte klammern'],
      syntax: String.raw`
d = {"schluessel": wert, "zweiter": wert2}
d["schluessel"]
`,
      beispiel: String.raw`
alter = {"Ada": 36, "Bo": 19}

print(alter["Ada"])
alter["Cem"] = 27
alter["Bo"] = 20
print(alter)
print(len(alter), "Einträge")
`,
      fehler: 'Ein unbekannter Schlüssel gibt einen `KeyError`.',
    },
    {
      id: 'get-in',
      titel: 'Sicher nachschlagen: get() und in',
      erklaerung: '`in` prüft, ob ein Schlüssel vorhanden ist. `get()` liefert einen Ersatzwert statt eines Fehlers.',
      stichworte: ['get', 'in', 'keyerror', 'nachschlagen', 'standardwert', 'vorhanden'],
      syntax: String.raw`
if schluessel in d:
    ...
wert = d.get(schluessel, ersatz)
`,
      beispiel: String.raw`
preise = {"Apfel": 0.5, "Brot": 3.2}

ware = input("Ware: ")
if ware in preise:
    print(f"{ware} kostet {preise[ware]:.2f} €")
else:
    print("Haben wir nicht.")

print(preise.get("Käse", 0))
`,
      eingabe: 'Brot',
    },
    {
      id: 'dict-durchlaufen',
      titel: 'keys(), values(), items()',
      erklaerung: 'Mit `for` läufst du über die Schlüssel. `items()` liefert Schlüssel und Wert gemeinsam.',
      stichworte: ['items', 'keys', 'values', 'durchlaufen', 'for', 'schleife', 'dict'],
      syntax: String.raw`
for schluessel in d:
    ...
for schluessel, wert in d.items():
    ...
`,
      beispiel: String.raw`
punkte = {"Ada": 91, "Bo": 78, "Cem": 85}

for name, wert in punkte.items():
    print(f"{name}: {wert}")

print(list(punkte.keys()))
print("Summe:", sum(punkte.values()))
beste = max(punkte, key=punkte.get)
print("Vorn liegt", beste)
`,
    },
    {
      id: 'dict-loeschen',
      titel: 'Einträge löschen und zusammenführen',
      erklaerung: '`del` löscht einen Eintrag, `pop()` löscht ihn und gibt den Wert zurück. `|` führt zwei Wörterbücher zusammen.',
      stichworte: ['del', 'pop', 'update', 'löschen', 'zusammenführen', 'dict'],
      syntax: String.raw`
del d[schluessel]
wert = d.pop(schluessel)
neu = d1 | d2
`,
      beispiel: String.raw`
lager = {"Schraube": 40, "Nagel": 10, "Dübel": 0}

del lager["Dübel"]
rest = lager.pop("Nagel")
print(rest, lager)

neu = lager | {"Mutter": 25}
print(neu)
`,
    },
    {
      art: 'frage',
      id: 'frage-dict',
      titel: 'Wörterbuch',
      code: String.raw`
d = {"a": 1}
d["b"] = 2
d["a"] = d["a"] + d["b"]
print(d["a"], len(d), d.get("c", 9))
`,
      antwort: '3 2 9',
      erklaerung: '`d["a"]` wird 1 + 2 = 3, es gibt zwei Schlüssel, und der fehlende Schlüssel `c` liefert den Ersatzwert 9.',
    },
    {
      id: 'zaehlen',
      titel: 'Dinge zählen mit einem dict',
      erklaerung: 'Ein häufiges Muster: Für jedes Element den bisherigen Zähler holen (oder 0) und um 1 erhöhen.',
      stichworte: ['zählen', 'häufigkeit', 'get', 'counter', 'statistik'],
      syntax: String.raw`
zaehler = {}
for x in sammlung:
    zaehler[x] = zaehler.get(x, 0) + 1
`,
      beispiel: String.raw`
wort = "banane"
zaehler = {}

for buchstabe in wort:
    zaehler[buchstabe] = zaehler.get(buchstabe, 0) + 1

print(zaehler)
`,
      schritte: [
        ['zaehler.get(buchstabe, 0)', 'Bisherige Anzahl, beim ersten Mal 0.'],
        ['zaehler[buchstabe] = ... + 1', 'Der neue Stand wird gespeichert.'],
      ],
    },
    {
      id: 'verschachtelte-dicts',
      titel: 'Daten verschachteln',
      erklaerung: 'Werte dürfen selbst Listen oder Wörterbücher sein. So beschreibst du zusammengehörige Daten.',
      stichworte: ['verschachtelt', 'liste von dicts', 'datensatz', 'json', 'struktur'],
      syntax: String.raw`
personen = [{"name": "Ada", "hobbys": ["Mathe"]}]
personen[0]["hobbys"][0]
`,
      beispiel: String.raw`
personen = [
    {"name": "Ada", "alter": 36, "hobbys": ["Mathe", "Musik"]},
    {"name": "Bo", "alter": 19, "hobbys": ["Klettern"]},
]

for p in personen:
    print(p["name"], p["alter"], ", ".join(p["hobbys"]))
`,
    },
    {
      id: 'set',
      titel: 'Mengen (set)',
      erklaerung: 'Eine Menge enthält jeden Wert nur einmal und hat keine feste Reihenfolge. Ideal, um Doppelte zu entfernen.',
      stichworte: ['set', 'menge', 'doppelte entfernen', 'eindeutig', 'add', 'unique'],
      syntax: String.raw`
m = {1, 2, 3}
leer = set()
m.add(4)
set(liste)
`,
      beispiel: String.raw`
namen = ["Ada", "Bo", "Ada", "Cem", "Bo"]
eindeutig = set(namen)

print(len(namen), len(eindeutig))
print(sorted(eindeutig))

eindeutig.add("Dia")
print("Dia" in eindeutig)
`,
      fehler: '`{}` ist ein leeres Wörterbuch, keine Menge. Nimm `set()`.',
    },
    {
      id: 'mengenoperationen',
      titel: 'Schnittmenge, Vereinigung, Differenz',
      erklaerung: 'Mit Mengen findest du Gemeinsamkeiten und Unterschiede.',
      tabelle: {
        kopf: ['Zeichen', 'Name', 'Enthält'],
        zeilen: [
          ['`a & b`', 'Schnittmenge', 'in beiden'],
          ['`a | b`', 'Vereinigung', 'in a oder b'],
          ['`a - b`', 'Differenz', 'in a, nicht in b'],
          ['`a ^ b`', 'symmetrische Differenz', 'in genau einer'],
        ],
      },
      stichworte: ['schnittmenge', 'vereinigung', 'differenz', 'intersection', 'union', 'gemeinsam', 'set'],
      syntax: String.raw`
a & b
a | b
a - b
`,
      beispiel: String.raw`
montag = {"Ada", "Bo", "Cem"}
dienstag = {"Bo", "Dia"}

print(sorted(montag & dienstag))
print(sorted(montag | dienstag))
print(sorted(montag - dienstag))
`,
    },
    {
      art: 'frage',
      id: 'frage-set',
      titel: 'Wie viele Zeichen?',
      code: String.raw`
print(len(set("Mississippi")))
`,
      antwort: '4',
      erklaerung: 'Die Menge der Zeichen ist M, i, s, p: vier verschiedene.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-woerter-zaehlen',
      titel: 'Wörter zählen',
      erklaerung: 'Lies einen Satz ein und gib für jedes Wort aus, wie oft es vorkommt, in der Form `wort: anzahl`. Groß- und Kleinschreibung soll egal sein.',
      tipps: ['`satz.lower().split()` liefert die Wörter.', 'Zähle in einem Wörterbuch mit `get(wort, 0) + 1` und gib es mit `items()` aus.'],
      loesung: String.raw`
satz = input("Satz: ").lower().split()
zaehler = {}
for wort in satz:
    zaehler[wort] = zaehler.get(wort, 0) + 1
for wort, anzahl in zaehler.items():
    print(f"{wort}: {anzahl}")
`,
      pruefung: {
        faelle: [
          { eingaben: ['Der Hund und der Ball'], erwartet: [['der: 2', '»der« kommt zweimal vor.'], ['hund: 1', '»hund« kommt einmal vor.'], ['ball: 1', '»ball« kommt einmal vor.']] },
          { eingaben: ['ja Ja JA'], erwartet: [['ja: 3', 'Groß- und Kleinschreibung zählt nicht: 3.']] },
        ],
      },
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-telefonbuch',
      titel: 'Telefonbuch',
      erklaerung: 'Starte mit `buch = {"Ada": "0171", "Bo": "0152"}`. Frage nach einem Namen und gib die Nummer aus oder „unbekannt“. Das wiederholt sich, bis eine leere Eingabe kommt.',
      start: String.raw`
buch = {"Ada": "0171", "Bo": "0152"}

# Schreibe hier weiter.
`,
      tipps: ['Eine `while True:`-Schleife mit `break` bei leerer Eingabe.', '`print(buch.get(name, "unbekannt"))`'],
      loesung: String.raw`
buch = {"Ada": "0171", "Bo": "0152"}

while True:
    name = input("Name: ")
    if name == "":
        break
    print(buch.get(name, "unbekannt"))
`,
      pruefung: {
        faelle: [
          { eingaben: ['Bo', 'Zoe', 'Ada', ''], erwartet: [['0152', 'Für Bo soll 0152 erscheinen.'], ['unbekannt', 'Für Zoe soll »unbekannt« erscheinen.'], ['0171', 'Für Ada soll 0171 erscheinen.']] },
        ],
      },
    },
  ],
};
