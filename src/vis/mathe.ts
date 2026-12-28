// Animationen für Mathematik. Jede besteht aus Reglern und einer Funktion, die daraus Bild und Text macht.
import { cdf, links, phi, pmf, rechts } from '../logik/stochastik';
import { integral, term } from '../logik/term';
import { de, schieber } from './schieber';
const z = (v: number) => `(${+v.toFixed(6)})`;
const st = (f: (x: number) => number, x: number, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
/** Tangente als Term */
const tang = (f: (x: number) => number, x: number, m = st(f, x)) => `${z(m)}*x+${z(f(x) - m * x)}`;
const vz = (v: number, n = 2) => (v < -1e-9 ? '− ' : '+ ') + de(Math.abs(v), n);
const lage = (v: number) => (Math.abs(v) < 5e-3 ? '0' : v > 0 ? 'positiv' : 'negativ');

export const eschar = schieber('eschar', {
  felder: [{ id: 'a', name: 'a', min: -0.5, max: 2, schritt: 0.1, wert: 0.5 }], lauf: 'a',
  zeige: ({ a }) => {
    const f = (x: number) => x * Math.exp(-a * x), h = 1 / a, da = Math.abs(a) > 1e-9;
    return { graph: `x -2 8 1\ny -3 4 1\nf.3 x/2.718281828 ; -2 8 | Ortskurve\nf x*2.718281828^(${z(-a)}*x) | f\n${da && h < 8 && h > -2.01 ? `punkt.2 ${h} ${f(h)} ${a > 0 ? 'H' : 'T'}\n` : ''}${a > 0 && 2 * h < 8 ? `punkt ${2 * h} ${f(2 * h)} W` : ''}`,
      text: `f<sub>a</sub>(x) = x·e<sup>−ax</sup> mit a = <b>${de(a)}</b>. ` + (da ? `f′(x) = (1 − ax)·e<sup>−ax</sup> ist null bei x = 1/a = ${de(h)}: ${a > 0 ? 'Hochpunkt' : 'Tiefpunkt'} (${de(h)} | ${de(f(h))}), Wendestelle 2/a = ${de(2 * h)}. ${a > 0 ? 'Für x → ∞ geht f gegen 0.' : 'Für negatives a wächst f nach rechts über alle Grenzen.'} Alle Extrempunkte liegen auf der Geraden y = x/e.` : 'Grenzfall: f(x) = x, eine Gerade ohne Extrempunkt.') };
  },
});

export const schar = schieber('schar', {
  felder: [{ id: 'a', name: 'a', min: -3, max: 4, schritt: 0.1, wert: -1 }], lauf: 'a',
  zeige: ({ a }) => {
    const f = (x: number) => x ** 3 - 3 * a * x, r = Math.sqrt(Math.max(a, 0));
    return { graph: `x -4 4 1\ny -10 10 2\nf.3 -2x^3 | Ortskurve\nf x^3-3*${z(a)}*x | f\n${a > 0 ? `punkt.2 ${-r} ${f(-r)} H\npunkt.2 ${r} ${f(r)} T` : ''}`,
      text: `f<sub>a</sub>(x) = x³ − 3a·x mit a = <b>${de(a)}</b>. ` + (a > 0 ? `f′(x) = 3x² − 3a hat die Nullstellen ±√a = ±${de(r)}. Hochpunkt (${de(-r)} | ${de(f(-r))}), Tiefpunkt (${de(r)} | ${de(f(r))}). Beide liegen auf der Ortskurve y = −2x³.` : a === 0 ? 'Grenzfall: f′(x) = 3x² ist nur bei 0 null, ohne Vorzeichenwechsel. Es gibt einen Terrassenpunkt.' : 'f′(x) = 3x² − 3a ist immer positiv. Der Graph steigt überall, es gibt keinen Extrempunkt.') };
  },
});

const FKT: Record<string, { n: string; f: string; F: string }> = {
  a: { n: 'f(x) = x² − 1', f: 'x^2-1', F: 'x^3/3-x' }, b: { n: 'f(x) = 2 − x', f: '2-x', F: '2x-x^2/2' }, c: { n: 'f(x) = 0,25x³ − x', f: '0.25x^3-x', F: 'x^4/16-x^2/2' },
};
export const stammfunktion = schieber('stammfunktion', {
  felder: [{ id: 'q', name: 'Funktion', wert: 'a', wahl: Object.entries(FKT).map(([k, v]) => [k, v.n]) }, { id: 'x', name: 'Stelle x', min: -3, max: 3, schritt: 0.1, wert: -2 }, { id: 'c', name: 'Konstante C', min: -2, max: 2, schritt: 0.5, wert: 0 }], lauf: 'x',
  zeige: ({ x, c }, { q }) => {
    const f = term(FKT[q].f), F0 = term(FKT[q].F), F = (t: number) => F0(t) + c, m = f(x);
    return { graph: `x -3.5 3.5 1\ny -4 4 1\nf.2 ${FKT[q].F}+${z(c)} | F\nf ${FKT[q].f} | f\nf.3 ${tang(F, x, m)} ; ${x - 0.8} ${x + 0.8}\nstrich.4 ${x} ${m} ${x} ${F(x)}\npunkt ${x} ${m}\npunkt.2 ${x} ${F(x)}`,
      text: `Bei x = ${de(x)} ist f(x) = <b>${de(m)}</b>. Genau diese Steigung hat F dort: F ${Math.abs(m) < 5e-3 ? 'hat eine waagrechte Tangente' : m > 0 ? 'steigt' : 'fällt'}. Die Konstante C verschiebt F nur nach oben oder unten, die Steigung ändert sich nicht.` };
  },
});

export const eableitung = schieber('eableitung', {
  felder: [{ id: 'b', name: 'Basis b', min: 1.2, max: 4, schritt: 0.01, wert: 2 }, { id: 'x', name: 'Stelle x', min: -2, max: 1.5, schritt: 0.1, wert: 1 }], lauf: 'b',
  zeige: ({ b, x }) => {
    const f = (t: number) => b ** t, k = Math.log(b), nah = Math.abs(b - Math.E) < 0.006;
    return { graph: `x -3 3 1\ny -1 7 1\nf.2 ${z(k)}*${z(b)}^x | Ableitung\nf ${z(b)}^x | bˣ\nf.3 ${tang(f, x, k * f(x))} ; ${x - 1} ${x + 1}\npunkt ${x} ${f(x)}\npunkt.2 ${x} ${k * f(x)}`,
      text: `f(x) = ${de(b)}ˣ. An der Stelle ${de(x)}: Funktionswert <b>${de(f(x), 3)}</b>, Steigung <b>${de(k * f(x), 3)}</b>. Steigung geteilt durch Funktionswert ist überall ${de(k, 3)} (= ln b). ${nah ? '<b>Jetzt liegen beide Graphen aufeinander: Die Basis ist e ≈ 2,718.</b>' : b < Math.E ? 'Die Ableitung liegt unter f. Vergrößere b.' : 'Die Ableitung liegt über f. Verkleinere b.'}` };
  },
});

export const epotenz = schieber('epotenz', {
  felder: [{ id: 'n', name: 'Exponent n', min: 1, max: 6, wert: 3 }, { id: 'x', name: 'Stelle x', min: 0.5, max: 30, schritt: 0.5, wert: 2 }], lauf: 'x',
  zeige: ({ n, x }) => {
    const q = x ** n / Math.exp(x), m = n ** n / Math.exp(n);
    return { graph: `x 0 30 5\ny 0 ${m * 1.2}\nachse x ; y\nf x^${n}*e^(-x) | xⁿ/eˣ\npunkt.2 ${x} ${q}`,
      text: `x = ${de(x)}: x<sup>${n}</sup> = ${x ** n > 1e6 ? (x ** n).toExponential(2).replace('.', ',').replace('e+', '·10^') : de(x ** n)}, eˣ = ${Math.exp(x) > 1e6 ? Math.exp(x).toExponential(2).replace('.', ',').replace('e+', '·10^') : de(Math.exp(x))}. Quotient: <b>${q < 1e-4 ? 'kleiner als 0,0001' : de(q, 4)}</b>. Anfangs kann die Potenz größer sein. Ab x = ${n} fällt der Quotient und geht gegen 0, egal wie groß n ist.` };
  },
});

export const wachstum = schieber('wachstum', {
  felder: [{ id: 'a', name: 'Startwert', min: 1, max: 10, wert: 4 }, { id: 'k', name: 'k', min: -0.5, max: 0.5, schritt: 0.01, wert: 0.2 }, { id: 't', name: 'Zeit t', min: 0, max: 10, schritt: 0.1, wert: 3 }], lauf: 't',
  zeige: ({ a, k, t }) => {
    const f = (x: number) => a * Math.exp(k * x), T = Math.LN2 / Math.abs(k || 1), max = Math.max(12, k > 0 ? Math.min(60, f(10) * 1.1) : a * 1.2);
    return { graph: `x 0 10.5 1\ny 0 ${max}\nachse t ; B\nf ${z(a)}*e^(${z(k)}*x) | B(t)\nf.3 ${tang(f, t, k * f(t))} ; ${Math.max(0, t - 1.5)} ${t + 1.5}\n${k && T <= 10 ? `strich.4 ${T} 0 ${T} ${f(T)}\nstrich.4 0 ${f(T)} ${T} ${f(T)}` : ''}\npunkt.2 ${t} ${f(t)}`,
      text: `B(t) = ${de(a)}·e<sup>${de(k)}·t</sup>. B(${de(t)}) = <b>${de(f(t))}</b>, momentane Änderungsrate B′ = k·B = <b>${de(k * f(t))}</b>. ${k > 0 ? `Verdopplungszeit ln 2 / k = ${de(T)} (gestrichelt).` : k < 0 ? `Halbwertszeit ln 2 / |k| = ${de(T)} (gestrichelt).` : 'Für k = 0 ändert sich nichts.'}` };
  },
});

export const sinus = schieber('sinus', {
  felder: [{ id: 'x', name: 'Stelle x', min: 0, max: 6.28, schritt: 0.02, wert: 0.5 }], lauf: 'x',
  zeige: ({ x }) => ({ graph: `x -0.5 6.8 1\ny -1.6 1.6 0.5\nf sin(x) | sin x\nf.2 cos(x) ; 0 ${Math.max(0.02, x)}\nf.3 ${tang(Math.sin, x, Math.cos(x))} ; ${x - 0.8} ${x + 0.8}\npunkt ${x} ${Math.sin(x)}\npunkt.2 ${x} ${Math.cos(x)} Steigung`,
    text: `x = ${de(x)}: sin x = ${de(Math.sin(x), 3)}, Steigung der Tangente <b>${de(Math.cos(x), 3)}</b>. Trägt man die Steigung an jeder Stelle auf, entsteht der Graph von cos x. Am Hochpunkt der Sinuskurve (π/2 ≈ 1,57) ist sie 0.` }),
});

export const sinusform = schieber('sinusform', {
  felder: [{ id: 'a', name: 'a', min: -3, max: 3, schritt: 0.1, wert: 2 }, { id: 'b', name: 'b', min: 0.25, max: 3, schritt: 0.05, wert: 1 }, { id: 'c', name: 'c', min: -3, max: 3, schritt: 0.1, wert: 0 }, { id: 'd', name: 'd', min: -2, max: 2, schritt: 0.1, wert: 0 }], lauf: 'c',
  zeige: ({ a, b, c, d }) => ({ graph: `x -4 10 1\ny -5 5 1\nf.4 sin(x)\nf ${z(a)}*sin(${z(b)}*(x-${z(c)}))+${z(d)} | f\nstrich.3 -4 ${d} 10 ${d}\nstrich.2 ${c} ${d} ${c + 2 * Math.PI / b} ${d}\npunkt.2 ${c} ${d}\n${c + 2 * Math.PI / b <= 10 ? `punkt.2 ${c + 2 * Math.PI / b} ${d}` : ''}`,
    text: `f(x) = ${de(a)}·sin(${de(b)}·(x ${vz(-c)})) ${vz(d)}. Amplitude |a| = <b>${de(Math.abs(a))}</b>, Periode 2π/b = <b>${de(2 * Math.PI / b)}</b>, Verschiebung um ${de(c)} in x-Richtung und ${de(d)} in y-Richtung.${a < 0 ? ' Weil a negativ ist, ist die Kurve zusätzlich gespiegelt.' : ''} Wertemenge [${de(d - Math.abs(a))}; ${de(d + Math.abs(a))}].${a === 0 ? ' Für a = 0 bleibt nur eine Gerade.' : ''}` }),
});

export const binomialv = schieber('binomialv', {
  felder: [{ id: 'n', name: 'n', min: 1, max: 60, wert: 20 }, { id: 'p', name: 'p', min: 0, max: 1, schritt: 0.01, wert: 0.4 }, { id: 'a', name: 'von k =', min: 0, max: 60, wert: 6 }, { id: 'b', name: 'bis k =', min: 0, max: 60, wert: 10 }], lauf: 'p',
  zeige: ({ n, p, a, b }) => {
    const w = Array.from({ length: n + 1 }, (_, k) => pmf(n, p, k)), m = Math.max(...w), mu = n * p, s = Math.sqrt(n * p * (1 - p)), i = w.reduce((q, v, k) => q + (k >= a && k <= b ? v : 0), 0);
    return { graph: `x -1 ${n + 1}\ny 0 ${m * 1.15}\nachse k ; P(X = k)\n${w.map((v, k) => (v > 1e-5 ? `balken${k >= a && k <= b ? '.2' : ''} ${k} ${v} 0.85` : '')).join('\n')}\nstrich.3 ${mu} 0 ${mu} ${m * 1.08}`,
      text: `Erwartungswert n·p = <b>${de(mu)}</b> (gestrichelt), Standardabweichung √(n·p·(1−p)) = <b>${de(s)}</b>. ${a > b ? 'Die untere Grenze liegt über der oberen, der Bereich ist leer.' : `P(${a} ≤ X ≤ ${b}) = <b>${de(i, 4)}</b> (hervorgehobene Säulen).`}` };
  },
});

export const signifikanz = schieber('signifikanz', {
  felder: [{ id: 'r', name: 'Test', wert: 'r', wahl: [['r', 'rechtsseitig, H₀: p ≤ p₀'], ['l', 'linksseitig, H₀: p ≥ p₀']] }, { id: 'n', name: 'n', min: 10, max: 200, schritt: 5, wert: 50 }, { id: 'p', name: 'p₀', min: 0.05, max: 0.95, schritt: 0.05, wert: 0.5 }, { id: 'a', name: 'Signifikanzniveau in %', min: 1, max: 10, wert: 5 }, { id: 'q', name: 'wahres p', min: 0.05, max: 0.95, schritt: 0.05, wert: 0.7 }], lauf: 'n',
  zeige: ({ n, p, a, q }, { r }) => {
    const re = r === 'r', k = re ? rechts(n, p, a / 100) : links(n, p, a / 100), in_ = (i: number) => (re ? i >= k : i <= k), P = (w: number) => (re ? 1 - cdf(n, w, k - 1) : cdf(n, w, k)), al = P(p), be = 1 - P(q), leer = re ? k > n : k < 0;
    const m = Math.max(...Array.from({ length: n + 1 }, (_, i) => Math.max(pmf(n, p, i), pmf(n, q, i)))), so = [p, q].flatMap((w) => [n * w - 4 * Math.sqrt(n * w * (1 - w)), n * w + 4 * Math.sqrt(n * w * (1 - w))]), x0 = Math.max(-1, Math.floor(Math.min(...so))), x1 = Math.min(n + 1, Math.ceil(Math.max(...so)));
    const passt = re ? q > p + 1e-9 : q < p - 1e-9;
    let g = `x ${x0} ${x1}\ny 0 ${m * 1.15}\nachse Treffer ; P\n`; for (let i = Math.max(0, x0); i <= Math.min(n, x1); i++) g += `balken${in_(i) ? '.2' : ''} ${i} ${pmf(n, p, i)} 0.9\n`;
    if (passt) for (let i = Math.max(0, x0); i < Math.min(n, x1); i++) g += `strecke.3 ${i} ${pmf(n, q, i)} ${i + 1} ${pmf(n, q, i + 1)}\n`;
    return { graph: g, text: (leer ? 'Der Ablehnungsbereich ist leer, n ist zu klein für dieses Niveau.' : `Ablehnungsbereich: {${re ? `${k}; …; ${n}` : `0; …; ${k}`}}. Risiko 1. Art höchstens <b>${de(al * 100)} %</b> (hervorgehobene Säulen).`) + ' ' + (passt ? `Ist in Wahrheit p = ${de(q)} (Linie), wird H₀ mit Wahrscheinlichkeit <b>${de(be * 100)} %</b> trotzdem nicht abgelehnt: Fehler 2. Art.` : `Bei wahrem p = ${de(q)} stimmt H₀, einen Fehler 2. Art gibt es dann nicht.`) };
  },
});

export const gebrochen = schieber('gebrochen', {
  felder: [{ id: 'n', name: 'Nullstelle des Nenners', min: -3, max: 3, schritt: 0.5, wert: 1 }, { id: 'h', name: 'Zähler', wert: '2', wahl: [['0', 'konstant: 2'], ['1', 'linear: 2x + 1'], ['2', 'quadratisch: x² + 1']] }, { id: 'e', name: 'Nenner', wert: '1', wahl: [['1', '(x − n)'], ['2', '(x − n)²']] }, { id: 'x', name: 'Stelle x', min: -12, max: 12, schritt: 0.1, wert: 6 }], lauf: 'x',
  zeige: ({ n, x }, { h, e }) => {
    const Z = ['2', '2x+1', 'x^2+1'][+h], f = (t: number) => term(Z)(t) / (t - n) ** +e, a = +h - +e, v = Math.abs(x - n) < 1e-9, y = v ? NaN : f(x);
    const N = +h === 1 && Math.abs(2 * n + 1) < 1e-9, As = a < 0 ? '0' : a === 0 ? (+h === 1 ? '2' : '1') : `x+${z(n)}`, asT = a < 0 ? 'y = 0' : a === 0 ? `y = ${As}` : `y = x ${n ? vz(n) : ''}`;
    const pol = N ? (+e === 1 ? 'Zähler und Nenner haben dieselbe Nullstelle, sie kürzt sich weg: hebbare Definitionslücke statt Polstelle.' : 'Ein Faktor kürzt sich weg, es bleibt eine Polstelle mit Vorzeichenwechsel.') : +e === 1 ? 'Der Nenner wechselt das Vorzeichen: Polstelle <b>mit</b> Vorzeichenwechsel.' : 'Der Nenner ist ein Quadrat: Polstelle <b>ohne</b> Vorzeichenwechsel.';
    return { graph: `x -12 12 2\ny -12 12 2\nf (${Z})/(x-${z(n)})^${e}\nf.3 ${As} | ${a > 0 ? 'schräge' : ''} Asymptote\n${N && +e === 1 ? '' : `strich.4 ${n} -12 ${n} 12`}\n${!v && Math.abs(y) < 12 ? `punkt.2 ${x} ${y}` : ''}`,
      text: `${v ? `Bei x = ${de(x)} ist f nicht definiert.` : `f(${de(x)}) = <b>${de(y, 3)}</b>, Abstand zur Asymptote ${asT} in y-Richtung: ${de(Math.abs(y - term(As)(x)), 3)}.`} ${pol}` };
  },
});

const UM: Record<string, { n: string; f: string; g: string; a: number; b: number; k: string }> = {
  w: { n: 'x² (x ≥ 0) und √x', f: 'x^2', g: 'sqrt(x)', a: 0, b: 2.6, k: '√x' }, e: { n: 'eˣ und ln x', f: 'e^x', g: 'ln(x)', a: -3, b: 1.7, k: 'ln x' }, l: { n: '2x − 1 und 0,5x + 0,5', f: '2x-1', g: '0.5x+0.5', a: -1.5, b: 3, k: '0,5x + 0,5' },
};
export const umkehr = schieber('umkehr', {
  felder: [{ id: 'q', name: 'Funktion', wert: 'w', wahl: Object.entries(UM).map(([k, v]) => [k, v.n]) }, { id: 'x', name: 'Punkt auf dem Graphen', min: 0, max: 100, wert: 60 }], lauf: 'x',
  zeige: ({ x }, { q }) => {
    const u = UM[q], f = term(u.f), a = u.a + ((u.b - u.a) * x) / 100, b = f(a), m = st(f, a);
    return { graph: `groesse 420 420\nx -3 6 1\ny -3 6 1\nf ${u.f} ; ${u.a} ${u.b} | f\nf.2 ${u.g} ; ${Math.max(f(u.a), -3) + 1e-3} 6 | f⁻¹\nf.4 x\nstrich.4 ${a} ${b} ${b} ${a}\npunkt ${a} ${b}\npunkt.2 ${b} ${a}`,
      text: `Punkt (${de(a)} | ${de(b)}) auf G<sub>f</sub>, Spiegelpunkt (${de(b)} | ${de(a)}) auf dem Graphen von ${u.k}. Steigung bei f: ${de(m)}. ${Math.abs(m) < 1e-3 ? 'Waagrechte Tangente, also hat die Umkehrfunktion dort eine <b>senkrechte</b> Tangente.' : `Steigung bei der Umkehrfunktion: <b>${de(1 / m)}</b>, der Kehrwert.`}` };
  },
});

export const lntangente = schieber('lntangente', {
  felder: [{ id: 'x', name: 'Stelle x', min: 0.2, max: 8, schritt: 0.1, wert: 2 }], lauf: 'x',
  zeige: ({ x }) => ({ graph: `x -0.5 9 1\ny -2.5 5 1\nf ln(x) ; 0.01 9 | ln x\nf.2 1/x ; ${Math.min(0.2, x)} ${x}\nf.3 ${tang(Math.log, x, 1 / x)} ; ${Math.max(-0.5, x - 1.5)} ${x + 1.5}\npunkt ${x} ${Math.log(x)}\npunkt.2 ${x} ${1 / x} Steigung`,
    text: `x = ${de(x)}: ln x = ${de(Math.log(x), 3)}, Steigung <b>${de(1 / x, 3)}</b> = 1/${de(x)}. Die Kurve steigt immer, aber immer langsamer.` }),
});

/** Punkt im Raum auf die Bildebene. d: Drehung um die x₃-Achse in Grad */
export const proj = (p: number[], d: number, k = 22) => { const a = (d * Math.PI) / 180, b = (k * Math.PI) / 180; return [-p[0] * Math.sin(a) + p[1] * Math.cos(a), p[2] * Math.cos(b) - (p[0] * Math.cos(a) + p[1] * Math.sin(a)) * Math.sin(b)]; };
const DREH = { id: 'd', name: 'Ansicht drehen', min: -60, max: 150, wert: 35 };
const raumBild = (d: number, L: number) => {
  const B = 440, H = 400, q = (B - 36) / (H - 36), zl = [`leer`, `groesse ${B} ${H}`, `x ${-L * q} ${L * q}`, `y ${-L} ${L}`], P = (p: number[]) => proj(p, d).map((v) => v.toFixed(4)).join(' ');
  const s = { l: (art: string, nr: number, a: number[], b: number[], t = '') => zl.push(`${art}.${nr} ${P(a)} ${P(b)}${t ? ' | ' + t : ''}`), p: (nr: number, a: number[], t = '') => zl.push(`punkt.${nr} ${P(a)} ${t}`), t: (nr: number, a: number[], t: string) => zl.push(`text.${nr} ${P(a)} ${t}`), g: () => zl.join('\n') };
  const l = L * 0.72; [[l, 0, 0], [0, l, 0], [0, 0, l]].forEach((e, i) => { s.l('pfeil', 4, e.map((v) => (i < 2 ? -v * 0.6 : -v * 0.3)), e); s.t(4, e.map((v) => v * 1.12), `x${'₁₂₃'[i]}`); });
  return s;
};
const kreuz = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], skal = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a: number[]) => Math.sqrt(skal(a, a));
const plus = (a: number[], b: number[], k = 1) => a.map((v, i) => v + k * b[i]), vek = (a: number[]) => `(${a.map((v) => de(v)).join(' | ')})`;

