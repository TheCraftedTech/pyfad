export default {
  id: 'klassen',
  abschnitt: 'Fortgeschritten',
  titel: 'Klassen & Objekte',
  beschreibung: 'Eigene Datentypen bauen, die Werte und Funktionen zusammenfassen.',
  seo: {
    titel: 'Python Klassen und Objekte: class, self, init – Pyfad',
    beschreibung:
      'Objektorientierung in Python: class, __init__, self, Attribute, Methoden, __str__, Vererbung, super() und dataclass. Mit Beispielen und Aufgaben.',
  },
  eintraege: [
    {
      id: 'class',
      titel: 'Klasse und Objekt',
      erklaerung:
        'Eine Klasse ist ein Bauplan, ein Objekt ein danach gebautes Exemplar. Mit `class` legst du die Klasse an, mit dem Klassennamen und Klammern erzeugst du Objekte.',
      stichworte: ['class', 'klasse', 'objekt', 'instanz', 'oop', 'objektorientiert', 'bauplan'],
      syntax: String.raw`
class Name:
    pass

objekt = Name()
`,
      beispiel: String.raw`
class Hund:
    pass

rex = Hund()
bella = Hund()
rex.name = "Rex"
bella.name = "Bella"

print(rex.name, bella.name)
print(type(rex).__name__, rex is bella)
`,
      hinweis: 'Klassennamen beginnen üblicherweise mit einem Großbuchstaben.',
    },
    {
      id: 'init',
      titel: '__init__ und self',
      erklaerung:
        '`__init__` läuft automatisch, wenn ein Objekt entsteht, und richtet seine Attribute ein. `self` steht für genau dieses Objekt.',
      stichworte: ['init', '__init__', 'self', 'konstruktor', 'attribut', 'eigenschaft'],
      syntax: String.raw`
class Name:
    def __init__(self, wert):
        self.wert = wert
`,
      beispiel: String.raw`
class Hund:
    def __init__(self, name, alter):
        self.name = name
        self.alter = alter

rex = Hund("Rex", 4)
bella = Hund("Bella", 2)

for hund in [rex, bella]:
    print(f"{hund.name} ist {hund.alter}")
`,
      schritte: [
        ['def __init__(self, name, alter):', '`self` bekommt Python automatisch, `name` und `alter` übergibst du.'],
        ['self.name = name', 'Der Wert wird am Objekt gespeichert.'],
        ['Hund("Rex", 4)', 'Erzeugt das Objekt und ruft `__init__` auf.'],
      ],
      fehler: 'Vergisst du `self` in der Parameterliste, kommt ein `TypeError` über ein Argument zu viel.',
    },
    {
      id: 'methoden',
      titel: 'Methoden',
      erklaerung: 'Methoden sind Funktionen innerhalb einer Klasse. Ihr erster Parameter ist `self`, so greifen sie auf das Objekt zu.',
      stichworte: ['methode', 'self', 'funktion in klasse', 'verhalten'],
      syntax: String.raw`
class Name:
    def methode(self):
        return self.wert

objekt.methode()
`,
      beispiel: String.raw`
class Zaehler:
    def __init__(self):
        self.stand = 0

    def klick(self):
        self.stand += 1

    def anzeigen(self):
        print("Stand:", self.stand)

z = Zaehler()
z.klick()
z.klick()
z.anzeigen()
`,
    },
    {
      id: 'str',
      titel: '__str__: lesbar ausgeben',
      erklaerung: 'Ohne eigene Methode zeigt `print(objekt)` nur eine technische Adresse. `__str__` legt fest, welcher Text erscheint.',
      stichworte: ['__str__', '__repr__', 'print objekt', 'darstellung', 'text'],
      syntax: String.raw`
def __str__(self):
    return f"..."
`,
      beispiel: String.raw`
class Buch:
    def __init__(self, titel, seiten):
        self.titel = titel
        self.seiten = seiten

    def __str__(self):
        return f"{self.titel} ({self.seiten} Seiten)"

    def __len__(self):
        return self.seiten

b = Buch("Momo", 304)
print(b)
print(len(b))
`,
    },
    {
      art: 'frage',
      id: 'frage-klasse',
      titel: 'Zwei Objekte',
      code: String.raw`
class K:
    def __init__(self):
        self.n = 1

    def plus(self, x=1):
        self.n += x

a = K()
b = K()
a.plus()
a.plus(5)
print(a.n, b.n)
`,
      antwort: '7 1',
      erklaerung: 'Jedes Objekt hat sein eigenes `n`. Nur `a` wird verändert: 1 + 1 + 5.',
    },
    {
      id: 'klassenattribute',
      titel: 'Klassenattribute',
      erklaerung: 'Ein Attribut direkt in der Klasse teilen sich alle Objekte. Attribute mit `self.` gehören zum einzelnen Objekt.',
      stichworte: ['klassenattribut', 'statisch', 'gemeinsam', 'instanzattribut'],
      syntax: String.raw`
class Name:
    gemeinsam = 0

    def __init__(self):
        Name.gemeinsam += 1
`,
      beispiel: String.raw`
class Spieler:
    anzahl = 0

    def __init__(self, name):
        self.name = name
        Spieler.anzahl += 1

Spieler("Ada")
Spieler("Bo")
print(Spieler.anzahl)
`,
      fehler: 'Eine Liste als Klassenattribut teilen sich alle Objekte. Lege Listen in `__init__` an.',
    },
    {
      id: 'vererbung',
      titel: 'Vererbung und super()',
      erklaerung:
        'Eine Klasse kann von einer anderen erben: Sie übernimmt deren Attribute und Methoden und kann sie ergänzen oder ersetzen. `super()` ruft die Elternklasse auf.',
      stichworte: ['vererbung', 'super', 'elternklasse', 'kindklasse', 'überschreiben', 'inheritance'],
      syntax: String.raw`
class Kind(Eltern):
    def __init__(self, a, b):
        super().__init__(a)
        self.b = b
`,
      beispiel: String.raw`
class Tier:
    def __init__(self, name):
        self.name = name

    def laut(self):
        return "..."

    def vorstellen(self):
        print(f"{self.name} macht {self.laut()}")

class Katze(Tier):
    def laut(self):
        return "Miau"

class Hund(Tier):
    def __init__(self, name, trick):
        super().__init__(name)
        self.trick = trick

    def laut(self):
        return "Wuff"

for tier in [Katze("Mia"), Hund("Rex", "Sitz")]:
    tier.vorstellen()
`,
    },
    {
      id: 'dataclass',
      titel: 'dataclass: weniger Schreibarbeit',
      erklaerung: '`@dataclass` erzeugt `__init__`, eine lesbare Ausgabe und den Vergleich automatisch aus den Feldern.',
      stichworte: ['dataclass', 'decorator', 'datenklasse', 'felder'],
      syntax: String.raw`
@dataclass
class Name:
    feld: str
    zahl: int = 0
`,
      beispiel: String.raw`
from dataclasses import dataclass

@dataclass
class Punkt:
    x: int
    y: int = 0

a = Punkt(2, 3)
print(a)
print(a == Punkt(2, 3))
print(Punkt(5))
`,
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-konto',
      titel: 'Bankkonto',
      erklaerung: 'Schreibe eine Klasse `Konto`.',
      punkte: [
        '`Konto(inhaber)` startet mit dem Stand 0.',
        '`einzahlen(betrag)` erhöht den Stand.',
        '`abheben(betrag)` verringert ihn nur, wenn genug Geld da ist, sonst erscheint „Nicht genug Geld“.',
        'Lege danach ein Konto an, zahle 100 ein, hebe 30 und dann 200 ab und gib den Stand mit `print(konto.stand)` aus.',
      ],
      tipps: ['In `__init__`: `self.inhaber = inhaber` und `self.stand = 0`.', 'In `abheben`: `if betrag > self.stand:` die Meldung, `else:` abziehen.'],
      loesung: String.raw`
class Konto:
    def __init__(self, inhaber):
        self.inhaber = inhaber
        self.stand = 0

    def einzahlen(self, betrag):
        self.stand += betrag

    def abheben(self, betrag):
        if betrag > self.stand:
            print("Nicht genug Geld")
        else:
            self.stand -= betrag

konto = Konto("Ada")
konto.einzahlen(100)
konto.abheben(30)
konto.abheben(200)
print(konto.stand)
`,
      pruefung: {
        code: [
          ['class\\s+Konto\\b', 'Deine Klasse heißt Konto.'],
          ['def\\s+einzahlen', 'Es gibt die Methode einzahlen.'],
          ['def\\s+abheben', 'Es gibt die Methode abheben.'],
        ],
        faelle: [{ erwartet: [['nicht genug geld', 'Beim Abheben von 200 soll »Nicht genug Geld« erscheinen.'], ['\\b70\\b', 'Der Stand am Ende ist 70.']] }],
      },
    },
  ],
};
