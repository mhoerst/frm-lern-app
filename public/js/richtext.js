// Text mit **fett**, Zeilenumbrüchen sowie $Inline$- und $$Display$$-Formeln (KaTeX) sicher rendern.
export function tokenize(src) {
  const out = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let last = 0, m;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push({ type: 'text', value: src.slice(last, m.index) });
    out.push(m[1] !== undefined ? { type: 'math', display: true, value: m[1] } : { type: 'math', display: false, value: m[2] });
    last = re.lastIndex;
  }
  if (last < src.length) out.push({ type: 'text', value: src.slice(last) });
  return out;
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function formatText(s) {
  return escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
}

export function renderRich(src, katex) {
  return tokenize(String(src ?? '')).map((t) => {
    if (t.type === 'text') return formatText(t.value);
    if (!katex) return `<code>${escapeHtml(t.value)}</code>`;
    try {
      return katex.renderToString(t.value, { displayMode: t.display, throwOnError: true, output: 'html', strict: 'ignore' });
    } catch (e) {
      return `<code class="math-error" title="${escapeHtml(e.message)}">${escapeHtml(t.value)}</code>`;
    }
  }).join('');
}