export const raum = schieber('raum', {
  felder: [...['a₁', 'a₂', 'a₃'].map((n, i) => ({ id: 'a' + i, name: n, min: -4, max: 4, wert: [2, 4, 0][i] })), ...['b₁', 'b₂', 'b₃'].map((n, i) => ({ id: 'b' + i, name: n, min: -4, max: 4, wert: [0, 1, 3][i] })), DREH], lauf: 'd',
  zeige: (w) => {
    const a = [w.a0, w.a1, w.a2], b = [w.b0, w.b1, w.b2], c = kreuz(a, b), s = raumBild(w.d, 6.5), O = [0, 0, 0], sum = plus(a, b), la = len(a), lb = len(b);
    [a, b].forEach((v) => { const g = [v[0], v[1], 0]; s.l('strich', 4, O, g); s.l('strich', 4, g, v); });
    s.l('strich', 3, a, sum); s.l('strich', 3, b, sum); if (len(sum)) s.l('pfeil', 3, O, sum); if (la) { s.l('pfeil', 1, O, a); s.t(1, a.map((v) => v * 1.12), 'a'); } if (lb) { s.l('pfeil', 2, O, b); s.t(2, b.map((v) => v * 1.12), 'b'); }
    const sk = skal(a, b), wi = la && lb ? (Math.acos(Math.max(-1, Math.min(1, sk / la / lb))) * 180) / Math.PI : NaN;
    return { graph: s.g(), text: `|a| = ${de(la)}, |b| = ${de(lb)}, a + b = ${vek(sum)}. Skalarprodukt a ∘ b = <b>${de(sk)}</b>${la && lb ? `, Winkel <b>${de(wi, 1)}°</b>${sk === 0 ? ' (rechter Winkel)' : ''}` : ' (Nullvektor: kein Winkel)'}. Vektorprodukt a × b = <b>${vek(c)}</b>, Fläche des Parallelogramms ${de(len(c))}${la && lb && !len(c) ? ': a und b sind parallel' : ''}.` };
  },
});

