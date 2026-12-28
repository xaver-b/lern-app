// Turingmaschine. Regeln als Text: "q0 a -> q1 X R" (Zustand, gelesen, neuer Zustand, schreibt, Bewegung L|R|N)
export const LEER = '□';
export interface TmRegel { z: string; l: string; nz: string; s: string; b: 'L' | 'R' | 'N' }
export interface Tm { start: string; ende: string[]; regeln: TmRegel[] }
export function leseTm(q: string): Tm {
  const tm: Tm = { start: '', ende: [], regeln: [] };
  q.split('\n').forEach((roh, i) => {
    const t = roh.trim(); if (!t) return;
    let m;
    if ((m = t.match(/^start\s+(\S+)$/i))) tm.start = m[1];
    else if ((m = t.match(/^ende\s+(.+)$/i))) tm.ende = m[1].split(/[\s,]+/);
    else if ((m = t.match(/^(\S+)\s+(\S)\s*(?:->|→)\s*(\S+)\s+(\S)\s+([LRN])$/i))) {
      const leer = (c: string) => (c === '_' ? LEER : c);
      const r = { z: m[1], l: leer(m[2]), nz: m[3], s: leer(m[4]), b: m[5].toUpperCase() as 'L' };
      if (tm.regeln.some((x) => x.z === r.z && x.l === r.l)) throw new Error(`Zeile ${i + 1}: Für ${r.z} und „${r.l}“ gibt es schon eine Regel.`);
      tm.regeln.push(r);
    } else throw new Error(`Zeile ${i + 1} verstehe ich nicht: „${t}“. Muster: q0 a -> q1 X R`);
  });
  if (!tm.start) throw new Error('Der Startzustand fehlt. Schreibe zum Beispiel: start q0');
  return tm;
}
export interface TmKonf { band: string[]; pos: number; z: string; regel: number; halt?: 'ja' | 'nein' }
/** Alle Konfigurationen bis zum Halt; bricht nach max Schritten ab. */
export function laufTm(tm: Tm, wort: string, max = 2000): { schritte: TmKonf[]; ergebnis: 'ja' | 'nein' | 'zu lang' } {
  const band = wort ? [...wort] : [LEER]; let pos = 0, z = tm.start;
  const schritte: TmKonf[] = [];
  for (let n = 0; n <= max; n++) {
    const fertig = tm.ende.includes(z), r = fertig ? -1 : tm.regeln.findIndex((x) => x.z === z && x.l === band[pos]);
    const halt = fertig ? 'ja' : r < 0 ? 'nein' : undefined;
    schritte.push({ band: [...band], pos, z, regel: r, halt });
    if (halt) return { schritte, ergebnis: halt };
    const q = tm.regeln[r]; band[pos] = q.s; z = q.nz;
    if (q.b === 'R') { pos++; if (pos === band.length) band.push(LEER); }
    if (q.b === 'L') { if (pos === 0) band.unshift(LEER); else pos--; }
  }
  return { schritte, ergebnis: 'zu lang' };
}
export const bandText = (k: TmKonf) => k.band.join('').replace(new RegExp(`^${LEER}+|${LEER}+$`, 'g'), '');
