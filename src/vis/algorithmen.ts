import { baumBild, diagramm, esc, sequenz, syntaxbild, type BaumK, type Kante, type Knoten, type Nachricht } from '../zeichnen';
import { $, beimVerlassen } from '../hilfen';
import { natur, plan, tabelle, zahl, zahlen, type Schritt, type Vis } from './spieler';
import { AUTOMATEN, EBNF, MASCHINEN } from './beispiele';
import { istDeterministisch, laufAutomat, leseAutomat, type Automat } from '../logik/automat';
import { laufTm, leseTm } from '../logik/turing';
import { erkennt, leseEbnf } from '../logik/ebnf';

const n0 = (x: number) => x.toLocaleString('de-DE');
// ---------- Sortieren ----------
const S = 'heft/sortieren/Sortierer.java#';
type Sort = { feld: number[]; an: number[]; fertig: number[]; vgl: number; z: string; text: string; stapel?: string[]; vergleich?: boolean };
export function bubble(ein: number[]): Sort[] {
  const f = [...ein], r: Sort[] = []; let vgl = 0; const fertig: number[] = [];
  const m = (z: string, text: string, an: number[], vergleich = false) => r.push({ feld: [...f], an, fertig: [...fertig], vgl, z: `${S}bubble@${z}`, text, vergleich });
  for (let i = 0; i < f.length - 1; i++) {
    m('b1', `Durchgang ${i + 1} beginnt. Das größte übrige Element wandert nach hinten.`, []);
    for (let j = 0; j < f.length - 1 - i; j++) {
      vgl++; const t = f[j] > f[j + 1]; m('b3', `Ist ${f[j]} größer als ${f[j + 1]}? ${t ? 'Ja, tauschen.' : 'Nein.'}`, [j, j + 1], true);
      if (t) { [f[j], f[j + 1]] = [f[j + 1], f[j]]; m('b6', `${f[j + 1]} und ${f[j]} sind getauscht.`, [j, j + 1]); }
    }
    fertig.push(f.length - 1 - i);
  }
  fertig.push(0); m('', `Fertig sortiert mit <b>${vgl}</b> Vergleichen.`, []); return r;
}
export function merge(ein: number[]): Sort[] {
  const f = [...ein], r: Sort[] = [], st: string[] = []; let vgl = 0;
  const m = (z: string, text: string, an: number[], vergleich = false) => r.push({ feld: [...f], an, fertig: [], vgl, z: `${S}merge@${z}`, text, stapel: [...st], vergleich });
  const g = (a: number, b: number) => { // b exklusiv
    st.push(`mergesort([${f.slice(a, b).join(', ')}])`); const alle = Array.from({ length: b - a }, (_, i) => a + i);
    if (b - a <= 1) { m('m2', 'Ein Element ist schon sortiert.', alle); st.pop(); return; }
    const c = a + Math.floor((b - a) / 2); m('m3', `Teilen in [${f.slice(a, c).join(', ')}] und [${f.slice(c, b).join(', ')}].`, alle); g(a, c); g(c, b);
    const l = f.slice(a, c), q = f.slice(c, b); let i = 0, j = 0; m('m6', `[${l.join(', ')}] und [${q.join(', ')}] sind jeweils sortiert und werden gemischt.`, alle);
    const neu: number[] = [];
    while (neu.length < b - a) {
      const beide = i < l.length && j < q.length; if (beide) vgl++; const li = j === q.length || (i < l.length && l[i] <= q[j]);
      const text = beide ? `Vergleiche ${l[i]} und ${q[j]}: <b>${li ? l[i] : q[j]}</b> kommt als Nächstes.` : `Nur noch eine Hälfte übrig: <b>${li ? l[i] : q[j]}</b> wird übernommen.`;
      neu.push(li ? l[i++] : q[j++]); const zwischen = [...neu, ...l.slice(i), ...q.slice(j)]; zwischen.forEach((x, k) => (f[a + k] = x)); m(li ? 'm8' : 'm9', text, [a + neu.length - 1], beide);
    }
    st.pop();
  };
  g(0, f.length); m('', `Fertig sortiert mit <b>${vgl}</b> Vergleichen.`, []); r[r.length - 1].fertig = f.map((_, i) => i); return r;
}
export const sortieren = plan('sortieren', {
  felder: [{ id: 'a', name: 'Verfahren', art: 'wahl', wert: 'beide', wahl: [['beide', 'Wettlauf: beide zugleich'], ['bubble', 'Bubblesort'], ['merge', 'Mergesort']] }, { id: 'l', name: 'Zahlen', wert: '7, 3, 9, 1, 8, 2, 6, 5', breit: 30 }],
  lauf: (w) => {
    const l = zahlen(w.l, 16, 'Zahlen', 0, 99); if (l.length < 2) throw new Error('Gib mindestens zwei Zahlen ein.'); const mx = Math.max(...l, 1);
    const bild = (s: Sort, t: string) => `<h4>${t}: ${s.vgl} Vergleiche</h4><svg class="dia" viewBox="0 0 ${l.length * 40 + 10} 168" style="max-width:${l.length * 40 + 10}px" role="img" aria-label="Balken">${s.feld.map((x, i) => { const h = 12 + (x / mx) * 120; return `<g class="d-knoten ${s.an.includes(i) ? 'aktiv' : s.fertig.includes(i) ? 'fertig' : ''}"><rect x="${8 + i * 40}" y="${142 - h}" width="32" height="${h}" rx="3"/></g><text x="${24 + i * 40}" y="161">${x}</text>`; }).join('')}</svg>`;
    if (w.a !== 'beide') return (w.a === 'bubble' ? bubble : merge)(l).map((s): Schritt => ({ text: s.text, z: s.z.replace(/@$/, ''), stapel: s.stapel, bild: bild(s, w.a === 'bubble' ? 'Bubblesort' : 'Mergesort') }));
    const [b, m] = [bubble(l), merge(l)].map((r) => [r[0], ...r.filter((x) => x.vergleich), r[r.length - 1]]), n = Math.max(b.length, m.length);
    return Array.from({ length: n }, (_, i): Schritt => { const x = b[Math.min(i, b.length - 1)], y = m[Math.min(i, m.length - 1)]; return { bild: bild(x, 'Bubblesort') + bild(y, 'Mergesort'), text: i === 0 ? 'Pro Schritt macht jedes Verfahren einen Vergleich.' : i === n - 1 ? `Bubblesort braucht <b>${x.vgl}</b> Vergleiche, Mergesort <b>${y.vgl}</b>. Bei 1000 Zahlen wären es 499 500 gegen höchstens 8 977.` : `${i >= b.length - 1 ? 'Bubblesort ist fertig.' : 'Bubblesort: ' + x.text} ${i >= m.length - 1 ? '<b>Mergesort ist fertig.</b>' : 'Mergesort: ' + y.text}` }; });
  },
});

