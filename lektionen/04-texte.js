export default {
  id: 'texte',
  abschnitt: 'Aufbauen',
  titel: 'Texte bearbeiten',
  beschreibung: 'Einzelne Zeichen holen, Texte zerschneiden, durchsuchen, ersetzen und schön ausgeben.',
  seo: {
    titel: 'Python Strings: Methoden, Slicing, split, join – Pyfad',
    beschreibung:
      'Texte in Python bearbeiten: Index und Slicing, upper, lower, strip, find, replace, split, join und Formatierung mit f-Strings. Mit Aufgaben und Quiz.',
  },
  eintraege: [
    {
      id: 'index-slicing',
      titel: 'Zeichen und Ausschnitte (Slicing)',
      erklaerung:
        'Ein Text ist eine Folge von Zeichen. Wie bei Listen holst du ein Zeichen über seinen Index ab 0.\n\nMit `[start:ende]` schneidest du ein Stück heraus. Das Ende gehört nicht dazu. Lässt du eine Seite weg, geht es bis zum Anfang oder Schluss.',
      stichworte: ['slicing', 'index', 'ausschnitt', 'teilstring', 'zeichen', 'umdrehen', 'rückwärts', 'len'],
      syntax: String.raw`
text[0]        # erstes Zeichen
text[-1]       # letztes Zeichen
text[2:5]      # Zeichen 2 bis 4
text[:3]       # die ersten drei
text[::-1]     # rückwärts
`,
      beispiel: String.raw`
wort = "Pythonpfad"

print(len(wort))
print(wort[0], wort[-1])
print(wort[0:6])
print(wort[6:])
print(wort[::-1])
`,
      schritte: [
        ['wort[0:6]', 'Zeichen mit Index 0 bis 5: „Python“.'],
        ['wort[6:]', 'Ab Index 6 bis zum Schluss: „pfad“.'],
        ['wort[::-1]', 'Schrittweite -1 liest den Text von hinten nach vorn.'],
      ],
      fehler: 'Texte sind unveränderlich: `wort[0] = "J"` gibt einen `TypeError`. Baue stattdessen einen neuen Text.',
    },
    {
      id: 'gross-klein',
      titel: 'upper(), lower(), title(), strip()',
      erklaerung:
        'Texte haben Methoden: Funktionen, die du mit einem Punkt an den Text hängst. Sie liefern einen neuen Text, der alte bleibt unverändert.',
      tabelle: {
        kopf: ['Methode', 'Wirkung'],
        zeilen: [
          ['`upper()`', 'alles groß'],
          ['`lower()`', 'alles klein'],
          ['`title()`', 'jedes Wort groß beginnen'],
          ['`capitalize()`', 'nur der erste Buchstabe groß'],
          ['`strip()`', 'Leerzeichen am Anfang und Ende entfernen'],
        ],
      },
      stichworte: ['upper', 'lower', 'title', 'strip', 'capitalize', 'großbuchstaben', 'kleinbuchstaben', 'leerzeichen', 'methode'],
      syntax: String.raw`
text.upper()
text.lower()
text.strip()
`,
      beispiel: String.raw`
eingabe = input("Sag ja: ")
sauber = eingabe.strip().lower()

print(repr(eingabe))
print(repr(sauber))

if sauber == "ja":
    print("Danke!")

print("ada lovelace".title())
`,
      eingabe: '  JA ',
      probier: 'Warum ist `.strip().lower()` bei Eingaben nützlich? Teste mit verschiedenen Schreibweisen.',
    },
    {
      id: 'suchen-ersetzen',
      titel: 'Suchen und ersetzen',
      erklaerung:
        'Mit `in` prüfst du, ob ein Teil vorkommt. `find()` nennt die erste Position (oder -1), `count()` zählt Vorkommen und `replace()` ersetzt.',
      stichworte: ['find', 'count', 'replace', 'ersetzen', 'suchen', 'startswith', 'endswith', 'in', 'enthält'],
      syntax: String.raw`
"teil" in text
text.find("teil")
text.count("teil")
text.replace("alt", "neu")
text.startswith("Anfang")
`,
      beispiel: String.raw`
satz = "Der Hund jagt den anderen Hund."

print("Hund" in satz)
print(satz.find("Hund"))
print(satz.count("Hund"))
print(satz.replace("Hund", "Fuchs"))
print(satz.startswith("Der"), satz.endswith("."))
`,
    },
    {
      art: 'frage',
      id: 'frage-slicing',
      titel: 'Ausschnitte',
      code: String.raw`
s = "Informatik"
print(s[2:6])
print(s[-3:])
`,
      antwort: 'form\ntik',
      erklaerung: 'Index 2 bis 5 ergibt „form“. `s[-3:]` sind die letzten drei Zeichen.',
    },
    {
      id: 'split-join',
      titel: 'split() und join()',
      erklaerung: '`split()` zerlegt einen Text in eine Liste. `join()` macht das Gegenteil: Es verbindet die Elemente einer Liste mit einem Trennzeichen.',
      stichworte: ['split', 'join', 'zerlegen', 'trennen', 'verbinden', 'wörter', 'liste'],
      syntax: String.raw`
liste = text.split(" ")
text = "-".join(liste)
`,
      beispiel: String.raw`
satz = "Python macht richtig Spaß"
woerter = satz.split()

print(woerter)
print("Anzahl Wörter:", len(woerter))
print("-".join(woerter))

daten = "Ada;36;London".split(";")
print(daten[0], daten[2])
`,
      fehler: '`join()` verbindet nur Texte. Zahlen musst du vorher mit `str()` umwandeln.',
    },
    {
      id: 'zeichen-pruefen',
      titel: 'Texte prüfen: isdigit() und Co.',
      erklaerung: 'Diese Methoden antworten mit `True` oder `False`. So prüfst du Eingaben, bevor du sie umwandelst.',
      stichworte: ['isdigit', 'isalpha', 'isupper', 'islower', 'prüfen', 'ziffern', 'buchstaben', 'eingabe prüfen'],
      syntax: String.raw`
text.isdigit()    # nur Ziffern?
text.isalpha()    # nur Buchstaben?
text.isupper()    # alles groß?
`,
      beispiel: String.raw`
for probe in ["123", "abc", "A1", "-5"]:
    print(probe, probe.isdigit(), probe.isalpha())

alter = input("Alter: ")
if alter.isdigit():
    print("In einem Jahr:", int(alter) + 1)
else:
    print("Bitte nur Ziffern.")
`,
      eingabe: '17',
      hinweis: '`"-5".isdigit()` ist `False`, weil das Minuszeichen keine Ziffer ist.',
    },
    {
      id: 'formatieren',
      titel: 'Ausgaben formatieren',
      erklaerung: 'In f-Strings steht nach einem Doppelpunkt das Format: Nachkommastellen, Breite und Ausrichtung.',
      tabelle: {
        kopf: ['Format', 'Bedeutung', 'Ergebnis für 3.14159 bzw. "Ada"'],
        zeilen: [
          ['`{x:.2f}`', 'zwei Nachkommastellen', '`3.14`'],
          ['`{x:8.2f}`', '8 Zeichen breit', '`    3.14`'],
          ['`{name:<6}|`', 'linksbündig', '`Ada   |`'],
          ['`{name:>6}|`', 'rechtsbündig', '`   Ada|`'],
          ['`{name:^7}|`', 'zentriert', '`  Ada  |`'],
        ],
      },
      stichworte: ['format', 'f-string', 'tabelle', 'ausrichten', 'nachkommastellen', 'runden', 'breite', 'ausgabe'],
      syntax: String.raw`
f"{zahl:.2f}"
f"{text:<10}{zahl:>5}"
`,
      beispiel: String.raw`
waren = [("Apfel", 0.5), ("Brot", 3.2), ("Käse", 12.0)]

for name, preis in waren:
    print(f"{name:<8}{preis:>7.2f} €")

print(f"{1234567:,}".replace(",", "."))
`,
    },
    {
      art: 'frage',
      id: 'frage-split',
      titel: 'split und join',
      code: String.raw`
teile = "a-b-c".split("-")
print(len(teile))
print("+".join(teile).upper())
`,
      antwort: '3\nA+B+C',
      erklaerung: '`split("-")` ergibt `["a", "b", "c"]`. `join` setzt `+` dazwischen, `upper()` macht alles groß.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-vokale',
      titel: 'Vokale zählen',
      erklaerung: 'Lies ein Wort oder einen Satz ein und gib aus, wie viele Vokale (a, e, i, o, u) darin vorkommen. Groß- und Kleinschreibung soll egal sein.',
      tipps: ['Mach den Text zuerst mit `lower()` klein.', 'Gehe mit `for zeichen in text:` durch und prüfe `if zeichen in "aeiou":`'],
      loesung: String.raw`
text = input("Text: ").lower()
anzahl = 0
for zeichen in text:
    if zeichen in "aeiou":
        anzahl += 1
print("Vokale:", anzahl)
`,
      pruefung: {
        code: [['\\bfor\\b|\\.count\\s*\\(', 'Du zählst mit einer Schleife oder mit count().']],
        faelle: [
          { eingaben: ['Informatik'], erwartet: [['\\b4\\b', '»Informatik« hat 4 Vokale.']] },
          { eingaben: ['AEIOU xyz'], erwartet: [['\\b5\\b', 'Auch Großbuchstaben zählen: 5 Vokale.']] },
          { eingaben: ['rhythm'], erwartet: [['\\b0\\b', 'Ohne Vokale ist das Ergebnis 0.']] },
        ],
      },
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-palindrom',
      titel: 'Palindrom erkennen',
      erklaerung: 'Ein Palindrom liest sich vorwärts und rückwärts gleich, zum Beispiel „Otto“. Lies ein Wort ein und gib „Palindrom“ oder „kein Treffer“ aus. Großschreibung soll egal sein.',
      tipps: ['Rückwärts geht mit `wort[::-1]`.', 'Vergleiche den klein geschriebenen Text mit seiner Umkehrung.'],
      loesung: String.raw`
wort = input("Wort: ").lower()
if wort == wort[::-1]:
    print("Palindrom")
else:
    print("kein Treffer")
`,
      pruefung: {
        faelle: [
          { eingaben: ['Otto'], erwartet: [['palindrom', '»Otto« ist ein Palindrom.']], verboten: [['kein treffer', '»Otto« ist ein Treffer.']] },
          { eingaben: ['Python'], erwartet: [['kein Treffer', '»Python« ist kein Palindrom.']] },
          { eingaben: ['Rentner'], erwartet: [['palindrom', '»Rentner« ist ein Palindrom.']], verboten: [['kein treffer', '»Rentner« ist ein Treffer.']] },
        ],
      },
    },
  ],
};
