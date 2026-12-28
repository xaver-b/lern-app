// Endlicher Automat, auch nichtdeterministisch. Übergänge: von --zeichen--> nach
export interface Automat { zustaende: string[]; start: string; ende: string[]; kanten: { von: string; nach: string; z: string }[] }
/** Mini-Text: "start q0", "ende q2 q3", "q0 a,b -> q1" */
export function leseAutomat(q: string): Automat {
  const a: Automat = { zustaende: [], start: '', ende: [], kanten: [] };
  const da = (z: string) => { if (!a.zustaende.includes(z)) a.zustaende.push(z); return z; };
  q.split('\n').forEach((roh, i) => {
    const t = roh.trim(); if (!t) return;
    let m;
    if ((m = t.match(/^start\s+(\S+)$/i))) a.start = da(m[1]);
    else if ((m = t.match(/^ende\s+(.+)$/i))) a.ende = m[1].split(/[\s,]+/);
    else if ((m = t.match(/^(\S+)\s+(\S+)\s*(?:->|→)\s*(\S+)$/))) { const [v, n] = [da(m[1]), da(m[3])]; for (const z of m[2].length === 1 ? [m[2]] : m[2].split(',').filter(Boolean)) a.kanten.push({ von: v, nach: n, z }); }
    else throw new Error(`Zeile ${i + 1} verstehe ich nicht: „${t}“. Muster: q0 a,b -> q1`);
  });
  a.ende.forEach(da);
  return a;
}
/** z kann ein Zeichen, "0-9" oder "a-z" sein. */
export const passt = (z: string, c: string) => z === c || (z.length === 3 && z[1] === '-' && c >= z[0] && c <= z[2]);
export const istDeterministisch = (a: Automat) => !a.zustaende.some((z) => { const k = a.kanten.filter((e) => e.von === z).map((e) => e.z); return new Set(k).size !== k.length || k.some((x, i) => k.some((y, j) => i !== j && y.length === 1 && passt(x, y))); });
/** Menge der möglichen Zustände nach jedem Zeichen. */
export function laufAutomat(a: Automat, wort: string): { folge: string[][]; ja: boolean } {
  const folge = [[a.start]];
  for (const c of wort) folge.push([...new Set(folge[folge.length - 1].flatMap((z) => a.kanten.filter((k) => k.von === z && passt(k.z, c)).map((k) => k.nach)))]);
  return { folge, ja: folge[folge.length - 1].some((z) => a.ende.includes(z)) };
}