// ---------- Landau ----------
const FUNK: [string, string, (n: number) => number][] = [['O(log n)', 'log₂ n', (n) => Math.log2(n)], ['O(n)', 'n', (n) => n], ['O(n log n)', 'n · log₂ n', (n) => n * Math.log2(n)], ['O(n²)', 'n²', (n) => n * n], ['O(2ⁿ)', '2ⁿ', (n) => 2 ** n]];
export const dauer = (ops: number) => { const s = ops / 1e9; if (s < 1e-6) return `${n0(+(s * 1e9).toPrecision(3))} ns`; if (s < 1e-3) return `${n0(+(s * 1e6).toPrecision(3))} µs`; if (s < 1) return `${n0(+(s * 1e3).toPrecision(3))} ms`; if (s < 60) return `${n0(+s.toPrecision(3))} s`; if (s < 3600) return `${n0(+(s / 60).toPrecision(3))} min`; if (s < 86400) return `${n0(+(s / 3600).toPrecision(3))} h`; if (s < 31557600) return `${n0(+(s / 86400).toPrecision(3))} Tage`; const j = s / 31557600; return j < 1e6 ? `${n0(+j.toPrecision(3))} Jahre` : Number.isFinite(j) ? `rund 10^${Math.floor(Math.log10(j))} Jahre` : 'unvorstellbar lange'; };
/** Kleinstes n0, ab dem a·n² + b·n + c ≤ k·n² für alle größeren n gilt. */
export const abWann = (a: number, b: number, c: number, k: number) => { if (k < a || (k === a && (b > 0 || (b === 0 && c > 0)))) return undefined; for (let n = 1; n < 1e6; n++) { const f = (m: number) => a * m * m + b * m + c <= k * m * m; if (f(n) && (k === a || n >= b / (2 * (k - a)))) return n; } };
export const landau: Vis = (box) => {
  const w: Record<string, number> = { n: 20, a: 3, b: 5, d: 2, c: 4 };
  const reg = (k: string, n: string, a: number, b: number) => `<label>${n} <output data-o="${k}"></output><input type="range" name="${k}" min="${a}" max="${b}" value="${w[k]}"></label>`;
  box.innerHTML = `<h3>Wie schnell wächst was?</h3><div class="v-ein">${reg('n', 'größtes n', 5, 60)}</div><div class="v-bild v-b1"></div><div class="v-t1"></div><h3>Was bedeutet O(n²)?</h3><p>f liegt in O(n²), wenn es Zahlen c und n₀ gibt, sodass ab n₀ immer f(n) ≤ c · n² gilt. Stell f und c ein.</p><div class="v-ein">${reg('a', 'a', 1, 9)}${reg('b', 'b', 0, 20)}${reg('d', 'd', 0, 50)}${reg('c', 'c', 1, 15)}</div><div class="v-text"></div><div class="v-bild v-b2"></div>`;
  const zeige = () => {
    for (const k in w) $(`[data-o=${k}]`, box).textContent = String(w[k]);
    const N = w.n, hoch = 230, X = (n: number) => 46 + (n / N) * 400, mY = N * N, Y = (v: number) => hoch - (Math.min(v, mY * 1.05) / mY) * 205;
    const linie = (f: (n: number) => number, max: number, y: (v: number) => number, x: (n: number) => number, bis: number) => { const p: string[] = []; for (let i = 0; i <= 200; i++) { const n = 1 + (i / 200) * (bis - 1), v = f(n); p.push(`${x(n).toFixed(1)},${y(Math.min(v, max)).toFixed(1)}`); if (v > max) break; } return p; };
    let marken: number[] = []; const platz = (y: number) => { while (marken.some((m) => Math.abs(m - y) < 15)) y -= 15; marken.push(y); return y; };
    $('.v-b1', box).innerHTML = `<svg class="dia" viewBox="0 0 560 262" style="max-width:640px;min-width:440px" role="img" aria-label="Wachstum im Vergleich"><path class="d-kante" d="M46 14V${hoch}H456"/><text x="22" y="24">${n0(mY)}</text><text x="32" y="${hoch + 5}">0</text><text x="450" y="252">n=${N}</text>${FUNK.map(([o, , f], i) => { const p = linie(f, mY, Y, X, N), e = p[p.length - 1].split(','); return `<polyline class="v-l v-l${i}" points="${p.join(' ')}"/><text class="d-links v-n${i}" style="text-anchor:start" x="${+e[0] + 7}" y="${platz(+e[1] + (i === 4 ? 0 : 4))}">${o}</text>`; }).join('')}</svg>`;
    marken = []; $('.v-t1', box).innerHTML = `<p class="leise">Dauer bei einer Milliarde Schritten pro Sekunde:</p>${tabelle(['Klasse', 'n = 10', `n = ${N}`, 'n = 1000', 'n = 1 000 000'], FUNK.map(([o, , f]) => [o, ...[10, N, 1000, 1e6].map((n) => dauer(f(n)))]))}`;
    const { a, b, d, c } = w, st = abWann(a, b, d, c), B = Math.max(12, Math.min(60, (st ?? 10) * 1.6)), f = (n: number) => a * n * n + b * n + d, g = (n: number) => c * n * n, M = Math.max(f(B), g(B)), x2 = (n: number) => 46 + (n / B) * 400, y2 = (v: number) => 210 - (v / M) * 190;
    $('.v-b2', box).innerHTML = `<svg class="dia" viewBox="0 0 560 245" style="max-width:640px;min-width:440px" role="img" aria-label="f und Schranke"><path class="d-kante" d="M46 14V210H456"/>${st && st <= B ? `<path class="d-kante d-strich" d="M${x2(st)} 14V210"/><text x="${x2(st)}" y="230">n₀=${st}</text>` : ''}<polyline class="v-l v-l3" points="${linie(f, M, y2, x2, B).join(' ')}"/><polyline class="v-l v-l1" stroke-dasharray="7 5" points="${linie(g, M, y2, x2, B).join(' ')}"/><text class="v-n3" style="text-anchor:start" x="456" y="${y2(f(B)) + (f(B) >= g(B) ? 2 : 14)}">f(n)</text><text class="v-n1" style="text-anchor:start" x="456" y="${y2(g(B)) + (g(B) > f(B) ? 2 : 14)}">c · n²</text></svg>`;
    $('.v-text', box).innerHTML = `f(n) = ${a}n² + ${b}n + ${d} und die Schranke ${c}n². ${st ? `Ab <b>n₀ = ${st}</b> liegt f nie mehr darüber. Also ist f in O(n²).` : `Mit c = ${c} klappt es nie. <b>Wähle ein größeres c</b>, jedes c über ${a} reicht irgendwann.`}`;
  };
  box.addEventListener('input', (e) => { const t = e.target as HTMLInputElement; if (t.name in w) { w[t.name] = +t.value; zeige(); } }); zeige();
};

