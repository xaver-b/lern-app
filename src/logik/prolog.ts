// Kleines Prolog: Fakten, Regeln, = und \=. Sucht wie das Original von oben nach unten und links nach rechts, mit Backtracking.
export type Term = { v: string } | { f: string; a: Term[] };
export interface Klausel { kopf: Term; rumpf: Term[]; zeile: number; text: string }
export function lesePl(q: string): Klausel[] {
  const kl: Klausel[] = []; let puffer = '', ab = 0;
  q.split('\n').forEach((roh, i) => {
    const z = roh.replace(/%.*$/, ''); if (!puffer.trim()) { puffer = ''; ab = i; } puffer += z + ' ';
    let p; while ((p = puffer.indexOf('.')) >= 0) { const t = puffer.slice(0, p).trim(); puffer = puffer.slice(p + 1); if (t) { const [k, ...r] = t.split(':-'); try { if (r.length > 1) throw new Error(':- darf nur einmal vorkommen.'); const kopf = leseZiele(k); if (kopf.length !== 1 || 'v' in kopf[0]) throw new Error('Links von :- steht genau ein Prädikat.'); kl.push({ kopf: kopf[0], rumpf: r.length ? leseZiele(r[0]) : [], zeile: ab, text: t }); } catch (e) { throw new Error(`Zeile ${ab + 1}: ${(e as Error).message}`); } } ab = i; }
  });
  if (puffer.trim()) throw new Error(`Zeile ${ab + 1}: Am Ende fehlt ein Punkt.`);
  return kl;
}
export function leseZiele(s: string): Term[] {
  const tk = s.match(/\\=|[A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*|\d+|[=(),]|\S/g) ?? []; let i = 0;
  const term = (): Term => {
    const t = tk[i++]; if (!t || !/^[\wÄÖÜäöüß]/.test(t)) throw new Error(t ? `„${t}“ passt hier nicht.` : 'Es fehlt etwas.');
    if (tk[i] === '(') { if (/^[A-ZÄÖÜ_]/.test(t)) throw new Error(`Prädikate beginnen klein, nicht „${t}“.`); i++; const a = [term()]; while (tk[i] === ',') { i++; a.push(term()); } if (tk[i++] !== ')') throw new Error('Es fehlt eine schließende Klammer.'); return { f: t, a }; }
    return /^[A-ZÄÖÜ_]/.test(t) ? { v: t } : { f: t, a: [] };
  };
  const r: Term[] = [];
  do { const x = term(); if (tk[i] === '=' || tk[i] === '\\=') { const o = tk[i++]; r.push({ f: o, a: [x, term()] }); } else r.push(x); } while (tk[i] === ',' && ++i);
  if (i < tk.length) throw new Error(`„${tk[i]}“ passt hier nicht. Zwischen Bedingungen steht ein Komma.`);
  return r;
}
type Bind = Map<string, Term>;
const folge = (t: Term, b: Bind): Term => { while ('v' in t && b.has(t.v)) t = b.get(t.v)!; return t; };
export const zeigeT = (t: Term, b: Bind = new Map()): string => { t = folge(t, b); if ('v' in t) return t.v.replace(/#.*/, ''); if ((t.f === '=' || t.f === '\\=') && t.a.length === 2) return `${zeigeT(t.a[0], b)} ${t.f} ${zeigeT(t.a[1], b)}`; return t.a.length ? `${t.f}(${t.a.map((x) => zeigeT(x, b)).join(', ')})` : t.f; };
const unif = (x: Term, y: Term, b: Bind): Bind | undefined => {
  x = folge(x, b); y = folge(y, b);
  if ('v' in x) { if ('v' in y && y.v === x.v) return b; return new Map(b).set(x.v, y); }
  if ('v' in y) return new Map(b).set(y.v, x);
  if (x.f !== y.f || x.a.length !== y.a.length) return;
  let r: Bind | undefined = b; for (let i = 0; i < x.a.length && r; i++) r = unif(x.a[i], y.a[i], r); return r;
};
const umbenennen = (t: Term, n: number): Term => ('v' in t ? { v: t.v + '#' + n + (t.v === '_' ? '.' + Math.random() : '') } : { f: t.f, a: t.a.map((x) => umbenennen(x, n)) });
export interface PlSchritt { art: 'ziel' | 'treffer' | 'zurueck' | 'loesung' | 'ende' | 'abbruch'; ziele: string[]; zeile: number; tiefe: number; text: string; loesungen: string[] }
export function loese(kl: Klausel[], frage: Term[], maxS = 1500, maxL = 30): { schritte: PlSchritt[]; loesungen: string[] } {
  const s: PlSchritt[] = [], loes: string[] = []; let nr = 0; const vars: string[] = [];
  const sammel = (t: Term) => { if ('v' in t) { if (t.v !== '_' && !vars.includes(t.v)) vars.push(t.v); } else t.a.forEach(sammel); }; frage.forEach(sammel);
  const STOP = {}; const m = (art: PlSchritt['art'], ziele: Term[], b: Bind, zeile: number, tiefe: number, text: string) => { s.push({ art, ziele: ziele.map((z) => zeigeT(z, b)), zeile, tiefe, text, loesungen: [...loes] }); if (s.length >= maxS) throw STOP; };
  const g = (ziele: Term[], b: Bind, tiefe: number) => {
    if (!ziele.length) { const l = vars.length ? vars.map((v) => `${v} = ${zeigeT({ v }, b)}`).join(', ') : 'true'; loes.push(l); m('loesung', [], b, -1, tiefe, l); if (loes.length >= maxL) throw STOP; return; }
    const [z, ...rest] = ziele, t = folge(z, b); if ('v' in t) throw new Error('Eine Variable allein ist kein Ziel.');
    if (t.f === '=' || t.f === '\\=') { const u = unif(t.a[0], t.a[1], b), ok = t.f === '=' ? !!u : !u; m(ok ? 'ziel' : 'zurueck', ziele, b, -1, tiefe, `${zeigeT(t, b)} ${ok ? 'stimmt.' : 'stimmt nicht. Zurück zur letzten Entscheidung.'}`); if (ok) g(rest, t.f === '=' ? u! : b, tiefe); return; }
    if (!kl.some((k) => 'f' in k.kopf && k.kopf.f === t.f && k.kopf.a.length === t.a.length)) throw new Error(`Das Prädikat ${t.f} mit ${t.a.length} Argumenten kommt in der Wissensbasis nicht vor.`);
    m('ziel', ziele, b, -1, tiefe, `Neues Ziel: ${zeigeT(t, b)}`);
    for (const k of kl) {
      const n = ++nr, u = unif(umbenennen(k.kopf, n), t, b); if (!u) continue;
      const neu = [...k.rumpf.map((x) => umbenennen(x, n)), ...rest];
      m('treffer', neu, u, k.zeile, tiefe + 1, `${zeigeT(t, b)} passt zu ${k.rumpf.length ? 'dieser Regel. Ihre Bedingungen werden neue Ziele.' : 'diesem Fakt.'}`); g(neu, u, tiefe + 1);
    }
    m('zurueck', ziele, b, -1, tiefe, `Für ${zeigeT(t, b)} gibt es keine weitere Möglichkeit. Zurück.`);
  };
  try { g(frage, new Map(), 0); s.push({ art: 'ende', ziele: [], zeile: -1, tiefe: 0, text: loes.length ? `Alle Möglichkeiten sind geprüft: ${loes.length} ${loes.length === 1 ? 'Lösung' : 'Lösungen'}.` : 'Alle Möglichkeiten sind geprüft: false.', loesungen: [...loes] }); }
  catch (e) { if (e instanceof RangeError || e === STOP) s.push({ art: 'abbruch', ziele: [], zeile: -1, tiefe: 0, text: 'Hier wird abgebrochen, es sind sehr viele Schritte. Vielleicht fehlt bei einer rekursiven Regel der einfache Fall.', loesungen: [...loes] }); else throw e; }
  return { schritte: s, loesungen: loes };
}