export const streifen = schieber('streifen', {
  felder: [{ id: 'q', name: 'Funktion', wert: 'a', wahl: [['a', '0,25x² + 1'], ['b', '√x + 1'], ['c', '4 − 0,2x²']] }, { id: 's', name: 'Rechtecke', wert: 'u', wahl: [['u', 'Untersumme'], ['o', 'Obersumme']] }, { id: 'n', name: 'Anzahl der Streifen', min: 1, max: 60, wert: 4 }], lauf: 'n',
  zeige: ({ n }, { q, s }) => {
    const t = { a: '0.25x^2+1', b: 'sqrt(x)+1', c: '4-0.2x^2' }[q]!, f = term(t), h = 4 / n, st = q !== 'c'; let U = 0, O = 0, g = '';
    for (let i = 0; i < n; i++) { const l = f(i * h), r = f((i + 1) * h), lo = Math.min(l, r), hi = Math.max(l, r); U += lo * h; O += hi * h; g += `balken.${s === 'u' ? 1 : 2} ${(i + 0.5) * h} ${s === 'u' ? lo : hi} ${h * 0.985}\n`; }
    const I = integral(f, 0, 4);
    return { graph: `x -0.5 5 1\ny 0 5.5 1\n${g}f.3 ${t} ; 0 4.6 | f`, text: `${n} Streifen der Breite ${de(h, 3)}: Untersumme <b>${de(U, 3)}</b>, Obersumme <b>${de(O, 3)}</b>, Unterschied ${de(O - U, 3)}. Dazwischen liegt das Integral von 0 bis 4: ${de(I, 3)}. Weil f hier ${st ? 'steigt' : 'fällt'}, steht der kleinste Wert jeweils ${st ? 'links' : 'rechts'} im Streifen.` };
  },
});

