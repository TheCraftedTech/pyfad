// Volltextsuche über alle Einträge. Ohne DOM, damit sie testbar bleibt.

/** Kleinschreibung, Umlaute ausgeschrieben, Akzente entfernt: »Länge« findet auch »laenge«. */
export function normalisieren(text) {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

/** Alles Geschriebene eines Eintrags: Erklärung, Aufgabenpunkte, Hinweis und Tabelle. */
const fliesstext = ({ erklaerung, punkte, hinweis, tabelle }) =>
  [erklaerung, ...punkte, hinweis, ...(tabelle ? [tabelle.kopf, ...tabelle.zeilen].flat() : [])]
    .join(' ')
    .replaceAll('`', '');

export function indexBauen(lektionen) {
  return lektionen.flatMap((lektion) =>
    lektion.eintraege.map((eintrag) => ({
      lektion,
      eintrag,
      felder: [
        { gewicht: 50, text: normalisieren(eintrag.titel) },
        { gewicht: 20, text: normalisieren(eintrag.stichworte.join(' ')) },
        { gewicht: 10, text: normalisieren(fliesstext(eintrag)) },
        { gewicht: 3, text: normalisieren(`${eintrag.syntax}\n${eintrag.beispiel}`) },
        { gewicht: 1, text: normalisieren(lektion.titel) },
      ],
    })),
  );
}

/** Jeder Suchbegriff muss vorkommen. Treffer im Titel stehen vorne. */
export function suchen(index, anfrage) {
  const begriffe = normalisieren(anfrage).split(/\s+/).filter(Boolean);
  if (!begriffe.length) return [];

  const treffer = [];
  index.forEach(({ lektion, eintrag, felder }, position) => {
    let punkte = 0;
    for (const begriff of begriffe) {
      let beste = 0;
      for (const { gewicht, text } of felder) {
        if (!text.includes(begriff)) continue;
        const amAnfang = gewicht === 50 && text.startsWith(begriff);
        beste = Math.max(beste, amAnfang ? 100 : gewicht);
      }
      if (!beste) return;
      punkte += beste;
    }
    treffer.push({ lektion, eintrag, punkte, position });
  });

  return treffer.sort((a, b) => b.punkte - a.punkte || a.position - b.position);
}
