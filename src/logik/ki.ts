// Rechenkern für k-Means und neuronale Netze
export type Pt = [number, number];
export const d2 = (a: Pt, b: Pt) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
export const ordne = (ps: Pt[], z: Pt[]) => ps.map((p) => z.reduce((b, q, i) => (d2(p, q) < d2(p, z[b]) - 1e-12 ? i : b), 0));
export const schwerpunkte = (ps: Pt[], c: number[], z: Pt[]): Pt[] => z.map((alt, i) => { const m = ps.filter((_, j) => c[j] === i); return m.length ? [m.reduce((s, p) => s + p[0], 0) / m.length, m.reduce((s, p) => s + p[1], 0) / m.length] : alt; });
export const summe = (ps: Pt[], c: number[], z: Pt[]) => ps.reduce((s, p, i) => s + d2(p, z[c[i]]), 0);
export function kmeans(ps: Pt[], start: Pt[]) {
  let z = start; const runden: { c: number[]; vor: Pt[]; z: Pt[] }[] = [];
  for (let n = 0; n < 100; n++) { const c = ordne(ps, z), neu = schwerpunkte(ps, c, z); runden.push({ c, vor: z, z: neu }); const fest = neu.every((q, i) => d2(q, z[i]) < 1e-18); z = neu; if (fest) break; }
  const c = runden[runden.length - 1].c; return { runden, z, c, summe: summe(ps, c, z) };
}
export function zufall(saat: number) { let a = saat >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** Beste Summe aus mehreren Starts, für die Ellbogenkurve. */
export function besteSumme(ps: Pt[], k: number, versuche = 40) { const r = zufall(k * 97 + 5); let b = Infinity; for (let v = 0; v < versuche; v++) { const a = [...ps]; const s: Pt[] = []; for (let i = 0; i < k; i++) s.push(a.splice(Math.floor(r() * a.length), 1)[0]); b = Math.min(b, kmeans(ps, s).summe); } return b; }

/** Netz mit Sigmoid-Aktivierung, zwei Eingaben, eine Ausgabe. Training: ein Schritt pro Beispiel. */
export class Netz {
  w: number[][][] = [];
  constructor(public form: number[], r: () => number) { for (let l = 1; l < form.length; l++) this.w.push(Array.from({ length: form[l] }, () => Array.from({ length: form[l - 1] + 1 }, () => (r() - 0.5) * 4))); }
  vor(x: number[]) { const a = [x]; for (const s of this.w) { const e = a[a.length - 1]; a.push(s.map((g) => 1 / (1 + Math.exp(-g.reduce((q, wi, i) => q + wi * (i < e.length ? e[i] : 1), 0))))); } return a; }
  aus(x: number[]) { const a = this.vor(x); return a[a.length - 1][0]; }
  /** Ableitung der Kosten (o − t)² nach jedem Gewicht, rückwärts berechnet. */
  gradient(x: number[], t: number) {
    const a = this.vor(x), g: number[][][] = this.w.map((s) => s.map((z) => z.map(() => 0))); let d = a[a.length - 1].map((o) => 2 * (o - t) * o * (1 - o));
    for (let l = this.w.length - 1; l >= 0; l--) { const e = a[l]; this.w[l].forEach((z, j) => z.forEach((_, i) => (g[l][j][i] = d[j] * (i < e.length ? e[i] : 1)))); d = e.map((o, i) => this.w[l].reduce((q, z, j) => q + z[i] * d[j], 0) * o * (1 - o)); }
    return g;
  }
  lerne(x: number[], t: number, rate: number) { const g = this.gradient(x, t); this.w.forEach((s, l) => s.forEach((z, j) => z.forEach((_, i) => (z[i] -= rate * g[l][j][i])))); }
}
/** Ein Lernschritt im 2-2-1-Netz mit Identität, wie im Heft. */
export function schrittIdent(x: number[], v: number[][], a: number[], t: number, rate: number) {
  const h = v.map((z) => z[0] * x[0] + z[1] * x[1]), o = a[0] * h[0] + a[1] * h[1], f = 2 * (o - t);
  return { h, o, k: (o - t) ** 2, ga: h.map((q) => f * q), gv: v.map((_, j) => x.map((q) => f * a[j] * q)), a: a.map((q, j) => q - rate * f * h[j]), v: v.map((z, j) => z.map((q, i) => q - rate * f * a[j] * x[i])) };
}
