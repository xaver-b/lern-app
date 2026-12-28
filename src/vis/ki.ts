import { diagramm, esc, type Kante, type Knoten } from '../zeichnen';
import { $, beimVerlassen } from '../hilfen';
import { besteSumme, d2, kmeans as rechne, Netz, schrittIdent, summe, zufall, type Pt } from '../logik/ki';
import { lesePl, leseZiele, loese } from '../logik/prolog';
import { natur, plan, spieler, tabelle, zahl, type Opt, type Schritt, type Vis } from './spieler';
import familie from '../../content/informatik/prolog/familie.pl?raw';
import karte from '../../content/informatik/prolog/karte.pl?raw';
import raetsel from '../../content/informatik/prolog/raetsel.pl?raw';

const f2 = (x: number) => x.toLocaleString('de-DE', { maximumFractionDigits: 2 }).replace('-', '−');
const MARKEN = ['●', '■', '▲', '◆', '✚'];
/** Cluster unterscheiden sich in Form und Farbe. */
const punktForm = (x: number, y: number, c: number, kl = '') => c < 0 ? `<circle class="v-p" cx="${x}" cy="${y}" r="6"/>` : `<text class="v-c v-c${c} ${kl}" x="${x}" y="${y + 6}">${MARKEN[c]}</text>`;

