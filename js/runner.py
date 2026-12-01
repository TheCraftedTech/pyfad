"""Führt den Code eines Beispiels aus und leitet Ein- und Ausgabe an die Seite weiter."""

import ast
import contextlib
import inspect
import io
import json
import linecache
import os
import random
import sys
import time
import traceback
import types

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
    Ohne `lesen` (ältere Browser, Prüfungen) kommen die Zeilen aus vorab festgelegten Eingaben.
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


class Probebruecke:
    """Spielt beim Prüfen festgelegte Klicks in ein Fenster ein, mit einer gedachten Uhr."""

    probe = True

    def __init__(self, ereignisse, senden):
        self.ereignisse = list(ereignisse)
        self.senden = senden
        self.zeit = 0.0
        self.runden = 0

    def zeigen(self, baum):
        texte = []

        def sammeln(knoten):
            opt = knoten.get("opt", {})
            if "text" in opt:
                texte.append(str(opt["text"]))
            if knoten.get("typ") == "Entry" and knoten.get("wert"):
                texte.append(str(knoten["wert"]))
            for figur in knoten.get("figuren", []):
                if "text" in figur["opt"]:
                    texte.append(str(figur["opt"]["text"]))
            for kind in knoten.get("kinder", []):
                sammeln(kind)

        daten = json.loads(baum)
        if daten:
            texte.append(daten["titel"])
            sammeln(daten)
            if daten.get("dialog"):
                texte += [daten["dialog"]["titel"], daten["dialog"]["text"]]
            self.senden("fenster", " | ".join(texte) + "\n")

    def warten(self, dauer):
        if self.ereignisse:
            return json.dumps(self.ereignisse.pop(0))
        self.runden += 1
        if dauer >= 0 and self.runden < 200:
            self.zeit += dauer
            return None
        return json.dumps({"art": "schliessen"})

    def jetzt(self):
        return self.zeit


def _abwarten(wert):
    """Hält Python an, bis ein JavaScript-Promise erfüllt ist (WebAssembly JSPI)."""
    if inspect.isawaitable(wert):
        from pyodide.ffi import run_sync

        return run_sync(wert)
    return wert


@contextlib.contextmanager
def _pruefbedingungen(probe, senden):
    """Macht Zufall vorhersagbar und überspringt Wartezeiten, damit Lösungen prüfbar sind."""
    if probe is None:
        yield
        return
    folge = list(probe.get("zufall", []))
    original = random.randint, time.sleep

    def randint(a, b):
        if not folge:
            return a
        return folge.pop(0) if len(folge) > 1 else folge[0]

    def sleep(sekunden):
        senden("pause", str(float(sekunden)))

    random.randint, time.sleep = randint, sleep
    random.seed(1)
    try:
        yield
    finally:
        random.randint, time.sleep = original
        random.seed()


def _tkinter_vergessen():
    """Jeder Lauf beginnt mit einem frischen Nachbau, ohne Fenster vom letzten Mal."""
    for name in [n for n in sys.modules if n == "tkinter" or n.startswith("tkinter.")]:
        if getattr(sys.modules.get("tkinter"), "PYFAD", False):
            del sys.modules[name]


async def ausfuehren(code, eingabe, senden, lesen=None, probe=None, bruecke=None):
    """Gibt True zurück, wenn der Code ohne Fehler durchgelaufen ist.

    `probe` ist beim Prüfen einer Lösung ein JSON-Text mit »zufall« und »ereignisse«.
    """
    bremse = Bremse()
    ausgabe = Ausgabe("stdout", senden, bremse)
    fehlerausgabe = Ausgabe("stderr", senden, bremse)
    probe = None if probe is None else json.loads(probe)
    if probe is not None:
        bruecke = Probebruecke(probe.get("ereignisse", []), senden)

    # Damit Fehlermeldungen die betroffene Zeile zeigen.
    linecache.cache[DATEI] = (len(code), None, code.splitlines(True), DATEI)

    _tkinter_vergessen()
    sys.modules["_pyfad_fenster"] = types.SimpleNamespace(bruecke=bruecke)
    original_stdin = sys.stdin
    sys.stdin = Eingabe(eingabe, senden, lesen)
    try:
        with contextlib.redirect_stdout(ausgabe), contextlib.redirect_stderr(fehlerausgabe):
            with _pruefbedingungen(probe, senden):
                programm = compile(code, DATEI, "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
                ergebnis = eval(programm, {"__name__": "__main__"})
                if inspect.iscoroutine(ergebnis):
                    await ergebnis
                tkinter = sys.modules.get("tkinter")
                if getattr(tkinter, "PYFAD", False):
                    tkinter._nach_dem_programm()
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
        sys.modules.pop("_pyfad_fenster", None)
