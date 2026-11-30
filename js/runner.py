"""Führt den Code eines Beispiels aus und leitet Ein- und Ausgabe an die Seite weiter."""

import ast
import contextlib
import inspect
import io
import linecache
import sys
import traceback

DATEI = "<beispiel>"
MAX_ZEICHEN = 200_000


class AusgabeZuLang(BaseException):
    """Bricht Beispiele ab, die endlos ausgeben (absichtlich keine Exception)."""


class Ausgabe(io.TextIOBase):
    def __init__(self, art, senden, rest):
        self.art = art
        self.senden = senden
        self.rest = rest  # [noch erlaubte Zeichen], von beiden Strömen geteilt

    def writable(self):
        return True

    def write(self, text):
        if not isinstance(text, str):
            raise TypeError(f"write() argument must be str, not {type(text).__name__}")
        if text:
            erlaubt = text[: self.rest[0]]
            self.rest[0] -= len(erlaubt)
            if erlaubt:
                self.senden(self.art, erlaubt)
            if len(erlaubt) < len(text):
                raise AusgabeZuLang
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
    rest = [MAX_ZEICHEN]
    ausgabe = Ausgabe("stdout", senden, rest)
    fehlerausgabe = Ausgabe("stderr", senden, rest)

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
    except AusgabeZuLang:
        senden("stderr", f"\nAbgebrochen: mehr als {MAX_ZEICHEN} Zeichen Ausgabe.\n")
        return False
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
