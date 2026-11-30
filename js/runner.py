"""Führt den Code eines Beispiels aus und leitet Ein- und Ausgabe an die Seite weiter."""

import ast
import builtins
import contextlib
import inspect
import io
import linecache
import traceback

DATEI = "<beispiel>"
MAX_ZEICHEN = 50_000


class AusgabeZuLang(BaseException):
    """Bricht Beispiele ab, die endlos ausgeben (absichtlich keine Exception)."""


class Strom(io.TextIOBase):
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


async def ausfuehren(code, eingabe, senden):
    """Gibt True zurück, wenn der Code ohne Fehler durchgelaufen ist."""
    rest = [MAX_ZEICHEN]
    ausgabe = Strom("stdout", senden, rest)
    fehlerausgabe = Strom("stderr", senden, rest)
    zeilen = eingabe.splitlines()

    def eingabe_lesen(prompt=""):
        print(prompt, end="")
        if not zeilen:
            raise EOFError("Keine Eingabe mehr: Trage unter »Eingaben« pro input() eine Zeile ein.")
        zeile = zeilen.pop(0)
        senden("eingabe", zeile + "\n")
        return zeile

    # Damit Fehlermeldungen die betroffene Zeile zeigen.
    linecache.cache[DATEI] = (len(code), None, code.splitlines(True), DATEI)

    original_input = builtins.input
    builtins.input = eingabe_lesen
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
        builtins.input = original_input
