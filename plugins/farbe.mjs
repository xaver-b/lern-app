// Einfache Hervorhebung für Java und Prolog, beim Bauen und zur Laufzeit.
const W = 'abstract boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new null package private protected public record return short static super switch synchronized this throw throws true false try void while volatile var'.split(' ');
const RE = /(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(\d[\d_]*(?:\.\d+)?)\b|(@\w+)|\b([A-Za-zÄÖÜäöüß_]\w*)\b/g;
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function farbe(code) {
  let r = '', p = 0;
  for (const m of code.matchAll(RE)) {
    r += e(code.slice(p, m.index)); p = m.index + m[0].length;
    const k = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'z' : m[4] ? 'a' : W.includes(m[5]) ? 'w' : /^[A-ZÄÖÜ]/.test(m[5]) ? 't' : code[p] === '(' ? 'm' : '';
    r += k ? `<span class="j-${k}">${e(m[0])}</span>` : e(m[0]);
  }
  return r + e(code.slice(p));
}