// ---------- Rucksack ----------
interface Ding { n: string; g: number; w: number }
const dinge = (s: string): Ding[] => s.split(/[;\n]+/).map((x) => x.trim()).filter(Boolean).map((x) => { const m = x.split(/\s+/); if (m.length !== 3 || m[0].length > 10) throw new Error(`„${x}“ verstehe ich nicht. Muster: Zelt 5 30`); return { n: m[0], g: zahl(m[1], m[0] + ', Gewicht', 1, 99), w: zahl(m[2], m[0] + ', Wert', 0, 999) }; });
export const rucksack = plan('rucksack', {
  felder: [{ id: 'v', name: 'Verfahren', art: 'wahl', wert: 'alle', wahl: [['alle', 'alle Möglichkeiten (Brute-Force)'], ['rek', 'rekursiv wie im Java-Code'], ['greedy', 'Greedy nach Wert pro Gewicht']] }, { id: 'd', name: 'Gegenstände: Name Gewicht Wert', wert: 'A 6 30; B 5 20; C 5 19', breit: 34 }, { id: 'k', name: 'Tragkraft', art: 'zahl', wert: '10' }],
  lauf: (w) => {
    const d = dinge(w.d), K = zahl(w.k, 'Tragkraft', 1, 200), s: Schritt[] = [], max = w.v === 'rek' ? 4 : w.v === 'alle' ? 6 : 10; if (!d.length || d.length > max) throw new Error(`Bei diesem Verfahren sind 1 bis ${max} Gegenstände möglich, sonst werden es zu viele Schritte.`);
    let best = -1, bs: number[] = [];
    const werte = Array.from({ length: 2 ** d.length }, (_, m) => { const i = d.map((_, j) => j).filter((j) => (m >> (d.length - 1 - j)) & 1), g = i.reduce((a, j) => a + d[j].g, 0), v = i.reduce((a, j) => a + d[j].w, 0); return { i, g, v, ok: g <= K }; });
    const opt = Math.max(...werte.filter((x) => x.ok).map((x) => x.v)), nm = (i: number[]) => i.map((j) => esc(d[j].n)).join(', ') || 'nichts';
    const bild = (i: number[], an = -1) => { const g = i.reduce((a, j) => a + d[j].g, 0), M = Math.max(K, g), q = 420 / M; let x = 10; return `<h4>Rucksack: ${g} von ${K} belegt</h4><svg class="dia" viewBox="0 0 440 78" style="max-width:520px" role="img" aria-label="Füllung"><rect class="v-rahmen" x="10" y="10" width="${K * q}" height="44"/>${i.map((j) => { const b = d[j].g * q, r = `<g class="d-knoten ${g > K ? 'rot' : 'neu'}"><rect x="${x}" y="12" width="${b}" height="40"/><text x="${x + b / 2}" y="37">${esc(d[j].n)}</text></g>`; x += b; return r; }).join('')}<path class="d-kante aktiv" d="M${10 + K * q} 4V62"/></svg>${tabelle(['Gegenstand', 'Gewicht', 'Wert', 'Wert je Gewicht'], d.map((o) => [esc(o.n), o.g, o.w, n0(+(o.w / o.g).toFixed(2))]), an)}`; };
    if (w.v === 'alle') {
      s.push({ text: `Bei ${d.length} Gegenständen gibt es 2<sup>${d.length}</sup> = <b>${2 ** d.length}</b> Auswahlen. Alle werden geprüft.`, bild: bild([]) });
      werte.forEach((x, m) => { const neu = x.ok && x.v > best; if (neu) { best = x.v; bs = x.i; } s.push({ bild: bild(x.i), text: `Auswahl ${m + 1}: ${nm(x.i)}, Gewicht ${x.g}. ${x.ok ? `Wert ${x.v}${neu ? ', <b>neuer Bestwert</b>.' : '.'}` : 'Zu schwer.'} Bisher am besten: ${nm(bs)} mit ${best}.` }); });
      s.push({ text: `Beste Auswahl: <b>${nm(bs)}</b> mit Wert <b>${best}</b>. Mit jedem weiteren Gegenstand verdoppelt sich der Aufwand.`, bild: bild(bs) });
    } else if (w.v === 'greedy') {
      const o = d.map((_, j) => j).sort((a, b) => d[b].w / d[b].g - d[a].w / d[a].g); let frei = K; const i: number[] = []; s.push({ text: `Reihenfolge nach Wert je Gewicht: ${nm(o)}.`, bild: bild([]) });
      for (const j of o) { const p = d[j].g <= frei; if (p) { i.push(j); frei -= d[j].g; } s.push({ bild: bild(i, j), text: `<b>${esc(d[j].n)}</b> (Gewicht ${d[j].g}) ${p ? `passt. Frei bleiben ${frei}.` : `passt nicht mehr, frei sind nur ${frei}.`}` }); }
      const v = i.reduce((a, j) => a + d[j].w, 0); s.push({ bild: bild(i), text: `Greedy erreicht <b>${v}</b>. ${v < opt ? `Das Optimum ist aber <b>${opt}</b> mit ${nm(werte.find((x) => x.ok && x.v === opt)!.i)}.` : 'Das ist hier auch das Optimum. Garantiert ist das nicht.'}` });
    } else {
      const st: string[] = []; let wurzel: BaumK | undefined; const stk: BaumK[] = [], c = 'heft/rucksack/Rucksack.java#brute';
      const m = (z: string, text: string) => { const a = stk[stk.length - 1]; if (a) a.kl = 'aktiv'; s.push({ z: `${c}@${z}`, text, stapel: [...st], bild: `<h4>Aufrufbaum: links ohne, rechts mit dem Gegenstand</h4>${natur(baumBild(wurzel!, 'Aufrufbaum'))}` }); if (a) a.kl = ''; };
      const g = (i: number, p: number, kt?: string): number => {
        const k: BaumK = { t: `${i},${p}`, kt }; if (stk.length) (stk[stk.length - 1].kinder ??= []).push(k); else wurzel = k; stk.push(k); st.push(`besterWert(${i}, ${p})`); let r: number;
        m('r1', `Gegenstände ab Nummer ${i}, Platz ${p}. ${i === d.length ? 'Keiner mehr übrig.' : `Nächster: ${esc(d[i].n)}.`}`);
        if (i === d.length) { r = 0; m('r2', 'Abbruchbedingung: Wert 0.'); }
        else { m('r3', `Erst einmal ohne ${esc(d[i].n)}.`); const o = g(i + 1, p, 'ohne'); if (d[i].g > p) { r = o; m('r5', `${esc(d[i].n)} wiegt ${d[i].g}, das passt nicht in ${p}. Ergebnis ${o}.`); } else { m('r6', `Jetzt mit ${esc(d[i].n)}: Platz sinkt auf ${p - d[i].g}.`); const e = d[i].w + g(i + 1, p - d[i].g, 'mit'); r = Math.max(o, e); m('r7', `Ohne: ${o}, mit: ${e}. Besser ist <b>${r}</b>.`); } }
        k.t = `${i},${p}=${r}`; k.kl = 'fertig'; stk.pop(); st.pop(); return r;
      };
      const r = g(0, K); s.push({ z: c, stapel: [], text: `Der beste Gesamtwert ist <b>${r}</b>.`, bild: `<h4>Aufrufbaum</h4>${natur(baumBild(wurzel!, 'Aufrufbaum'))}` });
    }
    return s;
  },
});

