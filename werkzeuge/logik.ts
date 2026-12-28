// Führt Maschinen, Automaten und Programme aus dem Heft wirklich aus und vergleicht mit dem, was dort behauptet wird.
import fs from 'node:fs';
import { bandText, laufTm, leseTm } from '../src/logik/turing';
import { istDeterministisch, laufAutomat, leseAutomat } from '../src/logik/automat';
import { laufe, uebersetze, BASIS } from '../src/logik/assembler';
import { erkennt, leseEbnf } from '../src/logik/ebnf';
import { plane, zeiten } from '../src/logik/scheduling';

// längere Eingaben, die beim vollständigen Durchprobieren zu lange dauern würden
const ZWEI = ['L212X', 'L1X1', 'K=22;K=22', 'K=22;K=2', 'K=22;', 'K=22;B=11;K=20', 'K=22;;B=11', '-55,55-', 'AAA-AA 1000', 'AAAA-A 1', 'A-A 0111', 'A-A 10000'];

export function pruefe(F: (o: string, t: string) => void) {
  const lies = (n: string) => { const p = `content/informatik/${n}`; return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; };
  const bloecke = (n: string, art: string) => [...lies(n).matchAll(new RegExp('^( *)```' + art + '\\n([\\s\\S]*?)\\n *```', 'gm'))].map((m) => m[2].split('\n').map((l) => l.slice(m[1].length)).join('\n'));
  const soll = (o: string, ist: unknown, s: unknown) => { if (JSON.stringify(ist) !== JSON.stringify(s)) F('logik/' + o, `ist ${JSON.stringify(ist)}, soll ${JSON.stringify(s)}`); };
  const woerter = (alph: string, max: number) => { let l = ['']; const a = ['']; for (let i = 0; i < max; i++) { l = l.flatMap((w) => [...alph].map((c) => w + c)); for (const w of l) a.push(w); } return a; };

  // Turingmaschinen
  const [anbn] = bloecke('automaten.md', 'tm'), [pal] = bloecke('automaten.yaml', 'tm');
  if (anbn) for (const w of woerter('ab', 8)) soll('a^n b^n ' + w, laufTm(leseTm(anbn), w).ergebnis, w.length > 0 && w === 'a'.repeat(w.length / 2) + 'b'.repeat(w.length / 2) ? 'ja' : 'nein');
  if (pal) for (const w of woerter('01', 7)) soll('Palindrom ' + w, laufTm(leseTm(pal), w).ergebnis, w === [...w].reverse().join('') ? 'ja' : 'nein');
  const kf = (t: string, w: string) => laufTm(leseTm(t), w).schritte.map((k) => { const li = k.band.slice(0, k.pos).join(''); const re = k.band.slice(k.pos).join('').replace(/(.)□+$/, '$1'); return (li ? li + ' ' : '') + k.z + ' ' + re; });
  if (anbn) soll('Konfigurationen aabb', kf(anbn, 'aabb'), lies('automaten.md').match(/^q0 aabb[\s\S]*?(?=\n```)/m)![0].split(/\s{2,}|\n/).map((s) => s.trim()));
  if (pal) soll('Konfigurationen 101', kf(pal, '101').slice(0, 5), ['q0 101', '□ r1 01', '□0 r1 1', '□01 r1 □', '□0 p1 1']);
  const tmAlg = [...bloecke('algorithmen.md', 'tm'), ...bloecke('algorithmen.yaml', 'tm')];
  const bin = (n: number) => n.toString(2);
  if (tmAlg[0]) for (let n = 0; n < 40; n++) { const r = laufTm(leseTm(tmAlg[0]), bin(n)); soll('Inkrement ' + n, bandText(r.schritte.at(-1)!), bin(n + 1)); }
  if (tmAlg[1]) for (let a = 0; a < 12; a++) for (let b = 0; b < 12; b++) { const r = laufTm(leseTm(tmAlg[1]), bin(a) + '+' + bin(b), 100000); soll(`Summe ${a}+${b}`, [r.ergebnis, parseInt(bandText(r.schritte.at(-1)!), 2)], ['ja', a + b]); }
  if (tmAlg[2]) for (let n = 1; n < 12; n++) { const r = laufTm(leseTm(tmAlg[2]), '1'.repeat(n)); soll('Verdoppeln ' + n, bandText(r.schritte.at(-1)!), '1'.repeat(2 * n)); }

  const [pbit] = bloecke('abitur/a4-lieferdienst.yaml', 'tm');
  if (pbit) { for (const w of woerter('01', 7)) soll('Prüfbit ' + w, bandText(laufTm(leseTm(pbit), w).schritte.at(-1)!), w + ((w.split('1').length - 1) % 2)); soll('Prüfbit Konfigurationen', kf(pbit, '10'), ['g 10', '1 u 0', '10 u □', '10 e 1']); }

  // Automaten aus den Schaubildern
  const ausBild = (q: string) => {
    let s = 'start '; const ende: string[] = [], k: string[] = [];
    for (const z of q.split('\n')) { let m; if ((m = z.match(/^doppelkreis (\S+)/))) ende.push(m[1]); else if ((m = z.match(/^pfeil(?:~\S+)? (\S+) (\S+)\s*(.*)$/))) { if (m[1] === 's') s += m[2]; else k.push(`${m[1]} ${m[3] === ',' ? ',' : m[3].replace(/\s/g, '').replace('0–9', '0-9').replace(/^z$/, '0-9')} -> ${m[2]}`); } }
    return leseAutomat([s, 'ende ' + ende.join(' '), ...k].join('\n'));
  };
  const auto = (n: string, titel: string, alph: string, max: number, f: (w: string) => boolean, dea = true) => {
    const q = bloecke(n, 'bild').find((b) => b.includes('titel ' + titel)); if (!q) return;
    const a = ausBild(q); if (istDeterministisch(a) !== dea) F('logik/' + titel, 'Determinismus stimmt nicht');
    for (const w of [...woerter(alph, max), ...(alph.length > 2 ? ZWEI : [])]) if (laufAutomat(a, w).ja !== f(w)) { F('logik/' + titel, `Wort „${w}“ falsch`); return; }
  };
  auto('automaten.md', 'Automat für Wörter', 'ab', 8, (w) => w.endsWith('ab'));
  auto('automaten.md', 'NEA', '01', 8, (w) => w[w.length - 2] === '1', false);
  auto('automaten.yaml', 'DEA, vorletztes', '01', 8, (w) => w[w.length - 2] === '1');
  auto('automaten.yaml', 'Automat für gerade', 'ab', 8, (w) => w.split('a').length % 2 === 1);
  auto('automaten.yaml', 'Automat für Gleit', '-,5', 7, (w) => /^-?\d+,\d+$/.test(w));
  auto('automaten.yaml', 'Automat für Heiz', 'K=2;', 6, (w) => /^[KB]=[12]\d(;[KB]=[12]\d)*$/.test(w));

  auto('abitur/a4-lieferdienst.yaml', 'Automat für Best', 'L12X', 6, (w) => /^L[12]+X?$/.test(w));

  // EBNF
  const e = (n: string, nr: number, start: string, alph: string, max: number, r: RegExp, ers: [string, string][] = []) => { let q = bloecke(n, 'ebnf')[nr]; if (!q) return; ers.forEach(([a, b]) => (q = q.replace(a, b))); const g = leseEbnf(q.replace(/\n(?=\S)/g, ';\n')); for (const w of [...woerter(alph, max), ...(alph.length > 2 ? ZWEI : [])]) if (erkennt(g, start, w) !== r.test(w)) { F('logik/ebnf ' + start, `Wort „${w}“ falsch`); return; } };
  e('automaten.md', 0, 'Zahl', '-,5', 7, /^-?\d+,\d+$/);
  e('automaten.yaml', 0, 'Kennzeichen', 'A- 01', 7, /^[A-Z]{1,3}-[A-Z]{1,2} [1-9]\d{0,3}$/, [["| 'B' | … | 'Z'", "| 'B'"]]);
  e('automaten.yaml', 1, 'Eingabe', 'K=2;', 6, /^[KB]=[12]\d(;[KB]=[12]\d)*$/);

  e('abitur/a4-lieferdienst.yaml', 0, 'Code', 'L12X', 6, /^L[12]+X?$/);

  // Assembler
  const asm = (q: string | undefined, setze: Record<string, number>, wo: string, was: string, s: number) => {
    if (!q) return; const p = uebersetze(q);
    for (const [k, v] of Object.entries(setze)) { const z = p.speicher.find((x) => x.name === k); if (!z) { F('logik/asm', `${wo}: ${k} fehlt`); return; } z.wert = v; }
    const r = laufe(p, 20000); const z = p.speicher.find((x) => x.name === was)!;
    if (!r.fertig) F('logik/asm ' + wo, r.fehler!); else soll(`asm ${wo} ${JSON.stringify(setze)}`, r.schritte.at(-1)!.mem[z.adr], s);
  };
  const m = bloecke('rechner.md', 'asm'), a = bloecke('rechner.yaml', 'asm');
  asm(m[0], {}, 'gleich', 'm', 1); asm(m[0], { a: 4 }, 'gleich', 'm', 0);
  asm(m[1], {}, 'Summe', 's', 10); asm(m[1], { n: 0 }, 'Summe', 's', 0); asm(m[1], { n: 100 }, 'Summe', 's', 5050);
  asm(m[2], {}, 'Feld', 'summe', 20);
  for (const [x, y] of [[12, 31], [31, 12], [5, 5], [-3, -9]]) asm(a[0], { a: x, b: y }, 'Maximum', 'max', Math.max(x, y));
  for (let n = 2; n < 60; n++) { let pr = 1; for (let t = 2; t < n; t++) if (n % t === 0) pr = 0; asm(a[1], { z: n }, 'Primzahl', 'prim', pr); }
  const [park] = bloecke('abitur/a2-parkhaus.yaml', 'asm');
  for (const x of [0, 1, 30, 31, 75, 300, 301, 900]) asm(park, { minuten: x }, 'Parkhaus', 'kosten', Math.min(20, 2 * Math.ceil(x / 30)));
  asm(a[2], {}, 'Fremdprogramm', 'm', 12); asm(a[2], { anzahl: 2 }, 'Fremdprogramm', 'm', 8); asm(a[2], { anzahl: 1 }, 'Fremdprogramm', 'm', 8);
  if (m.length !== 3 || a.length !== 3) F('logik/asm', 'Anzahl der Assemblerblöcke geändert, Prüfung anpassen');
  soll('BASIS', BASIS, 100);

  // Scheduling: Beispieltabellen aus Heft und Aufgabe
  const P = (l: number[][]) => l.map(([an, dauer], i) => ({ name: String(i + 1), an, dauer }));
  const h = P([[0, 5], [1, 3], [2, 1], [3, 2]]), g = P([[0, 6], [1, 2], [2, 4], [4, 1]]);
  for (const [n, ps, erw] of [['Heft', h, { fcfs: [6.75, 4], sjf: [6, 3.25], rr: [7.25, 4.5] }], ['Aufgabe', g, { fcfs: [8, 4.75], sjf: [7, 3.75], rr: [7.5, 4.25] }]] as const) {
    const q = n === 'Heft' ? lies('prozesse.md') : lies('prozesse.yaml');
    for (const [s, zeile] of [['fcfs', 'FCFS'], ['sjf', 'SJF'], ['rr', 'Round-Robin']] as const) {
      const t = plane(ps, s, 2), z = zeiten(ps, t);
      soll(`${n} ${s}`, [z.verweil, z.warte], erw[s]);
      const tx = q.match(new RegExp(`^ *${zeile} +([\\d ]+\\d)(?: {3,}|$)`, 'm'));
      soll(`${n} ${s} Zeile`, t.map((x) => x.aktiv).join(''), tx?.[1].replace(/ /g, ''));
    }
  }
}
