export interface Proz { name: string; an: number; dauer: number; prio?: number }
export type Strategie = 'fcfs' | 'sjf' | 'rr' | 'prio';
export interface Takt { aktiv?: string; bereit: string[] }
/** Belegung je Zeiteinheit. Neu ankommende Prozesse stehen vor einem gerade verdrängten. */
export function plane(ps: Proz[], s: Strategie, scheibe = 2): Takt[] {
  const rest = new Map(ps.map((p) => [p.name, p.dauer])), takte: Takt[] = [], schlange: Proz[] = [];
  const sort = [...ps].sort((a, b) => a.an - b.an); let i = 0, t = 0, akt: Proz | undefined, n = 0;
  const ankunft = () => { while (i < sort.length && sort[i].an <= t) schlange.push(sort[i++]); };
  ankunft();
  while ([...rest.values()].some((r) => r > 0) && t < 500) {
    if (!akt && schlange.length) {
      const wert = (p: Proz) => (s === 'sjf' ? p.dauer : s === 'prio' ? -(p.prio ?? 0) : 0);
      akt = schlange.reduce((b, p) => (wert(p) < wert(b) ? p : b)); schlange.splice(schlange.indexOf(akt), 1); n = 0;
    }
    takte.push({ aktiv: akt?.name, bereit: schlange.map((p) => p.name) });
    t++;
    if (akt) { n++; rest.set(akt.name, rest.get(akt.name)! - 1); }
    ankunft();
    if (akt) { if (rest.get(akt.name) === 0) akt = undefined; else if (s === 'rr' && n === scheibe) { schlange.push(akt); akt = undefined; } }
  }
  return takte;
}
export function zeiten(ps: Proz[], takte: Takt[]) {
  const l = ps.map((p) => { const ende = takte.map((t) => t.aktiv).lastIndexOf(p.name) + 1; return { name: p.name, ende, verweil: ende - p.an, warte: ende - p.an - p.dauer }; });
  const m = (k: 'verweil' | 'warte') => l.reduce((s, x) => s + x[k], 0) / l.length;
  return { l, verweil: m('verweil'), warte: m('warte') };
}