// ---------- Rundreise ----------
type Ort = { n: string; x: number; y: number };
export const reise = plan('rundreise', {
  felder: [{ id: 'v', name: 'Verfahren', art: 'wahl', wert: 'nah', wahl: [['nah', 'Greedy: immer zum nächsten Ort'], ['alle', 'alle Rundreisen (Brute-Force)']] }, { id: 'o', name: 'Orte: Name x y (0 bis 10)', wert: 'A 3 7; B 6 8; C 6 6; D 3 5; E 3 9; F 7 4', breit: 38 }],
  hinweis: 'Gerechnet wird mit der Luftlinie. Der erste Ort ist Start und Ziel.',
  lauf: (w) => {
    const o: Ort[] = w.o.split(/[;\n]+/).map((x) => x.trim()).filter(Boolean).map((x) => { const m = x.split(/\s+/); if (m.length !== 3 || m[0].length > 3) throw new Error(`„${x}“ verstehe ich nicht. Muster: A 1 5`); return { n: m[0], x: zahl(m[1], m[0], 0, 10), y: zahl(m[2], m[0], 0, 10) }; });
    if (o.length < 3 || o.length > 7) throw new Error('Gib 3 bis 7 Orte an.'); const d = (a: number, b: number) => Math.hypot(o[a].x - o[b].x, o[a].y - o[b].y), n1 = (x: number) => x.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }), s: Schritt[] = [];
    const L = (t: number[]) => t.reduce((a, x, i) => (i ? a + d(t[i - 1], x) : 0), 0), nm = (t: number[]) => t.map((i) => esc(o[i].n)).join(' → ');
    const bild = (t: number[], best?: number[]) => { const X = (i: number) => 26 + o[i].x * 38, Y = (i: number) => 336 - o[i].y * 31, p = (q: number[]) => q.map((i) => `${X(i)},${Y(i)}`).join(' '); return `<svg class="dia" viewBox="0 0 432 362" style="max-width:460px" role="img" aria-label="Orte und Weg">${best ? `<polyline class="d-kante d-strich" points="${p(best)}"/>` : ''}<polyline class="d-kante aktiv" points="${p(t)}"/>${o.map((q, i) => `<g class="d-knoten d-kreis ${i === t[t.length - 1] ? 'aktiv' : t.includes(i) ? 'neu' : ''}"><circle cx="${X(i)}" cy="${Y(i)}" r="16"/><text x="${X(i)}" y="${Y(i) + 5}">${esc(q.n)}</text></g>`).join('')}</svg>`; };
    const alle: number[][] = []; const perm = (t: number[], r: number[]) => { if (!r.length) { if (t[1] < t[t.length - 1]) alle.push([...t, 0]); return; } r.forEach((x, i) => perm([...t, x], r.filter((_, j) => j !== i))); }; perm([0], o.map((_, i) => i).slice(1));
    const opt = alle.reduce((b, t) => (L(t) < L(b) ? t : b));
    if (w.v === 'nah') {
      const t = [0]; s.push({ text: `Start in <b>${esc(o[0].n)}</b>.`, bild: bild(t) });
      while (t.length < o.length) { const a = t[t.length - 1], r = o.map((_, i) => i).filter((i) => !t.includes(i)), x = r.reduce((b, i) => (d(a, i) < d(a, b) ? i : b)); t.push(x); s.push({ bild: bild(t), text: `Von ${esc(o[a].n)} aus ist <b>${esc(o[x].n)}</b> am nächsten (${n1(d(a, x))}). Weg bisher ${n1(L(t))}.` }); }
      t.push(0); s.push({ bild: bild(t, opt), text: `Zurück zum Start. Länge <b>${n1(L(t))}</b>. ${L(t) > L(opt) + 1e-9 ? `Die kürzeste Rundreise hat nur <b>${n1(L(opt))}</b> (gestrichelt): ${nm(opt)}.` : 'Das ist hier auch die kürzeste Rundreise.'}` });
    } else {
      let b = alle[0]; alle.forEach((t, i) => { const neu = i === 0 || L(t) < L(b); if (neu) b = t; s.push({ bild: bild(t, b), text: `Rundreise ${i + 1} von ${alle.length}: ${nm(t)}, Länge ${n1(L(t))}${neu ? ', <b>neuer Bestwert</b>' : ''}. Kürzeste bisher: ${n1(L(b))}.` }); });
      s.push({ bild: bild(b), text: `Kürzeste Rundreise: <b>${nm(b)}</b>, Länge <b>${n1(L(b))}</b>. Geprüft: (n − 1)! : 2 = ${n0(alle.length)}. Bei 20 Orten wären es rund 6 · 10<sup>16</sup>.` });
    }
    return s;
  },
});

