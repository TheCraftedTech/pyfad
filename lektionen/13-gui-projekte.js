export default {
  id: 'gui-projekte',
  abschnitt: 'Fenster-Programme',
  titel: 'Layout, Zeichnen & Projekte',
  beschreibung: 'Elemente anordnen, zeichnen, animieren und aus allem kleine Programme bauen.',
  seo: {
    titel: 'Python tkinter: grid, Canvas, after, Projekte – Pyfad',
    beschreibung:
      'tkinter vertiefen: pack und grid, Frame, Checkbutton, Scale, after(), Canvas, Tastatur und kleine Projekte wie ein Taschenrechner. Mit Aufgaben.',
  },
  eintraege: [
    {
      id: 'pack',
      titel: 'Anordnen mit pack()',
      erklaerung: '`pack()` stapelt Elemente. `side` bestimmt die Seite, `padx`/`pady` den Abstand und `fill` das Ausfüllen.',
      stichworte: ['pack', 'side', 'padx', 'pady', 'fill', 'layout', 'anordnen', 'left', 'right'],
      syntax: String.raw`
element.pack(side="left", padx=5, pady=5, fill="x")
`,
      beispiel: String.raw`
import tkinter as tk

fenster = tk.Tk()
tk.Label(fenster, text="oben", bg="lightblue").pack(fill="x", padx=6, pady=6)
tk.Label(fenster, text="unten", bg="lightgreen").pack(side="bottom", fill="x", padx=6, pady=6)
tk.Button(fenster, text="links").pack(side="left", padx=20, pady=20)
tk.Button(fenster, text="rechts").pack(side="right", padx=20, pady=20)
fenster.mainloop()
`,
    },
    {
      id: 'grid',
      titel: 'Anordnen mit grid()',
      erklaerung: '`grid()` setzt Elemente in ein Raster aus Zeilen (`row`) und Spalten (`column`). `columnspan` verbindet Spalten, `sticky` richtet aus.',
      hinweis: 'Mische `pack()` und `grid()` nicht im selben Fenster oder Rahmen.',
      stichworte: ['grid', 'row', 'column', 'columnspan', 'sticky', 'raster', 'layout', 'formular'],
      syntax: String.raw`
element.grid(row=0, column=1, sticky="w", padx=4)
`,
      beispiel: String.raw`
import tkinter as tk

fenster = tk.Tk()
fenster.title("Anmeldung")

tk.Label(fenster, text="Name:").grid(row=0, column=0, sticky="e", padx=6, pady=4)
tk.Entry(fenster).grid(row=0, column=1, padx=6)
tk.Label(fenster, text="Passwort:").grid(row=1, column=0, sticky="e", padx=6, pady=4)
tk.Entry(fenster, show="*").grid(row=1, column=1, padx=6)
tk.Button(fenster, text="Anmelden").grid(row=2, column=0, columnspan=2, sticky="we", padx=6, pady=8)
fenster.mainloop()
`,
      fehler: 'Mischen führt auf dem Rechner zu `TclError: cannot use geometry manager grid inside ... pack`.',
    },
    {
      id: 'frame',
      titel: 'Frame: Bereiche bilden',
      erklaerung: 'Ein `Frame` ist ein Rahmen, der andere Elemente zusammenfasst. Innen darf ein anderes Layout gelten als außen.',
      stichworte: ['frame', 'rahmen', 'bereich', 'gruppieren', 'layout'],
      syntax: String.raw`
leiste = tk.Frame(fenster)
leiste.pack()
tk.Button(leiste, text="A").pack(side="left")
`,
      beispiel: String.raw`
import tkinter as tk

fenster = tk.Tk()
tk.Label(fenster, text="Farbe wählen").pack(pady=6)

leiste = tk.Frame(fenster)
leiste.pack(padx=10, pady=6)

anzeige = tk.Label(fenster, text="      ", bg="white", width=20)
anzeige.pack(pady=8)

for farbe in ["red", "green", "blue", "orange"]:
    tk.Button(leiste, text=farbe, command=lambda f=farbe: anzeige.config(bg=f)).pack(side="left", padx=3)

fenster.mainloop()
`,
      schritte: [['lambda f=farbe: ...', 'Ohne `f=farbe` würden alle Knöpfe die letzte Farbe der Schleife benutzen.']],
    },
    {
      id: 'checkbutton-scale',
      titel: 'Checkbutton und Scale',
      erklaerung: 'Ein `Checkbutton` ist ein Häkchen mit Wahrheitswert, ein `Scale` ein Schieberegler für Zahlen.',
      stichworte: ['checkbutton', 'häkchen', 'booleanvar', 'scale', 'schieberegler', 'slider', 'regler'],
      syntax: String.raw`
an = tk.BooleanVar()
tk.Checkbutton(fenster, text="...", variable=an).pack()
regler = tk.Scale(fenster, from_=0, to=100, orient="horizontal")
regler.get()
`,
      beispiel: String.raw`
import tkinter as tk

def aktualisieren(*_):
    groesse = int(regler.get())
    stil = "bold" if fett.get() else "normal"
    probe.config(font=("Arial", groesse, stil))

fenster = tk.Tk()
fett = tk.BooleanVar()
probe = tk.Label(fenster, text="Probetext")
probe.pack(padx=20, pady=10)
tk.Checkbutton(fenster, text="fett", variable=fett, command=aktualisieren).pack()
regler = tk.Scale(fenster, from_=8, to=40, orient="horizontal", command=aktualisieren)
regler.set(14)
regler.pack(pady=8)
aktualisieren()
fenster.mainloop()
`,
    },
    {
      id: 'after',
      titel: 'after(): Zeit in Fenstern',
      erklaerung:
        '`time.sleep()` würde das Fenster einfrieren. Stattdessen plant `after(millisekunden, funktion)` einen Aufruf für später. Ruft sich die Funktion so wieder ein, entsteht eine Uhr oder Animation.',
      stichworte: ['after', 'timer', 'uhr', 'countdown', 'animation', 'verzögern', 'millisekunden', 'after_cancel'],
      syntax: String.raw`
fenster.after(1000, funktion)    # in 1 Sekunde
`,
      beispiel: String.raw`
import tkinter as tk

rest = 5

def ticken():
    global rest
    anzeige.config(text=str(rest))
    if rest > 0:
        rest -= 1
        fenster.after(1000, ticken)
    else:
        anzeige.config(text="Fertig!")

fenster = tk.Tk()
anzeige = tk.Label(fenster, font=("Arial", 36))
anzeige.pack(padx=60, pady=20)
ticken()
fenster.mainloop()
`,
      fehler: 'In einer GUI nie `time.sleep()` oder eine endlose `while`-Schleife benutzen: Das Fenster reagiert dann nicht mehr.',
    },
    {
      art: 'frage',
      id: 'frage-after',
      titel: 'Warten im Fenster',
      frage: 'Warum nutzt man in tkinter `after()` statt `time.sleep()`?',
      erklaerung: '`sleep` hält das ganze Programm an, auch die Ereignisschleife. `after` plant nur einen späteren Aufruf, und das Fenster bleibt bedienbar.',
      optionen: ['`after` ist genauer', '`sleep` blockiert das Fenster', '`sleep` gibt es in GUI-Programmen nicht', '`after` läuft schneller'],
      richtig: 1,
    },
    {
      id: 'canvas',
      titel: 'Canvas: zeichnen',
      erklaerung:
        'Auf einer `Canvas` zeichnest du Formen. Der Punkt (0, 0) ist oben links; x wächst nach rechts, y nach unten.',
      tabelle: {
        kopf: ['Befehl', 'Form'],
        zeilen: [
          ['`create_rectangle(x1, y1, x2, y2)`', 'Rechteck'],
          ['`create_oval(x1, y1, x2, y2)`', 'Kreis oder Ellipse'],
          ['`create_line(x1, y1, x2, y2)`', 'Linie'],
          ['`create_polygon(...)`', 'Vieleck'],
          ['`create_text(x, y, text="…")`', 'Text'],
        ],
      },
      stichworte: ['canvas', 'zeichnen', 'rechteck', 'oval', 'kreis', 'linie', 'grafik', 'koordinaten', 'fill', 'outline'],
      syntax: String.raw`
flaeche = tk.Canvas(fenster, width=300, height=200, bg="white")
flaeche.pack()
flaeche.create_rectangle(10, 10, 100, 60, fill="red")
`,
      beispiel: String.raw`
import tkinter as tk

fenster = tk.Tk()
c = tk.Canvas(fenster, width=300, height=220, bg="lightblue")
c.pack()

c.create_rectangle(0, 170, 300, 220, fill="green", outline="green")
c.create_rectangle(80, 100, 180, 170, fill="orange")
c.create_polygon(70, 100, 130, 50, 190, 100, fill="red")
c.create_rectangle(118, 130, 142, 170, fill="brown")
c.create_oval(230, 20, 280, 70, fill="yellow", outline="orange", width=3)
c.create_text(150, 200, text="Mein Haus", fill="white", font=("Arial", 14))
fenster.mainloop()
`,
      probier: 'Ergänze ein Fenster am Haus und einen Baum.',
    },
    {
      id: 'animation',
      titel: 'Bewegen und animieren',
      erklaerung: 'Jede Form hat eine Nummer. Mit `move()` verschiebst du sie, mit `coords()` liest du ihre Lage. Zusammen mit `after()` bewegt sich etwas.',
      stichworte: ['animation', 'move', 'coords', 'bewegen', 'ball', 'spiel', 'itemconfig'],
      syntax: String.raw`
ball = c.create_oval(...)
c.move(ball, dx, dy)
x1, y1, x2, y2 = c.coords(ball)
`,
      beispiel: String.raw`
import tkinter as tk

fenster = tk.Tk()
c = tk.Canvas(fenster, width=300, height=150, bg="black")
c.pack()
ball = c.create_oval(10, 60, 40, 90, fill="yellow")
dx = 6
schritte = 0

def bewegen():
    global dx, schritte
    c.move(ball, dx, 0)
    x1, y1, x2, y2 = c.coords(ball)
    if x1 <= 0 or x2 >= 300:
        dx = -dx
    schritte += 1
    if schritte < 150:
        fenster.after(30, bewegen)

bewegen()
fenster.mainloop()
`,
    },
    {
      id: 'klicks-tasten',
      titel: 'Mausklicks und Tasten',
      erklaerung: 'Mit `bind()` verknüpfst du ein Ereignis mit einer Funktion. Sie bekommt ein Ereignisobjekt, bei Mausklicks mit den Koordinaten `x` und `y`.',
      stichworte: ['bind', 'event', 'ereignis', 'maus', 'klick', 'tastatur', 'return', 'button-1'],
      syntax: String.raw`
canvas.bind("<Button-1>", funktion)
fenster.bind("<Return>", funktion)
`,
      beispiel: String.raw`
import tkinter as tk

def punkt(ereignis):
    x, y = ereignis.x, ereignis.y
    c.create_oval(x - 8, y - 8, x + 8, y + 8, fill="purple")
    info.config(text=f"x={x}  y={y}")

fenster = tk.Tk()
c = tk.Canvas(fenster, width=300, height=180, bg="white")
c.pack()
info = tk.Label(fenster, text="Klick auf die Fläche")
info.pack(pady=4)
c.bind("<Button-1>", punkt)
fenster.mainloop()
`,
    },
    {
      id: 'projekt-taschenrechner',
      titel: 'Projekt: Taschenrechner',
      erklaerung: 'Alles zusammen: `grid()` für die Tasten, ein `Entry` als Anzeige und eine Funktion je Taste.',
      stichworte: ['projekt', 'taschenrechner', 'grid', 'entry', 'eval', 'tasten'],
      syntax: String.raw`
for nr, zeichen in enumerate(tasten):
    tk.Button(fenster, text=zeichen,
              command=lambda z=zeichen: druecken(z)
              ).grid(row=nr // 4 + 1, column=nr % 4)
`,
      beispiel: String.raw`
import tkinter as tk

def druecken(zeichen):
    if zeichen == "=":
        try:
            ergebnis = eval(anzeige.get())
        except Exception:
            ergebnis = "Fehler"
        anzeige.delete(0, tk.END)
        anzeige.insert(0, ergebnis)
    elif zeichen == "C":
        anzeige.delete(0, tk.END)
    else:
        anzeige.insert(tk.END, zeichen)

fenster = tk.Tk()
fenster.title("Rechner")
anzeige = tk.Entry(fenster, width=22, font=("Arial", 14))
anzeige.grid(row=0, column=0, columnspan=4, padx=6, pady=6)

tasten = "789/456*123-C0=+"
for nr, zeichen in enumerate(tasten):
    tk.Button(fenster, text=zeichen, width=4, command=lambda z=zeichen: druecken(z)
              ).grid(row=nr // 4 + 1, column=nr % 4, padx=2, pady=2)

fenster.mainloop()
`,
      schritte: [
        ['nr // 4 + 1', 'Je vier Tasten kommen in eine Zeile; Zeile 0 ist die Anzeige.'],
        ['nr % 4', 'Der Rest beim Teilen durch 4 ist die Spalte.'],
        ['eval(...)', 'Rechnet den Text als Python-Ausdruck aus. Nur für eigene Eingaben verwenden, nie für fremde.'],
      ],
    },
    {
      id: 'projekt-ratespiel',
      titel: 'Projekt: Ratespiel mit Fenster',
      erklaerung: 'Das Ratespiel aus Lektion 2 als GUI: Statt einer Schleife reagiert eine Funktion auf jeden Klick.',
      stichworte: ['projekt', 'ratespiel', 'gui', 'klasse', 'spiel'],
      syntax: String.raw`
class Spiel:
    def __init__(self, fenster):
        self.geheim = random.randint(1, 100)
    def raten(self):
        ...
`,
      beispiel: String.raw`
import random
import tkinter as tk

class Spiel:
    def __init__(self, fenster):
        self.geheim = random.randint(1, 100)
        self.versuche = 0
        tk.Label(fenster, text="Rate eine Zahl von 1 bis 100").pack(padx=20, pady=6)
        self.feld = tk.Entry(fenster, width=8)
        self.feld.pack()
        tk.Button(fenster, text="Raten", command=self.raten).pack(pady=6)
        self.antwort = tk.Label(fenster, text="")
        self.antwort.pack(pady=4)

    def raten(self):
        if not self.feld.get().isdigit():
            self.antwort.config(text="Bitte eine Zahl")
            return
        tipp = int(self.feld.get())
        self.versuche += 1
        if tipp < self.geheim:
            text = "größer"
        elif tipp > self.geheim:
            text = "kleiner"
        else:
            text = f"Richtig nach {self.versuche} Versuchen!"
        self.antwort.config(text=text)
        self.feld.delete(0, tk.END)

fenster = tk.Tk()
Spiel(fenster)
fenster.mainloop()
`,
      probier: 'Ergänze einen Knopf „Neues Spiel“.',
    },
    {
      art: 'aufgabe',
      id: 'aufgabe-temperatur',
      titel: 'Temperatur-Umrechner',
      erklaerung: 'Baue ein Fenster, das Celsius in Fahrenheit umrechnet.',
      punkte: [
        'Ein Eingabefeld für Celsius und ein Knopf „Umrechnen“.',
        'Das Ergebnis erscheint mit einer Nachkommastelle, zum Beispiel „212.0 °F“.',
        'Formel: `F = C * 9 / 5 + 32`',
      ],
      start: String.raw`
import tkinter as tk

fenster = tk.Tk()
fenster.title("Umrechner")

# Schreibe hier weiter.

fenster.mainloop()
`,
      tipps: ['Lies mit `float(feld.get())`.', 'Der Text: `f"{f:.1f} °F"`'],
      loesung: String.raw`
import tkinter as tk

def umrechnen():
    c = float(feld.get())
    f = c * 9 / 5 + 32
    ausgabe.config(text=f"{f:.1f} °F")

fenster = tk.Tk()
fenster.title("Umrechner")
feld = tk.Entry(fenster)
feld.pack(padx=30, pady=8)
tk.Button(fenster, text="Umrechnen", command=umrechnen).pack()
ausgabe = tk.Label(fenster, text="")
ausgabe.pack(pady=8)
fenster.mainloop()
`,
      pruefung: {
        code: [['Entry\\s*\\(', 'Du benutzt ein Eingabefeld.'], ['command\\s*=', 'Der Knopf hat ein command.']],
        faelle: [
          { name: '100 °C', ereignisse: [{ art: 'eingabe', nummer: 0, wert: '100' }, { art: 'klick', text: 'umrechnen' }], erwartet: [['212\\.0', '100 °C sind 212.0 °F.']] },
          { name: '-40 °C', ereignisse: [{ art: 'eingabe', nummer: 0, wert: '-40' }, { art: 'klick', text: 'umrechnen' }], erwartet: [['-40\\.0', '-40 °C sind -40.0 °F.']] },
        ],
      },
    },
  ],
};
