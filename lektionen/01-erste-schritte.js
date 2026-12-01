export default {
  id: 'erste-schritte',
  abschnitt: 'Grundlagen',
  titel: 'Erste Schritte',
  beschreibung: 'Variablen, print() und input(), Rechnen mit Eingaben und die ersten Verzweigungen.',
  seo: {
    titel: 'Python Grundlagen: Variablen, print, input, if – Pyfad',
    beschreibung:
      'Erste Schritte in Python: Variablen, Datentypen, print(), input(), Rechnen mit int() und float(), f-Strings, if, elif und else. Mit Aufgaben und Quiz.',
  },
  eintraege: [
    {
      id: 'programm',
      titel: 'Dein erstes Programm und Kommentare',
      erklaerung:
        'Ein Programm ist eine Liste von Anweisungen. Python führt sie von oben nach unten aus, eine Zeile nach der anderen.\n\nAlles hinter einem `#` ist ein Kommentar. Python überliest ihn; er hilft dir und anderen, den Code zu verstehen.',
      stichworte: ['kommentar', 'raute', 'anfang', 'reihenfolge', 'programm'],
      syntax: String.raw`
# Das ist ein Kommentar
print("Text")   # auch am Zeilenende
`,
      beispiel: String.raw`
# Mein erstes Programm
print("Hallo Welt!")
print("Ich lerne Python.")

# print("Diese Zeile läuft nicht")
`,
      probier: 'Füge eine dritte `print()`-Zeile hinzu. Lösche dann das `#` vor der letzten Zeile und führe das Programm erneut aus.',
    },
    {
      id: 'variablen',
      titel: 'Variablen und Zuweisungen',
      erklaerung:
        'Variablen sind Platzhalter, denen mit `=` ein Wert zugewiesen wird. Die Verknüpfung von Variable und Wert heißt Zuweisung.\n\nVor und hinter dem Gleichheitszeichen steht eine Leerstelle.',
      hinweis:
        'Groß- und Kleinschreibung zählt: `Name` und `name` sind zwei verschiedene Variablen. Ein Name enthält keine Leerzeichen und beginnt nicht mit einer Ziffer.',
      stichworte: ['variable', 'zuweisung', 'wert', 'platzhalter', 'gleichheitszeichen', 'speichern'],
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

Zahl = Zahl + 1
print(Zahl)
`,
      schritte: [
        ['Name = "Horst"', 'Der Text Horst wird unter dem Namen `Name` gespeichert.'],
        ['print(Name)', 'Ausgegeben wird der gespeicherte Wert, nicht das Wort „Name“.'],
        ['Zahl = Zahl + 1', 'Erst rechnet Python die rechte Seite aus (5 + 1), dann speichert es das Ergebnis wieder in `Zahl`.'],
      ],
      fehler: '`print("Name")` mit Anführungszeichen gibt das Wort Name aus. Ohne Anführungszeichen bekommst du den Wert der Variable.',
      probier: 'Lege eine Variable `Stadt` an und gib sie aus.',
    },
    {
      art: 'frage',
      id: 'frage-variablen',
      titel: 'Variablen kopieren',
      code: String.raw`
a = 3
b = a
a = 10
print(b)
`,
      antwort: '3',
      erklaerung: '`b = a` kopiert den Wert, den `a` in diesem Moment hat (3). Dass `a` später 10 wird, ändert `b` nicht.',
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
      stichworte: ['datentyp', 'integer', 'float', 'string', 'boolean', 'int', 'str', 'bool', 'text', 'kommazahl', 'type'],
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
      probier: 'Was ist der Datentyp von `"5"`? Sag es erst voraus und prüfe dann mit `type()`.',
    },
    {
      id: 'print-input',
      titel: 'Anweisungen: print() und input()',
      erklaerung:
        'Anweisungen, auch Funktionen genannt, bearbeiten Daten. `print()` gibt etwas aus. `input()` liest, was du tippst, bis du Enter drückst.\n\nEinen Wert kannst du also direkt im Programm zuweisen oder erst beim Ausführen mit `input()` einlesen.',
      hinweis: 'Stolperstein: `input()` liefert immer einen string. Auch Zahlen werden zuerst als Text eingelesen.',
      stichworte: ['print', 'input', 'ausgabe', 'eingabe', 'ausgeben', 'einlesen', 'funktion', 'anweisung', 'tastatur'],
      syntax: String.raw`
print("Text")
print(7)

Name = input()
print(Name)
`,
      beispiel: String.raw`
print("Hallo – wie geht es Dir?")
print(7)

print("Und wie heißt du?")
Name = input()
print("Hallo", Name)
`,
      eingabe: 'Ada',
      schritte: [
        ['Name = input()', 'Das Programm wartet. Erst nach Enter geht es weiter, und das Getippte steht in `Name`.'],
        ['print("Hallo", Name)', 'Mehrere Werte trennst du mit Kommas; `print()` setzt ein Leerzeichen dazwischen.'],
      ],
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-begruessung',
      titel: 'Begrüßung',
      erklaerung: 'Erstelle ein Programm, das nach dem Namen fragt und dich nach der Eingabe mit deinem Namen begrüßt.',
      tipps: ['Speichere die Eingabe in einer Variable.', 'Gib mit `print()` einen Gruß **und** die Variable aus, getrennt durch ein Komma.'.replaceAll('**', '')],
      loesung: String.raw`
name = input("Wie heißt du? ")
print("Hallo", name)
`,
      pruefung: {
        code: [['input\\s*\\(', 'Du liest den Namen mit input() ein.']],
        faelle: [
          { eingaben: ['Ada'], erwartet: [['Ada', 'Die Begrüßung soll den eingegebenen Namen enthalten.']] },
          { eingaben: ['Grace'], erwartet: [['Grace', 'Die Begrüßung soll den Namen enthalten, nicht immer denselben.']] },
        ],
      },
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
          ['`//`', 'ganzzahlig teilen', '`7 // 2`', '`3`'],
          ['`%`', 'Rest der Division', '`7 % 2`', '`1`'],
          ['`**`', 'potenzieren', '`7 ** 2`', '`49`'],
        ],
      },
      hinweis: 'Stolperstein: Eine Eingabe ist Text. Wandle sie zuerst um. Python nutzt einen Punkt statt eines Kommas.',
      stichworte: ['rechnen', 'int', 'float', 'umwandeln', 'typumwandlung', 'plus', 'minus', 'mal', 'geteilt', 'modulo', 'rest', 'potenz', 'operator'],
      syntax: String.raw`
Zahl1 = input()
Zahl2 = int(Zahl1)      # ganze Zahl
Zahl3 = float(Zahl1)    # Kommazahl
`,
      beispiel: String.raw`
print(7 + 2, 7 - 2, 7 * 2, 7 / 2)
print(7 // 2, 7 % 2, 7 ** 2)

Alter = input("Wie alt bist du? ")
Alter = int(Alter)
print("Nächstes Jahr bist du", Alter + 1)

Preis = float(input("Was kostet ein Eis? (zum Beispiel 1.5) "))
print("Drei Eis kosten", Preis * 3)
`,
      eingabe: '17\n1.5',
      fehler: '`int("2.5")` bricht mit einem `ValueError` ab, weil das keine ganze Zahl ist. Nimm dafür `float()`.',
      probier: 'Rechne aus, wie viele Minuten dein Alter in Stunden wäre: Frag nach Stunden und multipliziere mit 60.',
    },
    {
      id: 'texte-verbinden',
      titel: 'Texte mit + verbinden',
      erklaerung: 'Strings verbindest du mit `+`, auch Text und Variablen. Python setzt dabei kein Leerzeichen dazwischen.',
      hinweis: 'Mit `+` verbindest du nur Text mit Text. Eine Zahl wandelst du vorher mit `str()` in Text um.',
      stichworte: ['string', 'verknüpfen', 'zusammenfügen', 'konkatenation', 'str', 'plus', 'text'],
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
      fehler: '`"Alter: " + 17` ergibt einen `TypeError`. Schreibe `"Alter: " + str(17)`.',
    },
    {
      id: 'f-strings',
      titel: 'f-Strings: Werte in Text einsetzen',
      erklaerung:
        'Ein `f` vor dem Anführungszeichen macht aus einem Text einen f-String. In geschweiften Klammern stehen Variablen oder Rechnungen, deren Wert eingesetzt wird.\n\nDas ist oft bequemer als `+`, weil du Zahlen nicht umwandeln musst.',
      stichworte: ['f-string', 'formatieren', 'einsetzen', 'format', 'geschweifte klammern', 'nachkommastellen', 'text'],
      syntax: String.raw`
f"Text {Variable} Text"
f"{Zahl:.2f}"      # zwei Nachkommastellen
`,
      beispiel: String.raw`
Name = "Ada"
Alter = 17
Preis = 3.5

print(f"{Name} ist {Alter} Jahre alt.")
print(f"In 10 Jahren: {Alter + 10}")
print(f"Preis: {Preis:.2f} Euro")
`,
      fehler: 'Ohne das `f` vor dem Text erscheinen die geschweiften Klammern wörtlich in der Ausgabe.',
      probier: 'Gib mit einem f-String aus, was drei Eis zu je 1,50 Euro kosten.',
    },
    {
      art: 'frage',
      id: 'frage-text-zahl',
      titel: 'Text oder Zahl?',
      code: String.raw`
x = "4"
print(x * 3)
print(int(x) * 3)
`,
      antwort: '444\n12',
      erklaerung: '`"4"` ist Text. Text mal 3 wiederholt ihn dreimal. Erst `int(x)` macht daraus die Zahl 4.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-text-oder-zahl',
      titel: 'Text oder Zahl?',
      erklaerung: 'Finde heraus, was `+` mit Text und was mit Zahlen macht.',
      punkte: [
        'Lies mit `input()` eine Zahl in `Zahl1` ein.',
        'Berechne ohne Umwandlung `Ergebnis1 = Zahl1 + Zahl1` und gib es aus.',
        'Wandle `Zahl1` mit `int()` oder `float()` in `Zahl2` um, berechne `Ergebnis2 = Zahl2 + Zahl2` und gib es aus.',
        'Erkläre den Unterschied in einem Kommentar.',
      ],
      tipps: ['Du brauchst zwei `print()`-Zeilen: zuerst `Ergebnis1`, dann `Ergebnis2`.'],
      loesung: String.raw`
Zahl1 = input("Gib eine Zahl ein: ")
Ergebnis1 = Zahl1 + Zahl1
print(Ergebnis1)

Zahl2 = int(Zahl1)
Ergebnis2 = Zahl2 + Zahl2
print(Ergebnis2)
# Text wird aneinandergehängt, Zahlen werden addiert.
`,
      pruefung: {
        code: [
          ['input\\s*\\(', 'Du liest die Zahl mit input() ein.'],
          ['(int|float)\\s*\\(', 'Du wandelst die Eingabe mit int() oder float() um.'],
        ],
        faelle: [
          {
            eingaben: ['5'],
            erwartet: [
              ['55', 'Zuerst soll das Ergebnis ohne Umwandlung erscheinen (55).'],
              ['10', 'Danach soll das Ergebnis der echten Addition erscheinen (10).'],
            ],
          },
          { eingaben: ['21'], erwartet: [['2121', 'Ohne Umwandlung soll 2121 erscheinen.'], ['42', 'Mit Umwandlung soll 42 erscheinen.']] },
        ],
      },
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-vor-und-nachname',
      titel: 'Vor- und Nachname',
      erklaerung: 'Frage zuerst nach dem Vornamen, dann nach dem Nachnamen, und antworte in dieser Form: „Hallo Vorname Nachname! Schön Dich zu sehen.“',
      tipps: ['Du brauchst zwei Variablen und zweimal `input()`.', 'Mit einem f-String geht der Satz in einer Zeile: `f"Hallo {Vorname} {Nachname}! ..."`'],
      loesung: String.raw`
Vorname = input("Vorname: ")
Nachname = input("Nachname: ")
print(f"Hallo {Vorname} {Nachname}! Schön Dich zu sehen.")
`,
      pruefung: {
        faelle: [
          {
            eingaben: ['Ada', 'Lovelace'],
            erwartet: [['Hallo Ada Lovelace! Sch(ö|oe)n Dich zu sehen', 'Erwartet: Hallo Ada Lovelace! Schön Dich zu sehen.']],
          },
          { eingaben: ['Alan', 'Turing'], erwartet: [['Hallo Alan Turing!', 'Der Gruß soll beide eingegebenen Namen enthalten.']] },
        ],
      },
    },
    {
      id: 'if-else',
      titel: 'Verzweigungen: if und else',
      erklaerung:
        'Eine Verzweigung führt je nach Bedingung unterschiedliche Anweisungen aus. Die Bedingung beginnt mit `if`, `==` prüft auf Gleichheit, und die Zeile endet mit einem Doppelpunkt.\n\nDie folgenden Anweisungen müssen eingerückt sein. Mit `else` legst du die Alternative fest.',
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

print("Tschüss!")
`,
      eingabe: 'gut',
      schritte: [
        ['if Antwort == "gut":', 'Stimmt der Vergleich, läuft der eingerückte Block darunter.'],
        ['else:', 'Dieser Block läuft nur, wenn die Bedingung nicht stimmt.'],
        ['print("Tschüss!")', 'Nicht eingerückt: Diese Zeile läuft immer.'],
      ],
      fehler: 'Fehlt der Doppelpunkt oder die Einrückung, meldet Python einen `SyntaxError` oder `IndentationError`.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-wie-gehts',
      titel: 'Wie geht es dir?',
      erklaerung:
        'Erweitere die Begrüßung: Das Programm fragt nach dem Namen, begrüßt dich, fragt dann, wie es dir geht, und reagiert passend.',
      punkte: ['Bei der Antwort `gut` antwortet es mit „Das freut mich!“', 'Bei jeder anderen Antwort mit „Das tut mir leid.“'],
      tipps: ['Erst der Name, dann die zweite Frage mit einem weiteren `input()`.', 'Vergleiche die zweite Antwort mit `if Antwort == "gut":`'],
      loesung: String.raw`
Name = input("Wie heißt du? ")
print(f"Hallo {Name}!")

Antwort = input("Wie geht es Dir? ")
if Antwort == "gut":
    print("Das freut mich!")
else:
    print("Das tut mir leid.")
`,
      pruefung: {
        code: [['\\bif\\b', 'Du benutzt eine Verzweigung mit if.']],
        faelle: [
          {
            eingaben: ['Ada', 'gut'],
            erwartet: [['Ada', 'Zuerst soll der Name begrüßt werden.'], ['Das freut mich', 'Bei »gut« erwartet: Das freut mich!']],
            verboten: [['tut mir leid', 'Bei »gut« darf nicht »Das tut mir leid« erscheinen.']],
          },
          {
            eingaben: ['Ada', 'schlecht'],
            erwartet: [['tut mir leid', 'Sonst erwartet: Das tut mir leid.']],
            verboten: [['freut mich', 'Bei »schlecht« darf nicht »Das freut mich« erscheinen.']],
          },
        ],
      },
    },
    {
      id: 'elif',
      titel: 'Mehr als zwei Fälle: elif',
      erklaerung: 'Mit `elif` prüfst du einen weiteren Fall, wenn die Bedingungen davor nicht zutreffen. `else` gilt, wenn keiner passt.',
      stichworte: ['elif', 'else if', 'mehrere fälle', 'verzweigung', 'bedingung'],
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
      hinweis: 'Python prüft von oben nach unten und führt nur den ersten passenden Block aus.',
    },
    {
      id: 'vergleichsoperatoren',
      titel: 'Vergleichsoperatoren',
      erklaerung: 'In Bedingungen vergleichst du Werte. Das Ergebnis ist immer `True` (wahr) oder `False` (falsch).',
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
      stichworte: ['vergleich', 'größer', 'kleiner', 'gleich', 'ungleich', 'operator', '==', '!=', '>=', '<=', 'bedingung'],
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
      fehler: 'Wer die Eingabe nicht mit `int()` umwandelt, vergleicht Text mit einer Zahl und bekommt einen `TypeError`.',
    },
    {
      art: 'frage',
      id: 'frage-elif',
      titel: 'Welcher Zweig läuft?',
      code: String.raw`
punkte = 75
if punkte > 50:
    print("bestanden")
elif punkte > 70:
    print("gut")
else:
    print("leider nein")
`,
      optionen: ['`bestanden`', '`gut`', '`bestanden` und `gut`', '`leider nein`'],
      richtig: 0,
      erklaerung: 'Die erste passende Bedingung gewinnt. `75 > 50` stimmt bereits, deshalb wird `elif` gar nicht mehr geprüft.',
    },
    {
      id: 'print-end',
      titel: 'print() mit end="" und sep=""',
      erklaerung:
        '`print()` beendet die Ausgabe normalerweise mit einem Zeilenumbruch. Mit `end=""` bleibt die nächste Ausgabe in derselben Zeile.\n\nMit `sep` legst du fest, was zwischen mehreren Werten steht.',
      stichworte: ['print', 'end', 'sep', 'trennzeichen', 'gleiche zeile', 'formatierung'],
      syntax: String.raw`
print("Text", end="")
print(a, b, sep="-")
`,
      beispiel: String.raw`
print("Hallo Paul! ", end="")
print("Wie geht es Dir?")

print("2026", "12", "24", sep="-")
`,
    },
    {
      id: 'input-text',
      titel: 'input() mit Fragetext',
      erklaerung: 'Gibst du `input()` einen Text mit, erscheint er direkt vor der Eingabe. So sparst du dir ein eigenes `print()`.',
      stichworte: ['input', 'frage', 'eingabeaufforderung', 'parameter'],
      syntax: String.raw`
Antwort = input("Frage? ")
`,
      beispiel: String.raw`
Antwort = input("Wie geht es Dir? ")
print("Du hast gesagt: " + Antwort)
`,
      eingabe: 'prima',
      probier: 'Lass das Leerzeichen am Ende der Frage weg und sieh dir an, was sich ändert.',
    },
    {
      id: 'zeilenumbruch',
      titel: 'Zeilenumbruch mit \\n',
      erklaerung:
        '`\\n` innerhalb eines Textes beginnt eine neue Zeile. Steht es am Ende eines `print()`-Textes, entsteht zusätzlich eine Leerzeile.',
      stichworte: ['neue zeile', 'leerzeile', 'umbruch', 'formatierung', 'backslash n', 'escape'],
      syntax: String.raw`
print("Zeile 1\nZeile 2")
print("Text mit Leerzeile danach\n")
`,
      beispiel: String.raw`
print("Erste Zeile\nZweite Zeile")
print("Danach kommt eine Leerzeile\n")
print("Spalte\tmit\tTabulator")
`,
    },
    {
      id: 'zeilenfortsetzung',
      titel: 'Lange Zeilen mit \\ fortsetzen',
      erklaerung:
        'Wird eine Codezeile länger, als dein Editor breit ist, setzt du sie mit `\\` am Zeilenende fort. Alles links und rechts davon liest Python als eine durchgehende Zeile.',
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

Summe = (1 + 2 + 3
         + 4 + 5)   # in Klammern geht es auch ohne \
print(Summe)
`,
    },
  ],
};
