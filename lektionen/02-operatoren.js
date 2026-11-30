export default {
  id: 'operatoren',
  titel: 'Operatoren',
  beschreibung: 'Rechnen, vergleichen, verknüpfen – und in welcher Reihenfolge Python das tut.',
  seo: {
    titel: 'Python Operatoren erklärt: //, %, and, or, in – Pyfad',
    beschreibung:
      'Alle wichtigen Python-Operatoren: Rechnen mit //, % und **, Zuweisung, Vergleiche, and, or, not, in, is und die Rangfolge. Mit Beispielen zum Ausführen.',
  },
  eintraege: [
    {
      id: 'arithmetik',
      titel: 'Rechenoperatoren',
      erklaerung:
        'Neben den Grundrechenarten gibt es die Ganzzahldivision `//`, den Rest `%` und die Potenz `**`.\n\n`/` liefert immer eine Kommazahl.',
      stichworte: ['rechnen', 'plus', 'minus', 'mal', 'geteilt', 'modulo', 'rest', 'potenz', 'division'],
      syntax: String.raw`
a + b    # Addition
a - b    # Subtraktion
a * b    # Multiplikation
a / b    # Division
a // b   # Ganzzahldivision
a % b    # Rest
a ** b   # Potenz
`,
      beispiel: String.raw`
a = 17
b = 5

print(a + b, a - b, a * b)
print(a / b)
print(a // b, a % b)
print(2 ** 10)

minuten = 135
print(f"{minuten // 60} h {minuten % 60} min")

# + und * funktionieren auch mit Text
print("Py" + "thon")
print("-" * 20)
`,
    },
    {
      id: 'zuweisung',
      titel: 'Zuweisungsoperatoren',
      erklaerung:
        'Kurzschreibweisen wie `+=` rechnen mit dem bisherigen Wert und speichern das Ergebnis wieder in derselben Variable.\n\nEin `++` wie in anderen Sprachen gibt es nicht.',
      stichworte: ['plusgleich', 'erhöhen', 'hochzählen', '+=', '-=', '*='],
      syntax: String.raw`
x += 1     # x = x + 1
x -= 1
x *= 2
x /= 2
x //= 2
x %= 3
x **= 2
`,
      beispiel: String.raw`
punkte = 10
punkte += 5
print(punkte)
punkte -= 3
print(punkte)
punkte *= 2
print(punkte)
punkte //= 5
print(punkte)
`,
    },
    {
      id: 'vergleiche',
      titel: 'Vergleichsoperatoren',
      erklaerung:
        'Vergleiche liefern `True` oder `False`. `==` prüft auf Gleichheit, ein einzelnes `=` weist zu.\n\nVergleiche lassen sich verketten: `0 < x < 10`.',
      stichworte: ['vergleichen', 'gleich', 'ungleich', 'größer', 'kleiner', '==', '!='],
      syntax: String.raw`
a == b   # gleich
a != b   # ungleich
a < b    # kleiner
a > b    # größer
a <= b   # kleiner oder gleich
a >= b   # größer oder gleich
`,
      beispiel: String.raw`
x = 7

print(x == 7, x != 7)
print(x > 10, x <= 7)
print(0 < x < 10)

print("Apfel" == "apfel")
print("Apfel" < "Birne")
`,
    },
    {
      id: 'logik',
      titel: 'and, or, not',
      erklaerung:
        '`and` ist wahr, wenn beide Seiten wahr sind, `or`, wenn mindestens eine wahr ist, `not` dreht den Wert um.\n\nPython wertet nur so weit aus wie nötig. `and` und `or` liefern dabei einen der beiden Werte zurück.',
      stichworte: ['logisch', 'und', 'oder', 'nicht', 'boolesch', 'kurzschluss'],
      syntax: String.raw`
a and b
a or b
not a
`,
      beispiel: String.raw`
alter = 20
hat_ticket = False

print(alter >= 18 and hat_ticket)
print(alter >= 18 or hat_ticket)
print(not hat_ticket)

name = ""
print(name or "Gast")
`,
    },
    {
      id: 'in-is',
      titel: 'in und is',
      erklaerung:
        '`in` prüft, ob ein Wert enthalten ist, etwa in einem String oder einer Liste.\n\n`is` prüft, ob zwei Namen dasselbe Objekt meinen. Für Wertvergleiche nimmst du `==`; `is` brauchst du vor allem bei `None`.',
      stichworte: ['enthalten', 'mitgliedschaft', 'identität', 'not in', 'is not'],
      syntax: String.raw`
wert in sammlung
wert not in sammlung
a is None
a is not None
`,
      beispiel: String.raw`
farben = ["rot", "grün", "blau"]
print("rot" in farben)
print("gelb" not in farben)
print("th" in "Python")

a = [1, 2]
b = [1, 2]
c = a
print(a == b, a is b)
print(a is c)
`,
    },
    {
      id: 'rangfolge',
      titel: 'Rangfolge',
      erklaerung:
        'Python rechnet nicht stur von links nach rechts. Zuerst kommt `**`, dann das Vorzeichen, dann `* / // %`, dann `+ -`, danach die Vergleiche und zuletzt `not`, `and`, `or`.\n\nKlammern machen die Absicht eindeutig.',
      stichworte: ['reihenfolge', 'priorität', 'klammern', 'punkt vor strich'],
      syntax: String.raw`
(a + b) * c
`,
      beispiel: String.raw`
print(2 + 3 * 4)
print((2 + 3) * 4)
print(-2 ** 2)
print((-2) ** 2)
print(2 ** 3 ** 2)
print(True or False and False)
`,
    },
  ],
};
