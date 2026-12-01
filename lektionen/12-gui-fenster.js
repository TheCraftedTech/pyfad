export default {
  id: 'gui-fenster',
  abschnitt: 'Fenster-Programme',
  titel: 'Erste Fenster mit tkinter',
  beschreibung: 'Programme mit Oberfläche: Fenster, Texte, Knöpfe, Eingabefelder und Meldungen.',
  seo: {
    titel: 'Python tkinter für Anfänger: Fenster und Button – Pyfad',
    beschreibung:
      'GUI mit Python und tkinter: Fenster erstellen, Label, Button, Entry, config, StringVar und messagebox. Mit Beispielen direkt im Browser und Aufgaben.',
  },
  eintraege: [
    {
      id: 'fenster',
      titel: 'Das erste Fenster',
      erklaerung:
        'Eine GUI ist eine grafische Oberfläche. Python bringt dafür `tkinter` mit. `Tk()` erzeugt das Fenster, `mainloop()` hält es offen und wartet auf Klicks.\n\nAuf dieser Seite läuft ein vereinfachter Nachbau von tkinter. Auf deinem Rechner läuft derselbe Code mit dem echten.',
      hinweis: '`mainloop()` steht immer am Ende. Erst wenn das Fenster geschlossen wird, geht es darunter weiter.',
      stichworte: ['tkinter', 'tk', 'fenster', 'gui', 'mainloop', 'title', 'geometry', 'oberfläche', 'window'],
      syntax: String.raw`
import tkinter as tk

fenster = tk.Tk()
fenster.title("Titel")
fenster.geometry("300x200")
fenster.mainloop()
`,
      beispiel: String.raw`
import tkinter as tk

fenster = tk.Tk()
fenster.title("Mein erstes Fenster")
fenster.geometry("320x140")

tk.Label(fenster, text="Hallo, GUI!").pack(pady=40)

fenster.mainloop()
print("Fenster geschlossen")
`,
      schritte: [
        ['fenster = tk.Tk()', 'Erzeugt das Hauptfenster.'],
        ['fenster.geometry("320x140")', 'Breite × Höhe in Pixeln.'],
        ['fenster.mainloop()', 'Die Ereignisschleife: Das Programm wartet auf Klicks.'],
      ],
    },
    {
      id: 'label',
      titel: 'Label: Text anzeigen',
      erklaerung: 'Ein `Label` zeigt Text. Der erste Wert sagt, in welchem Fenster es liegt. Sichtbar wird es erst durch `pack()` oder `grid()`.',
      stichworte: ['label', 'text', 'pack', 'font', 'schrift', 'farbe', 'bg', 'fg', 'beschriftung'],
      syntax: String.raw`
label = tk.Label(fenster, text="...", font=("Arial", 16), fg="blue", bg="white")
label.pack()
`,
      beispiel: String.raw`
import tkinter as tk

fenster = tk.Tk()

tk.Label(fenster, text="Überschrift", font=("Arial", 20, "bold")).pack(pady=8)
tk.Label(fenster, text="rot auf gelb", fg="red", bg="yellow").pack()
tk.Label(fenster, text="Zwei\nZeilen").pack(pady=8)

fenster.mainloop()
`,
      fehler: 'Ohne `pack()`, `grid()` oder `place()` bleibt ein Element unsichtbar.',
    },
    {
      id: 'button',
      titel: 'Button: auf Klicks reagieren',
      erklaerung:
        'Ein `Button` führt beim Klick die Funktion aus, die du bei `command` angibst. Übergib die Funktion ohne Klammern, sonst läuft sie sofort.',
      stichworte: ['button', 'command', 'knopf', 'klick', 'ereignis', 'schaltfläche'],
      syntax: String.raw`
def beim_klick():
    ...

tk.Button(fenster, text="Los", command=beim_klick).pack()
`,
      beispiel: String.raw`
import tkinter as tk

def hallo():
    print("Hallo wurde geklickt")

def tschuess():
    fenster.destroy()

fenster = tk.Tk()
tk.Button(fenster, text="Hallo", command=hallo).pack(padx=40, pady=8)
tk.Button(fenster, text="Beenden", command=tschuess).pack(pady=8)
fenster.mainloop()
print("Ende")
`,
      fehler: '`command=hallo()` ruft die Funktion beim Erstellen auf. Richtig ist `command=hallo`.',
    },
    {
      id: 'config',
      titel: 'Elemente ändern: config()',
      erklaerung: 'Mit `config()` änderst du später Eigenschaften, zum Beispiel den Text eines Labels.',
      stichworte: ['config', 'configure', 'ändern', 'aktualisieren', 'text', 'zähler', 'state', 'disabled'],
      syntax: String.raw`
label.config(text="neu", fg="green")
button.config(state="disabled")
`,
      beispiel: String.raw`
import tkinter as tk

stand = 0

def klick():
    global stand
    stand += 1
    anzeige.config(text=f"{stand} mal geklickt")
    if stand == 5:
        knopf.config(state="disabled", text="Genug!")

fenster = tk.Tk()
anzeige = tk.Label(fenster, text="Noch nichts", font=("Arial", 14))
anzeige.pack(padx=30, pady=10)
knopf = tk.Button(fenster, text="Klick mich", command=klick)
knopf.pack(pady=10)
fenster.mainloop()
`,
    },
    {
      art: 'frage',
      id: 'frage-command',
      titel: 'command mit Klammern',
      frage: 'Was passiert bei `tk.Button(f, text="OK", command=speichern())`?',
      erklaerung: 'Die Klammern rufen `speichern` sofort auf. `command` bekommt nur deren Ergebnis, ein Klick tut dann nichts.',
      optionen: ['`speichern` läuft bei jedem Klick', '`speichern` läuft sofort einmal und beim Klick nicht', 'Python meldet immer einen Fehler', 'Der Knopf ist unsichtbar'],
      richtig: 1,
    },
    {
      id: 'entry',
      titel: 'Entry: Eingabefeld',
      erklaerung: 'Ein `Entry` nimmt eine Zeile Text auf. `get()` liest den Inhalt, `delete()` und `insert()` ändern ihn.',
      stichworte: ['entry', 'eingabefeld', 'textfeld', 'get', 'insert', 'delete', 'eingabe', 'formular'],
      syntax: String.raw`
feld = tk.Entry(fenster)
feld.pack()
text = feld.get()
feld.delete(0, tk.END)
feld.insert(0, "Text")
`,
      beispiel: String.raw`
import tkinter as tk

def begruessen():
    name = feld.get()
    antwort.config(text=f"Hallo {name}!")
    feld.delete(0, tk.END)

fenster = tk.Tk()
fenster.title("Begrüßung")
tk.Label(fenster, text="Dein Name:").pack(pady=4)
feld = tk.Entry(fenster, width=24)
feld.pack(padx=30)
tk.Button(fenster, text="Grüßen", command=begruessen).pack(pady=6)
antwort = tk.Label(fenster, text="")
antwort.pack(pady=4)
fenster.bind("<Return>", lambda ereignis: begruessen())
fenster.mainloop()
`,
      hinweis: '`get()` liefert immer Text. Zum Rechnen mit `int()` oder `float()` umwandeln.',
    },
    {
      id: 'stringvar',
      titel: 'StringVar und IntVar',
      erklaerung: 'Eine tkinter-Variable ist mit Elementen verbunden: Ändert sich ihr Wert, ändert sich die Anzeige automatisch.',
      stichworte: ['stringvar', 'intvar', 'textvariable', 'variable', 'verbinden', 'set', 'get'],
      syntax: String.raw`
wert = tk.IntVar(value=0)
tk.Label(fenster, textvariable=wert).pack()
wert.set(wert.get() + 1)
`,
      beispiel: String.raw`
import tkinter as tk

fenster = tk.Tk()
zahl = tk.IntVar(value=0)

def aendern(schritt):
    zahl.set(zahl.get() + schritt)

tk.Label(fenster, textvariable=zahl, font=("Arial", 28)).pack(padx=60, pady=10)
tk.Button(fenster, text="+1", command=lambda: aendern(1)).pack(side="right", padx=12, pady=8)
tk.Button(fenster, text="-1", command=lambda: aendern(-1)).pack(side="left", padx=12, pady=8)
fenster.mainloop()
`,
      hinweis: 'Mit `lambda: aendern(1)` übergibst du einem Knopf eine Funktion samt Argument.',
    },
    {
      id: 'messagebox',
      titel: 'Meldungsfenster: messagebox',
      erklaerung: 'Das Untermodul `messagebox` zeigt Hinweise und stellt Ja-Nein-Fragen.',
      stichworte: ['messagebox', 'showinfo', 'showwarning', 'showerror', 'askyesno', 'popup', 'meldung', 'dialog'],
      syntax: String.raw`
from tkinter import messagebox

messagebox.showinfo("Titel", "Text")
if messagebox.askyesno("Frage", "Sicher?"):
    ...
`,
      beispiel: String.raw`
import tkinter as tk
from tkinter import messagebox

def beenden():
    if messagebox.askyesno("Beenden", "Wirklich beenden?"):
        fenster.destroy()

fenster = tk.Tk()
fenster.geometry("320x180")
tk.Button(fenster, text="Info", command=lambda: messagebox.showinfo("Hinweis", "Alles gut!")).pack(pady=14)
tk.Button(fenster, text="Beenden", command=beenden).pack()
fenster.mainloop()
`,
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-klickzaehler',
      titel: 'Klickzähler',
      erklaerung: 'Baue ein Fenster mit einem Label und zwei Knöpfen.',
      punkte: [
        'Das Label zeigt am Anfang „Klicks: 0“.',
        'Der Knopf „Plus“ erhöht die Zahl um 1.',
        'Der Knopf „Reset“ setzt sie zurück auf 0.',
      ],
      start: String.raw`
import tkinter as tk

fenster = tk.Tk()
fenster.title("Klickzähler")

# Schreibe hier weiter.

fenster.mainloop()
`,
      tipps: ['Speichere die Zahl in einer Variable und ändere sie mit `global`.', 'Nach jeder Änderung: `anzeige.config(text=f"Klicks: {zahl}")`'],
      loesung: String.raw`
import tkinter as tk

zahl = 0

def plus():
    global zahl
    zahl += 1
    anzeige.config(text=f"Klicks: {zahl}")

def reset():
    global zahl
    zahl = 0
    anzeige.config(text="Klicks: 0")

fenster = tk.Tk()
fenster.title("Klickzähler")
anzeige = tk.Label(fenster, text="Klicks: 0")
anzeige.pack(padx=40, pady=10)
tk.Button(fenster, text="Plus", command=plus).pack()
tk.Button(fenster, text="Reset", command=reset).pack(pady=6)
fenster.mainloop()
`,
      pruefung: {
        code: [['mainloop\\s*\\(', 'Das Fenster bleibt mit mainloop() offen.']],
        faelle: [
          { name: 'Dreimal Plus', ereignisse: [{ art: 'klick', text: 'plus' }, { art: 'klick', text: 'plus' }, { art: 'klick', text: 'plus' }], erwartet: [['Klicks: 0', 'Am Anfang soll »Klicks: 0« stehen.'], ['Klicks: 3', 'Nach drei Klicks soll »Klicks: 3« stehen.']] },
          { name: 'Plus, dann Reset', ereignisse: [{ art: 'klick', text: 'plus' }, { art: 'klick', text: 'reset' }], erwartet: [['Klicks: 1', 'Nach einem Klick soll »Klicks: 1« stehen.'], ['Klicks: 0', 'Nach Reset soll wieder »Klicks: 0« stehen.']] },
        ],
      },
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-verdoppler',
      titel: 'Verdoppler',
      erklaerung: 'Ein Fenster mit Eingabefeld, einem Knopf „Rechnen“ und einem Label.',
      punkte: ['Nach dem Klick zeigt das Label das Doppelte, zum Beispiel „Ergebnis: 42“.', 'Steht keine ganze Zahl im Feld, zeigt es „Bitte Zahl eingeben“.'],
      start: String.raw`
import tkinter as tk

fenster = tk.Tk()

# Schreibe hier weiter.

fenster.mainloop()
`,
      tipps: ['Lies mit `feld.get()` und wandle in einem `try`-Block mit `int()` um.', 'Im `except`-Fall änderst du nur den Text des Labels.'],
      loesung: String.raw`
import tkinter as tk

def rechnen():
    try:
        zahl = int(feld.get())
        ausgabe.config(text=f"Ergebnis: {zahl * 2}")
    except ValueError:
        ausgabe.config(text="Bitte Zahl eingeben")

fenster = tk.Tk()
feld = tk.Entry(fenster)
feld.pack(padx=30, pady=8)
tk.Button(fenster, text="Rechnen", command=rechnen).pack()
ausgabe = tk.Label(fenster, text="")
ausgabe.pack(pady=8)
fenster.mainloop()
`,
      pruefung: {
        code: [['Entry\\s*\\(', 'Du benutzt ein Eingabefeld (Entry).']],
        faelle: [
          { name: 'Eingabe 21', ereignisse: [{ art: 'eingabe', nummer: 0, wert: '21' }, { art: 'klick', text: 'rechnen' }], erwartet: [['Ergebnis: 42', 'Erwartet: Ergebnis: 42']] },
          { name: 'Eingabe Buchstaben', ereignisse: [{ art: 'eingabe', nummer: 0, wert: 'abc' }, { art: 'klick', text: 'rechnen' }], erwartet: [['Bitte Zahl eingeben', 'Erwartet: Bitte Zahl eingeben']] },
        ],
      },
    },
  ],
};