// ---------- Automaten ----------
export function automatBild(a: Automat, an: string[] = [], benutzt: string[] = [], tot = false) {
  const n = a.zustaende.length, reihe = n <= 5; const ort = (i: number): [number, number] => { if (reihe) return [i * 150, 0]; const w = (2 * Math.PI * i) / n - Math.PI, r = 60 + n * 26; return [Math.cos(w) * r, Math.sin(w) * r]; };
  const kn: Knoten[] = a.zustaende.map((z, i) => ({ id: z, x: ort(i)[0], y: ort(i)[1], text: [z], form: a.ende.includes(z) ? 'doppelkreis' : 'kreis', r: Math.max(26, z.length * 4.6 + 10), kl: an.includes(z) ? 'aktiv' : '' }));
  const i0 = a.zustaende.indexOf(a.start), [sx, sy] = ort(i0); kn.push({ id: ' s', x: reihe && i0 ? sx : sx - 85, y: reihe && i0 ? sy + 75 : sy, text: ['Start'], form: 'text' });
  const paare = new Map<string, string[]>(); a.kanten.forEach((k) => { const q = k.von + ' ' + k.nach; paare.set(q, [...(paare.get(q) ?? []), k.z]); });
  const ka: Kante[] = [{ von: ' s', nach: a.start }]; paare.forEach((z, q) => { const [v, m] = q.split(' '), d = a.zustaende.indexOf(m) - a.zustaende.indexOf(v); ka.push({ von: v, nach: m, text: z.join(','), kl: benutzt.includes(q) ? (tot ? 'rot' : 'aktiv') : '', bogen: reihe ? (Math.abs(d) > 1 ? 45 + Math.abs(d) * 28 : paare.has(m + ' ' + v) ? 32 : 0) : paare.has(m + ' ' + v) ? 26 : 0 }); });
  return natur(diagramm(kn, ka, { titel: 'Zustandsübergangsdiagramm' }));
}
const AK = Object.keys(AUTOMATEN), wort = (w: string, i: number) => `<p class="v-wort">${w ? [...w].map((c, j) => `<span class="${j < i ? 'alt' : j === i ? 'an' : ''}">${esc(c)}</span>`).join('') : '<i>leeres Wort</i>'}</p>`;
export const automat = plan('automat', {
  felder: [{ id: 'v', name: 'Beispiel', art: 'wahl', wert: AK[0], wahl: AK.map((k) => [k, k]) }, { id: 'w', name: 'Wort', wert: AUTOMATEN[AK[0]].w, breit: 14 }, { id: 'a', name: 'Automat zum Selberbauen', art: 'block', wert: AUTOMATEN[AK[0]].a }],
  hinweis: 'Schreibe <code>start q0</code>, <code>ende q2 q3</code> und Übergänge wie <code>q0 a,b -> q1</code>. Bereiche gehen auch: <code>0-9</code>.',
  vorlagen: { feld: 'v', name: '', setzt: Object.fromEntries(AK.map((k) => [k, { a: AUTOMATEN[k].a, w: AUTOMATEN[k].w }])) },
  lauf: (w) => {
    const a = leseAutomat(w.a); if (!a.start) throw new Error('Der Startzustand fehlt. Schreibe zum Beispiel: start q0'); if (a.zustaende.length > 12) throw new Error('Höchstens 12 Zustände.');
    const dea = istDeterministisch(a), { folge, ja } = laufAutomat(a, w.w), s: Schritt[] = [{ text: `Der Automat ist <b>${dea ? 'deterministisch' : 'nichtdeterministisch'}</b>. Er beginnt in ${esc(a.start)}.`, bild: automatBild(a, [a.start]), extra: wort(w.w, 0) }];
    [...w.w].forEach((c, i) => {
      if (!folge[i].length) return; const vor = folge[i], nach = folge[i + 1], be = a.kanten.filter((k) => vor.includes(k.von) && nach.includes(k.nach) && (k.z === c || (k.z.length === 3 && k.z[1] === '-' && c >= k.z[0] && c <= k.z[2]))).map((k) => k.von + ' ' + k.nach);
      s.push({ bild: automatBild(a, nach, be), extra: wort(w.w, i + 1), text: nach.length ? `Zeichen „${esc(c)}“: ${nach.length > 1 ? `mögliche Zustände ${nach.map(esc).join(', ')}` : `weiter nach <b>${esc(nach[0])}</b>`}.` : `Zeichen „${esc(c)}“: Es gibt keinen passenden Übergang. Das Wort wird abgelehnt.` });
    });
    const e = folge[folge.length - 1]; s.push({ bild: automatBild(a, e), extra: wort(w.w, w.w.length), text: ja ? `Das Wort ist zu Ende${e.length > 1 ? ', mindestens ein möglicher Zustand ist' : ' in'} ${e.length > 1 ? '' : esc(e[0]) + ', das ist'} ein Endzustand: <b>akzeptiert</b>.` : `<b>Nicht akzeptiert</b>. ${e.length ? 'Der Automat steht am Wortende nicht in einem Endzustand.' : 'Der Automat ist stecken geblieben.'}` });
    return s;
  },
});
const MK = Object.keys(MASCHINEN);
export const turing = plan('turing', {
  felder: [{ id: 'v', name: 'Beispiel', art: 'wahl', wert: MK[0], wahl: MK.map((k) => [k, k]) }, { id: 'w', name: 'Eingabe', wert: MASCHINEN[MK[0]].w, breit: 14 }, { id: 'a', name: 'Turingmaschine zum Selberbauen', art: 'block', wert: MASCHINEN[MK[0]].a }],
  hinweis: 'Regel: <code>q0 a -> q1 X R</code> heißt: in q0 ein a lesen, nach q1 wechseln, X schreiben, nach rechts. <code>_</code> steht für ein leeres Feld, <code>N</code> für stehen bleiben.',
  vorlagen: { feld: 'v', name: '', setzt: Object.fromEntries(MK.map((k) => [k, { a: MASCHINEN[k].a, w: MASCHINEN[k].w }])) },
  lauf: (w) => {
    const tm = leseTm(w.a), r = laufTm(tm, w.w.trim(), 1500), zeilen = w.a.split('\n').map((z, i) => [z, i] as const).filter(([z]) => z.trim() && !/^\s*(start|ende)\s/i.test(z)).map(([, i]) => i);
    return r.schritte.map((k, i): Schritt => {
      const q = tm.regeln[k.regel], a = k.pos - 5, zellen = Array.from({ length: 11 }, (_, j) => k.band[a + j] ?? '□'); const zu = i === r.schritte.length - 1 && !k.halt;
      return { quelle: { titel: 'Regeln', text: w.a, zeile: k.regel >= 0 ? zeilen[k.regel] : -1 }, text: zu ? 'Nach 1500 Schritten abgebrochen. Vielleicht hält diese Maschine nie an.' : k.halt === 'ja' ? `Endzustand <b>${esc(k.z)}</b> erreicht: Die Maschine hält und akzeptiert. Auf dem Band steht <b>${esc(k.band.join('').replace(/^□+|□+$/g, '')) || 'nichts'}</b>.` : k.halt === 'nein' ? `In ${esc(k.z)} gibt es für „${esc(k.band[k.pos])}“ keine Regel. Die Maschine hält ohne Endzustand: <b>nicht akzeptiert</b>.` : `Zustand <b>${esc(k.z)}</b>, gelesen „${esc(q.l)}“: schreibe „${esc(q.s)}“, ${{ L: 'gehe nach links', R: 'gehe nach rechts', N: 'bleib stehen' }[q.b]}, neuer Zustand ${esc(q.nz)}.`,
        bild: `<h4>Band, Schritt ${i}</h4><svg class="dia" viewBox="0 0 470 118" style="max-width:520px" role="img" aria-label="Band ${esc(k.band.join(''))}">${zellen.map((c, j) => `<g class="d-knoten d-feld ${j === 5 ? 'aktiv' : ''}"><rect x="${4 + j * 42}" y="6" width="42" height="42"/><text x="${25 + j * 42}" y="33">${esc(c)}</text></g>`).join('')}<path class="d-spitze" d="M235 52l8 14h-16z"/><g class="d-knoten neu"><rect x="${235 - Math.max(24, k.z.length * 5)}" y="68" width="${Math.max(48, k.z.length * 10)}" height="32" rx="5"/><text x="235" y="89">${esc(k.z)}</text></g></svg><p class="leise">Konfiguration: <code>${esc(k.band.slice(0, k.pos).join(''))} <b>${esc(k.z)}</b> ${esc(k.band.slice(k.pos).join(''))}</code></p>` };
    });
  },
});
const EK = Object.keys(EBNF);
export const ebnf: Vis = (box) => {
  box.innerHTML = `<div class="v-ein"><label>Beispiel<select>${EK.map((k) => `<option>${k}</option>`).join('')}</select></label><label style="flex:1 1 100%">Grammatik zum Ändern<textarea class="v-feld" spellcheck="false" autocapitalize="off"></textarea></label><label>Wort testen<input autocomplete="off" autocapitalize="off" spellcheck="false" size="20"></label></div><p class="leise">[ ] heißt null- oder einmal, { } beliebig oft, | oder, Zeichen in Hochkommas. Die erste Regel ist die Startregel.</p><div class="v-text" aria-live="polite"></div><div class="v-bild"></div>`;
  const ta = $<HTMLTextAreaElement>('textarea', box), inp = $<HTMLInputElement>('input', box), sel = $<HTMLSelectElement>('select', box);
  const zeige = () => { try { const g = leseEbnf(ta.value.trim().replace(/\n(?=\s*[\wÄÖÜäöüß]+\s*=)/g, ';\n').replace(/;+/g, ';')); $('.v-bild', box).innerHTML = [...g].map(([n, r]) => natur(syntaxbild(n, r))).join(''); const st = [...g.keys()][0], ja = erkennt(g, st, inp.value); $('.v-text', box).innerHTML = `„${esc(inp.value)}“ ist <b>${ja ? 'gültig' : 'nicht gültig'}</b> für ${esc(st)}.`; } catch (e) { $('.v-text', box).innerHTML = `<b>Das geht so noch nicht.</b> ${esc((e as Error).message)}`; } };
  const lade = () => { const b = EBNF[sel.value]; ta.value = b.a; inp.value = b.w; zeige(); };
  sel.addEventListener('change', lade); ta.addEventListener('input', zeige); inp.addEventListener('input', zeige); lade();
};

