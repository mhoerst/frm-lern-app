// Formelsammlung: Suche (alle Suchwörter müssen vorkommen, Umlaute/Groß-Klein egal).
export const norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');

export function haystack(f, cardsById = {}, unitTitle = '') {
  const parts = [f.name, f.tex, unitTitle, f.example, ...f.vars.flat(), ...f.cards.map((id) => cardsById[id]?.front || '')];
  return norm(parts.join(' ').replace(/\\[a-zA-Z]+/g, (m) => ' ' + m.slice(1) + ' '));
}

export function searchFormulas(formulas, query, { area = '', unit = '', cardsById = {}, unitTitles = {} } = {}) {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  return formulas.filter((f) => (!area || f.area === area) && (!unit || f.unit === unit)
    && (terms.length === 0 || (() => { const h = haystack(f, cardsById, unitTitles[f.unit]); return terms.every((t) => h.includes(t)); })()));
}

/** Formeln, die auf eine Karte verweisen. */
export const formulasForCard = (formulas, cardId) => formulas.filter((f) => f.cards.includes(cardId));
