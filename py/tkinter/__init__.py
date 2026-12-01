"""Vereinfachter Nachbau von tkinter für Pyfad.

Im Browser gibt es kein echtes tkinter. Dieses Modul versteht die wichtigsten Befehle und lässt
die Seite das Fenster zeichnen. Programme, die hier laufen, laufen unverändert auch mit dem
echten tkinter auf dem eigenen Rechner. Nicht alles ist nachgebaut.
"""

import inspect as _inspect
import json as _json
import sys as _sys
import traceback as _traceback

PYFAD = True

END = "end"
INSERT = "insert"
TOP, BOTTOM, LEFT, RIGHT = "top", "bottom", "left", "right"
X, Y, BOTH, NONE = "x", "y", "both", "none"
N, S, E, W = "n", "s", "e", "w"
NE, NW, SE, SW, CENTER = "ne", "nw", "se", "sw", "center"
NORMAL, DISABLED = "normal", "disabled"
HORIZONTAL, VERTICAL = "horizontal", "vertical"

_ALLGEMEIN = {
    "bg", "background", "fg", "foreground", "font", "width", "height", "padx", "pady", "relief",
    "bd", "borderwidth", "cursor", "anchor", "justify", "highlightthickness", "activebackground",
    "activeforeground", "wraplength", "takefocus",
}

_wurzel = None
_naechste_nummer = 0


class TclError(Exception):
    pass


def _bruecke():
    modul = _sys.modules.get("_pyfad_fenster")
    return getattr(modul, "bruecke", None)


def _abwarten(wert):
    """Hält Python an, bis ein JavaScript-Promise erfüllt ist."""
    if _inspect.isawaitable(wert):
        from pyodide.ffi import run_sync

        return run_sync(wert)
    return wert


class Variable:
    _art = str
    _start = ""

    def __init__(self, master=None, value=None, name=None):
        self._wert = self._start if value is None else value

    def get(self):
        try:
            return self._art(self._wert)
        except (TypeError, ValueError) as fehler:
            raise TclError(f'expected {self._art.__name__} but got "{self._wert}"') from fehler

    def set(self, value):
        self._wert = value


class StringVar(Variable):
    pass


class IntVar(Variable):
    _art, _start = int, 0


class DoubleVar(Variable):
    _art, _start = float, 0.0


class BooleanVar(Variable):
    _art, _start = bool, False


class Event:
    def __init__(self, widget, x=0, y=0):
        self.widget, self.x, self.y = widget, x, y


class Widget:
    _erlaubt = set()

    def __init__(self, master=None, cnf=None, **optionen):
        global _naechste_nummer
        _naechste_nummer += 1
        self._nummer = _naechste_nummer
        self.master = master if master is not None else _hauptfenster()
        self._kinder = []
        self._layout = None
        self._bindungen = {}
        self._optionen = {}
        self.master._kinder.append(self)
        self.configure(cnf, **optionen)

    # ── Einstellungen ────────────────────────────────────────────────
    def configure(self, cnf=None, **optionen):
        optionen = {**(cnf or {}), **optionen}
        for name, wert in optionen.items():
            if name not in _ALLGEMEIN and name not in self._erlaubt:
                raise TclError(f'unknown option "-{name}"')
            self._optionen[name] = wert

    config = configure

    def __setitem__(self, name, wert):
        self.configure(**{name: wert})

    def __getitem__(self, name):
        return self.cget(name)

    def cget(self, name):
        if name == "text" and self._optionen.get("textvariable") is not None:
            return self._optionen["textvariable"].get()
        return self._optionen.get(name, "")

    # ── Anordnen ─────────────────────────────────────────────────────
    def _anordnen(self, art, optionen):
        andere = {k._layout["art"] for k in self.master._kinder if k is not self and k._layout}
        if art != "place" and andere & ({"pack", "grid"} - {art}):
            raise TclError(f"cannot use geometry manager {art} inside a container that already uses another one")
        self._layout = {"art": art, **optionen}

    def pack(self, **optionen):
        self._anordnen("pack", optionen)

    def grid(self, **optionen):
        self._anordnen("grid", optionen)

    def place(self, **optionen):
        self._anordnen("place", optionen)

    def pack_forget(self):
        self._layout = None

    grid_forget = place_forget = pack_forget

    def destroy(self):
        for kind in list(self._kinder):
            kind.destroy()
        if self in self.master._kinder:
            self.master._kinder.remove(self)

    def winfo_children(self):
        return list(self._kinder)

    # ── Ereignisse und Zeit ──────────────────────────────────────────
    def bind(self, sequence, func, add=None):
        self._bindungen[sequence] = func

    def after(self, ms, func=None, *args):
        return self._tk()._planen(ms, func, args)

    def after_cancel(self, nummer):
        self._tk()._zeitplan.pop(nummer, None)

    def focus_set(self):
        pass

    focus = focus_set

    def update(self):
        self._tk()._zeigen()

    update_idletasks = update

    def _tk(self):
        widget = self
        while not isinstance(widget, Tk):
            widget = widget.master
        return widget

    # ── Für die Seite ────────────────────────────────────────────────
    def _beschreiben(self):
        optionen = {
            name: wert
            for name, wert in self._optionen.items()
            if isinstance(wert, (str, int, float, bool, tuple, list))
        }
        if self._optionen.get("textvariable") is not None:
            optionen["text"] = str(self._optionen["textvariable"].get())
        if "text" in optionen:
            optionen["text"] = str(optionen["text"])
        return {
            "id": self._nummer,
            "typ": type(self).__name__,
            "opt": optionen,
            "layout": self._layout,
            "kinder": [k._beschreiben() for k in self._kinder],
        }

    def _uebernehmen(self, wert):
        pass

    def _ausloesen(self):
        befehl = self._optionen.get("command")
        if befehl and self._optionen.get("state") != DISABLED:
            return befehl()


