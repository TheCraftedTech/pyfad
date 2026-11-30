"""Führt den Code eines Beispiels aus und leitet Ein- und Ausgabe an die Seite weiter."""

import ast
import contextlib
import inspect
import io
import linecache
import os
import sys
import time
import traceback

DATEI = "<beispiel>"
# Mehr zeigt die Konsole ohnehin nicht an; von riesigen Ausgaben zählt das Ende.
MAX_JE_AUSGABE = 150_000

# Diagramme kann die Seite nicht anzeigen; so bricht matplotlib wenigstens nicht ab.
os.environ.setdefault("MPLBACKEND", "Agg")

# Eigene Referenzen: Ein Programm darf time.sleep ersetzen, ohne die Bremse zu verändern.
_schlafen = time.sleep
_uhr = time.monotonic


class Bremse:
    """Begrenzt, wie schnell Ausgaben bei der Seite ankommen.

    Ohne sie würde eine Endlosschleife mit print() die Seite mit Nachrichten überschwemmen.
    So läuft das Programm beliebig lange weiter, und »Stoppen« reagiert sofort.
    """

    FENSTER = 0.05  # Sekunden
    VORGAENGE = 200
    ZEICHEN = 50_000

    def __init__(self):
        self._neu()

    def _neu(self):
        self.beginn = _uhr()
        self.vorgaenge = 0
        self.zeichen = 0

    def zaehlen(self, zeichen):
        if _uhr() - self.beginn >= self.FENSTER:
            self._neu()
        self.vorgaenge += 1
        self.zeichen += zeichen
        if self.vorgaenge >= self.VORGAENGE or self.zeichen >= self.ZEICHEN:
            _schlafen(max(0, self.FENSTER - (_uhr() - self.beginn)))
            self._neu()


class Ausgabe(io.TextIOBase):
    def __init__(self, art, senden, bremse):
        self.art = art
        self.senden = senden
        self.bremse = bremse  # von beiden Strömen geteilt

    def writable(self):
        return True

    def write(self, text):
        if not isinstance(text, str):
            raise TypeError(f"write() argument must be str, not {type(text).__name__}")
        if text:
            self.senden(self.art, text[-MAX_JE_AUSGABE:])
            self.bremse.zaehlen(len(text))
        return len(text)


class Eingabe(io.TextIOBase):
    """Ersetzt sys.stdin, sodass input() und sys.stdin auf die Seite zugreifen.

    Mit `lesen` wird live gefragt: Das Programm wartet, bis eine Zeile getippt ist.
    Ohne `lesen` (ältere Browser) kommen die Zeilen aus den vorab ausgefüllten Eingaben.
    """

    def __init__(self, vorgaben, senden, lesen):
        self.zeilen = vorgaben.splitlines()
        self.senden = senden
        self.lesen = lesen
        self.zu_ende = False

    def readable(self):
        return True

    def readline(self, size=-1):
        if self.lesen is None:
            if not self.zeilen:
                raise EOFError("Keine Eingabe mehr: Trage unter »Eingaben« pro input() eine Zeile ein.")
            zeile = self.zeilen.pop(0)
            self.senden("eingabe", zeile + "\n")
            return zeile + "\n"
        if self.zu_ende:
            return ""
        zeile = _abwarten(self.lesen())
        if zeile is None:  # Strg+D beendet die Eingabe
            self.zu_ende = True
            return ""
        return zeile + "\n"

    def read(self, size=-1):
        if self.lesen is None:
            zeilen, self.zeilen = self.zeilen, []
            return "".join(zeile + "\n" for zeile in zeilen)
        return "".join(iter(self.readline, ""))

    def __next__(self):
        if self.lesen is None and not self.zeilen:
            raise StopIteration
        zeile = self.readline()
        if not zeile:
            raise StopIteration
        return zeile


def _abwarten(wert):
    """Hält Python an, bis ein JavaScript-Promise erfüllt ist (WebAssembly JSPI)."""
    if inspect.isawaitable(wert):
        from pyodide.ffi import run_sync

        return run_sync(wert)
    return wert


async def ausfuehren(code, eingabe, senden, lesen=None):
    """Gibt True zurück, wenn der Code ohne Fehler durchgelaufen ist."""
    bremse = Bremse()
    ausgabe = Ausgabe("stdout", senden, bremse)
    fehlerausgabe = Ausgabe("stderr", senden, bremse)

    # Damit Fehlermeldungen die betroffene Zeile zeigen.
    linecache.cache[DATEI] = (len(code), None, code.splitlines(True), DATEI)

    original_stdin = sys.stdin
    sys.stdin = Eingabe(eingabe, senden, lesen)
    try:
        with contextlib.redirect_stdout(ausgabe), contextlib.redirect_stderr(fehlerausgabe):
            programm = compile(code, DATEI, "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
            ergebnis = eval(programm, {"__name__": "__main__"})
            if inspect.iscoroutine(ergebnis):
                await ergebnis
        return True
    except SystemExit as ende:
        if ende.code is None or isinstance(ende.code, int):
            return not ende.code
        senden("stderr", f"{ende.code}\n")
        return False
    except BaseException as fehler:
        # Die erste Ebene der Rückverfolgung ist diese Datei und hilft beim Lernen nicht.
        spur = fehler.__traceback__.tb_next
        senden("stderr", "".join(traceback.format_exception(type(fehler), fehler, spur)))
        return False
    finally:
        sys.stdin = original_stdin