// ---------- Informationssicherheit ----------
const schieb = (t: string, n: number) => [...t].map((c) => (/[A-Z]/.test(c) ? String.fromCharCode(((c.charCodeAt(0) - 65 + n + 26) % 26) + 65) : /\d/.test(c) ? String((+c + (n % 10) + 10) % 10) : c)).join('');
export const pruefsumme = (t: string, k: number) => { let h = 7 + k * 131; for (const c of t) h = (h * 31 + c.charCodeAt(0)) % 9973; return String(h).padStart(4, '0'); };
export const angriff = plan('angriff', {
  felder: [{ id: 'g', name: 'Angriff', art: 'wahl', wert: 'lesen', wahl: [['lesen', 'mitlesen'], ['aendern', 'Nachricht verändern'], ['falsch', 'sich als Absender ausgeben'], ['nochmal', 'alte Nachricht wiederholen']] }, { id: 's', name: 'Schutz', art: 'wahl', wert: 'ohne', wahl: [['ohne', 'kein Schutz'], ['ver', 'Verschlüsselung'], ['mac', 'Prüfcode mit geheimem Schlüssel'], ['nr', 'Prüfcode und laufende Nummer'], ['alles', 'alles zusammen']] }, { id: 't', name: 'Nachricht', wert: 'ZAHLE 50 AN BEN', breit: 20 }],
  hinweis: 'Zur Anschauung verschiebt die Verschlüsselung nur Zeichen, und der Prüfcode hat nur vier Ziffern. Echte Systeme verwenden Verfahren wie AES und HMAC.',
  lauf: (w) => {
    const t = w.t.toUpperCase().replace(/[^A-Z0-9 ]/g, ''); if (!t.trim() || t.length > 26) throw new Error('Die Nachricht braucht 1 bis 26 Buchstaben oder Ziffern.');
    const ver = ['ver', 'alles'].includes(w.s), mac = ['mac', 'nr', 'alles'].includes(w.s), nr = ['nr', 'alles'].includes(w.s), K = 7, s: Schritt[] = [];
    const paket = (txt: string, n: number, k = K) => { const kopf = nr ? `${n}|${txt}` : txt; return { c: ver ? schieb(kopf, 7) : kopf, m: mac ? pruefsumme(kopf, k) : '' }; }, zg = (p: { c: string; m: string }) => p.c + (p.m ? ` [${p.m}]` : '');
    const m = (text: string, an: string, inhalt: string, rot = false) => { const kn: Knoten[] = [{ id: 'a', x: 0, y: 0, text: ['Ada'], kl: an === 'a' ? 'aktiv' : '' }, { id: 'n', x: 210, y: 0, text: ['Netz'], kl: an === 'n' ? 'aktiv' : '' }, { id: 'b', x: 420, y: 0, text: ['Bank'], kl: an === 'b' ? (rot ? 'rot' : 'aktiv') : '' }, { id: 'm', x: 210, y: 105, text: ['Mallory'], kl: an === 'm' ? 'rot' : '' }]; s.push({ text, bild: natur(diagramm(kn, [{ von: 'a', nach: 'n' }, { von: 'n', nach: 'b' }, { von: 'n', nach: 'm', art: 'linie', kl: an === 'm' ? 'rot' : '' }], { titel: 'Übertragungsweg' })) + (inhalt ? `<p>Unterwegs: <code>${esc(inhalt)}</code></p>` : '') }); };
    const p = paket(t, 1), z = zg(p); m(`Ada schickt „${esc(t)}“ an die Bank.${ver ? ' Der Text wird verschlüsselt.' : ''}${mac ? ' Ein Prüfcode kommt dazu. Dafür braucht man den geheimen Schlüssel.' : ''}${nr ? ' Die Nachricht trägt die Nummer 1.' : ''}`, 'a', z); m('Die Nachricht läuft durch das Netz. Dort sitzt Mallory.', 'n', z);
    if (w.g === 'lesen') { m(ver ? 'Mallory sieht nur unlesbare Zeichen.' : `Mallory liest alles mit: „${esc(t)}“.`, 'm', z); m('Die Bank bekommt die Nachricht unverändert und merkt vom Mitlesen nichts.', 'b', z); m(ver ? '<b>Abgewehrt.</b> Die Vertraulichkeit bleibt gewahrt.' : '<b>Vertraulichkeit verletzt.</b> Dagegen hilft Verschlüsselung. Prüfcode und Nummer verhindern das Mitlesen nicht.', '', ''); }
    else if (w.g === 'aendern') { const c = [...p.c], i = Math.max(0, c.findLastIndex((x) => /[A-Z0-9]/.test(x))); c[i] = /\d/.test(c[i]) ? String((+c[i] + 4) % 10) : schieb(c[i], 9); const q = { c: c.join(''), m: p.m }, kopf = ver ? schieb(q.c, -7) : q.c; m(`Mallory ändert ein Zeichen.${mac ? ' Den passenden Prüfcode kann Mallory ohne Schlüssel nicht berechnen.' : ''}`, 'm', zg(q)); const e = pruefsumme(kopf, K); m(mac ? `Die Bank rechnet nach: Es müsste ${e} sein, angekommen ist ${q.m}. Die Nachricht wird verworfen.` : `Die Bank liest „${esc(kopf)}“ und merkt nichts.`, 'b', zg(q), !mac); m(mac ? '<b>Abgewehrt.</b> Die Änderung fällt auf, die Integrität ist geschützt.' : `<b>Integrität verletzt.</b>${ver ? ' Verschlüsselung allein verhindert Änderungen nicht.' : ''} Dagegen hilft ein Prüfcode oder eine digitale Signatur.`, '', ''); }
    else if (w.g === 'falsch') { const q = paket('ZAHLE 99 AN MAL', 2, 3), roh = ver ? schieb(nr ? '2|ZAHLE 99 AN MAL' : 'ZAHLE 99 AN MAL', 3) : q.c, zz = roh + (mac ? ` [${q.m}]` : ''); m(`Mallory schreibt im Namen von Ada eine eigene Nachricht${mac || ver ? ', muss dabei aber einen Schlüssel raten' : ''}.`, 'm', zz); m(mac ? 'Der Prüfcode passt nicht zum gemeinsamen Schlüssel. Die Bank verwirft die Nachricht.' : ver ? `Die Bank entschlüsselt „${esc(schieb(roh, -7))}“. Das ergibt hier keinen Sinn, aber ein Programm muss so etwas erst zuverlässig erkennen.` : 'Die Bank glaubt, die Nachricht komme von Ada, und zahlt.', 'b', zz, !mac); m(mac ? '<b>Abgewehrt.</b> Nur wer den Schlüssel kennt, kann einen gültigen Prüfcode erzeugen. Die Authentizität ist geschützt.' : ver ? '<b>Kein verlässlicher Schutz.</b> Verschlüsselung allein beweist nicht, von wem eine Nachricht stammt.' : '<b>Authentizität verletzt.</b> Dagegen hilft ein Prüfcode oder eine digitale Signatur.', '', ''); }
    else { m('Mallory zeichnet die gültige Nachricht einfach auf.', 'm', z); m('Die Bank führt den echten Auftrag aus.', 'b', z); m('Später schickt Mallory dieselbe Nachricht noch einmal.', 'm', z); m(nr ? 'Die Nummer 1 wurde schon benutzt. Die Bank verwirft die Nachricht.' : 'Für die Bank ist alles gültig. Sie führt den Auftrag ein zweites Mal aus.', 'b', z, !nr); m(nr ? `<b>Abgewehrt.</b> Weil die Nummer in den Prüfcode eingeht, kann Mallory sie auch nicht ändern.` : '<b>Replay-Angriff gelungen.</b> Verschlüsselung und Prüfcode allein helfen nicht. Es fehlt eine laufende Nummer oder ein Zeitstempel.', '', ''); }
    return s;
  },
});
export const passwort: Vis = (box) => {
  let lauf = 0; const A = 'abcdefghijklmnopqrstuvwxyz';
  box.innerHTML = `<h3>Wirklich ausprobieren</h3><p>Gib ein Test-Passwort aus höchstens 5 Kleinbuchstaben ein. <b>Nimm kein echtes Passwort.</b> Dein Gerät probiert alle Möglichkeiten durch.</p><div class="v-ein"><label>Test-Passwort<input name="p" value="zebra" maxlength="5" autocomplete="off" autocapitalize="off" spellcheck="false" size="8"></label><button class="knopf">Durchprobieren</button></div><div class="v-text" aria-live="polite">Noch nicht gestartet.</div><h3>Länge gegen Zeichenvorrat</h3><div class="v-ein"><label>Länge <output></output><input type="range" name="l" min="4" max="20" value="8"></label><label>Versuche pro Sekunde<select name="v"><option value="1e3">1000 (Anmeldung im Netz, ungebremst)</option><option value="1e10" selected>10 Milliarden (gestohlene Datei, einfaches Hashverfahren)</option></select></label></div><div class="v-t"></div>`;
  $('button', box).addEventListener('click', () => {
    const p = $<HTMLInputElement>('[name=p]', box).value.trim(), nr = ++lauf, t = $('.v-text', box); if (!/^[a-z]{1,5}$/.test(p)) { t.textContent = 'Bitte 1 bis 5 Kleinbuchstaben ohne Umlaute.'; return; }
    let len = 1, i = 0, vers = 0; const start = performance.now(), wort = (x: number, l: number) => { let r = ''; for (let k = 0; k < l; k++) { r = A[x % 26] + r; x = Math.floor(x / 26); } return r; };
    const tick = () => { if (nr !== lauf || !box.isConnected) return; const bis = performance.now() + 25; while (performance.now() < bis) for (let k = 0; k < 2000; k++) { vers++; const x = wort(i, len); if (x === p) { t.innerHTML = `Gefunden: <b>${esc(x)}</b> nach ${n0(vers)} Versuchen in ${n0(+((performance.now() - start) / 1000).toPrecision(2))} Sekunden.`; return; } if (++i === 26 ** len) { len++; i = 0; } } t.textContent = `Versuch ${n0(vers)}: ${wort(i, len)}`; setTimeout(tick); };
    tick();
  });
  const zeige = () => { const l = +$<HTMLInputElement>('[name=l]', box).value, v = +$<HTMLSelectElement>('[name=v]', box).value; $('output', box).textContent = String(l); $('.v-t', box).innerHTML = tabelle(['Zeichenvorrat', 'Zeichen', 'Möglichkeiten', 'Zeit für alle'], [['Ziffern', 10], ['Kleinbuchstaben', 26], ['Groß und klein', 52], ['dazu Ziffern', 62], ['dazu 32 Sonderzeichen', 94]].map(([n, z]) => { const m = (z as number) ** l; return [n, z, m < 1e9 ? n0(m) : m.toExponential(1).replace('.', ',').replace(/e\+?(\d+)/, ' · 10<sup>$1</sup>'), dauer((m / v) * 1e9)]; })) + '<p class="leise">Im Mittel reicht die halbe Zeit. Gilt nur für zufällige Passwörter. Wörter und bekannte Passwörter werden zuerst probiert.</p>'; };
  box.addEventListener('input', zeige); zeige(); beimVerlassen(() => lauf++);
};

