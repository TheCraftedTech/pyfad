export default {
  id: 'listen-wahrheitswerte',
  titel: 'Listen & Wahrheitswerte',
  beschreibung: 'Pausen mit dem Modul time und boolean-Variablen. Der Teil zu Listen folgt noch.',
  seo: {
    titel: 'Python boolean und time.sleep() mit Beispielen – Pyfad',
    beschreibung:
      'Wahrheitswerte in Python: True, False, not und Kurzschreibweisen in Bedingungen, dazu time.sleep() für Pausen. Mit Beispielen und einer Aufgabe.',
  },
  eintraege: [
    {
      // Sobald der Inhalt steht: »art« löschen und »syntax« und »beispiel« ergänzen.
      art: 'folgt',
      id: 'listen',
      titel: 'Listen',
      erklaerung:
        'Dieser Abschnitt wird noch ausgearbeitet. Vorgesehen sind: Listen erstellen, auf einzelne Elemente zugreifen, Elemente mit `append()` anhängen und die Länge mit `len()` bestimmen.',
      stichworte: ['liste', 'append', 'len', 'index'],
    },
    {
      id: 'time-sleep',
      titel: 'Modul time: sleep()',
      erklaerung:
        'Das Modul `time` stellt Funktionen rund um die Zeit bereit. `sleep()` fügt eine Pause in den Programmablauf ein. Die Zahl in der Klammer ist die Dauer in Sekunden.',
      stichworte: ['time', 'sleep', 'pause', 'warten', 'sekunden', 'modul', 'import'],
      syntax: String.raw`
import time

time.sleep(1)   # eine Sekunde Pause
`,
      beispiel: String.raw`
import time

print("Start")
time.sleep(2)
print("Zwei Sekunden später")
time.sleep(0.5)
print("Und noch eine halbe Sekunde")
`,
    },
    {
      id: 'boolean',
      titel: 'boolean-Variablen',
      erklaerung:
        'Eine boolean-Variable kennt nur zwei Werte: `True` (wahr) oder `False` (falsch). Mit `not` erhältst du den jeweils anderen Wert.',
      hinweis: 'Der erste Buchstabe ist groß, der Rest klein: `True` und `False`, nicht `true` oder `FALSE`.',
      stichworte: ['boolean', 'bool', 'true', 'false', 'not', 'wahr', 'falsch', 'wahrheitswert'],
      syntax: String.raw`
kugel = True
print(not kugel)
`,
      beispiel: String.raw`
kugel = True
print(kugel)
print(not kugel)

# not ändert die Variable erst durch eine Zuweisung
kugel = not kugel
print(kugel)
`,
    },
    {
      id: 'boolean-bedingungen',
      titel: 'boolean in Bedingungen',
      erklaerung:
        'In Bedingungen prüfst du mit `==` oder `!=`, ob eine boolean-Variable `True` oder `False` ist. Meist geht es kürzer, weil die Variable selbst schon wahr oder falsch ist.',
      tabelle: {
        kopf: ['Ausführlich', 'Kurz'],
        zeilen: [
          ['`while kugel == True:`', '`while kugel:`'],
          ['`while kugel == False:`', '`while not kugel:`'],
          ['`if kugel != True:`', '`if not kugel:`'],
        ],
      },
      stichworte: ['boolean', 'bedingung', 'while not', 'kurzschreibweise', 'true', 'false'],
      syntax: String.raw`
while kugel:
    Anweisungen

if not kugel:
    Anweisungen
`,
      beispiel: String.raw`
kugel = True
Runde = 0

while kugel:
    Runde = Runde + 1
    print("Runde", Runde)
    if Runde == 3:
        kugel = False

if not kugel:
    print("Das Spiel ist vorbei.")
`,
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-zeit-schaetzen',
      titel: 'Zeit schätzen',
      erklaerung: 'Programmiere ein Spiel, bei dem man eine Zeitspanne schätzt.',
      punkte: [
        'Der Computer legt zufällig eine Dauer zwischen 1 und 10 Sekunden fest.',
        'Er zeigt „Start“ und nach Ablauf dieser Zeit „Stop“.',
        'Der Spieler schätzt, wie lang die Zeit war. Erst danach zeigt das Programm das Ergebnis.',
        'Dann fragt es, ob eine weitere Runde gespielt werden soll. Das Spiel läuft, bis der Spieler „n“ eingibt.',
        'Steuere die Fortsetzung mit einer boolean-Variable.',
      ],
    },
  ],
};
