// EBNF: Regeln wie  Zahl = Ziffer, {Ziffer};  Kommas zwischen Teilen sind erlaubt, aber nicht nötig.
export type Teil = { a: 't'; v: string } | { a: 'n'; v: string } | { a: 'seq' | 'alt'; k: Teil[] } | { a: 'opt' | 'rep'; k: Teil[] };
export type Grammatik = Map<string, Teil>;
export function leseEbnf(q: string): Grammatik {
  const g: Grammatik = new Map();
  for (const z of q.split(/;\s*(?:\n|$)|\n(?=\s*[A-ZÄÖÜ]\w*\s*=)/)) {
    if (!z.trim()) continue;
    const m = z.match(/^\s*([\wÄÖÜäöüß]+)\s*=\s*([\s\S]*)$/); if (!m) throw new Error(`Regel nicht verstanden: „${z.trim()}“`);
    g.set(m[1], leseTeil(m[2]));
  }
  return g;
}
export function leseTeil(s: string): Teil {
  const tk = s.match(/'[^']*'|"[^"]*"|[\wÄÖÜäöüß]+|[|{}[\]()]|[^\s,]/g) ?? []; let i = 0;
  const alt = (): Teil => { const k = [seq()]; while (tk[i] === '|') { i++; k.push(seq()); } return k.length > 1 ? { a: 'alt', k } : k[0]; };
  const seq = (): Teil => {
    const k: Teil[] = [];
    while (i < tk.length && !'|}])'.includes(tk[i])) {
      const t = tk[i++];
      if (t === '{' || t === '[' || t === '(') {
        const zu = { '{': '}', '[': ']', '(': ')' }[t], x = alt();
        if (tk[i++] !== zu) throw new Error(`Hier fehlt ein „${zu}“.`);
        k.push(t === '(' ? x : { a: t === '{' ? 'rep' : 'opt', k: [x] });
      } else if (/^['"]/.test(t)) k.push({ a: 't', v: t.slice(1, -1) });
      else if (/^\w|[ÄÖÜäöüß]/.test(t)) k.push({ a: 'n', v: t });
      else throw new Error(`Zeichen „${t}“ nicht verstanden. Terminale stehen in Anführungszeichen.`);
    }
    return k.length === 1 ? k[0] : { a: 'seq', k };
  };
  const r = alt(); if (i < tk.length) throw new Error(`„${tk[i]}“ steht an der falschen Stelle.`);
  return r;
}
/** Gehört das Wort zur Sprache? (Backtracking über alle möglichen Enden) */
export function erkennt(g: Grammatik, start: string, wort: string): boolean {
  let tiefe = 0;
  const enden = (t: Teil, p: number): Set<number> => {
    if (t.a === 't') return new Set(wort.startsWith(t.v, p) ? [p + t.v.length] : []);
    if (t.a === 'n') { const r = g.get(t.v); if (!r) throw new Error(`Für „${t.v}“ fehlt eine Regel.`); if (++tiefe > 400) throw new Error('Die Regeln drehen sich im Kreis (Linksrekursion).'); const e = enden(r, p); tiefe--; return e; }
    if (t.a === 'alt') return new Set(t.k.flatMap((k) => [...enden(k, p)]));
    if (t.a === 'opt') return new Set([p, ...enden(t.k[0], p)]);
    if (t.a === 'seq') return t.k.reduce((s, k) => new Set([...s].flatMap((q) => [...enden(k, q)])), new Set([p]));
    const alle = new Set([p]); let neu = [p];
    while (neu.length) { neu = [...new Set(neu.flatMap((q) => [...enden(t.k[0], q)]))].filter((q) => !alle.has(q)); neu.forEach((q) => alle.add(q)); }
    return alle;
  };
  const r = g.get(start); if (!r) throw new Error(`Für „${start}“ fehlt eine Regel.`);
  return enden(r, 0).has(wort.length);
}