class Frame(Widget):
    pass


class Label(Widget):
    _erlaubt = {"text", "textvariable", "image", "compound", "state"}


class Button(Widget):
    _erlaubt = {"text", "textvariable", "command", "state", "image", "compound"}

    def invoke(self):
        return self._ausloesen()


class Entry(Widget):
    _erlaubt = {"textvariable", "show", "state"}

    def __init__(self, master=None, cnf=None, **optionen):
        self._text = ""
        super().__init__(master, cnf, **optionen)

    def get(self):
        variable = self._optionen.get("textvariable")
        return str(variable.get()) if variable is not None else self._text

    def _setzen(self, text):
        self._text = text
        variable = self._optionen.get("textvariable")
        if variable is not None:
            variable.set(text)

    def _stelle(self, index):
        return len(self.get()) if index in (END, INSERT) else int(index)

    def insert(self, index, text):
        alt, stelle = self.get(), self._stelle(index)
        self._setzen(alt[:stelle] + str(text) + alt[stelle:])

    def delete(self, first, last=None):
        alt = self.get()
        von = self._stelle(first)
        bis = von + 1 if last is None else self._stelle(last)
        self._setzen(alt[:von] + alt[bis:])

    def _uebernehmen(self, wert):
        self._setzen(str(wert))

    def _beschreiben(self):
        return {**super()._beschreiben(), "wert": self.get()}


class Checkbutton(Widget):
    _erlaubt = {"text", "variable", "command", "state"}

    def __init__(self, master=None, cnf=None, **optionen):
        super().__init__(master, cnf, **optionen)
        if "variable" not in self._optionen:
            self._optionen["variable"] = BooleanVar()

    def _uebernehmen(self, wert):
        self._optionen["variable"].set(bool(wert))

    def _beschreiben(self):
        return {**super()._beschreiben(), "wert": bool(self._optionen["variable"].get())}


class Scale(Widget):
    _erlaubt = {"from_", "to", "orient", "variable", "command", "label", "length", "resolution", "state"}

    def __init__(self, master=None, cnf=None, **optionen):
        self._stand = None
        super().__init__(master, cnf, **optionen)

    def get(self):
        variable = self._optionen.get("variable")
        if variable is not None:
            return variable.get()
        return int(self._optionen.get("from_", 0)) if self._stand is None else self._stand

    def set(self, value):
        self._stand = int(float(value))
        if self._optionen.get("variable") is not None:
            self._optionen["variable"].set(self._stand)

    def _uebernehmen(self, wert):
        self.set(wert)

    def _ausloesen(self):
        if self._optionen.get("command"):
            self._optionen["command"](str(self.get()))

    def _beschreiben(self):
        return {**super()._beschreiben(), "wert": self.get()}


