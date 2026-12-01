"""Meldungsfenster des tkinter-Nachbaus."""

import tkinter as _tk


def _melden(art, title, message):
    fenster = _tk._hauptfenster()
    bruecke = _tk._bruecke()
    if bruecke is None:
        print(f"{title}: {message}")
        return True
    fenster._dialog = {"art": art, "titel": str(title or ""), "text": str(message or "")}
    antwort = True
    fenster._zeigen()
    # Beim Prüfen von Lösungen wird die Meldung sofort bestätigt.
    while not getattr(bruecke, "probe", False) and fenster._lebt:
        ereignis = fenster._warten()
        if ereignis and ereignis.get("art") == "dialog":
            antwort = bool(ereignis.get("antwort"))
            break
        if ereignis and ereignis.get("art") == "schliessen":
            fenster.destroy()
    fenster._dialog = None
    fenster._zeigen()
    return antwort


def showinfo(title=None, message=None, **optionen):
    _melden("info", title, message)
    return "ok"


def showwarning(title=None, message=None, **optionen):
    _melden("warnung", title, message)
    return "ok"


def showerror(title=None, message=None, **optionen):
    _melden("fehler", title, message)
    return "ok"


def askyesno(title=None, message=None, **optionen):
    return _melden("frage", title, message)
