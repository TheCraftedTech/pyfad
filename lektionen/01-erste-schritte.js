export default {
  id: 'erste-schritte',
  titel: 'Erste Schritte',
  beschreibung: 'Variablen, print() und input(), Rechnen mit Eingaben und die ersten Verzweigungen.',
  seo: {
    titel: 'Python Grundlagen: Variablen, print, input, if – Pyfad',
    beschreibung:
      'Erste Schritte in Python: Variablen, Datentypen, print(), input(), Rechnen mit int() und float(), if, elif und else. Mit Beispielen und Aufgaben.',
  },
  eintraege: [
    {
      id: 'variablen',
      titel: 'Variablen und Zuweisungen',
      erklaerung:
        'Variablen sind Platzhalter, denen du mit `=` einen Wert zuweist. Die Verknüpfung von Variable und Wert heißt Zuweisung.\n\nÜblich ist je ein Leerzeichen vor und hinter dem Gleichheitszeichen.',
      hinweis:
        'Groß- und Kleinschreibung zählt: `Name` und `name` sind zwei verschiedene Variablen. Ein Variablenname enthält keine Leerzeichen und beginnt nicht mit einer Ziffer.',
      stichworte: ['variable', 'zuweisung', 'wert', 'platzhalter', 'gleichheitszeichen'],
      syntax: String.raw`
Variable = Wert

Name = "Horst"
Zahl = 5
`,
      beispiel: String.raw`
Name = "Horst"
Zahl = 5
print(Name)
print(Zahl)

# Eine Variable kann einen neuen Wert bekommen
Zahl = Zahl + 1
print(Zahl)
`,
    },
    {
      id: 'datentypen',
      titel: 'Datentypen',
      erklaerung: 'Jeder Wert hat einen Datentyp. Er bestimmt, was du mit dem Wert machen kannst.',
      tabelle: {
        kopf: ['Datentyp', 'In Python', 'Bedeutung', 'Beispiel'],
        zeilen: [
          ['integer', '`int`', 'ganze Zahl', '`5`'],
          ['float', '`float`', 'Kommazahl', '`2.5`'],
          ['string', '`str`', 'Zeichenkette (Text)', '`"Horst"`'],
          ['boolean', '`bool`', 'wahr oder falsch', '`True`'],
        ],
      },
      hinweis: 'Texte stehen in einfachen oder doppelten Anführungszeichen. Kommazahlen schreibt Python mit Punkt.',
      stichworte: ['integer', 'float', 'string', 'boolean', 'int', 'str', 'bool', 'text', 'kommazahl', 'type'],
      syntax: String.raw`
Zahl = 5            # integer
Preis = 2.5         # float
Name = "Horst"      # string
Fertig = True       # boolean
`,
      beispiel: String.raw`
Zahl = 5
Preis = 2.5
Name = 'Horst'
Fertig = True

# type() verrät den Datentyp
print(type(Zahl))
print(type(Preis))
print(type(Name))
print(type(Fertig))
`,
    },
    {
      id: 'print-input',
      titel: 'Anweisungen: print() und input()',
      erklaerung:
        'Anweisungen, auch Funktionen genannt, bearbeiten Daten. `print()` gibt etwas aus, `input()` liest, was du tippst, bis du Enter drückst.\n\nEinen Wert kannst du also direkt im Programm zuweisen oder erst beim Ausführen mit `input()` einlesen.',
      hinweis: 'Stolperstein: `input()` liefert immer einen string, auch wenn du eine Zahl eintippst.',
      stichworte: ['print', 'input', 'ausgabe', 'eingabe', 'ausgeben', 'einlesen', 'funktion'],
      syntax: String.raw`
print("Text")
print(7)

Name = input()
print(Name)
`,
      beispiel: String.raw`
print("Hallo – wie geht es Dir?")
print(7)

Name = "Horst"
print(Name)

print("Und wie heißt du?")
Name = input()
print("Hallo")
print(Name)
`,
      eingabe: 'Ada',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-begruessung',
      titel: 'Begrüßung',
      erklaerung:
        'Schreibe ein Programm, das nach dem Namen fragt und den Nutzer nach der Eingabe mit seinem Namen begrüßt.',
    },
    {
      id: 'rechnen',
      titel: 'Rechnen und Typumwandlung',
      erklaerung:
        'Mit integer und float kannst du rechnen. `input()` liefert aber immer einen string: Bevor du mit einer Eingabe rechnest, wandelst du sie um, mit `int()` in eine ganze Zahl oder mit `float()` in eine Kommazahl.',
      tabelle: {
        kopf: ['Zeichen', 'Bedeutung', 'Beispiel', 'Ergebnis'],
        zeilen: [
          ['`+`', 'addieren', '`7 + 2`', '`9`'],
          ['`-`', 'subtrahieren', '`7 - 2`', '`5`'],
          ['`*`', 'multiplizieren', '`7 * 2`', '`14`'],
          ['`/`', 'dividieren', '`7 / 2`', '`3.5`'],
        ],
      },
      hinweis: 'Python schreibt Kommazahlen mit Punkt statt Komma: `2.5`, nicht `2,5`.',
      stichworte: ['rechnen', 'int', 'float', 'umwandeln', 'plus', 'minus', 'mal', 'geteilt', 'addieren', 'dividieren'],
      syntax: String.raw`
Zahl1 = input()
Zahl2 = int(Zahl1)      # ganze Zahl
Zahl3 = float(Zahl1)    # Kommazahl
`,
      beispiel: String.raw`
print(7 + 2, 7 - 2, 7 * 2, 7 / 2)

Alter = input("Wie alt bist du? ")
Alter = int(Alter)
print("Nächstes Jahr bist du:")
print(Alter + 1)

Preis = float(input("Was kostet ein Eis? (zum Beispiel 1.5) "))
print("Drei Eis kosten:")
print(Preis * 3)
`,
      eingabe: '17\n1.5',
    },
    {
      id: 'texte-verbinden',
      titel: 'Texte mit + verbinden',
      erklaerung:
        'Strings verbindest du mit `+`, auch Text und Variablen. Python setzt dabei kein Leerzeichen dazwischen.',
      hinweis: 'Mit `+` verbindest du nur Text mit Text. Eine Zahl wandelst du vorher mit `str()` in Text um.',
      stichworte: ['string', 'verknüpfen', 'zusammenfügen', 'konkatenation', 'str', 'plus'],
      syntax: String.raw`
Name = Vorname + Nachname
print("Hallo " + Name + "!")
`,
      beispiel: String.raw`
Vorname = "Horst"
Nachname = "Müller"

Name = Vorname + Nachname
print(Name)

Name = Vorname + " " + Nachname
print("Hallo " + Name + ", wie geht es Dir?")

Zahl = 5
print("Die Zahl ist " + str(Zahl))
`,
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-text-oder-zahl',
      titel: 'Text oder Zahl?',
      erklaerung: 'Finde heraus, was `+` mit Text und was mit Zahlen macht.',
      punkte: [
        'Lies mit `input()` eine Zahl in `Zahl1` ein.',
        'Berechne ohne Umwandlung `Ergebnis1 = Zahl1 + Zahl1`.',
        'Wandle `Zahl1` mit `int()` oder `float()` in `Zahl2` um und berechne `Ergebnis2 = Zahl2 + Zahl2`.',
        'Gib beide Ergebnisse aus und erkläre den Unterschied in einem Kommentar.',
      ],
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-vor-und-nachname',
      titel: 'Vor- und Nachname',
      erklaerung:
        'Schreibe ein Programm, das nach Vor- und Nachname fragt und so antwortet: „Hallo Vorname Nachname! Schön Dich zu sehen.“',
    },
    {
      id: 'if-else',
      titel: 'Verzweigungen: if und else',
      erklaerung:
        'Eine Verzweigung führt je nach Bedingung unterschiedliche Anweisungen aus. Die Bedingung beginnt mit `if`, `==` prüft auf Gleichheit, und die Zeile endet mit einem Doppelpunkt.\n\nDie Anweisungen darunter müssen eingerückt sein. Mit `else` legst du fest, was sonst passiert.',
      hinweis: '`=` weist einen Wert zu, `==` vergleicht zwei Werte.',
      stichworte: ['if', 'else', 'wenn', 'sonst', 'bedingung', 'verzweigung', 'einrückung', 'doppelpunkt'],
      syntax: String.raw`
if Bedingung:
    Anweisungen
else:
    Anweisungen
`,
      beispiel: String.raw`
Antwort = input("Wie geht es Dir? (gut/schlecht) ")

if Antwort == "gut":
    print("Das freut mich!")
else:
    print("Das tut mir leid")
`,
      eingabe: 'gut',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-wie-gehts',
      titel: 'Wie geht es dir?',
      erklaerung:
        'Erweitere dein Programm aus der vorherigen Aufgabe „Vor- und Nachname“: Nach der Begrüßung fragt es, wie es dem Nutzer geht, und reagiert passend auf die Antwort.',
    },
    {
      id: 'print-end',
      titel: 'print() mit end=""',
      erklaerung:
        '`print()` beendet die Ausgabe normalerweise mit einem Zeilenumbruch. Mit `end=""` bleibt die nächste Ausgabe in derselben Zeile.',
      stichworte: ['print', 'end', 'zeilenumbruch verhindern', 'gleiche zeile'],
      syntax: String.raw`
print("Text", end="")
`,
      beispiel: String.raw`
print("Hallo Paul! ", end="")
print("Wie geht es Dir?")
`,
    },
    {
      id: 'input-text',
      titel: 'input() mit Fragetext',
      erklaerung:
        'Gibst du `input()` einen Text mit, erscheint er direkt vor der Eingabe. So sparst du dir ein eigenes `print()`.',
      stichworte: ['input', 'frage', 'eingabeaufforderung', 'parameter'],
      syntax: String.raw`
Antwort = input("Frage? ")
`,
      beispiel: String.raw`
Antwort = input("Wie geht es Dir? ")
print("Du hast gesagt: " + Antwort)
`,
      eingabe: 'prima',
    },
    {
      id: 'elif',
      titel: 'Mehr als zwei Fälle: elif',
      erklaerung:
        'Mit `elif` prüfst du einen weiteren Fall, wenn die Bedingungen davor nicht zutreffen. `else` gilt, wenn keiner passt.',
      stichworte: ['elif', 'else if', 'mehrere fälle', 'verzweigung'],
      syntax: String.raw`
if Bedingung1:
    Anweisungen
elif Bedingung2:
    Anweisungen
else:
    Anweisungen
`,
      beispiel: String.raw`
Antwort = input("Wie geht es Dir? ")

if Antwort == "gut":
    print("prima")
elif Antwort == "schlecht":
    print("Oh nein!")
else:
    print("Verstehe ich nicht")
`,
      eingabe: 'schlecht',
    },
    {
      id: 'vergleichsoperatoren',
      titel: 'Vergleichsoperatoren',
      erklaerung: 'In Bedingungen vergleichst du Werte. Das Ergebnis ist immer wahr oder falsch.',
      tabelle: {
        kopf: ['Zeichen', 'Bedeutung'],
        zeilen: [
          ['`>`', 'größer als'],
          ['`<`', 'kleiner als'],
          ['`>=`', 'größer oder gleich'],
          ['`<=`', 'kleiner oder gleich'],
          ['`==`', 'gleich wie'],
          ['`!=`', 'ungleich wie'],
        ],
      },
      stichworte: ['vergleich', 'größer', 'kleiner', 'gleich', 'ungleich', 'operator', '==', '!=', '>=', '<='],
      syntax: String.raw`
if Zahl >= 10:
    Anweisungen
`,
      beispiel: String.raw`
Zahl = int(input("Gib eine Zahl ein: "))

print(Zahl > 10)
print(Zahl < 10)
print(Zahl >= 10)
print(Zahl <= 10)
print(Zahl == 10)
print(Zahl != 10)
`,
      eingabe: '7',
    },
    {
      id: 'zeilenumbruch',
      titel: 'Zeilenumbruch mit \\n',
      erklaerung:
        '`\\n` innerhalb eines Textes beginnt eine neue Zeile. Steht es am Ende eines `print()`-Textes, entsteht zusätzlich eine Leerzeile.',
      stichworte: ['neue zeile', 'leerzeile', 'umbruch', 'formatierung', 'backslash n'],
      syntax: String.raw`
print("Zeile 1\nZeile 2")
print("Text mit Leerzeile danach\n")
`,
      beispiel: String.raw`
print("Erste Zeile\nZweite Zeile")
print("Danach kommt eine Leerzeile\n")
print("Ende")
`,
    },
    {
      id: 'zeilenfortsetzung',
      titel: 'Lange Zeilen mit \\ fortsetzen',
      erklaerung:
        'Wird eine Codezeile länger als dein Editor breit ist, setzt du sie mit `\\` am Zeilenende fort. Python liest alles davor und danach als eine einzige Zeile.',
      hinweis: 'Nach dem `\\` darf in der Zeile nichts mehr stehen, auch kein Leerzeichen.',
      stichworte: ['backslash', 'zeilenfortsetzung', 'lange zeile', 'umbrechen', 'formatierung'],
      syntax: String.raw`
Ergebnis = Zahl1 + Zahl2 \
    + Zahl3
`,
      beispiel: String.raw`
Name = "Horst"
print("Hallo " + Name + ", dieser Satz ist so lang, " \
      + "dass er im Programm über zwei Zeilen geht.")

Summe = 1 + 2 + 3 \
    + 4 + 5
print(Summe)
`,
    },
  ],
};
