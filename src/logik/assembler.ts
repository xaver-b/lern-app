// Registermaschine mit dem Befehlssatz aus dem Heft
export interface AsmZeile { nr: number; befehl: string; arg?: string; ziel?: number; zahl?: number; indirekt?: boolean; roh: string }
export interface Programm { befehle: AsmZeile[]; speicher: { adr: number; name?: string; wert: number }[] }
export interface Zustand { pc: number; akku: number; register: string; mem: Record<number, number>; phase: 'holen' | 'decodieren' | 'ausfuehren' | 'ende'; zeile: number; text: string; geaendert?: string; ueberlauf?: boolean }
const ALIAS: Record<string, string> = { hold: 'halt', jmpz: 'jeq', jmpnz: 'jne', jmpp: 'jgt', jmpn: 'jlt', jmpnn: 'jge', jmpnp: 'jle' };
const RECHNEN = ['add', 'sub', 'mul', 'div', 'mod'], SPRUNG = ['jmp', 'jeq', 'jne', 'jgt', 'jge', 'jlt', 'jle'];
export const BASIS = 100; // erste Datenadresse

export function uebersetze(q: string): Programm {
  const marken = new Map<string, number>(), daten: { name?: string; roh: string; nr: number }[] = [], befehle: AsmZeile[] = [];
  const fehler = (nr: number, t: string) => new Error(`Zeile ${nr}: ${t}`);
  let offen: string[] = [];
  q.split('\n').forEach((roh, i) => {
    let t = roh.replace(/[;#].*$/, '').trim(); const nr = i + 1; let m;
    while ((m = t.match(/^([A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*)\s*:\s*/))) { if (marken.has(m[1]) || offen.includes(m[1])) throw fehler(nr, `Die Marke „${m[1]}“ gibt es schon.`); offen.push(m[1]); t = t.slice(m[0].length); }
    if (!t) return;
    const [b0, ...rest] = t.split(/\s+/), arg = rest.join(' '), b = ALIAS[b0.toLowerCase()] ?? b0.toLowerCase();
    if (b === 'word') { if (!arg) throw fehler(nr, 'Hinter word fehlt der Startwert.'); offen.forEach((o) => marken.set(o, BASIS + daten.length)); daten.push({ name: offen[0], roh: arg, nr }); offen = []; return; }
    offen.forEach((o) => marken.set(o, befehle.length)); offen = [];
    const grund = b.replace(/i$/, '');
    const direkt = b === 'loadi' || (b.endsWith('i') && RECHNEN.includes(grund));
    if (!(direkt || ['load', 'store', 'halt', ...RECHNEN, ...SPRUNG].includes(b))) throw fehler(nr, `Den Befehl „${b0}“ gibt es nicht.`);
    if (b !== 'halt' && !arg) throw fehler(nr, `Bei „${b0}“ fehlt die Angabe dahinter.`);
    if (b === 'halt' && arg) throw fehler(nr, 'halt steht allein.');
    befehle.push({ nr, befehl: b, arg: arg || undefined, roh: t });
  });
  if (offen.length) throw new Error(`Hinter der Marke „${offen[0]}“ fehlt ein Befehl.`);
  const adresse = (a: string, nr: number) => { if (/^\d+$/.test(a)) return +a; const z = marken.get(a); if (z === undefined) throw fehler(nr, `„${a}“ ist nirgends festgelegt.`); return z; };
  for (const z of befehle) {
    if (!z.arg) continue;
    if (z.befehl === 'loadi' || (z.befehl.endsWith('i') && RECHNEN.includes(z.befehl.slice(0, -1)))) {
      if (!/^-?\d+$/.test(z.arg)) throw fehler(z.nr, `„${z.befehl}“ braucht eine feste Zahl, zum Beispiel ${z.befehl} 5. Für eine Speicherzelle nimm „${z.befehl.slice(0, -1)}“.`);
      z.zahl = +z.arg; continue;
    }
    const ind = z.arg.match(/^\((\S+)\)$/); z.indirekt = !!ind; z.ziel = adresse(ind ? ind[1] : z.arg, z.nr);
    if (SPRUNG.includes(z.befehl) && (ind || z.ziel >= befehle.length)) throw fehler(z.nr, `Das Sprungziel „${z.arg}“ ist kein Befehl.`);
  }
  return { befehle, speicher: daten.map((d, i) => { const w = /^-?\d+$/.test(d.roh) ? +d.roh : adresse(d.roh, d.nr); return { adr: BASIS + i, name: d.name, wert: w }; }) };
}

export function laufe(p: Programm, max = 3000): { schritte: Zustand[]; fertig: boolean; fehler?: string } {
  const mem: Record<number, number> = Object.fromEntries(p.speicher.map((s) => [s.adr, s.wert]));
  let akku = 0, pc = 0, ueberlauf = false; const schritte: Zustand[] = [];
  const merke = (phase: Zustand['phase'], zeile: number, register: string, text: string, geaendert?: string) => schritte.push({ pc, akku, register, mem: { ...mem }, phase, zeile, text, geaendert, ueberlauf });
  for (let n = 0; n < max; n++) {
    const z = p.befehle[pc], alt = pc;
    if (!z) return { schritte, fertig: false, fehler: 'Das Programm läuft über das Ende hinaus. Es fehlt ein halt.' };
    pc++;
    merke('holen', alt, z.roh, `Holen: Befehl ${alt} kommt ins Befehlsregister, der Befehlszähler wird ${pc}.`, 'pc');
    if (z.befehl === 'halt') { merke('ende', alt, z.roh, 'halt: Die Maschine hält an.'); return { schritte, fertig: true }; }
    const b = z.befehl, zelle = z.ziel === undefined ? 0 : z.indirekt ? mem[z.ziel] ?? 0 : z.ziel;
    const op = z.zahl ?? mem[zelle] ?? 0, wo = z.zahl !== undefined ? `die Zahl ${op}` : `den Wert ${op} aus Zelle ${zelle}`;
    let text = '', g = 'akku';
    if (b === 'store') { mem[zelle] = akku; text = `Der Akkumulator (${akku}) wird in Zelle ${zelle} gespeichert.`; g = 'm' + zelle; }
    else if (b === 'load' || b === 'loadi') { akku = op; text = `Lade ${wo} in den Akkumulator.`; }
    else if (b.startsWith('j')) {
      const ja = { jmp: true, jeq: akku === 0, jne: akku !== 0, jgt: akku > 0, jge: akku >= 0, jlt: akku < 0, jle: akku <= 0 }[b]!;
      const bed = { jmp: '', jeq: '= 0', jne: '≠ 0', jgt: '> 0', jge: '≥ 0', jlt: '< 0', jle: '≤ 0' }[b]!;
      if (ja) pc = z.ziel!;
      text = bed ? `Ist der Akkumulator ${bed}? ${akku}: ${ja ? `ja, springe zu Befehl ${pc}.` : 'nein, es geht einfach weiter.'}` : `Springe zu Befehl ${pc}.`; g = 'pc';
    } else {
      const r = b.replace(/i$/, '') as 'add', vor = akku;
      if ((r as string) === 'div' || (r as string) === 'mod') if (op === 0) return { schritte, fertig: false, fehler: `Zeile ${z.nr}: Teilen durch 0.` };
      const wahr = { add: akku + op, sub: akku - op, mul: akku * op, div: Math.trunc(akku / op), mod: akku % op }[r as 'add']; akku = wahr | 0; ueberlauf = akku !== wahr;
      text = `Rechne ${vor} ${{ add: '+', sub: '−', mul: '·', div: ':', mod: 'mod' }[r as 'add']} ${op} = ${akku}. Das Ergebnis steht im Akkumulator.`;
    }
    merke('ausfuehren', alt, z.roh, text, g);
  }
  return { schritte, fertig: false, fehler: `Nach ${max} Befehlen abgebrochen. Vielleicht ist es eine Endlosschleife.` };
}