const punkte = (s: string): Pt[] => { const p = [...s.matchAll(/\(?\s*(-?\d+(?:[.]\d+)?)\s*[|/]\s*(-?\d+(?:[.]\d+)?)\s*\)?/g)].map((m): Pt => [+m[1], +m[2]]); if (p.length < 2 || p.length > 24) throw new Error('Gib 2 bis 24 Punkte an, zum Beispiel 1|1, 2|1, 5|4.'); if (p.some(([x, y]) => x < 0 || x > 10 || y < 0 || y > 10)) throw new Error('Die Koordinaten müssen zwischen 0 und 10 liegen.'); return p; };
const KM: Record<string, Record<string, string>> = {
  heft: { p: '1|1, 2|1, 1|3, 5|4, 6|5, 7|3', k: '2', z: '1|1, 2|1' },
  schlecht: { p: '1|1, 1|5, 3|3, 7|3, 9|1, 9|5', k: '2', z: '1|1, 1|5' },
  drei: { p: '1|2, 2|1, 2|3, 1|8, 2|9, 3|8, 8|2, 9|3, 8|4, 9|1', k: '3', z: '1|2, 2|1, 2|3' },
};
export const kmeansOpt: Opt = {
  felder: [
    { id: 'v', name: 'Beispiel', art: 'wahl', wert: 'heft', wahl: [['heft', 'zwei Gruppen aus dem Heft'], ['schlecht', 'ungünstiger Start'], ['drei', 'drei Gruppen']] },
    { id: 'p', name: 'Punkte', wert: KM.heft.p, breit: 38 }, { id: 'k', name: 'k', art: 'wahl', wert: '2', wahl: ['1', '2', '3', '4', '5'].map((x) => [x, x]) }, { id: 'z', name: 'Startzentren', wert: KM.heft.z, breit: 20 },
  ],
  hinweis: 'Tippe in das Bild, um Punkte hinzuzufügen. Fehlen Startzentren, werden die nächsten Punkte aus der Liste genommen.',
  vorlagen: { feld: 'v', name: '', setzt: KM },
  lauf: (w) => {
    const ps = punkte(w.p), k = +w.k; if (k > ps.length) throw new Error('k darf nicht größer sein als die Zahl der Punkte.');
    const vor = [...w.z.matchAll(/(-?\d+(?:\.\d+)?)\s*[|/]\s*(-?\d+(?:\.\d+)?)/g)].map((m): Pt => [+m[1], +m[2]]).slice(0, k); for (const p of ps) if (vor.length < k && !vor.some((q) => d2(p, q) === 0)) vor.push(p); if (vor.length < k) throw new Error('Es gibt zu wenige verschiedene Punkte für dieses k.');
    const r = rechne(ps, vor), s: Schritt[] = [], X = (x: number) => 34 + x * 36, Y = (y: number) => 374 - y * 34;
    const bild = (c: number[], z: Pt[], linien: boolean, alt?: Pt[]) => `<svg class="dia v-ebene" viewBox="0 0 410 400" style="max-width:460px" role="img" aria-label="Punkte und Zentren">${Array.from({ length: 11 }, (_, i) => `<path class="v-gitter" d="M${X(i)} ${Y(0)}V${Y(10)}M${X(0)} ${Y(i)}H${X(10)}"/>${i % 2 ? '' : `<text x="${X(i)}" y="394">${i}</text><text x="14" y="${Y(i) + 5}">${i}</text>`}`).join('')}${linien ? ps.map((p, i) => `<path class="d-kante d-strich" d="M${X(p[0])} ${Y(p[1])}L${X(z[c[i]][0])} ${Y(z[c[i]][1])}"/>`).join('') : ''}${alt ? alt.map((q, i) => `<path class="d-kante aktiv" d="M${X(q[0])} ${Y(q[1])}L${X(z[i][0])} ${Y(z[i][1])}"/>`).join('') : ''}${ps.map((p, i) => punktForm(X(p[0]), Y(p[1]), c[i] ?? -1)).join('')}${z.map((q, i) => `<g class="d-knoten aktiv"><rect x="${X(q[0]) - 14}" y="${Y(q[1]) - 11}" width="28" height="22" rx="5"/><text x="${X(q[0])}" y="${Y(q[1]) + 5}">Z${i + 1}</text></g>`).join('')}</svg>`;
    const zs = (z: Pt[]) => z.map((q, i) => `Z${i + 1} (${f2(q[0])}|${f2(q[1])})`).join(', ');
    s.push({ text: `Startzentren: ${zs(vor)}.`, bild: bild([], vor, false) });
    r.runden.forEach((q, n) => {
      s.push({ text: `<b>Durchlauf ${n + 1}, zuordnen:</b> Jeder Punkt gehört zum nächsten Zentrum. Summe der quadrierten Abstände: ${f2(summe(ps, q.c, q.vor))}.`, bild: bild(q.c, q.vor, true), extra: `<h4>Quadrierte Abstände</h4>${tabelle(['Punkt', ...q.vor.map((_, i) => `zu Z${i + 1}`), 'Cluster'], ps.map((p, i) => [`(${f2(p[0])}|${f2(p[1])})`, ...q.vor.map((v) => f2(d2(p, v))), `${MARKEN[q.c[i]]} ${q.c[i] + 1}`]))}` });
      const fest = n === r.runden.length - 1; s.push({ text: `<b>Durchlauf ${n + 1}, verschieben:</b> ${fest ? 'Kein Zentrum bewegt sich mehr. Das Verfahren endet.' : `Jedes Zentrum rückt in den Schwerpunkt seiner Punkte: ${zs(q.z)}.`}`, bild: bild(q.c, q.z, false, q.vor) });
    });
    const ks = [1, 2, 3, 4, 5, 6].filter((q) => q <= new Set(ps.map(String)).size), su = ks.map((q) => besteSumme(ps, q)), mx = su[0] || 1, ex = (i: number) => 50 + i * 58, ey = (v: number) => 170 - (v / mx) * 145;
    s.push({ bild: bild(r.c, r.z, true), text: `Ergebnis nach ${r.runden.length} Durchläufen: ${zs(r.z)}. Summe <b>${f2(r.summe)}</b>.${r.summe > su[k - 1] + 0.005 ? ` Es gibt eine bessere Einteilung mit Summe ${f2(su[k - 1])}. Versuche andere Startzentren.` : ''}`, extra: `<div class="v-bild"><h4>Ellbogenmethode: beste gefundene Summe für jedes k</h4><svg class="dia" viewBox="0 0 370 205" style="max-width:420px" role="img" aria-label="Ellbogenkurve"><path class="d-kante" d="M40 14V175H360"/><polyline class="d-kante aktiv" points="${su.map((v, i) => `${ex(i)},${ey(v)}`).join(' ')}"/>${su.map((v, i) => `<circle class="v-p${ks[i] === k ? ' v-an' : ''}" cx="${ex(i)}" cy="${ey(v)}" r="5"/><text x="${ex(i) + 12}" y="${ey(v) - 9}">${f2(v)}</text><text x="${ex(i)}" y="194">k=${ks[i]}</text>`).join('')}</svg></div>` });
    return s;
  },
};
const kmPlan = plan('kmeans', kmeansOpt);
export const kmeansVis: Vis = (box, code) => {
  kmPlan(box, code);
  $('.v-bild', box).addEventListener('click', (e) => { const sv = (e.target as Element).closest<SVGSVGElement>('.v-ebene'); if (!sv) return; const r = sv.getBoundingClientRect(), x = Math.round((((e.clientX - r.left) / r.width) * 410 - 34) / 18) / 2, y = Math.round((374 - ((e.clientY - r.top) / r.height) * 400) / 17) / 2; if (x < 0 || x > 10 || y < 0 || y > 10) return; const i = $<HTMLInputElement>('input[name=p]', box); i.value += `, ${x}|${y}`; i.dispatchEvent(new Event('input', { bubbles: true })); });
};