export const integralfunktion = schieber('integralfunktion', {
  felder: [{ id: 'q', name: 'Funktion', wert: 'a', wahl: [['a', '2 − x'], ['b', 'x² − 3'], ['c', '2·cos x']] }, { id: 'a', name: 'untere Grenze a', min: -2, max: 2, schritt: 0.5, wert: 0 }, { id: 'x', name: 'obere Grenze x', min: -3, max: 5, schritt: 0.1, wert: 1 }], lauf: 'x',
  zeige: ({ a, x }, { q }) => {
    const [t, F] = ({ a: ['2-x', '2x-x^2/2'], b: ['x^2-3', 'x^3/3-3x'], c: ['2cos(x)', '2sin(x)'] } as Record<string, string[]>)[q], f = term(t), G = term(F), I = (u: number) => G(u) - G(a);
    const l = Math.min(a, x), r = Math.max(a, x), n: number[] = [l]; for (let i = 1; i <= 400; i++) { const p = l + ((r - l) * (i - 1)) / 400, c = l + ((r - l) * i) / 400; if (f(p) * f(c) < 0) n.push((p + c) / 2); } n.push(r);
    const fl = n.slice(1).map((e, i) => (e - n[i] > 1e-6 ? `flaeche${f((e + n[i]) / 2) >= 0 ? '.1' : '.2'} ${t} ; ${n[i]} ${e}` : '')).join('\n');
    return { graph: `x -3.5 5.5 1\ny -5 5 1\n${fl}\nf ${t} | f\nf.3 ${F}-${z(G(a))} | I\npunkt.3 ${a} 0 a\nstrich.4 ${x} ${f(x)} ${x} ${I(x)}\npunkt.3 ${x} ${I(x)}`,
      text: `I(${de(x)}) = ∫ von ${de(a)} bis ${de(x)} = <b>${de(I(x), 3)}</b>. ${Math.abs(x - a) < 1e-9 ? 'Beide Grenzen sind gleich: Der Wert ist 0.' : `${x > a ? 'Flächen über der x-Achse zählen positiv, darunter negativ.' : 'Die obere Grenze liegt links von a: Alle Vorzeichen drehen sich um.'} f(${de(x)}) ist ${lage(f(x))}, also ${Math.abs(f(x)) < 5e-3 ? 'hat I dort eine waagrechte Tangente' : f(x) > 0 ? 'steigt I dort' : 'fällt I dort'}.`}` };
  },
});

