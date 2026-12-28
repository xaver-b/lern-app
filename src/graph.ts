// Zeichnet Koordinatensysteme aus einer kurzen Beschreibung. Wird im Heft und in den Animationen verwendet.
import { term } from './logik/term';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const zz = (v: number) => String(+v.toFixed(4)).replace('.', ',').replace('-', '−');
const schrittweite = (d: number) => { const r = d / 8, p = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].find((k) => k * p >= r)! * p; };
/**
 * Zeilen: x a b [Schritt] | y a b [Schritt] | achse Name x ; Name y | groesse b h | ohne (keine Zahlen) | leer (auch keine Achsen) | titel Text
 * f[.1-3] Term [; von bis] | Name        flaeche[.2] Term [; Term2] ; von bis        punkt[.2] x y Name
 * strecke/strich/pfeil[.2] x1 y1 x2 y2 | Name        text x y Name        balken[.2] x h [Breite]        kreis[.2] x y r
 * feld x y Ladung ; x y Ladung …  (Feldlinien)        aequi x y Ladung ; … (Äquipotentiallinien)
 */
export function graph(quelle: string): string {
  let X = [-5, 5, 0], Y = [-4, 4, 0], B = 480, H = 330, ax = 'x', ay = 'y', titel = 'Koordinatensystem', ohne = false, leer = false; const rest: string[] = [];
  for (const z of quelle.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const [k, ...r] = z.split(/\s+/), v = r.map((s) => +s.replace(',', '.'));
    if (k === 'x') X = [v[0], v[1], v[2] || 0]; else if (k === 'y') Y = [v[0], v[1], v[2] || 0]; else if (k === 'groesse') [B, H] = v; else if (k === 'ohne') ohne = true; else if (k === 'leer') ohne = leer = true;
    else if (k === 'achse') [ax, ay] = r.join(' ').split(';').map((s) => s.trim()); else if (k === 'titel') titel = r.join(' '); else rest.push(z);
  }
  if (!(X[1] > X[0]) || !(Y[1] > Y[0])) throw new Error('graph: Achsenbereich fehlt');
  const L = 14, R = 22, O = 22, U = 14, sx = (B - L - R) / (X[1] - X[0]), sy = (H - O - U) / (Y[1] - Y[0]), px = (x: number) => +(L + (x - X[0]) * sx).toFixed(1), py = (y: number) => +(H - U - (y - Y[0]) * sy).toFixed(1);
  const x0 = Math.min(Math.max(0, X[0]), X[1]), y0 = Math.min(Math.max(0, Y[0]), Y[1]), hinten: string[] = [], mitte: string[] = [], vorn: string[] = [];
  const dx = X[2] || schrittweite(X[1] - X[0]), dy = Y[2] || schrittweite(Y[1] - Y[0]);
  let netz = '', zahlen = '';
  for (let i = Math.ceil(X[0] / dx - 1e-9); i * dx <= X[1] + 1e-9; i++) { const x = i * dx; netz += `M${px(x)} ${O}V${H - U}`; if (!ohne && Math.abs(x - x0) > 1e-9 && px(x) < B - R - 8) zahlen += `<text x="${px(x)}" y="${Math.min(H - 2, py(y0) + 15)}">${zz(x)}</text>`; }
  for (let i = Math.ceil(Y[0] / dy - 1e-9); i * dy <= Y[1] + 1e-9; i++) { const y = i * dy; netz += `M${L} ${py(y)}H${B - R}`; if (!ohne && Math.abs(y - y0) > 1e-9 && py(y) > O + 8) zahlen += px(x0) > 40 ? `<text class="g-r" x="${px(x0) - 5}" y="${py(y) + 4}">${zz(y)}</text>` : `<text class="g-l" x="${px(x0) + 5}" y="${py(y) + 4}">${zz(y)}</text>`; }
  const name = (x: number, y: number, t: string, kl: string, anker = 'g-l') => vorn.push(`<text class="g-n ${anker} ${kl}" x="${x}" y="${y}">${esc(t)}</text>`);
  const kurve = (f: (x: number) => number, a: number, b: number) => {
    const n = 360, rand = (Y[1] - Y[0]) * 0.6, teile: string[][] = [[]]; let alt = NaN;
    for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n, y = f(x), drin = Number.isFinite(y) && y > Y[0] - rand && y < Y[1] + rand; if (!drin || (Number.isFinite(alt) && Math.abs(y - alt) > (Y[1] - Y[0]) * 0.8)) teile.push([]); if (drin) teile[teile.length - 1].push(`${px(x)},${py(y)}`); alt = y; }
    return teile.filter((t) => t.length > 1);
  };
  for (const z of rest) {
    const m = z.match(/^([a-z]+)(?:\.(\d))?\s+(.*)$/); if (!m) throw new Error('graph: ' + z);
    const [, k, nr = '1', q] = m, kl = 'g' + nr, [vorne, lab = ''] = q.split('|').map((s) => s.trim()), v = vorne.split(/\s+/), n = v.map((s) => +s.replace(',', '.'));
    if (k === 'f') {
      const [t, b] = vorne.split(';'), [von, bis] = b ? b.trim().split(/\s+/).map((s) => +s.replace(',', '.')) : X, f = term(t), ts = kurve(f, von, bis);
      ts.forEach((p) => mitte.push(`<polyline class="g-f ${kl}" points="${p.join(' ')}"/>`));
      if (lab) { let bx = NaN; for (let i = 98; i >= 2; i--) { const x = von + ((bis - von) * i) / 100, y = f(x); if (y > Y[0] + (Y[1] - Y[0]) * 0.08 && y < Y[1] - (Y[1] - Y[0]) * 0.1) { bx = x; break; } } if (Number.isFinite(bx)) { const r = px(bx) > B - 90; name(px(bx) + (r ? -8 : 7), py(f(bx)) - 7, lab, kl, r ? 'g-r' : 'g-l'); } }
    } else if (k === 'flaeche') {
      const s = vorne.split(';').map((q) => q.trim()), [a, b] = s[s.length - 1].split(/\s+/).map((q) => +q.replace(',', '.')), f = term(s[0]), g = s.length > 2 ? term(s[1]) : () => 0, kap = (y: number) => Math.max(Y[0], Math.min(Y[1], y)), p: string[] = [];
      for (let i = 0; i <= 120; i++) { const x = a + ((b - a) * i) / 120; p.push(`${px(x)},${py(kap(f(x)))}`); } for (let i = 120; i >= 0; i--) { const x = a + ((b - a) * i) / 120; p.push(`${px(x)},${py(kap(g(x)))}`); }
      hinten.push(`<polygon class="g-a ${kl}" points="${p.join(' ')}"/>`);
    } else if (k === 'balken') { const w = n[2] || 1; hinten.push(`<rect class="g-b ${kl}" x="${px(n[0] - w / 2)}" y="${py(Math.max(0, n[1]))}" width="${+(w * sx).toFixed(1)}" height="${+Math.abs(n[1] * sy).toFixed(1)}"/>`); }
    else if (k === 'punkt') { vorn.push(`<circle class="g-p ${kl}" cx="${px(n[0])}" cy="${py(n[1])}" r="4.5"/>`); const t = lab || v.slice(2).join(' '); if (t) { const r = px(n[0]) > B - 90; name(px(n[0]) + (r ? -8 : 8), py(n[1]) - 8, t, kl, r ? 'g-r' : 'g-l'); } }
    else if (k === 'strecke' || k === 'strich' || k === 'pfeil') {
      const [a, b, c, d] = [px(n[0]), py(n[1]), px(n[2]), py(n[3])]; mitte.push(`<path class="g-f ${kl}${k === 'strich' ? ' d-strich' : ''}" d="M${a} ${b}L${c} ${d}"/>`);
      if (k === 'pfeil') { const l = Math.hypot(c - a, d - b) || 1, u = (c - a) / l, w = (d - b) / l; mitte.push(`<path class="g-s ${kl}" d="M${c} ${d}L${(c - 11 * u + 5 * w).toFixed(1)} ${(d - 11 * w - 5 * u).toFixed(1)}L${(c - 11 * u - 5 * w).toFixed(1)} ${(d - 11 * w + 5 * u).toFixed(1)}Z"/>`); }
      if (lab) name((a + c) / 2 + 7, (b + d) / 2 - 6, lab, kl);
    } else if (k === 'kreis') mitte.push(`<ellipse class="g-f ${kl}" cx="${px(n[0])}" cy="${py(n[1])}" rx="${+(n[2] * sx).toFixed(1)}" ry="${+(n[2] * sy).toFixed(1)}"/>`);
    else if (k === 'feld' || k === 'aequi') {
      const q = vorne.split(';').map((s) => s.trim().split(/\s+/).map((t) => +t.replace(',', '.')) as [number, number, number]), farbe = (w: number) => (w > 0 ? 'g2' : 'g3');
      if (k === 'feld') feldlinien(q, X, Y).forEach((l) => { const p = l.map(([a, b]) => [px(a), py(b)]), i = Math.floor(p.length / 2), [a, b] = p[i - 1], [c, d] = p[i], n = Math.hypot(c - a, d - b) || 1, u = (c - a) / n, w = (d - b) / n; mitte.push(`<polyline class="g-f ${kl}" style="stroke-width:1.4" points="${p.map((e) => e.join()).join(' ')}"/><path class="g-s ${kl}" d="M${(c + 5 * u).toFixed(1)} ${(d + 5 * w).toFixed(1)}l${(-9 * u + 4 * w).toFixed(1)} ${(-9 * w - 4 * u).toFixed(1)}l${(-8 * w).toFixed(1)} ${(8 * u).toFixed(1)}z"/>`); });
      else hinten.push(`<path class="g-f g4" style="stroke-width:1;opacity:.55" d="${hoehenlinien(q, X, Y).map(([a, b, c, d]) => `M${px(a)} ${py(b)}L${px(c)} ${py(d)}`).join('')}"/>`);
      q.forEach(([x, y, w]) => w && vorn.push(`<circle class="g-p ${farbe(w)}" cx="${px(x)}" cy="${py(y)}" r="9"/><text class="g-m" style="fill:#fff;font-weight:700" x="${px(x)}" y="${py(y) + 5}">${w > 0 ? '+' : '−'}</text>`));
    } else if (k === 'text') name(px(n[0]), py(n[1]), v.slice(2).join(' '), kl, 'g-m');
    else throw new Error('graph: Zeile unbekannt: ' + z);
  }
  return `<svg class="dia graph" viewBox="0 0 ${B} ${H}" style="max-width:${B}px" role="img" aria-label="${esc(titel)}">${ohne ? '' : `<path class="g-netz" d="${netz}"/>`}${hinten.join('')}${leer ? '' : `<path class="d-kante" d="M${L} ${py(y0)}H${B - R + 8}M${px(x0)} ${H - U}V${O - 8}"/><path class="d-spitze" d="M${B - R + 15} ${py(y0)}l-9 -4v8zM${px(x0)} ${O - 15}l-4 9h8z"/>`}${zahlen}${mitte.join('')}${leer ? '' : `<text class="g-r" x="${B - 3}" y="${py(y0) - 8}">${esc(ax)}</text><text class="g-l" x="${px(x0) + 9}" y="${O - 7}">${esc(ay)}</text>`}${vorn.join('')}</svg>`;
}