// ---------- Neuronales Netz ----------
const komma = (s: string, n: number, name: string) => { const l = s.trim().split(/[;\s]+/).map((x) => Number(x.replace(',', '.'))); if (l.length !== n || l.some((x) => !Number.isFinite(x) || Math.abs(x) > 100)) throw new Error(`${name}: Bitte ${n} ${n === 1 ? 'Zahl' : 'Zahlen, getrennt durch Strichpunkt'}.`); return l; };
const vorwaerts: Opt = {
  felder: [
    { id: 'x', name: 'Eingaben x1; x2', wert: '2; 1', breit: 8 }, { id: 'v', name: 'Gewichte x1→h1; x2→h1; x1→h2; x2→h2', wert: '0,5; 1; 1; -1', breit: 20 }, { id: 'a', name: 'h1→o; h2→o', wert: '1; 2', breit: 8 },
    { id: 'f', name: 'Aktivierung', art: 'wahl', wert: 'id', wahl: [['id', 'Identität, mit Lernschritt'], ['heavi', 'Heaviside']] },
    { id: 's', name: 'Schwellenwerte h1; h2; o', wert: '0,5; 1,5; 0,5', breit: 12, wenn: (w) => w.f === 'heavi' }, { id: 't', name: 'Sollwert', wert: '3', breit: 4 }, { id: 'r', name: 'Lernrate', wert: '0,01', breit: 5, wenn: (w) => w.f === 'id' },
  ],
  lauf: (w) => {
    const x = komma(w.x, 2, 'Eingaben'), g = komma(w.v, 4, 'Gewichte zur verdeckten Schicht'), v = [g.slice(0, 2), g.slice(2)], a = komma(w.a, 2, 'Gewichte zur Ausgabe'), [t] = komma(w.t, 1, 'Sollwert'), s: Schritt[] = [];
    const bild = (an: string[], h: (number | undefined)[], o: number | undefined, V = v, A = a, rueck = false) => {
      const kn: Knoten[] = [['x1', 0, 0, x[0]], ['x2', 0, 190, x[1]], ['h1', 230, 0, h[0]], ['h2', 230, 190, h[1]], ['o', 420, 95, o]].map(([id, X, Y, q]) => ({ id: id as string, x: X as number, y: Y as number, form: 'kreis', r: 34, text: [id as string, q === undefined ? '?' : f2(q as number)], kl: an.includes(id as string) ? 'aktiv' : q !== undefined ? 'neu' : '' }));
      const ka: Kante[] = [['x1', 'h1', V[0][0], 0], ['x2', 'h1', V[0][1], 0], ['x1', 'h2', V[1][0], 0], ['x2', 'h2', V[1][1], 0], ['h1', 'o', A[0], 0], ['h2', 'o', A[1], 0]].map(([p, q, z, b]) => ({ von: p as string, nach: q as string, text: f2(z as number), bogen: b as number, pos: (p === 'x1' && q === 'h2') || (p === 'x2' && q === 'h1') ? 0.27 : undefined, kl: an.includes(rueck ? (p as string) + (q as string) : (q as string)) ? 'aktiv' : '' }));
      return natur(diagramm(kn, ka, { titel: 'Neuronales Netz' }));
    };
    const m = (text: string, b: string, extra = '') => s.push({ text, bild: b, extra });
    m('Die Eingaben liegen an. Die Zahlen an den Pfeilen sind die Gewichte.', bild(['x1', 'x2'], [], undefined));
    const h: number[] = [], S = w.f === 'heavi' ? komma(w.s, 3, 'Schwellenwerte') : [], akt = (q: number, i: number) => (w.f === 'id' ? q : q >= S[i] ? 1 : 0), an = (q: number, i: number) => (w.f === 'id' ? '' : ` ${f2(q)} ${q >= S[i] ? '≥' : '<'} ${f2(S[i])}, also Ausgabe <b>${akt(q, i)}</b>.`), k = (q: number) => (q < 0 ? `(${f2(q)})` : f2(q));
    v.forEach((z, j) => { const q = z[0] * x[0] + z[1] * x[1]; h.push(akt(q, j)); m(`h${j + 1} = ${f2(z[0])} · ${k(x[0])} + ${k(z[1])} · ${k(x[1])} = <b>${f2(q)}</b>.${an(q, j)}`, bild(['h' + (j + 1)], h, undefined)); });
    const q = a[0] * h[0] + a[1] * h[1], o = akt(q, 2); m(`o = ${f2(a[0])} · ${k(h[0])} + ${k(a[1])} · ${k(h[1])} = <b>${f2(q)}</b>.${an(q, 2)}`, bild(['o'], h, o));
    m(`Kosten: (${f2(o)} − ${k(t)})² = <b>${f2((o - t) ** 2)}</b>.${w.f === 'heavi' ? ' Heaviside springt. Deshalb nutzt man zum Lernen mit kleinen Schritten andere Aktivierungsfunktionen.' : ''}`, bild(['o'], h, o));
    if (w.f === 'id') {
      const [rate] = komma(w.r, 1, 'Lernrate'), l = schrittIdent(x, v, a, t, rate);
      m(`<b>Fehlerrückführung</b>, zuerst die letzten Gewichte. Ableitung nach h1→o: 2 · (o − t) · h1 = ${f2(l.ga[0])}, nach h2→o: ${f2(l.ga[1])}. Neu = alt − Lernrate · Ableitung.`, bild(['h1o', 'h2o'], h, o, v, l.a, true));
      m('Dann eine Schicht weiter vorne. Der Fehler wird über das Gewicht zur Ausgabe zurückgereicht: 2 · (o − t) · Gewicht zur Ausgabe · Eingabe.', bild(['x1h1', 'x2h1', 'x1h2', 'x2h2'], h, o, l.v, l.a, true), tabelle(['Gewicht', 'alt', 'Ableitung', 'neu'], [['x1→h1', f2(v[0][0]), f2(l.gv[0][0]), f2(l.v[0][0])], ['x2→h1', f2(v[0][1]), f2(l.gv[0][1]), f2(l.v[0][1])], ['x1→h2', f2(v[1][0]), f2(l.gv[1][0]), f2(l.v[1][0])], ['x2→h2', f2(v[1][1]), f2(l.gv[1][1]), f2(l.v[1][1])], ['h1→o', f2(a[0]), f2(l.ga[0]), f2(l.a[0])], ['h2→o', f2(a[1]), f2(l.ga[1]), f2(l.a[1])]]));
      const n = schrittIdent(x, l.v, l.a, t, rate); m(`Neue Ausgabe <b>${f2(n.o)}</b>, neue Kosten <b>${f2(n.k)}</b> (vorher ${f2(l.k)}). ${n.k < l.k ? 'Das Netz hat gelernt.' : n.k > l.k ? 'Der Schritt war zu groß. Versuche eine kleinere Lernrate.' : ''}`, bild(['o'], n.h, n.o, l.v, l.a));
    }
    return s;
  },
};
plan('netz', vorwaerts);
export const DATEN: Record<string, { t: string; f: (x: number, y: number) => boolean; rausch: number }> = {
  gerade: { t: 'durch eine Gerade trennbar', f: (x, y) => x + y > 0, rausch: 0 }, xor: { t: 'XOR: gegenüberliegende Ecken', f: (x, y) => x * y < 0, rausch: 0 }, kreis: { t: 'Kreis in der Mitte', f: (x, y) => x * x + y * y < 0.42, rausch: 0 }, rausch: { t: 'Gerade mit 15 % falschen Labels', f: (x, y) => x + y > 0, rausch: 0.15 },
};
export function daten(art: string, n: number, saat: number) { const r = zufall(saat), d = DATEN[art]; return Array.from({ length: n }, () => { const x = r() * 2 - 1, y = r() * 2 - 1; return { x: [x, y], t: (d.f(x, y) ? 1 : 0) ^ (r() < d.rausch ? 1 : 0) }; }); }
function training(box: HTMLElement) {
  const w: Record<string, string> = { d: 'xor', n: '8', s: '1', r: '1', m: '60' }; let netz: Netz, tr: ReturnType<typeof daten>, te: typeof tr, ep = 0, uhr = 0, kurve: [number, number][] = [], saat = 3;
  const wahl = (id: string, name: string, o: [string, string][]) => `<label>${name}<select name="${id}">${o.map(([a, b]) => `<option value="${a}"${a === w[id] ? ' selected' : ''}>${b}</option>`).join('')}</select></label>`;
  const z = (l: string[]) => l.map((x): [string, string] => [x, x]);
  box.innerHTML = `<div class="v-ein">${wahl('d', 'Daten', Object.entries(DATEN).map(([k, d]) => [k, d.t]))}${wahl('m', 'Trainingsdaten', z(['12', '60', '200']))}${wahl('s', 'verdeckte Schichten', z(['0', '1', '2']))}${wahl('n', 'Neuronen je Schicht', z(['1', '2', '4', '8', '16']))}${wahl('r', 'Lernrate', [['0.05', '0,05'], ['0.3', '0,3'], ['1', '1'], ['30', '30']])}</div><p class="leise">Hier trainiert ein echtes Netz in deinem Browser, mit der Sigmoid-Funktion als Aktivierung. Das Bild zeigt, welche Gruppe es wo vorhersagt.</p><div class="v-text"></div><div class="v-raster mitcode"><div class="v-bild v-karte"></div><div class="v-bild v-kurve"></div></div><div class="v-steuer"><button class="ab" data-a="ab">Trainieren</button><button data-a="eins">10 Epochen</button><button data-a="neu">Neue Startgewichte</button></div>`;
  const fehler = (d: typeof tr) => d.reduce((s, q) => s + (netz.aus(q.x) - q.t) ** 2, 0) / d.length, richtig = (d: typeof tr) => (100 * d.filter((q) => (netz.aus(q.x) >= 0.5 ? 1 : 0) === q.t).length) / d.length;
  const zeige = () => {
    const X = (x: number) => 150 + x * 145; let k = ''; for (let i = 0; i < 24; i++) for (let j = 0; j < 24; j++) { const o = netz.aus([(i + 0.5) / 12 - 1, (j + 0.5) / 12 - 1]); k += `<rect class="v-g1" x="${5 + i * 12.08}" y="${5 + (23 - j) * 12.08}" width="12.3" height="12.3" style="opacity:${(o * 0.75).toFixed(2)}"/>`; }
    $('.v-karte', box).innerHTML = `<h4>Vorhersage: gefüllt = Gruppe ■, leer = Gruppe ○</h4><svg class="dia" viewBox="0 0 300 300" style="max-width:360px" role="img" aria-label="Vorhersagekarte"><rect class="v-rahmen" x="5" y="5" width="290" height="290"/>${k}${tr.map((q) => (q.t ? `<rect class="v-q" x="${X(q.x[0]) - 4}" y="${X(-q.x[1]) - 4}" width="8" height="8"/>` : `<circle class="v-o" cx="${X(q.x[0])}" cy="${X(-q.x[1])}" r="4"/>`)).join('')}</svg>`;
    const mx = Math.max(0.3, ...kurve.flat()), P = (i: 0 | 1) => kurve.map((q, n) => `${40 + (n / Math.max(1, kurve.length - 1)) * 250},${170 - (q[i] / mx) * 150}`).join(' ');
    $('.v-kurve', box).innerHTML = `<h4>Mittlere Kosten: durchgezogen Training, gestrichelt Test</h4><svg class="dia" viewBox="0 0 300 200" style="max-width:420px" role="img" aria-label="Lernkurve"><path class="d-kante" d="M40 14V170H294"/><text x="20" y="24">${f2(mx)}</text><text x="28" y="174">0</text><polyline class="d-kante aktiv" points="${P(0)}"/><polyline class="d-kante rot d-strich" points="${P(1)}"/><text x="165" y="192">${ep} Epochen</text></svg>`;
    const a = richtig(tr), b = richtig(te); $('.v-text', box).innerHTML = `Epoche <b>${ep}</b>: ${f2(a)} % der Trainingsdaten und ${f2(b)} % der 200 Testdaten richtig.${ep > 200 && a >= 90 && a - b > 12 ? ' Großer Unterschied: Das ist Überanpassung.' : ep > 400 && a < 80 ? ' Schon die Trainingsdaten klappen schlecht: Das Netz ist zu klein oder die Lernrate passt nicht.' : ''}`;
  };
  const lern = (n: number) => { const r = +w.r, z = zufall(ep + 11); for (let e = 0; e < n; e++) { const l = [...tr].sort(() => z() - 0.5); l.forEach((q) => netz.lerne(q.x, q.t, r)); ep++; } kurve.push([fehler(tr), fehler(te)]); if (kurve.length > 400) kurve = kurve.filter((_, i) => i % 2 === 0); };
  const halt = () => { clearInterval(uhr); uhr = 0; $('.ab', box).textContent = 'Trainieren'; };
  const neu = () => { halt(); ep = 0; tr = daten(w.d, +w.m, 5); te = daten(w.d, 200, 99); netz = new Netz([2, ...Array(+w.s).fill(+w.n), 1], zufall(saat)); kurve = [[fehler(tr), fehler(te)]]; zeige(); };
  $('.v-ein', box).addEventListener('change', (e) => { const t = e.target as HTMLSelectElement; w[t.name] = t.value; neu(); });
  $('.v-steuer', box).addEventListener('click', (e) => { const a = (e.target as HTMLElement).dataset.a; if (a === 'neu') { saat++; neu(); } if (a === 'eins') { halt(); lern(10); zeige(); } if (a === 'ab') { if (uhr) return halt(); $('.ab', box).textContent = 'Pause'; uhr = window.setInterval(() => { lern(5); zeige(); if (ep >= 5000) halt(); }, 90); } });
  beimVerlassen(() => clearInterval(uhr)); neu();
}
export const netzVis: Vis = (box) => {
  box.innerHTML = `<div class="reihe"><button class="schalter" aria-pressed="true" data-m="v">Von Hand rechnen</button><button class="schalter" aria-pressed="false" data-m="t">Netz trainieren</button></div><div class="v-innen"></div>`;
  const zeige = (m: string) => { box.querySelectorAll<HTMLElement>('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === m))); const alt = $('.v-innen', box), i = document.createElement('div'); i.className = 'v-innen'; $<HTMLButtonElement>('.ab[data-a=ab]', alt)?.textContent === 'Pause' && $<HTMLButtonElement>('.ab', alt).click(); alt.replaceWith(i); m === 'v' ? spieler(i, vorwaerts) : training(i); };
  $('.reihe', box).addEventListener('click', (e) => { const m = (e.target as HTMLElement).dataset.m; if (m) zeige(m); }); zeige('v');
};

// ---------- Inferenzmaschine ----------
const PL: Record<string, Record<string, string>> = { familie: { b: familie.trim(), q: 'grosselternteil(ida, X)' }, karte: { b: karte.trim(), q: 'karte(A, B, C, D)' }, raetsel: { b: raetsel.trim(), q: 'loesung(Ada, Bea, Cem)' } };
export const inferenz = plan('inferenz', {
  felder: [{ id: 'v', name: 'Beispiel', art: 'wahl', wert: 'familie', wahl: [['familie', 'Familie'], ['karte', 'Landkarte färben'], ['raetsel', 'Rätsel mit Haustieren']] }, { id: 'q', name: 'Anfrage ?-', wert: PL.familie.q, breit: 30 }, { id: 'b', name: 'Wissensbasis zum Ändern', art: 'block', wert: PL.familie.b }],
  hinweis: 'Unterstützt Fakten, Regeln, Komma, = und \\=. Für volles Prolog nimm SWI-Prolog.',
  vorlagen: { feld: 'v', name: '', setzt: PL },
  lauf: (w) => {
    const kl = lesePl(w.b), fr = leseZiele(w.q.replace(/^\s*\?-/, '').replace(/\.\s*$/, '')), r = loese(kl, fr), name = { ziel: 'Ziel', treffer: 'Treffer', zurueck: 'Backtracking', loesung: 'Lösung', ende: 'Ende', abbruch: 'Abbruch' };
    return r.schritte.map((s): Schritt => ({ text: `<b>${name[s.art]}:</b> ${esc(s.text)}`, quelle: { titel: 'Wissensbasis', text: w.b, zeile: s.zeile }, bild: `<h4>Offene Ziele (Suchtiefe ${s.tiefe})</h4><ol class="v-ziele">${s.ziele.map((z, i) => `<li${i ? '' : ' class="an"'}><code>${esc(z)}</code></li>`).join('') || '<li>keine</li>'}</ol><h4>Gefundene Lösungen</h4>${s.loesungen.length ? `<ol>${s.loesungen.map((l) => `<li><code>${esc(l)}</code></li>`).join('')}</ol>` : '<p class="leise">noch keine</p>'}` }));
  },
});

// ---------- Internet der Dinge ----------
const FALL = { innen: 'Messwert im Heimnetz', offen: 'Zugriff von außen ohne Schutz', sicher: 'Zugriff von außen mit VPN und Anmeldung', mqtt: 'MQTT mit Broker' };
export const iot = plan('iot', {
  felder: [{ id: 'f', name: 'Ablauf', art: 'wahl', wert: 'innen', wahl: Object.entries(FALL) }, { id: 't', name: 'Temperatur in °C', art: 'zahl', wert: '28' }, { id: 'g', name: 'Lüfter ab °C', art: 'zahl', wert: '26' }],
  lauf: (w) => {
    const t = zahl(w.t, 'Temperatur', -40, 60), g = zahl(w.g, 'Grenze', -40, 60), warm = t > g, s: Schritt[] = [], f = w.f; let log: string[][] = [];
    const O: Record<string, [number, number, string[]]> = { sensor: [0, 0, ['Sensor']], aktor: [0, 150, ['Lüfter', '---', 'Aktor']], mc: [170, 75, ['ESP32', '---', 'Client']], server: [390, 75, [f === 'mqtt' ? 'Broker' : 'Server']], db: [390, 200, ['Datenbank']], router: [560, 75, ['Router']], handy: [740, 0, ['Handy', '---', 'Client']], boese: [740, 150, ['Angreifer']] };
    const da = ['sensor', 'aktor', 'mc', 'server', ...(f === 'mqtt' ? [] : ['db']), 'handy', ...(f === 'offen' || f === 'sicher' ? ['router', 'boese'] : [])];
    const kanten: [string, string][] = [['sensor', 'mc'], ['mc', 'aktor'], ['mc', 'server'], ...(f === 'mqtt' ? [] : [['server', 'db'] as [string, string]]), ...(da.includes('router') ? [['router', 'server'], ['handy', 'router'], ['boese', 'router']] as [string, string][] : [['handy', 'server'] as [string, string]])];
    const m = (text: string, an: string[], weg: string[] = [], nachricht?: [string, string, string], rot = false) => {
      if (nachricht) log = [...log, nachricht];
      s.push({ text, bild: `<h4>${FALL[f as 'innen']}</h4>${natur(diagramm(da.map((id): Knoten => ({ id, x: O[id][0], y: O[id][1], text: O[id][2], kl: an.includes(id) ? (rot ? 'rot' : 'aktiv') : '' })), kanten.map(([a, b]): Kante => ({ von: a, nach: b, art: 'linie', kl: weg.includes(a + '-' + b) ? (rot ? 'rot' : 'aktiv') : '' })), { titel: 'IoT-System' }))}`, extra: log.length ? `<h4>Nachrichten</h4>${tabelle(['von', 'nach', 'Inhalt'], log.map((z) => z.map(esc)), nachricht ? log.length - 1 : -1)}` : '' });
    };
    if (f === 'innen' || f === 'mqtt') {
      m('Alles ist im selben lokalen Netz.', []); m(`Der Sensor misst <b>${t} °C</b>.`, ['sensor'], ['sensor-mc']);
      m(`Der Mikrocontroller entscheidet: ${t} ${warm ? '>' : '≤'} ${g}, der Lüfter ${warm ? 'geht an' : 'bleibt aus'}.`, ['mc', 'aktor'], ['mc-aktor']);
      if (f === 'innen') { m('Als Client sendet er den Messwert an den Server.', ['mc', 'server'], ['mc-server'], ['ESP32', 'Server', `POST /messwert  raum=101;temp=${t}`]); m('Der Server prüft, ob die Nachricht zum Protokoll passt, und speichert sie dauerhaft.', ['server', 'db'], ['server-db'], ['Server', 'Datenbank', `INSERT INTO messwert … ${t}`]); m('Er bestätigt mit Statuscode 200.', ['server', 'mc'], ['mc-server'], ['Server', 'ESP32', '200 OK']); m('Später fragt das Handy die Werte ab.', ['handy', 'server'], ['handy-server'], ['Handy', 'Server', 'GET /messwerte?raum=101']); m('Der Server liest in der Datenbank nach und antwortet.', ['server', 'handy'], ['handy-server', 'server-db'], ['Server', 'Handy', `200 OK  ${t} °C`]); }
      else { m('Zuerst abonniert das Handy ein Thema beim Broker.', ['handy', 'server'], ['handy-server'], ['Handy', 'Broker', 'SUBSCRIBE raum101/temp']); m('Der ESP32 veröffentlicht den Wert. Er weiß nicht, wer ihn liest.', ['mc', 'server'], ['mc-server'], ['ESP32', 'Broker', `PUBLISH raum101/temp ${t}`]); m('Der Broker verteilt die Nachricht an alle Abonnenten.', ['server', 'handy'], ['handy-server'], ['Broker', 'Handy', `PUBLISH raum101/temp ${t}`]); }
    } else if (f === 'offen') {
      m('Der Router leitet Anfragen von außen ungeprüft an den Server weiter.', ['router'], ['router-server']); m('Das Handy kann unterwegs Werte abrufen. Praktisch.', ['handy'], ['handy-router', 'router-server'], ['Handy', 'Server', 'GET /messwerte']);
      m('Aber auch ein Suchprogramm findet den offenen Server.', ['boese'], ['boese-router'], ['Angreifer', 'Server', 'GET /'], true); m('Ohne Anmeldung liest der Angreifer alle Werte. Er sieht, wann niemand zu Hause ist. <b>Vertraulichkeit verletzt.</b>', ['boese', 'server'], ['boese-router', 'router-server'], ['Server', 'Angreifer', '200 OK  alle Messwerte'], true);
      m('Er schickt falsche Werte. Der Server glaubt sie. <b>Integrität und Authentizität verletzt.</b>', ['boese', 'server', 'db'], ['boese-router', 'router-server', 'server-db'], ['Angreifer', 'Server', 'POST /messwert  raum=101;temp=-30'], true);
    } else {
      m('Der Router lässt von außen nur noch verschlüsselte VPN-Verbindungen zu.', ['router']); m('Das Handy weist sich mit seinem VPN-Schlüssel aus und ist damit im Heimnetz.', ['handy', 'router'], ['handy-router'], ['Handy', 'Router', 'VPN-Aufbau mit gültigem Schlüssel']); m('Zusätzlich verlangt der Server eine Anmeldung.', ['handy', 'server'], ['handy-router', 'router-server'], ['Handy', 'Server', 'Anmeldung (im VPN verschlüsselt)']); m('Jetzt bekommt das Handy die Werte.', ['server', 'handy'], ['handy-router', 'router-server'], ['Server', 'Handy', `200 OK  ${t} °C`]);
      m('Der Angreifer hat keinen Schlüssel.', ['boese', 'router'], ['boese-router'], ['Angreifer', 'Router', 'VPN-Aufbau ohne gültigen Schlüssel'], true); m('Der Router antwortet nicht. Vollständig sicher ist das System trotzdem nicht: Ein verlorenes Handy oder eine Lücke im Router bleiben Risiken.', ['router'], [], ['Router', '–', 'verworfen']);
    }
    return s;
  },
});
export function heizung(ein: number, aus: number, aussen: number, n = 120) { let t = 17, an = false, sch = 0; const v: { t: number; an: boolean }[] = []; for (let i = 0; i < n; i++) { const neu: boolean = t < ein ? true : t > aus ? false : an; if (neu !== an) sch++; an = neu; v.push({ t, an }); t += (an ? 0.62 : 0) - 0.012 * (t - aussen) + (i % 3 === 0 ? 0.12 : -0.06); } return { v, sch }; }
export const regler: Vis = (box) => {
  const w = { ein: 19, aus: 21, aussen: 2 };
  box.innerHTML = `<div class="v-ein">${[['ein', 'Einschalten unter', 15, 24], ['aus', 'Ausschalten über', 15, 24], ['aussen', 'Außentemperatur', -15, 14]].map(([k, n, a, b]) => `<label>${n} <output data-o="${k}"></output><input type="range" name="${k}" min="${a}" max="${b}" step="0.5" value="${w[k as 'ein']}"></label>`).join('')}</div><p class="leise">Vereinfachtes Modell eines Raums über zwei Stunden, eine Messung pro Minute.</p><div class="v-text"></div><div class="v-bild"></div>`;
  const zeige = () => {
    if (w.aus < w.ein) w.aus = w.ein; for (const k of ['ein', 'aus', 'aussen'] as const) { $(`[data-o=${k}]`, box).textContent = f2(w[k]) + ' °C'; $<HTMLInputElement>(`[name=${k}]`, box).value = String(w[k]); }
    const { v, sch } = heizung(w.ein, w.aus, w.aussen), X = (i: number) => 40 + i * 4.5, Y = (t: number) => 190 - (t - 14) * 16;
    $('.v-bild', box).innerHTML = `<svg class="dia" viewBox="0 0 600 262" style="max-width:640px;min-width:480px" role="img" aria-label="Temperaturverlauf">${v.map((q, i) => (q.an ? `<rect class="v-g1" x="${X(i)}" y="205" width="4.6" height="22" style="opacity:.8"/>` : '')).join('')}<path class="d-kante" d="M40 20V190H584"/><path class="d-kante d-strich" d="M40 ${Y(w.ein)}H584M40 ${Y(w.aus)}H584"/>${[14, 18, 22].map((t) => `<text x="22" y="${Y(t) + 5}">${t}</text>`).join('')}<polyline class="d-kante aktiv" points="${v.map((q, i) => `${X(i)},${Y(q.t).toFixed(1)}`).join(' ')}"/><text x="300" y="248">gefüllt: Heizung an</text></svg>`;
    $('.v-text', box).innerHTML = `Die Heizung hat <b>${sch}-mal</b> umgeschaltet.${w.aus === w.ein ? ' Beide Schwellen sind gleich, deshalb schaltet sie meist viel häufiger.' : ' Zwischen den Schwellen bleibt der letzte Zustand erhalten.'}`;
  };
  $('.v-ein', box).addEventListener('input', (e) => { const t = e.target as HTMLInputElement; w[t.name as 'ein'] = +t.value; if (t.name === 'aus' && w.aus < w.ein) w.ein = w.aus; zeige(); }); zeige();
};
