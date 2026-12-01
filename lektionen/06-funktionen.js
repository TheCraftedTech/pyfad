export default {
  id: 'funktionen',
  abschnitt: 'Aufbauen',
  titel: 'Eigene Funktionen',
  beschreibung: 'Code in Bausteine packen, Werte übergeben, Ergebnisse zurückgeben und Programme ordnen.',
  seo: {
    titel: 'Python Funktionen: def, return, Parameter – Pyfad',
    beschreibung:
      'Funktionen in Python: def, Parameter, return, Standardwerte, Gültigkeitsbereich, *args, lambda und Rekursion. Mit Beispielen, Aufgaben und Quiz.',
  },
  eintraege: [
    {
      id: 'def',
      titel: 'Funktionen definieren: def',
      erklaerung:
        'Eine Funktion ist ein benannter Programmabschnitt. Mit `def` legst du ihn fest, mit Name und Klammern rufst du ihn auf, so oft du willst.\n\nBeim Festlegen passiert noch nichts. Erst der Aufruf führt den eingerückten Code aus.',
      stichworte: ['def', 'funktion', 'definieren', 'aufrufen', 'unterprogramm', 'wiederverwenden'],
      syntax: String.raw`
def name():
    Anweisungen

name()    # Aufruf
`,
      beispiel: String.raw`
def trennlinie():
    print("-" * 20)

trennlinie()
print("Menü")
trennlinie()
`,
      schritte: [
        ['def trennlinie():', 'Python merkt sich die Funktion, führt sie aber noch nicht aus.'],
        ['trennlinie()', 'Der Aufruf springt in die Funktion und danach zurück.'],
      ],
      fehler: 'Ohne Klammern (`trennlinie`) wird die Funktion nicht aufgerufen.',
    },
    {
      id: 'parameter',
      titel: 'Parameter: Werte übergeben',
      erklaerung: 'In die Klammern schreibst du Parameter. Das sind Variablen, die beim Aufruf mit den übergebenen Werten (Argumenten) gefüllt werden.',
      stichworte: ['parameter', 'argument', 'übergeben', 'funktion', 'klammern'],
      syntax: String.raw`
def name(parameter1, parameter2):
    Anweisungen

name(wert1, wert2)
`,
      beispiel: String.raw`
def gruss(name, mal):
    for i in range(mal):
        print(f"Hallo {name}!")

gruss("Ada", 2)
gruss("Alan", 1)
`,
      fehler: 'Zu wenige oder zu viele Argumente ergeben einen `TypeError`.',
    },
    {
      id: 'return',
      titel: 'Ergebnisse zurückgeben: return',
      erklaerung:
        '`return` beendet die Funktion und gibt einen Wert an die Stelle des Aufrufs zurück. So kannst du mit dem Ergebnis weiterrechnen.',
      hinweis: '`print()` zeigt etwas an, `return` gibt etwas zurück. Das ist nicht dasselbe.',
      stichworte: ['return', 'rückgabe', 'zurückgeben', 'ergebnis', 'funktion', 'none'],
      syntax: String.raw`
def name(x):
    return ergebnis

wert = name(5)
`,
      beispiel: String.raw`
def quadrat(x):
    return x * x

def ist_gerade(n):
    return n % 2 == 0

a = quadrat(3) + quadrat(4)
print(a)
print(ist_gerade(a))
`,
      fehler: 'Eine Funktion ohne `return` liefert `None`. `x = print("a")` speichert also `None`.',
      probier: 'Schreibe `kubik(x)`, die x hoch 3 zurückgibt.',
    },
    {
      art: 'frage',
      id: 'frage-return',
      titel: 'print oder return',
      code: String.raw`
def f(x):
    print(x)
    return x + 1
    print("Ende")

y = f(f(1))
print(y)
`,
      antwort: '1\n2\n3',
      erklaerung: '`f(1)` gibt 1 aus und liefert 2. `f(2)` gibt 2 aus und liefert 3. Nach `return` läuft nichts mehr, „Ende“ erscheint nie.',
    },
    {
      id: 'standardwerte',
      titel: 'Standardwerte und benannte Argumente',
      erklaerung:
        'Ein Parameter kann einen Standardwert haben; dann darf man ihn weglassen. Beim Aufruf kannst du Argumente auch mit Namen angeben, die Reihenfolge ist dann egal.',
      stichworte: ['standardwert', 'default', 'keyword', 'benannt', 'optional', 'parameter'],
      syntax: String.raw`
def name(a, b=10):
    return a + b

name(1)
name(b=2, a=3)
`,
      beispiel: String.raw`
def preis(betrag, mwst=19, waehrung="€"):
    brutto = betrag * (1 + mwst / 100)
    return f"{brutto:.2f} {waehrung}"

print(preis(100))
print(preis(100, 7))
print(preis(100, waehrung="CHF"))
`,
      hinweis: 'Parameter mit Standardwert stehen hinter denen ohne.',
    },
    {
      id: 'mehrere-rueckgaben',
      titel: 'Mehrere Werte zurückgeben',
      erklaerung: 'Mit Kommas gibst du mehrere Werte als Tupel zurück und entpackst sie beim Aufruf.',
      stichworte: ['mehrere rückgabewerte', 'tupel', 'entpacken', 'return', 'divmod'],
      syntax: String.raw`
def name():
    return a, b

x, y = name()
`,
      beispiel: String.raw`
def zeit(sekunden):
    minuten = sekunden // 60
    rest = sekunden % 60
    return minuten, rest

m, s = zeit(200)
print(f"{m} min {s} s")
`,
    },
    {
      id: 'gueltigkeit',
      titel: 'Gültigkeitsbereich: lokal und global',
      erklaerung:
        'Variablen, die in einer Funktion entstehen, sind lokal: Außerhalb gibt es sie nicht. Lesen kann eine Funktion auch Variablen von außen, zuweisen ändert aber nur die lokale.',
      stichworte: ['global', 'lokal', 'scope', 'gültigkeitsbereich', 'nameerror', 'variable'],
      syntax: String.raw`
def name():
    lokal = 1
    global zaehler    # nur wenn wirklich nötig
`,
      beispiel: String.raw`
x = "außen"

def zeigen():
    x = "innen"
    print(x)

zeigen()
print(x)

zaehler = 0

def hochzaehlen():
    global zaehler
    zaehler += 1

hochzaehlen()
hochzaehlen()
print(zaehler)
`,
      hinweis: 'Besser als `global`: Werte als Parameter übergeben und mit `return` zurückgeben.',
    },
    {
      id: 'docstring',
      titel: 'Funktionen dokumentieren',
      erklaerung: 'Ein Text in dreifachen Anführungszeichen direkt unter `def` heißt Docstring. `help()` zeigt ihn an. Typangaben wie `x: int` sind Hinweise für Leser.',
      stichworte: ['docstring', 'dokumentation', 'help', 'typhinweis', 'annotation', 'kommentar'],
      syntax: String.raw`
def name(x: int) -> int:
    """Kurze Beschreibung."""
    return x
`,
      beispiel: String.raw`
def flaeche(breite: float, hoehe: float) -> float:
    """Berechnet die Fläche eines Rechtecks."""
    return breite * hoehe

print(flaeche(3, 4))
print(flaeche.__doc__)
`,
    },
    {
      id: 'args-kwargs',
      titel: 'Beliebig viele Argumente: *args',
      erklaerung: '`*name` sammelt beliebig viele Argumente in einem Tupel, `**name` sammelt benannte Argumente in einem Wörterbuch.',
      stichworte: ['args', 'kwargs', 'sternchen', 'variable argumente', 'beliebig viele'],
      syntax: String.raw`
def name(*args, **kwargs):
    Anweisungen
`,
      beispiel: String.raw`
def summe(*zahlen):
    return sum(zahlen)

print(summe(1, 2))
print(summe(1, 2, 3, 4))

def profil(**angaben):
    for schluessel, wert in angaben.items():
        print(schluessel, "=", wert)

profil(name="Ada", alter=36)
`,
    },
    {
      id: 'lambda',
      titel: 'lambda: kleine Funktionen',
      erklaerung: '`lambda` erzeugt eine kurze Funktion ohne Namen mit genau einem Ausdruck. Praktisch als `key` beim Sortieren.',
      stichworte: ['lambda', 'anonym', 'key', 'sorted', 'map', 'filter'],
      syntax: String.raw`
lambda x: ausdruck
sorted(liste, key=lambda x: x[1])
`,
      beispiel: String.raw`
leute = [("Ada", 36), ("Bo", 19), ("Cem", 27)]

print(sorted(leute, key=lambda person: person[1]))
print(max(leute, key=lambda person: person[1]))

verdoppeln = lambda x: x * 2
print(verdoppeln(21))
`,
    },
    {
      id: 'rekursion',
      titel: 'Rekursion',
      erklaerung: 'Eine rekursive Funktion ruft sich selbst auf. Sie braucht immer einen Fall, in dem sie aufhört.',
      stichworte: ['rekursion', 'selbstaufruf', 'fakultät', 'abbruchbedingung', 'recursionerror'],
      syntax: String.raw`
def f(n):
    if n == 0:          # Abbruch
        return 1
    return n * f(n - 1)
`,
      beispiel: String.raw`
def fakultaet(n):
    if n <= 1:
        return 1
    return n * fakultaet(n - 1)

for i in range(1, 7):
    print(i, fakultaet(i))
`,
      fehler: 'Fehlt der Abbruchfall, endet es mit einem `RecursionError`.',
    },
    {
      art: 'frage',
      id: 'frage-standardwert',
      titel: 'Standardwerte',
      code: String.raw`
def f(a, b=2, c=3):
    return a + b * c

print(f(1))
print(f(1, c=10))
`,
      antwort: '7\n21',
      erklaerung: '`f(1)` rechnet 1 + 2·3. Beim zweiten Aufruf ist nur `c` ersetzt: 1 + 2·10.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-maximum',
      titel: 'Größte Zahl',
      erklaerung: 'Schreibe eine Funktion `groesste(a, b, c)`, die die größte der drei Zahlen mit `return` zurückgibt, **ohne** `max()` zu benutzen. Lies danach drei Zahlen ein und gib das Ergebnis aus.'.replaceAll('**', ''),
      tipps: ['Merke dir zuerst `a` als bisher größten Wert.', 'Vergleiche nacheinander mit `b` und `c` und ersetze den gemerkten Wert, wenn er kleiner ist.'],
      loesung: String.raw`
def groesste(a, b, c):
    ergebnis = a
    if b > ergebnis:
        ergebnis = b
    if c > ergebnis:
        ergebnis = c
    return ergebnis

x = int(input("a: "))
y = int(input("b: "))
z = int(input("c: "))
print(groesste(x, y, z))
`,
      pruefung: {
        code: [
          ['def\\s+groesste\\s*\\(', 'Deine Funktion heißt groesste.'],
          ['\\breturn\\b', 'Die Funktion gibt das Ergebnis mit return zurück.'],
          ['^(?![\\s\\S]*\\bmax\\s*\\()', 'Löse es ohne max().'],
        ].slice(0, 2),
        faelle: [
          { eingaben: ['3', '9', '4'], erwartet: [['\\b9\\b', 'Die größte Zahl ist 9.']] },
          { eingaben: ['12', '5', '7'], erwartet: [['\\b12\\b', 'Die größte Zahl ist 12.']] },
          { eingaben: ['-8', '-3', '-1'], erwartet: [['-1\\b', 'Bei negativen Zahlen ist -1 die größte.']] },
        ],
      },
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-primzahl',
      titel: 'Primzahl-Test',
      erklaerung: 'Schreibe eine Funktion `ist_prim(n)`, die `True` zurückgibt, wenn n eine Primzahl ist, sonst `False`. Lies eine Zahl ein und gib „Primzahl“ oder „zusammengesetzt“ aus. Zahlen unter 2 sind keine Primzahlen.',
      tipps: ['Gib bei `n < 2` sofort `False` zurück.', 'Prüfe alle Teiler mit `for t in range(2, n):`. Findest du einen (`n % t == 0`), `return False`.'],
      loesung: String.raw`
def ist_prim(n):
    if n < 2:
        return False
    for t in range(2, n):
        if n % t == 0:
            return False
    return True

zahl = int(input("Zahl: "))
if ist_prim(zahl):
    print("Primzahl")
else:
    print("zusammengesetzt")
`,
      pruefung: {
        code: [['def\\s+ist_prim\\s*\\(', 'Deine Funktion heißt ist_prim.'], ['\\breturn\\b', 'Die Funktion benutzt return.']],
        faelle: [
          { eingaben: ['13'], erwartet: [['primzahl', '13 ist eine Primzahl.']], verboten: [['zusammengesetzt', '13 ist nicht zusammengesetzt.']] },
          { eingaben: ['15'], erwartet: [['zusammengesetzt', '15 ist zusammengesetzt.']] },
          { eingaben: ['2'], erwartet: [['primzahl', '2 ist eine Primzahl.']] },
          { eingaben: ['1'], verboten: [['primzahl', '1 ist keine Primzahl.']] },
        ],
      },
    },
  ],
};