// ---------- Softwareentwicklung ----------
export const mvc = plan('mvc', {
  felder: [{ id: 'n', name: 'Anzeigen (Views)', art: 'wahl', wert: '2', wahl: [['1', '1'], ['2', '2'], ['3', '3']] }, { id: 'k', name: 'Klicks', art: 'wahl', wert: '2', wahl: [['1', '1'], ['2', '2'], ['3', '3']] }],
  hinweis: 'Im Heft gibt es eine Anzeige. Das Muster funktioniert mit beliebig vielen Beobachtern, ohne dass das Model sich ändert.',
  lauf: (w) => {
    const n = +w.n, M = 'heft/mvc/Zaehler.java#model', C = 'heft/mvc/Steuerung.java#controller', s: Schritt[] = [], ns: Nachricht[] = [], obj = ['Benutzer', 'Controller', ':Zaehler', ...Array.from({ length: n }, (_, i) => `v${i + 1}:Fenster`)]; let stand = 0; const zeigt = Array(n).fill(0), da: number[] = [];
    const m = (z: string, text: string, an: string, kante = '') => {
      const kn: Knoten[] = [{ id: 'c', x: 0, y: n * 42 - 42, text: ['Controller', '---', ':Steuerung'], kl: an === 'c' ? 'aktiv' : '' }, { id: 'm', x: 210, y: n * 42 - 42, text: ['Model', '---', ':Zaehler', `stand=${stand}`], kl: an === 'm' ? 'aktiv' : '' }, ...zeigt.map((v, i): Knoten => ({ id: 'v' + i, x: 440, y: i * 84, text: [`View v${i + 1}`, '---', `${v} Besucher`], kl: an === 'v' + i ? 'aktiv' : v !== stand && da.includes(i) ? 'rot' : '' }))];
      s.push({ z, text, bild: `<h4>Objekte</h4>${natur(diagramm(kn, [{ von: 'c', nach: 'm', kl: kante === 'c' ? 'aktiv' : '' }, ...da.map((i): Kante => ({ von: 'm', nach: 'v' + i, text: 'beobachter', kl: kante === 'v' + i ? 'aktiv' : '' }))], { titel: 'MVC' }))}`, extra: ns.length ? `<div class="v-bild"><h4>Sequenzdiagramm</h4>${natur(sequenz(obj, ns.map((x, i) => ({ ...x, kl: i === ns.length - 1 ? 'aktiv' : '' }))))}</div>` : '' });
    };
    m(C, 'Model, Views und Controller sind erzeugt. Das Model kennt noch niemanden.', 'c');
    for (let i = 0; i < n; i++) { da.push(i); ns.push({ von: 1, nach: 2, text: `anmelden(v${i + 1})` }, { von: 2, nach: 1, text: '', rueck: true }); m(M + '@m1', `View v${i + 1} wird als Beobachter angemeldet. Das Model kennt sie nur als Beobachter, nicht als Fenster.`, 'm', 'v' + i); }
    for (let k = 0; k < +w.k; k++) {
      ns.push({ von: 0, nach: 1, text: 'Klick' }); m(C + '@c2', `Klick Nummer ${k + 1}. Der Controller reagiert und ändert nicht selbst etwas, sondern beauftragt das Model.`, 'c', 'c'); ns.push({ von: 1, nach: 2, text: 'erhoehen()' }); stand++; m(M + '@m2', `Der Stand ist jetzt <b>${stand}</b>. Die Anzeigen sind noch veraltet.`, 'm'); m(M + '@m3', 'Das Model benachrichtigt alle Beobachter.', 'm');
      for (let i = 0; i < n; i++) { ns.push({ von: 2, nach: 3 + i, text: `aktualisieren(${stand})` }); zeigt[i] = stand; m(M + '@m5', `v${i + 1} bekommt den neuen Stand und zeigt ihn an.`, 'v' + i, 'v' + i); ns.push({ von: 3 + i, nach: 2, text: '', rueck: true }); }
      ns.push({ von: 2, nach: 1, text: '', rueck: true }, { von: 1, nach: 0, text: '', rueck: true });
    }
    m(M, 'Fertig. Alle Anzeigen stimmen überein, und das Model weiß nichts über ihre Gestaltung.', ''); return s;
  },
});
const PH: [string, number][] = [['Analyse', 2], ['Entwurf', 2], ['Implementierung', 4], ['Test', 2], ['Abnahme', 1]];
export const vorgehen = plan('vorgehen', {
  felder: [{ id: 'w', name: 'Neuer Wunsch in Woche', art: 'zahl', wert: '7' }, { id: 's', name: 'Sprintlänge', art: 'wahl', wert: '2', wahl: [['2', '2 Wochen'], ['3', '3 Wochen']] }],
  hinweis: 'Ein stark vereinfachtes Modell, damit man den Unterschied sieht. Echte Projekte laufen unordentlicher. Annahme: Beim Wasserfallmodell kostet der Rückweg für jede schon begonnene Phase eine Woche.',
  lauf: (w) => {
    const wu = zahl(w.w, 'Woche', 1, 11), L = +w.s, plan0 = PH.flatMap(([p, n]) => Array(n).fill(p) as string[]), s: Schritt[] = [], was: string[] = []; const ph = PH.map((p) => p[0]);
    const jetzt = plan0[wu - 1], bis = ph.indexOf(jetzt), rueck = ph.slice(0, bis + 1).map((p) => `${p} (nach)`), wf = [...plan0.slice(0, wu), ...rueck, ...plan0.slice(wu)]; const sprints = Math.max(Math.ceil(12 / L), Math.ceil(wu / L) + 1), agW = sprints * L, ein = Math.ceil(wu / L) + 1, N = Math.max(wf.length, agW);
    const bild = (n: number) => `<div class="tab v-tab"><table><tbody><tr><th>Woche</th>${Array.from({ length: N }, (_, i) => `<th>${i + 1}</th>`).join('')}</tr>${[...ph].map((p) => `<tr><th>${p}</th>${Array.from({ length: N }, (_, i) => `<td class="${i < n && wf[i]?.startsWith(p) ? 'an' : ''}">${i < n && wf[i]?.startsWith(p) ? (wf[i].endsWith('(nach)') ? '↩' : '■') : '&nbsp;'}</td>`).join('')}</tr>`).join('')}<tr><th>Scrum</th>${Array.from({ length: N }, (_, i) => `<td class="${i < n && i < agW && Math.floor(i / L) % 2 === 0 ? 'an' : ''}">${i < n && i < agW ? 'S' + (Math.floor(i / L) + 1) : '&nbsp;'}</td>`).join('')}</tr></tbody></table></div><p class="leise">↩ Nacharbeit wegen des neuen Wunschs, S1 bis S${sprints} sind Sprints.</p>`;
    s.push({ text: 'Zwei Teams bauen dieselbe App: oben nach dem Wasserfallmodell, unten mit Scrum.', bild: bild(0) });
    for (let i = 1; i <= N; i++) { let t = `<b>Woche ${i}.</b> `; t += i <= wf.length ? `Wasserfall: ${wf[i - 1].replace(' (nach)', ', Nacharbeit')}. ` : 'Wasserfall: fertig. '; t += i > agW ? 'Scrum: fertig.' : i % L === 0 ? `Scrum: Ende von Sprint ${i / L}, ein lauffähiges Teilprodukt wird im Review gezeigt.${i / L === ein ? ' Der neue Wunsch ist enthalten.' : ''}` : `Scrum: Sprint ${Math.ceil(i / L)} läuft.`; if (i === wu) t += ' <b>Der Kunde hat einen neuen Wunsch.</b> Scrum nimmt ihn ins Product Backlog auf. Beim Wasserfallmodell müssen bereits begonnene Phasen überarbeitet werden.'; if (i === wf.length) t += ' <b>Der Wasserfall-Kunde sieht jetzt zum ersten Mal das fertige Produkt.</b>'; was.push(t); s.push({ text: t, bild: bild(i) }); }
    s.push({ text: `Mit Scrum sah der Kunde schon nach ${L} Wochen etwas Lauffähiges, der neue Wunsch war nach Woche ${ein * L} drin. Das Wasserfallmodell brauchte ${wf.length} statt 11 Wochen. Es passt, wenn die Anforderungen von Anfang an feststehen, zum Beispiel wegen eines Vertrags oder strenger Zulassung.`, bild: bild(N) }); return s;
  },
});