class Canvas(Widget):
    def __init__(self, master=None, cnf=None, **optionen):
        self._figuren = {}
        self._zaehler = 0
        super().__init__(master, cnf, **optionen)

    def _figur(self, art, punkte, optionen):
        if len(punkte) == 1:
            punkte = punkte[0]
        self._zaehler += 1
        self._figuren[self._zaehler] = {"art": art, "punkte": [float(p) for p in punkte], "opt": dict(optionen)}
        return self._zaehler

    def create_rectangle(self, *punkte, **optionen):
        return self._figur("rectangle", punkte, optionen)

    def create_oval(self, *punkte, **optionen):
        return self._figur("oval", punkte, optionen)

    def create_line(self, *punkte, **optionen):
        return self._figur("line", punkte, optionen)

    def create_polygon(self, *punkte, **optionen):
        return self._figur("polygon", punkte, optionen)

    def create_text(self, *punkte, **optionen):
        return self._figur("text", punkte, optionen)

    def delete(self, *nummern):
        for nummer in nummern:
            if nummer == "all":
                self._figuren.clear()
            else:
                self._figuren.pop(nummer, None)

    def coords(self, nummer, *punkte):
        if not punkte:
            return list(self._figuren[nummer]["punkte"])
        if len(punkte) == 1:
            punkte = punkte[0]
        self._figuren[nummer]["punkte"] = [float(p) for p in punkte]

    def move(self, nummer, dx, dy):
        punkte = self._figuren[nummer]["punkte"]
        self._figuren[nummer]["punkte"] = [p + (dx if i % 2 == 0 else dy) for i, p in enumerate(punkte)]

    def itemconfig(self, nummer, **optionen):
        self._figuren[nummer]["opt"].update(optionen)

    itemconfigure = itemconfig

    def _beschreiben(self):
        return {**super()._beschreiben(), "figuren": list(self._figuren.values())}


