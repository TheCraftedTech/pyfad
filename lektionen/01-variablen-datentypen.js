export default {
  id: 'variablen-datentypen',
  titel: 'Variablen & Datentypen',
  beschreibung: 'Werte ausgeben, speichern, benennen und zwischen Typen umwandeln.',
  seo: {
    titel: 'Python Variablen und Datentypen mit Beispielen – Pyfad',
    beschreibung:
      'Python-Grundlagen erklärt: print(), Variablen, int, float, str, f-Strings, bool, None, type() und input(). Mit Beispielen zum Ausführen im Browser.',
  },
  eintraege: [
    {
      id: 'print',
      titel: 'print()',
      erklaerung:
        '`print()` gibt Werte aus. Mehrere Werte trennst du mit Kommas, dazwischen setzt Python ein Leerzeichen.\n\nMit `sep` änderst du das Trennzeichen, mit `end` das Zeilenende.',
      stichworte: ['ausgabe', 'ausgeben', 'konsole', 'sep', 'end'],
      syntax: String.raw`
print(wert1, wert2, sep=" ", end="\n")
`,
      beispiel: String.raw`
print("Hallo, Welt!")
print("Python", 3, "macht Spaß")
print("2026", "11", "30", sep="-")
print("Alles in", end=" ")
print("einer Zeile")
`,
    },
    {
      id: 'kommentare',
      titel: 'Kommentare',
      erklaerung:
        'Alles hinter `#` ignoriert Python. Gute Kommentare erklären, warum der Code etwas tut.\n\nEin Text in dreifachen Anführungszeichen als erste Anweisung einer Funktion, Klasse oder Datei heißt Docstring und dient als Dokumentation.',
      stichworte: ['kommentar', 'docstring', 'raute'],
      syntax: String.raw`
# Kommentar über eine ganze Zeile
wert = 1  # Kommentar am Zeilenende
`,
      beispiel: String.raw`
# Preis inklusive Mehrwertsteuer berechnen
netto = 100
brutto = netto * 1.19  # 19 % Steuer
print(round(brutto, 2))

# print("Diese Zeile läuft nicht")
`,
    },
    {
      id: 'variablen',
      titel: 'Variablen',
      erklaerung:
        'Eine Variable ist ein Name für einen Wert. Sie entsteht bei der ersten Zuweisung mit `=`, einen Typ gibst du nicht an.\n\nNamen bestehen aus Buchstaben, Ziffern und `_`, beginnen nicht mit einer Ziffer und unterscheiden Groß- und Kleinschreibung. Üblich ist `klein_mit_unterstrich`.',
      stichworte: ['zuweisung', 'name', 'speichern', 'snake_case'],
      syntax: String.raw`
name = wert
a, b = 1, 2
`,
      beispiel: String.raw`
punkte = 10
spieler_name = "Ada"
print(spieler_name, punkte)

punkte = punkte + 5
print("Neuer Stand:", punkte)

# zwei Werte tauschen
links, rechts = "A", "B"
links, rechts = rechts, links
print(links, rechts)
`,
    },
    {
      id: 'zahlen',
      titel: 'Zahlen: int und float',
      erklaerung:
        '`int` sind ganze Zahlen beliebiger Größe, `float` sind Kommazahlen mit Punkt als Dezimaltrenner.\n\nKommazahlen werden binär gespeichert und sind deshalb nicht immer exakt. Zum Runden gibt es `round()`.',
      stichworte: ['ganzzahl', 'kommazahl', 'runden', 'round', 'dezimal'],
      syntax: String.raw`
ganz = 42
komma = 3.14
gross = 1_000_000
`,
      beispiel: String.raw`
alter = 17
preis = 4.99
einwohner = 83_000_000

print(alter * 2)
print(preis * 3)
print(round(preis * 3, 2))
print(einwohner)

print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
`,
    },
    {
      id: 'strings',
      titel: 'Zeichenketten (str)',
      erklaerung:
        'Text steht in einfachen oder doppelten Anführungszeichen. Einzelne Zeichen holst du über den Index, beginnend bei `0`; negative Indizes zählen von hinten.\n\nStrings sind unveränderlich: Methoden wie `upper()` liefern einen neuen String.',
      stichworte: ['string', 'text', 'index', 'slicing', 'len', 'upper', 'lower', 'replace', 'split'],
      syntax: String.raw`
text = "Hallo"
text[0]       # erstes Zeichen
text[1:4]     # Ausschnitt (Ende zählt nicht mit)
len(text)     # Länge
`,
      beispiel: String.raw`
wort = "Pythonpfad"

print(len(wort))
print(wort[0], wort[-1])
print(wort[0:6])
print(wort[6:])
print(wort.upper())
print(wort.replace("pfad", "weg"))
print("a,b,c".split(","))
print("Zeile 1\nZeile 2")
`,
    },
    {
      id: 'f-strings',
      titel: 'f-Strings',
      erklaerung:
        'Ein `f` vor dem String erlaubt Ausdrücke in geschweiften Klammern. So setzt du Werte direkt in Text ein.\n\nNach einem Doppelpunkt folgt das Format, zum Beispiel `:.2f` für zwei Nachkommastellen.',
      stichworte: ['formatieren', 'format', 'einsetzen', 'nachkommastellen'],
      syntax: String.raw`
f"Text {ausdruck}"
f"{zahl:.2f}"
`,
      beispiel: String.raw`
name = "Ada"
preis = 3.5
anzahl = 4

print(f"Hallo {name}!")
print(f"Summe: {preis * anzahl:.2f} €")
print(f"|{name:<8}|{name:>8}|")
print(f"{anzahl = }")
`,
    },
    {
      id: 'bool-none',
      titel: 'bool und None',
      erklaerung:
        '`bool` kennt nur `True` und `False`. `None` steht für „kein Wert“.\n\nLeere Dinge wie `0`, `""`, `[]` und `None` zählen in Bedingungen als falsch, fast alles andere als wahr.',
      stichworte: ['wahrheitswert', 'boolean', 'true', 'false', 'leer'],
      syntax: String.raw`
fertig = False
ergebnis = None
bool(wert)
`,
      beispiel: String.raw`
ist_online = True
ergebnis = None

print(ist_online)
print(ergebnis is None)
print(bool(0), bool(42))
print(bool(""), bool("Hallo"))
print(bool([]), bool([0]))
`,
    },
    {
      id: 'typen',
      titel: 'type() und Typumwandlung',
      erklaerung:
        '`type()` zeigt den Typ eines Werts. Mit `int()`, `float()`, `str()` und `bool()` wandelst du Werte um.\n\nPasst der Inhalt nicht, etwa bei `int("abc")`, entsteht ein `ValueError`.',
      stichworte: ['datentyp', 'casting', 'konvertieren', 'int', 'float', 'str', 'isinstance'],
      syntax: String.raw`
type(wert)
int(text)
str(zahl)
isinstance(wert, int)
`,
      beispiel: String.raw`
roh = "42"
print(type(roh))

zahl = int(roh)
print(type(zahl), zahl + 1)

print(float("2.5") * 2)
print("Ich bin " + str(17))
print(int(3.99))
print(isinstance(zahl, int))
`,
    },
    {
      id: 'input',
      titel: 'input()',
      erklaerung:
        '`input()` liest eine Zeile von der Tastatur. Das Ergebnis ist immer ein `str`; zum Rechnen musst du es umwandeln.\n\nDas Programm wartet an dieser Stelle: Tippe deine Antwort in die Konsole und drücke Enter.',
      stichworte: ['eingabe', 'eingeben', 'tastatur', 'lesen'],
      syntax: String.raw`
antwort = input("Frage: ")
`,
      beispiel: String.raw`
name = input("Wie heißt du? ")
alter = int(input("Wie alt bist du? "))

print(f"Hallo {name}, nächstes Jahr bist du {alter + 1}.")
`,
      eingabe: 'Ada\n17',
    },
  ],
};