export const rotation = schieber('rotation', {
  felder: [{ id: 'q', name: 'Funktion', wert: 'w', wahl: [['w', '√x'], ['k', '0,5x (Kegel)'], ['s', '1,5 + 0,5·sin(2x)']] }, { id: 'b', name: 'von 0 bis', min: 1, max: 5, schritt: 0.5, wert: 4 }, { id: 'n', name: 'Anzahl der Scheiben', min: 1, max: 40, wert: 5 }], lauf: 'n',
  zeige: ({ b, n }, { q }) => {
    const t = { w: 'sqrt(x)', k: '0.5x', s: '1.5+0.5sin(2x)' }[q]!, f = term(t), h = b / n; let V = 0, g = '';
    const m = 0.22; for (let i = 0; i < n; i++) { const r = f((i + 1) * h), x = i * h; V += Math.PI * r * r * h; if (r < 1e-9) continue; g += `strecke.1 ${x} ${r} ${x + h} ${r}\nstrecke.1 ${x} ${-r} ${x + h} ${-r}\n`; for (const e of [x, x + h]) { const p: string[] = []; for (let k = 0; k <= 20; k++) { const w = (k / 20) * 2 * Math.PI; p.push(`${(e + m * r * Math.cos(w)).toFixed(3)} ${(r * Math.sin(w)).toFixed(3)}`); } for (let k = 0; k < 20; k++) g += `strecke.1 ${p[k]} ${p[k + 1]}\n`; } }
    const I = Math.PI * integral((x) => f(x) ** 2, 0, b);
    return { graph: `x -0.7 6 1\ny -3 3 1\n${g}f.2 ${t} ; 0 ${b} | f`, text: `${n} ${n === 1 ? 'Scheibe' : 'Scheiben'} (Zylinder mit Radius f am rechten Rand): zusammen <b>${de(V, 3)}</b>. Exakt: π·∫(f(x))² dx von 0 bis ${de(b)} = <b>${de(I, 3)}</b>.` };
  },
});

