// Verwandte Begriffe: Wer links sucht, findet auch die Befehle rechts.
// Alles klein und ohne Umlaute (ae, oe, ue, ss).

const GRUPPEN = {
  'schleife schleifen loop wiederholen wiederholung wiederholt': 'for while range break continue schleife',
  'bedingung bedingungen wenn verzweigung entscheidung abfrage': 'if else elif bedingung',
  'vergleich vergleichen gleich ungleich groesser kleiner': 'vergleichsoperatoren if',
  'logik verknuepfen': 'and or not',
  'ausgabe ausgeben anzeigen drucken': 'print',
  'eingabe eingeben einlesen tastatur': 'input',
  'text texte zeichenkette zeichenketten wort woerter buchstabe buchstaben': 'string str upper lower split replace',
  'zahl zahlen': 'int float round rechnen',
  'kommazahl dezimalzahl': 'float round',
  'ganzzahl ganzzahlen': 'int',
  'umwandeln umwandlung konvertieren casting': 'int float str typumwandlung',
  'rechnen rechnung mathe mathematik addieren': 'operator math rechnen',
  'liste listen array arrays feld sammlung': 'liste list append',
  'anhaengen hinzufuegen einfuegen': 'append insert add',
  'loeschen entfernen': 'remove pop del delete clear',
  'sortieren sortierung ordnen': 'sort sorted reverse',
  'laenge anzahl': 'len count',
  'zaehlen zaehler': 'range count len enumerate',
  'woerterbuch dictionary dictionaries schluessel zuordnung': 'dict keys values items get',
  'menge mengen doppelte': 'set',
  'tupel paar': 'tuple tupel',
  'funktion funktionen methode methoden unterprogramm': 'def return funktion parameter',
  'rueckgabe zurueckgeben ergebnis': 'return',
  'fehler fehlermeldung ausnahme absturz exception bug': 'try except raise error traceback debuggen',
  'zufall zufallszahl wuerfel wuerfeln losen': 'random randint choice shuffle',
  'warten pause verzoegerung sekunden': 'sleep time',
  'zeit uhrzeit datum kalender': 'time datetime date',
  'datei dateien speichern laden': 'open with read write datei json',
  'klasse klassen objekt objekte objektorientiert oop vererbung': 'class self init klasse',
  'fenster gui oberflaeche grafik app': 'tkinter tk window mainloop',
  'knopf schaltflaeche button klick': 'button command',
  'eingabefeld textfeld': 'entry',
  'beschriftung': 'label',
  'zeichnen malen formen': 'canvas',
  'modul module bibliothek importieren': 'import modul random math time',
  'kommentar kommentare notiz': 'raute kommentar docstring',
  'wahr falsch wahrheitswert wahrheitswerte': 'bool boolean true false',
  'variable variablen speicherplatz zuweisen': 'variable zuweisung',
  'typ datentyp datentypen': 'type int float str bool',
  'einruecken einrueckung': 'einrueckung if for while def',
  'format formatieren formatierung': 'f-strings format end sep',
};

/** @type {Map<string, string[]>} */
export const SYNONYME = new Map(
  Object.entries(GRUPPEN).flatMap(([begriffe, verwandt]) =>
    begriffe.split(' ').map((begriff) => [begriff, verwandt.split(' ')]),
  ),
);
