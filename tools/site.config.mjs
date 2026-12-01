// Angaben zur veröffentlichten Seite. Nach Änderungen: npm run build
export default {
  /** Adresse der Seite, mit Schrägstrich am Ende. */
  adresse: 'https://thecraftedtech.github.io/pyfad/',
  /** Datum der letzten inhaltlichen Änderung (für die Sitemap). */
  stand: '2026-12-01',
  autor: { name: 'TheCraftedTech', adresse: 'https://thecraftedtech.github.io/' },
  quellcode: 'https://github.com/TheCraftedTech/pyfad',
  /** Alte Adresse → neue Adresse, damit Links auf umbenannte Lektionen weiter funktionieren. */
  weiterleitungen: {
    'python/variablen-datentypen/': 'python/erste-schritte/',
    'python/operatoren/': 'python/erste-schritte/#rechnen',
    'python/schleifen/': 'python/bedingungen-schleifen/',
  },
  /** Bestätigungs-Code der Google Search Console, falls diese Seite einzeln bestätigt wird. */
  googleVerifikation: '',
};