export const glocke = schieber('glocke', {
  felder: [{ id: 'm', name: 'μ', min: -3, max: 3, schritt: 0.1, wert: 0 }, { id: 's', name: 'σ', min: 0.5, max: 3, schritt: 0.1, wert: 1 }, { id: 'a', name: 'von', min: -10, max: 10, schritt: 0.1, wert: -1 }, { id: 'b', name: 'bis', min: -10, max: 10, schritt: 0.1, wert: 1 }], lauf: 's',
  zeige: ({ m, s, a, b }) => {
    const t = `${z(1 / s / Math.sqrt(2 * Math.PI))}*e^(-(x-${z(m)})^2/${z(2 * s * s)})`, f = term(t);
    return { graph: `x -10 10 2\ny 0 0.85 0.2\nachse x ; φ\n${b > a ? `flaeche.2 ${t} ; ${a} ${b}` : ''}\nf ${t}\nstrich.4 ${m} 0 ${m} ${f(m)}\npunkt.3 ${m - s} ${f(m - s)}\npunkt.3 ${m + s} ${f(m + s)}`,
      text: `Hochpunkt bei μ = ${de(m)}, Wendestellen bei μ ± σ: ${de(m - s)} und ${de(m + s)} (Punkte). ${b > a ? `P(${de(a)} ≤ X ≤ ${de(b)}) = <b>${de(phi(b, m, s) - phi(a, m, s), 4)}</b>, das ist die Fläche.` : 'Die linke Grenze muss kleiner sein als die rechte.'} Die Gesamtfläche bleibt immer 1.` };
  },
});

