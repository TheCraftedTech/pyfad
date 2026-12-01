export default {
  id: 'listen-wahrheitswerte',
  abschnitt: 'Grundlagen',
  titel: 'Listen & boolean-Variablen',
  beschreibung: 'Viele Werte in einer Liste sammeln, Pausen mit time und Programme mit Wahrheitswerten steuern.',
  seo: {
    titel: 'Python Listen, boolean und time.sleep() erklärt – Pyfad',
    beschreibung:
      'Python-Listen anlegen, ändern und durchlaufen, dazu Wahrheitswerte mit True, False und not sowie time.sleep(). Mit Beispielen, Aufgaben und Quiz.',
  },
  eintraege: [
    {
      id: 'listen',
      titel: 'Listen anlegen und zugreifen',
      erklaerung:
        'Eine Liste speichert mehrere Werte in einer Variable. Sie steht in eckigen Klammern, die Werte trennst du mit Kommas.\n\nJedes Element hat eine Nummer, den Index. Gezählt wird ab 0. Negative Zahlen zählen von hinten: `-1` ist das letzte Element. `len()` verrät die Länge.',
      stichworte: ['liste', 'list', 'index', 'len', 'länge', 'element', 'array', 'eckige klammern'],
      syntax: String.raw`
liste = [wert1, wert2, wert3]

liste[0]      # erstes Element
liste[-1]     # letztes Element
len(liste)    # Anzahl
`,
      beispiel: String.raw`
tiere = ["Fuchs", "Dachs", "Eule"]

print(tiere)
print(tiere[0])
print(tiere[-1])
print("Anzahl:", len(tiere))
`,
      schritte: [
        ['tiere = ["Fuchs", "Dachs", "Eule"]', 'Drei Texte kommen in eine Liste: Index 0, 1 und 2.'],
        ['tiere[0]', 'Das erste Element hat den Index 0.'],
        ['tiere[-1]', 'Von hinten gezählt: das letzte Element.'],
      ],
      fehler: '`tiere[3]` gibt einen `IndexError`, weil es bei drei Elementen nur die Indizes 0 bis 2 gibt.',
      probier: 'Gib das zweite Element aus.',
    },
    {
      id: 'listen-aendern',
      titel: 'Listen ändern: append() und mehr',
      erklaerung:
        'Listen kannst du verändern. `append()` hängt hinten ein Element an. Über den Index ersetzt du ein Element, `remove()` löscht einen Wert.',
      stichworte: ['append', 'anhängen', 'hinzufügen', 'remove', 'löschen', 'ändern', 'liste', 'leere liste'],
      syntax: String.raw`
liste = []              # leere Liste
liste.append(wert)      # anhängen
liste[0] = neuer_wert   # ersetzen
liste.remove(wert)      # ersten passenden Wert löschen
`,
      beispiel: String.raw`
einkauf = []
einkauf.append("Milch")
einkauf.append("Brot")
einkauf.append("Eier")
print(einkauf)

einkauf[0] = "Hafermilch"
einkauf.remove("Brot")
print(einkauf)
print("Milch" in einkauf, "Eier" in einkauf)
`,
      fehler: '`liste = liste.append(x)` zerstört die Liste: `append()` gibt nichts zurück. Schreibe nur `liste.append(x)`.',
    },
    {
      id: 'listen-durchlaufen',
      titel: 'Listen mit for durchlaufen',
      erklaerung: 'Mit `for` gehst du die Elemente einer Liste der Reihe nach durch. `enumerate()` liefert zusätzlich die Nummer.',
      stichworte: ['for', 'liste', 'durchlaufen', 'enumerate', 'schleife', 'summe', 'alle elemente'],
      syntax: String.raw`
for element in liste:
    Anweisungen

for nummer, element in enumerate(liste, start=1):
    Anweisungen
`,
      beispiel: String.raw`
punkte = [12, 7, 15]
summe = 0

for wert in punkte:
    summe += wert
print("Summe:", summe)

for nummer, wert in enumerate(punkte, start=1):
    print(f"Runde {nummer}: {wert} Punkte")
`,
      probier: 'Zähle mit einer Schleife, wie viele Werte größer als 10 sind.',
    },
    {
      art: 'frage',
      id: 'frage-listen',
      titel: 'Liste verändern',
      code: String.raw`
zahlen = [4, 8, 15]
zahlen.append(16)
zahlen[1] = 0
print(zahlen[1] + zahlen[-1], len(zahlen))
`,
      antwort: '16 4',
      erklaerung: 'Nach den Änderungen ist die Liste `[4, 0, 15, 16]`. Index 1 ist 0, das letzte Element 16, und es sind vier Elemente.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-einkaufsliste',
      titel: 'Einkaufsliste',
      erklaerung: 'Baue eine Einkaufsliste, die man füllen kann.',
      punkte: [
        'Das Programm fragt immer wieder nach einem Artikel und hängt ihn an eine Liste an.',
        'Eine leere Eingabe beendet das Sammeln.',
        'Danach gibt es jeden Artikel in einer eigenen Zeile aus und am Ende die Anzahl.',
      ],
      tipps: ['Starte mit `liste = []` und `while True:`', 'Bei `artikel == ""` beendest du die Schleife mit `break`, sonst `liste.append(artikel)`.'],
      loesung: String.raw`
liste = []

while True:
    artikel = input("Artikel (leer = fertig): ")
    if artikel == "":
        break
    liste.append(artikel)

for artikel in liste:
    print("-", artikel)
print("Anzahl:", len(liste))
`,
      pruefung: {
        code: [
          ['\\.append\\s*\\(', 'Du hängst die Artikel mit append() an.'],
          ['\\bfor\\b', 'Du gibst die Liste mit einer for-Schleife aus.'],
        ],
        faelle: [
          {
            eingaben: ['Milch', 'Brot', 'Kakao', ''],
            erwartet: [['Milch\\s*\\n[^\\n]*Brot\\s*\\n[^\\n]*Kakao', 'Jeder Artikel soll in einer eigenen Zeile erscheinen.'], ['\\b3\\b', 'Am Ende soll die Anzahl 3 erscheinen.']],
          },
          { eingaben: [''], erwartet: [['\\b0\\b', 'Ohne Artikel ist die Anzahl 0.']] },
        ],
      },
    },
    {
      id: 'time-sleep',
      titel: 'Modul time: sleep()',
      erklaerung:
        'Das Modul `time` stellt Funktionen rund um die Zeit bereit. `sleep()` fügt eine Pause in den Programmablauf ein. Die Zahl in der Klammer ist die Dauer in Sekunden.',
      stichworte: ['time', 'sleep', 'pause', 'warten', 'sekunden', 'modul', 'import', 'verzögerung'],
      syntax: String.raw`
import time

time.sleep(1)   # Programm pausiert für eine Sekunde
`,
      beispiel: String.raw`
import time

print("Start")
time.sleep(2)
print("Zwei Sekunden später")

for zahl in range(3, 0, -1):
    print(zahl)
    time.sleep(0.7)
print("Los!")
`,
    },
    {
      id: 'boolean',
      titel: 'boolean-Variablen',
      erklaerung:
        'boolean-Variablen haben nur zwei mögliche Werte: `True` (wahr) oder `False` (falsch). Mit `not` erzeugst du den jeweils anderen Wert.',
      hinweis: 'Achte auf die Schreibweise: Der erste Buchstabe ist groß, der Rest klein.',
      stichworte: ['boolean', 'bool', 'true', 'false', 'not', 'wahr', 'falsch', 'wahrheitswert', 'schalter'],
      syntax: String.raw`
kugel = True
print(kugel)
print(not kugel)
`,
      beispiel: String.raw`
kugel = True
print(kugel)
print(not kugel)

# not ändert die Variable erst durch eine Zuweisung
kugel = not kugel
print(kugel)

# Vergleiche ergeben ebenfalls True oder False
volljaehrig = 17 >= 18
print(volljaehrig)
`,
    },
    {
      id: 'boolean-bedingungen',
      titel: 'boolean in Bedingungen',
      erklaerung:
        'Bei Bedingungen mit boolean-Variablen prüft `== True`, ob sie wahr ist. Meist geht es kürzer, weil die Variable selbst schon wahr oder falsch ist.',
      tabelle: {
        kopf: ['Ausführlich', 'Ist dasselbe wie'],
        zeilen: [
          ['`while kugel == True:`', '`while kugel:`'],
          ['`while kugel == False:`', '`while not kugel:`'],
          ['`if kugel != True:`', '`if not kugel:`'],
        ],
      },
      stichworte: ['boolean', 'bedingung', 'while not', 'kurzschreibweise', 'true', 'false', 'flag'],
      syntax: String.raw`
while kugel:
    Anweisungen

if not kugel:
    Anweisungen
`,
      beispiel: String.raw`
weiter = True
Runde = 0

while weiter:
    Runde = Runde + 1
    print("Runde", Runde)
    antwort = input("Noch eine? (j/n) ")
    if antwort == "n":
        weiter = False

print("Das Spiel ist vorbei.")
`,
      eingabe: 'j\nn',
    },
    {
      art: 'frage',
      id: 'frage-boolean',
      titel: 'Umschalten',
      code: String.raw`
an = False
for i in range(3):
    an = not an
print(an)
`,
      antwort: 'True',
      erklaerung: 'Dreimal umschalten: aus `False` wird `True`, dann `False`, dann wieder `True`.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-zeit-schaetzen',
      titel: 'Zeit schätzen',
      erklaerung: 'Programmiere ein Spiel, bei dem man eine Zeitspanne schätzt.',
      punkte: [
        'Der Computer legt zufällig einen Zeitraum zwischen 1 und 10 Sekunden fest.',
        'Er zeigt „Start“ an und nach Ablauf der Sekunden „Stop“.',
        'Der Spieler muss schätzen, wie lang der Zeitraum war. Erst danach zeigt das Programm das Ergebnis.',
        'Dann fragt es, ob eine weitere Runde gespielt werden soll. Das Spiel läuft, bis der Spieler „n“ eingibt.',
        'Steuere die Fortsetzung mit einer boolean-Variable.',
      ],
      tipps: [
        'Gerüst: `weiter = True`, dann `while weiter:`. In der Schleife `dauer = random.randint(1, 10)`.',
        'Zeige „Start“, rufe `time.sleep(dauer)` auf, zeige „Stop“ und lies dann die Schätzung ein.',
        'Am Ende der Runde: `if input("Noch eine Runde? (j/n) ") == "n":` setzt `weiter = False`.',
      ],
      loesung: String.raw`
import random
import time

weiter = True

while weiter:
    dauer = random.randint(1, 10)
    print("Start")
    time.sleep(dauer)
    print("Stop")

    tipp = int(input("Wie viele Sekunden waren das? "))
    if tipp == dauer:
        print("Genau richtig!")
    else:
        print(f"Daneben, es waren {dauer} Sekunden.")

    if input("Noch eine Runde? (j/n) ") == "n":
        weiter = False
`,
      pruefung: {
        code: [
          ['randint\\s*\\(\\s*1\\s*,\\s*10\\s*\\)', 'Du wählst die Dauer mit random.randint(1, 10).'],
          ['sleep\\s*\\(', 'Du wartest mit time.sleep().'],
          ['=\\s*(True|False)\\b', 'Du steuerst das Spiel mit einer boolean-Variable.'],
        ],
        faelle: [
          { name: 'Eine Runde', zufall: [4], eingaben: ['4', 'n'], erwartet: [['start', 'Zu Beginn soll »Start« erscheinen.'], ['stop', 'Nach der Pause soll »Stop« erscheinen.']], pausen: 4 },
          { name: 'Zwei Runden', zufall: [3], eingaben: ['5', 'j', '3', 'n'], erwartet: [['start[\\s\\S]*stop[\\s\\S]*start[\\s\\S]*stop', 'Nach »j« soll eine zweite Runde beginnen.']], pausen: 6 },
        ],
      },
    },
  ],
};
