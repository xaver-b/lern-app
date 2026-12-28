// Liest Funktionsterme wie "2x^2 - e^(-x)" und macht daraus eine rechnende Funktion.
const FN: Record<string, (x: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, sqrt: Math.sqrt, abs: Math.abs, wurzel: Math.sqrt };
export function term(q: string, name = 'x'): (x: number) => number {
  const t = q.replace(/,/g, '.').replace(/[·×]/g, '*').replace(/−/g, '-').replace(/π/g, 'pi').match(/\d+\.?\d*|[a-z]+|[-+*/^()]|\S/gi) ?? []; let i = 0;
  type F = (x: number) => number;
  const was = () => (t[i] === undefined ? 'Der Term ist unvollständig.' : `„${t[i]}“ verstehe ich an dieser Stelle nicht.`);
  const summe = (): F => { let a = produkt(); while (t[i] === '+' || t[i] === '-') { const p = t[i++] === '+', l = a, r = produkt(); a = p ? (x) => l(x) + r(x) : (x) => l(x) - r(x); } return a; };
  const produkt = (): F => { let a = vor(); for (;;) { const o = t[i]; if (o === '*' || o === '/') { i++; const l = a, r = vor(); a = o === '*' ? (x) => l(x) * r(x) : (x) => l(x) / r(x); } else if (o !== undefined && /^[\da-z(]/i.test(o)) { const l = a, r = hoch(); a = (x) => l(x) * r(x); } else return a; } };
  const vor = (): F => { if (t[i] === '-') { i++; const f = vor(); return (x) => -f(x); } if (t[i] === '+') i++; return hoch(); };
  const hoch = (): F => { const b = kern(); if (t[i] !== '^') return b; i++; const e = vor(); return (x) => b(x) ** e(x); };
  const kern = (): F => {
    const o = t[i]; if (o === undefined) throw new Error(was());
    if (/^\d/.test(o)) { i++; const n = +o; return () => n; }
    if (o === '(') { i++; const f = summe(); if (t[i] !== ')') throw new Error('Es fehlt eine schließende Klammer.'); i++; return f; }
    if (o === name) { i++; return (x) => x; } if (o === 'e') { i++; return () => Math.E; } if (o === 'pi') { i++; return () => Math.PI; }
    if (FN[o]) { i++; const g = FN[o]; if (t[i] !== '(') throw new Error(`Nach ${o} muss eine Klammer kommen.`); const f = kern(); return (x) => g(f(x)); }
    throw new Error(was());
  };
  const f = summe(); if (i < t.length) throw new Error(was()); return f;
}
/** Numerisches Integral (Simpson). */
export const integral = (f: (x: number) => number, a: number, b: number, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return (s * h) / 3; };