export const lageVis = schieber('lage', {
  felder: [{ id: 'q', name: 'Beispiel', wert: 's', wahl: [['s', 'u = (1 | 1 | −2)'], ['p', 'u = (1 | −1 | 0)'], ['n', 'u = (1 | 1 | 2)']] }, { id: 'h', name: 'x₃ von A(0 | 0 | …)', min: 0, max: 4, schritt: 0.5, wert: 3 }, { id: 'l', name: 'λ', min: -3, max: 3, schritt: 0.1, wert: 1 }, DREH], lauf: 'l',
  zeige: ({ h, l, d }, { q }) => {
    const n = [1, 1, 2], c = 4, u = { s: [1, 1, -2], p: [1, -1, 0], n: [1, 1, 2] }[q]!, A = [0, 0, h], X = plus(A, u, l), s = raumBild(d, 5.5), un = skal(u, n), e = skal(n, X) - c;
    const E = (x: number, y: number) => [x, y, (c - x - y) / 2], ecken = [E(-3, -3), E(3, -3), E(3, 3), E(-3, 3)]; ecken.forEach((p, i) => s.l('strecke', 2, p, ecken[(i + 1) % 4])); for (const k of [-2, -1, 0, 1, 2]) { s.l('strich', 2, E(k, -3), E(k, 3)); s.l('strich', 2, E(-3, k), E(3, k)); }
    s.t(2, E(3, 3), 'E'); s.l('strecke', 1, plus(A, u, -3), plus(A, u, 3)); s.p(4, A, 'A'); s.p(3, X, 'X'); const la = un ? -(skal(n, A) - c) / un : NaN; if (un && Math.abs(la) <= 3) s.p(2, plus(A, u, la), 'S');
    const w = (Math.asin(Math.min(1, Math.abs(un) / len(u) / len(n))) * 180) / Math.PI;
    return { graph: s.g(), text: `E: x₁ + x₂ + 2x₃ − 4 = 0. X für λ = ${de(l)}: ${vek(X)}. Einsetzen in E ergibt <b>${de(e)}</b>${Math.abs(e) < 1e-9 ? ': X liegt in E' : ''}. ${un ? `Gleich 0 wird es für λ = ${de(la)}: Schnittpunkt S${vek(plus(A, u, la))}. Schnittwinkel ${de(w, 1)}°.` : Math.abs(e) < 1e-9 ? 'u ∘ n = 0 und A liegt in E: Die Gerade liegt ganz in E.' : `u ∘ n = 0: Der Wert ändert sich nie, die Gerade ist parallel zu E. Abstand ${de(Math.abs(e) / len(n))}.`}` };
  },
});

