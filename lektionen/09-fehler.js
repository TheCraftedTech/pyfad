export default {
  id: 'fehler',
  abschnitt: 'Fortgeschritten',
  titel: 'Fehler verstehen & beheben',
  beschreibung: 'Fehlermeldungen lesen, gezielt abfangen, selbst auslösen und Bugs systematisch finden.',
  seo: {
    titel: 'Python Fehlermeldungen verstehen und debuggen – Pyfad',
    beschreibung:
      'Python-Fehler verstehen: SyntaxError, NameError, TypeError, Traceback lesen, except, else, finally, raise, assert und Debugging. Mit Aufgaben.',
  },
  eintraege: [
    {
      id: 'fehlerarten',
      titel: 'Die häufigsten Fehlerarten',
      erklaerung: 'Der Name der Fehlermeldung verrät, wo du suchen musst.',
      tabelle: {
        kopf: ['Fehler', 'Bedeutung', 'Typische Ursache'],
        zeilen: [
          ['`SyntaxError`', 'Python versteht die Zeile nicht', 'Klammer, Doppelpunkt oder Anführungszeichen fehlt'],
          ['`IndentationError`', 'Einrückung stimmt nicht', 'Leerzeichen vergessen'],
          ['`NameError`', 'Name unbekannt', 'Tippfehler, Variable nicht angelegt'],
          ['`TypeError`', 'falscher Datentyp', 'Text + Zahl'],
          ['`ValueError`', 'falscher Wert', '`int("abc")`'],
          ['`IndexError`', 'Index zu groß', 'Liste zu kurz'],
          ['`KeyError`', 'Schlüssel fehlt', 'Wörterbuch'],
          ['`ZeroDivisionError`', 'durch null geteilt', 'leere Liste beim Durchschnitt'],
        ],
      },
      stichworte: ['fehler', 'syntaxerror', 'nameerror', 'typeerror', 'valueerror', 'indexerror', 'keyerror', 'zerodivisionerror', 'indentationerror', 'fehlermeldung'],
      syntax: String.raw`
Traceback (most recent call last):
  File "...", line 3
NameError: name 'x' is not defined
`,
      beispiel: String.raw`
proben = {
    "ValueError": lambda: int("abc"),
    "TypeError": lambda: "a" + 1,
    "IndexError": lambda: [1, 2][5],
    "KeyError": lambda: {}["x"],
    "ZeroDivisionError": lambda: 1 / 0,
}

for name, probe in proben.items():
    try:
        probe()
    except Exception as fehler:
        print(f"{type(fehler).__name__}: {fehler}")
`,
    },
    {
      id: 'traceback',
      titel: 'Traceback lesen',
      erklaerung:
        'Lies eine Fehlermeldung von unten nach oben: Ganz unten stehen Fehlerart und Grund, darüber die Zeile, in der es passiert ist, und der Weg dorthin.',
      stichworte: ['traceback', 'zeile', 'fehlermeldung lesen', 'debuggen', 'stacktrace'],
      syntax: String.raw`
... line 2, in durchschnitt     <- wo
ZeroDivisionError: division by zero   <- was
`,
      beispiel: String.raw`
def durchschnitt(werte):
    return sum(werte) / len(werte)

print(durchschnitt([2, 4]))
print(durchschnitt([]))
`.replace('print(durchschnitt([]))', 'try:\n    print(durchschnitt([]))\nexcept ZeroDivisionError as fehler:\n    print("Fehler:", fehler)'),
      probier: 'Entferne `try` und `except` und lies die vollständige Meldung.',
    },
    {
      id: 'except-gezielt',
      titel: 'Gezielt abfangen: except mit Typ',
      erklaerung:
        'Nenne die Fehlerart, die du erwartest. So bleiben andere Fehler sichtbar. Mit `as` bekommst du das Fehlerobjekt, mehrere Arten stehen in Klammern.',
      stichworte: ['except', 'valueerror', 'as', 'mehrere ausnahmen', 'exception', 'abfangen'],
      syntax: String.raw`
try:
    ...
except ValueError:
    ...
except (KeyError, IndexError) as fehler:
    ...
`,
      beispiel: String.raw`
try:
    a = int(input("Zähler: "))
    b = int(input("Nenner: "))
    print(a / b)
except ValueError:
    print("Bitte ganze Zahlen eingeben.")
except ZeroDivisionError:
    print("Durch null geht nicht.")
`,
      eingabe: '5\n0',
    },
    {
      id: 'else-finally',
      titel: 'else und finally',
      erklaerung: '`else` läuft, wenn kein Fehler auftrat. `finally` läuft immer, zum Beispiel zum Aufräumen.',
      stichworte: ['else', 'finally', 'try', 'aufräumen'],
      syntax: String.raw`
try:
    ...
except ValueError:
    ...
else:
    ...      # kein Fehler
finally:
    ...      # immer
`,
      beispiel: String.raw`
for text in ["7", "sieben"]:
    try:
        zahl = int(text)
    except ValueError:
        print(text, "ist keine Zahl")
    else:
        print("Gelesen:", zahl)
    finally:
        print("-- fertig mit", text)
`,
    },
    {
      art: 'frage',
      id: 'frage-except',
      titel: 'Reihenfolge bei Fehlern',
      code: String.raw`
try:
    print("a")
    x = [1][3]
    print("b")
except IndexError:
    print("c")
finally:
    print("d")
`,
      antwort: 'a\nc\nd',
      erklaerung: 'Nach dem Fehler wird der Rest von `try` übersprungen, `except` läuft, und `finally` kommt immer.',
    },
    {
      id: 'raise',
      titel: 'Fehler selbst auslösen: raise',
      erklaerung: 'Mit `raise` meldest du selbst, dass etwas nicht stimmt. Wer deine Funktion aufruft, kann den Fehler abfangen.',
      stichworte: ['raise', 'auslösen', 'eigene exception', 'valueerror', 'prüfen'],
      syntax: String.raw`
raise ValueError("Beschreibung")

class MeinFehler(Exception):
    pass
`,
      beispiel: String.raw`
class AlterFehler(Exception):
    pass

def eintritt(alter):
    if alter < 0:
        raise AlterFehler("Alter kann nicht negativ sein")
    return "frei" if alter < 6 else "12 €"

for a in [4, 30, -1]:
    try:
        print(eintritt(a))
    except AlterFehler as fehler:
        print("Problem:", fehler)
`,
    },
    {
      id: 'eingabe-pruefen',
      titel: 'Eingaben sicher einlesen',
      erklaerung: 'Das Muster für robuste Programme: In einer Schleife fragen, bis die Eingabe passt.',
      stichworte: ['eingabe prüfen', 'wiederholen', 'robust', 'while true', 'try', 'validierung'],
      syntax: String.raw`
while True:
    try:
        zahl = int(input("Zahl: "))
        break
    except ValueError:
        print("Nochmal.")
`,
      beispiel: String.raw`
def zahl_erfragen(frage, minimum, maximum):
    while True:
        try:
            zahl = int(input(frage))
        except ValueError:
            print("Das ist keine ganze Zahl.")
            continue
        if minimum <= zahl <= maximum:
            return zahl
        print(f"Bitte zwischen {minimum} und {maximum}.")

note = zahl_erfragen("Note (1-6): ", 1, 6)
print("Gespeichert:", note)
`,
      eingabe: 'x\n9\n2',
    },
    {
      id: 'debuggen',
      titel: 'Bugs finden',
      erklaerung:
        'Läuft das Programm, rechnet aber falsch, mach den Ablauf sichtbar: Gib Zwischenwerte aus. `f"{x = }"` zeigt Name und Wert. Teste mit kleinen Eingaben, deren Ergebnis du kennst.',
      stichworte: ['debuggen', 'bug', 'fehlersuche', 'print debugging', 'zwischenwerte', 'repr'],
      syntax: String.raw`
print(f"{variable = }")
print(repr(text))
`,
      beispiel: String.raw`
def summe_bis(n):
    ergebnis = 0
    for i in range(1, n):      # Bug: n fehlt
        ergebnis += i
        print(f"{i = }  {ergebnis = }")
    return ergebnis

print("summe_bis(4) =", summe_bis(4), "(erwartet: 10)")
`,
      probier: 'Behebe den Fehler, sodass 10 herauskommt.',
    },
    {
      id: 'assert',
      titel: 'Selbsttests mit assert',
      erklaerung: '`assert` prüft eine Annahme. Stimmt sie nicht, bricht das Programm mit einem `AssertionError` ab. So testest du Funktionen.',
      stichworte: ['assert', 'test', 'prüfen', 'assertionerror', 'unittest'],
      syntax: String.raw`
assert bedingung, "Meldung"
`,
      beispiel: String.raw`
def doppelt(x):
    return x * 2

assert doppelt(2) == 4
assert doppelt("ab") == "abab"
assert doppelt(0) == 0, "Null falsch"
print("Alle Tests bestanden")
`,
    },
    {
      art: 'frage',
      id: 'frage-fehlerart',
      titel: 'Welcher Fehler?',
      frage: 'Welchen Fehler löst dieser Code aus?',
      code: String.raw`
punkte = "5"
print(punkte + 1)
`,
      optionen: ['`ValueError`', '`TypeError`', '`NameError`', 'Keinen, er gibt 6 aus'],
      richtig: 1,
      erklaerung: 'Text und Zahl lassen sich nicht addieren: ein `TypeError`.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-sichere-division',
      titel: 'Sichere Division',
      erklaerung: 'Lies zwei Zahlen ein und gib das Ergebnis der Division aus. Fange beide Probleme ab, ohne dass das Programm abstürzt.',
      punkte: ['Bei Buchstaben: „Keine Zahl“.', 'Bei Division durch null: „Nicht durch null“.'],
      tipps: ['Beide `input()` und die Rechnung gehören in den `try`-Block.', 'Zwei `except`-Zweige: `ValueError` und `ZeroDivisionError`.'],
      loesung: String.raw`
try:
    a = float(input("Erste Zahl: "))
    b = float(input("Zweite Zahl: "))
    print(a / b)
except ValueError:
    print("Keine Zahl")
except ZeroDivisionError:
    print("Nicht durch null")
`,
      pruefung: {
        code: [['\\btry\\b', 'Du benutzt try.'], ['ZeroDivisionError', 'Du fängst ZeroDivisionError gezielt ab.']],
        faelle: [
          { eingaben: ['9', '2'], erwartet: [['4\\.5', '9 durch 2 ergibt 4.5.']] },
          { eingaben: ['9', '0'], erwartet: [['nicht durch null', 'Bei 0 soll »Nicht durch null« erscheinen.']] },
          { eingaben: ['neun', '3'], erwartet: [['keine zahl', 'Bei Buchstaben soll »Keine Zahl« erscheinen.']] },
        ],
      },
    },
  ],
};