type Ladung = [x: number, y: number, q: number];
export const feldstaerke = (q: Ladung[], x: number, y: number): [number, number] => q.reduce(([u, v], [a, b, w]) => { const r = Math.hypot(x - a, y - b) ** 3 || 1e-9; return [u + (w * (x - a)) / r, v + (w * (y - b)) / r]; }, [0, 0]);
/** Folgt dem Feld in kleinen Schritten. Linien starten an den positiven Ladungen; an negativen beginnen nur die, die von außen kommen. */
function feldlinien(q: Ladung[], X: number[], Y: number[]) {
  const linien: number[][][] = [], max = Math.max(...q.map((l) => Math.abs(l[2]))), mx = (X[1] - X[0]) * 1.5, my = (Y[1] - Y[0]) * 1.5, h = (X[1] - X[0]) / 200;
  for (const [a, b, w] of [...q].sort((r, s) => s[2] - r[2])) {
    const n = Math.round((16 * Math.abs(w)) / max), s = Math.sign(w);
    for (let i = 0; i < n; i++) {
      const phi = ((i + 0.5) * 2 * Math.PI) / n; let x = a + 0.15 * Math.cos(phi), y = b + 0.15 * Math.sin(phi), ende = false, l = [[x, y]]; const stuecke = [l], in_ = () => x > X[0] && x < X[1] && y > Y[0] && y < Y[1]; let drin = in_();
      for (let t = 0; t < 1500 && !ende; t++) { const [u, v] = feldstaerke(q, x, y), e = Math.hypot(u, v) || 1; x += (s * h * u) / e; y += (s * h * v) / e; if (x < X[0] - mx || x > X[1] + mx || y < Y[0] - my || y > Y[1] + my) break; if (in_()) { if (!drin) stuecke.push((l = [])); l.push([x, y]); } drin = in_(); ende = q.some(([c, d, g]) => g * w < 0 && Math.hypot(x - c, y - d) < 0.15); }
      if (w > 0 || !ende) linien.push(...stuecke.filter((t) => t.length > 4).map((t) => (w > 0 ? t : t.reverse())));
    }
  }
  return linien;
}
/** Linien gleichen Potentials nach dem Verfahren „Marching Squares“ */
function hoehenlinien(q: Ladung[], X: number[], Y: number[]) {
  const n = 90, m = 70, dx = (X[1] - X[0]) / n, dy = (Y[1] - Y[0]) / m, s: number[][] = [], P = (x: number, y: number) => q.reduce((v, [a, b, w]) => v + w / Math.max(0.05, Math.hypot(x - a, y - b)), 0);
  const w = Array.from({ length: m + 1 }, (_, j) => Array.from({ length: n + 1 }, (_, i) => P(X[0] + i * dx, Y[0] + j * dy)));
  for (const c of [-3, -2, -1.4, -1, -0.7, -0.45, -0.2, 0, 0.2, 0.45, 0.7, 1, 1.4, 2, 3]) for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    const x = X[0] + i * dx, y = Y[0] + j * dy, a = w[j][i] - c, b = w[j][i + 1] - c, d = w[j + 1][i + 1] - c, e = w[j + 1][i] - c, p: number[] = [];
    if (a * b < 0) p.push(x + (dx * a) / (a - b), y); if (b * d < 0) p.push(x + dx, y + (dy * b) / (b - d)); if (e * d < 0) p.push(x + (dx * e) / (e - d), y + dy); if (a * e < 0) p.push(x, y + (dy * a) / (a - e));
    if (p.length >= 4) s.push(p.slice(0, 4)); if (p.length === 8) s.push(p.slice(4));
  }
  return s;
}