export const kugelebene = schieber('kugelebene', {
  felder: [{ id: 'r', name: 'Radius r', min: 1, max: 4, schritt: 0.5, wert: 3 }, { id: 'h', name: 'Ebene x₃ =', min: -4.5, max: 4.5, schritt: 0.1, wert: 1.5 }, DREH], lauf: 'h',
  zeige: ({ r, h, d }) => {
    const s = raumBild(d, 5.5), K = Math.abs(h), ring = (nr: number, f: (w: number) => number[], art = 'strecke') => { for (let i = 0; i < 48; i++) s.l(art, nr, f((i * Math.PI) / 24), f(((i + 1) * Math.PI) / 24)); };
    for (const k of [-60, -30, 0, 30, 60]) { const b = (k * Math.PI) / 180; ring(1, (w) => [r * Math.cos(b) * Math.cos(w), r * Math.cos(b) * Math.sin(w), r * Math.sin(b)]); }
    for (const k of [0, 45, 90, 135]) { const b = (k * Math.PI) / 180; ring(1, (w) => [r * Math.cos(w) * Math.cos(b), r * Math.cos(w) * Math.sin(b), r * Math.sin(w)]); }
    const e = [[-4, -4, h], [4, -4, h], [4, 4, h], [-4, 4, h]]; e.forEach((p, i) => s.l('strecke', 2, p, e[(i + 1) % 4])); s.p(4, [0, 0, 0], 'M'); s.l('strich', 4, [0, 0, 0], [0, 0, h]);
    const nah = Math.abs(K - r) < 0.05, q = Math.sqrt(Math.max(0, r * r - h * h)); if (nah) s.p(3, [0, 0, h]); else if (K < r) ring(3, (w) => [q * Math.cos(w), q * Math.sin(w), h]);
    return { graph: s.g(), text: `Kugel um den Ursprung mit r = ${de(r)}, Abstand der Ebene vom Mittelpunkt d = <b>${de(K)}</b>. ` + (nah ? '<b>d = r</b>: Die Ebene berührt die Kugel in einem Punkt (Tangentialebene).' : K < r ? `<b>d &lt; r</b>: Schnittkreis mit Radius √(r² − d²) = <b>${de(q)}</b>.` : '<b>d &gt; r</b>: kein gemeinsamer Punkt.') };
  },
});

export const extrem = schieber('extrem', {
  felder: [{ id: 'a', name: 'Seite des Kartons', min: 6, max: 20, wert: 12 }, { id: 'p', name: 'Einschnitt x in % der halben Seite', min: 1, max: 99, wert: 15 }], lauf: 'p',
  zeige: ({ a, p }) => {
    const x = (a * p) / 200, V = (t: number) => t * (a - 2 * t) ** 2, m = a / 6, k = 150 / a, y = x * k, W = 150;
    const svg = `<svg class="dia graph" viewBox="0 0 170 170" style="max-width:220px" role="img" aria-label="Karton mit Einschnitten"><rect class="g-a g1" x="10" y="10" width="${W}" height="${W}"/>${[[10, 10], [160 - y, 10], [10, 160 - y], [160 - y, 160 - y]].map(([u, v]) => `<rect class="g-b g2" x="${u.toFixed(1)}" y="${v.toFixed(1)}" width="${y.toFixed(1)}" height="${y.toFixed(1)}"/>`).join('')}<rect class="g-f g1 d-strich" x="${(10 + y).toFixed(1)}" y="${(10 + y).toFixed(1)}" width="${(W - 2 * y).toFixed(1)}" height="${(W - 2 * y).toFixed(1)}"/></svg>`;
    return { graph: `x 0 ${a / 2 + 0.3}\ny 0 ${V(m) * 1.15}\nachse x ; V\nf x*(${a}-2x)^2 ; 0 ${a / 2} | V(x)\nf.3 ${tang(V, x)} ; ${Math.max(0, x - a / 14)} ${Math.min(a / 2, x + a / 14)}\npunkt.2 ${x} ${V(x)}`, svg,
      text: `x = ${de(x)} cm: Boden ${de(a - 2 * x)} cm × ${de(a - 2 * x)} cm, Höhe ${de(x)} cm, Volumen <b>${de(V(x), 1)} cm³</b>. V′(x) = ${de(st(V, x), 1)}: ${Math.abs(x - m) < a / 400 ? '<b>Fast am Maximum.</b> Es liegt genau bei x = a/6, dort ist V′(x) = 0.' : x < m ? 'Ein größerer Einschnitt bringt noch mehr Volumen.' : 'Der Einschnitt ist schon zu groß.'}` };
  },
});