class Tk(Widget):
    def __init__(self, *args, **kwargs):
        global _wurzel, _naechste_nummer
        self._nummer = 0
        self.master = None
        self._kinder = []
        self._layout = None
        self._bindungen = {}
        self._optionen = {}
        self._titel = "tk"
        self._groesse = (None, None)
        self._zeitplan = {}
        self._zeit_nummer = 0
        self._lebt = True
        self._in_schleife = False
        self._war_in_schleife = False
        self._dialog = None
        self._zuletzt = None
        if _wurzel is None or not _wurzel._lebt:
            _wurzel = self

    def title(self, text=None):
        if text is None:
            return self._titel
        self._titel = str(text)

    def geometry(self, newGeometry=None):
        if newGeometry:
            breite, _, rest = str(newGeometry).partition("x")
            hoehe = rest.split("+")[0].split("-")[0]
            self._groesse = (int(breite), int(hoehe))

    def resizable(self, width=None, height=None):
        pass

    def minsize(self, width=None, height=None):
        pass

    maxsize = minsize

    def protocol(self, name=None, func=None):
        pass

    def destroy(self):
        if not self._lebt:
            raise TclError('can\'t invoke "destroy" command: application has been destroyed')
        self._lebt = False
        self._kinder.clear()
        self._zeitplan.clear()

    def quit(self):
        self._in_schleife = False

    # ── Zeitplan ─────────────────────────────────────────────────────
    def _jetzt(self):
        bruecke = _bruecke()
        return float(bruecke.jetzt()) if bruecke else 0.0

    def _planen(self, ms, func, args):
        self._zeit_nummer += 1
        if func is not None:
            self._zeitplan[self._zeit_nummer] = (self._jetzt() + ms, func, args)
        return self._zeit_nummer

    def _faellige(self):
        jetzt = self._jetzt()
        for nummer, (wann, func, args) in sorted(self._zeitplan.items(), key=lambda e: e[1][0]):
            if wann <= jetzt and self._zeitplan.pop(nummer, None):
                self._sicher(func, *args)

    # ── Anzeige und Ereignisse ───────────────────────────────────────
    def _baum(self):
        return {
            "titel": self._titel,
            "breite": self._groesse[0],
            "hoehe": self._groesse[1],
            "bg": self._optionen.get("bg") or self._optionen.get("background"),
            "kinder": [k._beschreiben() for k in self._kinder],
            "dialog": self._dialog,
        }

    def _zeigen(self):
        bruecke = _bruecke()
        if bruecke and self._lebt:
            baum = _json.dumps(self._baum())
            if baum != self._zuletzt:
                self._zuletzt = baum
                bruecke.zeigen(baum)

    def _sicher(self, func, *args):
        """Wie im echten tkinter beendet ein Fehler in einem Befehl das Fenster nicht."""
        try:
            func(*args)
        except Exception as fehler:
            spur = fehler.__traceback__.tb_next
            _sys.stderr.write("Exception in Tkinter callback\n")
            _sys.stderr.write("".join(_traceback.format_exception(type(fehler), fehler, spur)))

    def _suchen(self, nummer, widget=None):
        widget = widget or self
        if widget._nummer == nummer:
            return widget
        for kind in widget._kinder:
            fund = self._suchen(nummer, kind)
            if fund:
                return fund
        return None

    def _alle(self, widget=None):
        for kind in (widget or self)._kinder:
            yield kind
            yield from self._alle(kind)

    def _ereignis(self, ereignis):
        for nummer, wert in (ereignis.get("werte") or {}).items():
            widget = self._suchen(int(nummer))
            if widget:
                widget._uebernehmen(wert)
        art = ereignis.get("art")
        if art == "schliessen":
            self.destroy()
            return
        if art == "eingabe":  # nur beim Prüfen: ein Feld ausfüllen
            felder = [w for w in self._alle() if isinstance(w, Entry)]
            if ereignis["nummer"] < len(felder):
                felder[ereignis["nummer"]]._setzen(ereignis["wert"])
            return
        if "text" in ereignis:  # nur beim Prüfen: Knopf über seine Aufschrift finden
            gesucht = ereignis["text"].lower()
            widget = next(
                (
                    w
                    for w in self._alle()
                    if isinstance(w, (Button, Checkbutton)) and gesucht in str(w.cget("text")).lower()
                ),
                None,
            )
            if widget is None:
                _sys.stderr.write(f"Kein Knopf mit der Aufschrift »{ereignis['text']}« gefunden.\n")
                return
        else:
            widget = self._suchen(ereignis.get("id", -1))
        if widget is None:
            return
        if art == "klick":
            if isinstance(widget, Checkbutton) and "text" in ereignis:
                widget._uebernehmen(not widget._optionen["variable"].get())
            self._sicher(widget._ausloesen)
            if "<Button-1>" in widget._bindungen:
                self._sicher(widget._bindungen["<Button-1>"], Event(widget))
        elif art == "regler":
            self._sicher(widget._ausloesen)
        elif art == "canvas" and "<Button-1>" in widget._bindungen:
            self._sicher(widget._bindungen["<Button-1>"], Event(widget, ereignis["x"], ereignis["y"]))
        elif art == "taste":
            taste = ereignis["taste"]
            for ziel in (widget, self):
                if taste in ziel._bindungen:
                    self._sicher(ziel._bindungen[taste], Event(widget))
                    break

    def _warten(self):
        """Wartet auf das nächste Ereignis oder den nächsten Zeitpunkt aus after()."""
        bruecke = _bruecke()
        bis = min((wann for wann, _, _ in self._zeitplan.values()), default=None)
        dauer = -1 if bis is None else max(0, bis - self._jetzt())
        antwort = _abwarten(bruecke.warten(dauer))
        return _json.loads(antwort) if antwort else None

    def mainloop(self, n=0):
        if _bruecke() is None:
            print("Fenster-Programme brauchen hier einen aktuellen Browser. Lade das Programm herunter und starte es auf deinem Rechner.", file=_sys.stderr)
            return
        self._in_schleife = self._war_in_schleife = True
        while self._lebt and self._in_schleife:
            self._zeigen()
            ereignis = self._warten()
            if ereignis:
                self._ereignis(ereignis)
            if self._lebt:
                self._faellige()
        self._in_schleife = False
        if not self._lebt:
            _bruecke().zeigen("null")


def _hauptfenster():
    global _wurzel
    if _wurzel is None or not _wurzel._lebt:
        _wurzel = Tk()
    return _wurzel


def mainloop(n=0):
    _hauptfenster().mainloop(n)


def _nach_dem_programm():
    """Vom Nachbau aufgerufen: Fenster ohne mainloop() zeigen und darauf hinweisen."""
    if _wurzel is not None and _wurzel._lebt and not _wurzel._war_in_schleife:
        _wurzel._zeigen()
        _sys.stderr.write(
            "Hinweis: Ohne mainloop() schließt sich ein Fenster auf deinem Rechner sofort wieder.\n"
        )
