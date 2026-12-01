/** Kurzform für document.createElement mit Attributen und Kindern. */
export function el(name, attribute = {}, ...kinder) {
  const element = document.createElement(name);
  for (const [schluessel, wert] of Object.entries(attribute)) {
    if (wert === false || wert === null || wert === undefined) continue;
    if (schluessel.startsWith('on')) element.addEventListener(schluessel.slice(2), wert);
    else element.setAttribute(schluessel, wert === true ? '' : wert);
  }
  element.append(...kinder.flat().filter((kind) => ![false, null, undefined, 0, ''].includes(kind)));
  return element;
}

/** Text mit `Code` in Backticks als Knotenliste, ohne innerHTML. */
export function mitCode(text) {
  return text.split(/`([^`]+)`/).map((teil, i) => (i % 2 ? el('code', {}, teil) : document.createTextNode(teil)));
}
