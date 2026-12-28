// Rechnet alle Animationen mit vielen Eingaben durch und vergleicht die Ergebnisse mit unabhängigen Rechnungen.
import fs from 'node:fs';
import { ladeInhalt } from '../plugins/inhalt';
import { SCHRITTE, zeileVon, type Schritt, type Werte } from '../src/vis/spieler';
import { vis } from '../src/vis/verzeichnis';
import { bubble, merge, abWann } from '../src/vis/algorithmen';
import { huffmanCodes } from '../src/vis/struktur';
import { SCHALTUNGEN, ausTerm, schalte } from '../src/vis/rechner';
import { deadlockWelt, kopie, kreis, philWelt, pufferWelt, tick, type Welt } from '../src/vis/prozesse';
import { besteSumme, kmeans, Netz, schrittIdent, zufall, type Pt } from '../src/logik/ki';
import { lesePl, leseZiele, loese } from '../src/logik/prolog';
import { heizung, daten } from '../src/vis/ki';
import { ASM } from '../src/vis/beispiele';
import { laufe, uebersetze } from '../src/logik/assembler';
import { alle, de } from '../src/vis/schieber';
import { zustand } from '../src/vis/physik';
import { graph } from '../src/graph';
import { endlichE } from '../src/vis/physik';
import { cdf, phi, rechts, links } from '../src/logik/stochastik';

export function pruefe(F: (o: string, t: string) => void) {
  let n = 0; const soll = (o: string, ist: unknown, s: unknown) => { n++; if (JSON.stringify(ist) !== JSON.stringify(s)) F('animation/' + o, `ist ${JSON.stringify(ist)}, soll ${JSON.stringify(s)}`); };
  const roh = (h: string) => h.replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
  const { themen } = ladeInhalt('content'); const code: Record<string, string> = {};
  for (const t of themen) { Object.assign(code, t.visCode); for (const v of t.vis ?? []) if (!vis[v.id]) F('animation/' + v.id, 'gibt es nicht'); }
  const lauf = (id: string, w: Werte = {}): Schritt[] => {
    const o = SCHRITTE[id], v = { ...Object.fromEntries(o.felder.map((f) => [f.id, f.wert])), ...w };
    try { const s = o.lauf(v); if (!s.length) F('animation/' + id, 'keine Schritte');
      for (const x of s) { if (/undefined|NaN|\[object/.test(x.text + x.bild + (x.extra ?? ''))) { F('animation/' + id, `kaputter Text bei ${JSON.stringify(w)}: ${(roh(x.text) + x.bild).match(/.{0,40}(undefined|NaN|\[object).{0,20}/)?.[0]}`); break; } if (x.z) { const [k, m] = x.z.split('@'); if (code[k] === undefined || (m && zeileVon(code[k], m) < 0)) { F('animation/' + id, `Codezeile ${x.z} fehlt`); break; } } }
      return s; } catch (e) { F('animation/' + id, `${JSON.stringify(w)}: ${(e as Error).message}`); return [{ bild: '', text: '' }]; }
  };
  const ende = (id: string, w: Werte = {}) => roh(lauf(id, w).at(-1)!.text);
  for (const [id, o] of Object.entries(SCHRITTE)) { lauf(id); for (const f of o.felder) if (f.art === 'wahl' && !['liste'].includes(id)) for (const [a] of f.wahl!) lauf(id, { [f.id]: a, ...(o.vorlagen?.feld === f.id ? o.vorlagen.setzt[a] : {}) }); }
  // Animationen mit Schiebereglern: jeden Regler über seinen ganzen Bereich, dazu zufällige Kombinationen
  const zf0 = zufall(11), schieb = (id: string, x: Record<string, number | string> = {}) => { const o = alle[id], w: Record<string, number> = {}, t: Record<string, string> = {}; o.felder.forEach((f) => { const v = x[f.id] ?? f.wert; if (f.wahl || f.text) t[f.id] = String(v); else w[f.id] = +v; }); try { const b = o.zeige(w, t), h = b.text + (b.svg ?? '') + (b.graph ? graph(b.graph) : ''); n++; const m = h.match(/.{0,50}(undefined|NaN|Infinity|\[object).{0,30}/); if (m) F('animation/' + id, `${JSON.stringify(x)}: ${m[0]}`); return roh(b.text); } catch (e) { F('animation/' + id, `${JSON.stringify(x)}: ${(e as Error).message}`); return ''; } };
  for (const [id, o] of Object.entries(alle)) { const wert = (f: (typeof o.felder)[0], q: number) => (f.wahl ? f.wahl[Math.floor(q * 0.999 * f.wahl.length)][0] : f.text ? f.wert : +(f.min! + Math.round((q * (f.max! - f.min!)) / (f.schritt ?? 1)) * (f.schritt ?? 1)).toFixed(6)); for (const f of o.felder) for (let i = 0; i <= 20; i++) schieb(id, { [f.id]: wert(f, i / 20) }); for (let i = 0; i < 150; i++) schieb(id, Object.fromEntries(o.felder.map((f) => [f.id, wert(f, zf0())]))); }
  const hat = (o: string, t: string, s: string) => { n++; if (!t.includes(s)) F('animation/' + o, `„${s}“ fehlt in: ${t}`); };
  hat('eschar', schieb('eschar', { a: 0.5 }), 'Hochpunkt (2 | 0,74), Wendestelle 2/a = 4');
  hat('schar', schieb('schar', { a: 1 }), 'Hochpunkt (−1 | 2), Tiefpunkt (1 | −2)'); hat('binomialv', schieb('binomialv', { n: 10, p: 0.5, a: 5, b: 5 }), '= 0,2461'); hat('signifikanz', schieb('signifikanz', { n: 50, p: 0.5, a: 5, q: 0.7 }), '{32; …; 50}'); hat('signifikanz', schieb('signifikanz', { n: 50, p: 0.5, a: 5, q: 0.7 }), '14,06 %');
  // Physik: Werte mit Literaturkonstanten von Hand oder in werkzeuge/rechnen_physik.py bestimmt
  for (const [id, w, soll] of [
    ['feldbild', { a: 2, b: 2, x: 0, y: 0 }, 'E = 0 V/m'], ['feldbild', { a: 2, b: -2, x: 0, y: 0 }, '8,99·104 V/m'], ['potential', { U: 400, d: 2, x: 0.5 }, '100 V'], ['rcglied', { U: 10, R: 100, C: 50, t: 5 }, '36,8 µA'], ['kondensatorv', { m: 'q', A: 200, d: 4, k: 1 }, 'U = 2000 V'],
    ['kreisbahn', { q: 'e', U: 500, B: 1.5 }, '1,33·107 m/s'], ['kreisbahn', { q: 'e', U: 500, B: 1.5 }, '5,03 cm'], ['ablenkung', { q: 'e', U: 1000, A: 100, t: 10 }, '0,4 cm'], ['leiterschleife', { v: 5, B: 0.5, N: 10, s: 5 }, '−15 mV'], ['leiterschleife', { s: 12 }, 'Induzierte Spannung: 0 mV'],
    ['generator', { f: 50, B: 0.15, N: 100, a: 90 }, '47,1 V'], ['selbstinduktion', { L: 0.8, R: 20, t: 40 }, '0,379 A'], ['schwing', { L: 40, C: 10, R: 0, t: 0 }, '3,97 ms'], ['schwing', { L: 40, C: 10, R: 0, t: 1 }, '−316 mA'], ['doppelspalt', { l: 630, b: 0.25, a: 2.5, d: 6.3 }, 'Maximum 1. Ordnung'], ['doppelspalt', { l: 630, b: 0.25, a: 2.5, d: 3.15 }, 'Auslöschung'],
    ['gitter', { l: 530, n: 500 }, '15,4°'], ['roentgen', { U: 50 }, '24,8 pm'], ['topf', { n: 1, L: 0.5 }, '1,5 eV'], ['topf', { n: 2, L: 1, a: 0, b: 0.5 }, '50 %'], ['wasserstoff', { m: 3, n: 2 }, '656 nm'], ['wasserstoff', { m: 4, n: 2 }, '486 nm'], ['franckhertz', { g: 'hg', U: 12 }, '2-mal'],
    ['quarks', { m: 'b', x: 'u', y: 'u', z: 'd' }, 'Proton'], ['quarks', { m: 'b', x: 'd', y: 'u', z: 'd' }, 'Neutron'], ['quarks', { m: 'm', x: 'u', y: 'd' }, 'π⁺'], ['bindung', { i: 3 }, '7,07 MeV'], ['bindung', { i: 15 }, '8,79 MeV'], ['kettenreaktion', { st: 50, mo: 'j', g: 5 }, 'Kritisch'],
  ] as const) hat(id, schieb(id, w as any), soll);
  { // Topf mit endlichen Wänden: Schrödingergleichung bis zur Wand integrieren; dort muss die Kurve glatt in e^(−qx) übergehen
    const [E1] = endlichE(10, 0.6), K = 0.0380998, n = 200000, dx = 0.3 / n; let y = 1, v = 0; for (let i = 0; i < n; i++) { v -= (E1 / K) * y * dx; y += v * dx; }
    soll('endlich E1', Math.abs(v / y + Math.sqrt((10 - E1) / K)) < 0.02, true);
  }
  hat('raum', schieb('raum', { a0: 1, a1: 2, a2: 2, b0: 2, b1: 0, b2: 1 }), '(2 | 3 | −4)'); hat('glocke', schieb('glocke'), '0,6827'); hat('rotation', schieb('rotation', { b: 4, n: 40 }), 'von 0 bis 4 = ' + de(8 * Math.PI, 3)); hat('lage', schieb('lage', { q: 's', h: 3 }), 'S(1 | 1 | 1)'); hat('lage', schieb('lage', { q: 'p', h: 2 }), 'ganz in E'); hat('kugelebene', schieb('kugelebene', { r: 3, h: 3 }), 'berührt'); hat('integralfunktion', schieb('integralfunktion', { q: 'a', a: 0, x: 4 }), '= 0.'); hat('streifen', schieb('streifen', { q: 'a' }), '9,333'); hat('extrem', schieb('extrem', { a: 12, p: 33 }), '128'); hat('wachstum', schieb('wachstum', { k: 0.2 }), '3,47');
  soll('phi', [phi(1.96), phi(-3), phi(11, 8, 3)].map((v) => +v.toFixed(5)), [0.975, 0.00135, 0.84134]); soll('binom', [+(1 - cdf(100, 0.1, 15)).toFixed(4), rechts(100, 0.1, 0.05), links(50, 0.4, 0.05)], [0.0399, 16, 13]);
  // Rekursion
  const ggt = (a: number, b: number): number => (b ? ggt(b, a % b) : a), fib = (k: number): number => (k < 2 ? k : fib(k - 1) + fib(k - 2)), zf = (k: number): number => (k < 2 ? 1 : 1 + zf(k - 1) + zf(k - 2)); let fak = 1;
  for (let k = 0; k <= 7; k++) { if (k) fak *= k; soll('fak', ende('rekursion', { m: 'fakultaet', n: String(k) }).slice(0, 60).match(/Ergebnis (\d+)\..*gab es (\d+)/)?.slice(1).map(Number), [fak, k + 1]); soll('fib', ende('rekursion', { m: 'fib', n: String(k) }).match(/Ergebnis (\d+)\..*gab es (\d+)/)?.slice(1).map(Number), [fib(k), zf(k)]); }
  for (const [a, b] of [[48, 18], [18, 48], [7, 0], [100, 35]]) soll('ggt', +ende('rekursion', { m: 'ggt', a: String(a), b: String(b) }).match(/Ergebnis (\d+)/)![1], ggt(a, b));
  for (let k = 1; k <= 6; k++) soll('hanoi', +ende('hanoi', { n: String(k) }).match(/nach (\d+)/)![1], 2 ** k - 1);
  // Listen: Endzustand aus dem Objektdiagramm lesen
  const namen = (b: string) => [...b.matchAll(/(?:name=)?&quot;(\w+)&quot;/g)].map((m) => m[1]);
  for (const st of ['1', '2', '3', '4']) for (const l of ['', 'Ada', 'Ada, Cem', 'Ada, Cem, Eva']) for (const op of ['hinten', 'weg', 'suchen', 'laenge', ...(st === '4' ? ['vorne', 'sortiert', 'entfernen'] : [])]) for (const x of op === 'weg' || op === 'laenge' ? ['x'] : ['Aaa', 'Ada', 'Cem', 'Dan', 'Zoe']) {
    const s = lauf('liste', { st, op, l, x }), a = l.split(', ').filter(Boolean), b = [...a], e = s.at(-1)!; let extra: string[] = [];
    if (op === 'hinten') b.push(x); if (op === 'vorne') b.unshift(x); if (op === 'weg') extra = b.splice(0, 1); if (op === 'sortiert') { const i = b.findIndex((y) => x < y); b.splice(i < 0 ? b.length : i, 0, x); } if (op === 'entfernen' && b.includes(x)) b.splice(b.indexOf(x), 1);
    soll(`liste ${st} ${op} ${l} ${x}`, namen(e.bild).sort(), [...b, ...extra].sort()); if (op === 'sortiert' || op === 'vorne') { const g = [...e.bild.matchAll(/<text class="d-links" x="([\d.-]+)"[^>]*>&quot;(\w+)/g)].sort((p, q) => +p[1] - +q[1]).map((m) => m[2]); soll(`Reihenfolge ${op}`, g, b); }
    if (op === 'suchen') soll('liste suchen', roh(e.text).includes('gefunden'), a.includes(x)); if (op === 'laenge') soll('liste länge', roh(e.text), 'Ergebnis: ' + a.length); soll('Stapel leer', e.stapel, []);
    const ruf = [...(e.extra ?? '').matchAll(/d-kante d-strich/g)].length, alle = [...(e.extra ?? '').matchAll(/class="d-kante/g)].length; soll(`Aufruf und Rückkehr ${st} ${op} ${l}`, ruf * 2, alle);
  }
  soll('stapel', roh(lauf('stapel', { l: '+A +B +C - +D - -' }).at(-1)!.extra!).replace(/\s/g, ''), 'EntnahmeStapelWarteschlange1CA2DB3BC');
  // Baum
  const r = zufall(4);
  for (let k = 0; k < 25; k++) { const l = Array.from({ length: 1 + Math.floor(r() * 9) }, () => Math.floor(r() * 30)), S = { l: l.join(', ') }; type N = { w: number; l?: N; r?: N }; let w: N | undefined; const ein = (q: N | undefined, x: number): N => (!q ? { w: x } : x < q.w ? { ...q, l: ein(q.l, x) } : x > q.w ? { ...q, r: ein(q.r, x) } : q); l.forEach((x) => (w = ein(w, x))); const g = (q: N | undefined, o: string): number[] => (!q ? [] : o === 'pre' ? [q.w, ...g(q.l, o), ...g(q.r, o)] : o === 'in' ? [...g(q.l, o), q.w, ...g(q.r, o)] : [...g(q.l, o), ...g(q.r, o), q.w]); for (const o of ['pre', 'in', 'post']) soll('baum ' + o, ende('baum', { ...S, op: o }).match(/[\d, ]+\d/)![0].trim(), g(w, o).join(', ')); const x = Math.floor(r() * 30); soll('baum suchen', ende('baum', { ...S, op: 'suchen', x: String(x) }).includes('ist gefunden'), l.includes(x)); lauf('baum', { ...S, op: 'einfuegen', x: String(x) }); lauf('baum', { ...S, op: 'aufbau' }); }
  // Huffman: präfixfrei und so kurz wie die Theorie verlangt
  for (const t of ['ANANASSAFT', 'AAAA', 'ABCDEFGH', 'MISSISSIPPI', 'AABBBCCCCDDDDD']) { const { codes } = huffmanCodes(t), c = Object.values(codes); soll('präfixfrei ' + t, c.some((a, i) => c.some((b, j) => i !== j && b.startsWith(a))), false); const h = [...new Set(t)].map((x) => t.split(x).length - 1); let su = h.length > 1 ? 0 : t.length; while (h.length > 1) { h.sort((a, b) => a - b); const y = h.shift()! + h.shift()!; su += y; h.push(y); } soll('Huffman-Länge ' + t, [...t].reduce((a, x) => a + codes[x].length, 0), su); }
  // Rechner
  for (const [t, f, n] of [['r oder (n und k)', (r: number, n: number, k: number) => r | (n & k), 2], ['nicht r und n xor k', (r: number, n: number, k: number) => ((1 - r) & n) ^ k, 3], ['(r nand n) nand (r nand k)', (r: number, n: number, k: number) => (r & n) | (r & k), 3], ['(r und n) oder (r und k) oder (n und k)', (r: number, n: number, k: number) => +(r + n + k > 1), 5], ['(!r&n&k)|(r&!n&k)|(r&n&!k)|(r&n&k)', (r: number, n: number, k: number) => +(r + n + k > 1), 13]] as [string, (r: number, n: number, k: number) => number, number][]) { const q = ausTerm(t); soll('Gatterzahl ' + t, q.g.length - 1, n); for (let i = 0; i < 8; i++) { const [r, nn, k] = [i >> 2, (i >> 1) & 1, i & 1]; soll('Term ' + t, schalte(q, { r, n: nn, k }).x, f(r, nn, k)); } }
  for (let i = 0; i < 8; i++) { const [a, b, u] = [i >> 2, (i >> 1) & 1, i & 1], v = schalte(SCHALTUNGEN.voll, { a, b, ü_ein: u }); soll('Volladdierer', v.s + 2 * v.ü_aus, a + b + u); if (!u) { const q = schalte(SCHALTUNGEN.halb, { a, b }); soll('Halbaddierer', q.s + 2 * q.ü, a + b); } }
  for (let a = -8; a < 8; a++) for (let b = -8; b < 8; b++) { const e = ende('komplement', { a: String(a), b: String(b), n: '4' }), w = ((a + b + 24) % 16) - 8; soll(`Komplement ${a}+${b}`, [+e.match(/Ergebnis (-?\d+)/)![1], e.includes('Überlauf')], [w, w !== a + b]); }
  const AW = (p: string, z: string) => { const u = uebersetze(p), l = laufe(u); return l.schritte.at(-1)!.mem[u.speicher.find((q) => q.name === z)!.adr]; }; const [s1, g1, t1] = Object.values(ASM); for (let k = 0; k < 9; k++) soll('ASM Summe', AW(s1.replace('word 4', 'word ' + k), 's'), (k * (k + 1)) / 2); soll('ASM max', [AW(g1, 'max'), AW(g1.replace('19', '3'), 'max')], [19, 12]); soll('ASM ggT', AW(t1, 'a'), 6);
  // Numerische Lösung gegen bekannte Formeln: Wasserstoff −13,6/n², Schwingung mit gleichen Abständen
  for (const q of [1, 2, 3, 4]) { const w = zustand((x) => -1.43996 / Math.max(x, 1e-6), 0, q < 3 ? 1.6 : 3.4, q, -40, 0).E; n++; if (Math.abs(w + 13.606 / q ** 2) > 0.05) F('animation/potentiale', `Coulomb n=${q}: ${w}`); const o = zustand((x) => 20 * x * x, -1.4, 1.4, q, 0, 40).E, hw = 2 * Math.sqrt(20 * 0.0381) ; n++; if (Math.abs(o - hw * (q - 0.5)) > 0.02) F('animation/potentiale', `Parabel n=${q}: ${o}`); }
  // Wirtschaft: Werte von Hand gerechnet, Texte ohne Auszeichnung
  const wt = (id: string, x: Record<string, number | string> = {}) => { const o = alle[id], w: Record<string, number> = {}, t: Record<string, string> = {}; o.felder.forEach((f) => { const v = x[f.id] ?? f.wert; if (f.wahl || f.text) t[f.id] = String(v); else w[f.id] = +v; }); const e = o.zeige(w, t); return ((e.svg ?? '') + ' ' + e.text).replace(/<[^>]+>/g, ' ').replace(/[\s\u00a0]+/g, ' '); };
  const hatW = (id: string, x: Record<string, number | string>, ...a: string[]) => a.forEach((z) => soll(`${id}: ${z}`, wt(id, x).includes(z), true));
  hatW('breakeven', { x: 600, F: 9000, v: 20, p: 50 }, '300 Stück', 'Gewinn 9 000 €'); hatW('breakeven', { p: 15, v: 15 }, 'keine Gewinnschwelle');
  hatW('investition', { A: 60000, a: 20000, B: 90000, b: 25000, n: 6 }, '10 000 € | 15 000 €', '3 Jahre | 3,6 Jahre', 'Mehr Gewinn: gleich'); hatW('rentabilitaet', { q: 75, r: 10, i: 6 }, '22 %'); hatW('rentabilitaet', { q: 50, r: 3, i: 6 }, '0 %', 'drückt');
  hatW('verwendung', { C: 2000, I: 800, G: 900, X: 1500, M: 1600 }, '3600 Mrd', 'mehr, als es exportiert'); hatW('multiplikator', { n: 3, c: 60, g: 10 }, '3,6 Mrd', '19,6 Mrd', '25 Mrd');
  hatW('umlage', { r: 60, n: 50, z: 20 }, '24 %'); hatW('lohn', { l: 4, i: 4, p: 0 }, '0 %', '+4 %'); hatW('tagessatz', { n: 100, e: 3000 }, '10 000 €', 'stehen im Führungszeugnis');
  hatW('inflation', { j: 2, i: 0, z: 2 }, '1 040 €'); hatW('zoll', { z: 25, w: 20 }, '25 € ', '75', '250 Tsd'); hatW('zoll', { z: 100, w: 40 }, 'gar nichts mehr importiert'); hatW('devisenmarkt', { s: 0 }, '1,10 $ → 1,10 $'); hatW('devisenmarkt', { e: 'x', s: 10 }, '1,25 $', 'wertet auf'); hatW('devisenmarkt', { e: 'u', s: 5 }, 'wertet ab');
  hatW('widerruf', { t: 14 }, 'Widerruf möglich'); hatW('widerruf', { t: 15 }, 'zu spät'); hatW('widerruf', { b: 'n', t: 379 }, 'Widerruf möglich'); hatW('widerruf', { b: 'n', t: 380 }, 'zu spät'); hatW('widerruf', { k: 'l' }, 'Kein Widerrufsrecht');
  // Deutsch: Urteile und Zeitleiste
  hatW('epochen', { j: 1800 }, 'Weimarer Klassik:', 'Romantik:'); hatW('zitieren', { n: 1, u: 'j' }, 'Richtig erkannt'); hatW('zitieren', { n: 2, u: 'j' }, 'andersherum'); hatW('klassikromantikv', { f: 'b', u: 'r' }, 'Passt.'); hatW('quellencheck', { c: 'j' }, 'Gut verwendbar'); hatW('quellencheck', { b: 'n' }, 'Nicht als Beleg');
  // Nebenläufigkeit: alle erreichbaren Zustände absuchen
  const suche = (start: Welt, inv: (z: Welt) => boolean) => { const ses = new Set<string>(), off = [start]; let klemm = false, zyklus = false, ok = true; const key = (z: Welt) => JSON.stringify([z.sem, z.ps.map((p) => [p.pc, p.wartet]), z.ware.length, z.sperre, z.schlaf, z.will]); while (off.length && ses.size < 60000) { const z = off.pop()!, k = key(z); if (ses.has(k)) continue; ses.add(k); if (!inv(z)) ok = false; if (z.ps.every((p) => p.wartet)) klemm = true; if (kreis(z)) zyklus = true; z.ps.forEach((_, i) => { const q = kopie(z); if (tick(q, i)) off.push(q); }); } if (ses.size >= 60000) F('animation/nebenläufig', 'zu viele Zustände'); return { klemm, zyklus, ok }; };
  const pv = (z: Welt) => z.ware.length <= 3; soll('Monitor', suche(pufferWelt('monitor'), pv), { klemm: false, zyklus: false, ok: true }); soll('Semaphore', suche(pufferWelt('sem'), pv).klemm, false); soll('Semaphore ok', suche(pufferWelt('sem'), pv).ok, true); soll('Semaphore falsch', suche(pufferWelt('falsch'), pv).klemm, true);
  soll('Deadlock kreuz', suche(deadlockWelt('kreuz'), () => true).zyklus, true); soll('Deadlock gleich', suche(deadlockWelt('gleich'), () => true).zyklus, false);
  for (const k of [3, 4]) for (const [a, e] of [['naiv', true], ['ordnung', false], ['kellner', false]] as const) { const x = suche(philWelt(k, a), () => true); soll(`Philosophen ${k} ${a}`, [x.klemm, x.zyklus], [e, e]); }
  // Sortieren
  for (let k = 0; k < 40; k++) { const l = Array.from({ length: 2 + Math.floor(r() * 12) }, () => Math.floor(r() * 50)), so = [...l].sort((a, b) => a - b), b = bubble(l).at(-1)!, m = merge(l).at(-1)!; soll('bubble', [b.feld, b.vgl], [so, (l.length * (l.length - 1)) / 2]); soll('merge', m.feld, so); }
  for (const [a, b, c, k] of [[3, 5, 2, 4], [3, 5, 2, 3], [1, 0, 0, 1], [9, 20, 50, 10], [2, 0, 50, 3], [5, 1, 1, 2]]) { const e = abWann(a, b, c, k), g = (m: number) => a * m * m + b * m + c <= k * m * m; if (e === undefined) soll('n0 fehlt', g(5000), false); else soll('n0', [Array.from({ length: 3000 }, (_, i) => e + i).every(g), e === 1 || !g(e - 1)], [true, true]); }
  soll('rucksack', ['alle', 'rek', 'greedy'].map((v) => ende('rucksack', { v }).match(/\d+/g)!.includes(v === 'greedy' ? '30' : '39')), [true, true, true]); ende('rundreise', { v: 'alle' });
  // KI
  const H: Pt[] = [[1, 1], [2, 1], [1, 3], [5, 4], [6, 5], [7, 3]]; soll('kmeans', +kmeans(H, [H[0], H[1]]).summe.toFixed(2), 7.33); soll('Ellbogen', [1, 2, 3, 4, 5].map((k) => +besteSumme(H, k).toFixed(2)), [48.17, 7.33, 4.33, 1.5, 0.5]); soll('kmeans lokal', kmeans([[1, 1], [1, 5], [3, 3], [7, 3], [9, 1], [9, 5]], [[1, 1], [1, 5]]).summe, 76);
  const e1 = schrittIdent([2, 1], [[0.5, 1], [1, -1]], [1, 2], 3, 0.01), e2 = schrittIdent([2, 1], e1.v, e1.a, 3, 0.01); soll('Lernschritt', [e1.o, e1.a.map((x) => +x.toFixed(4)), e1.v.flat().map((x) => +x.toFixed(4)), +e2.o.toFixed(3)], [4, [0.96, 1.98], [0.46, 0.98, 0.92, -1.04], 3.408]);
  const nz = new Netz([2, 3, 2, 1], zufall(2)), gr = nz.gradient([0.3, -0.7], 1); nz.w.forEach((s, l) => s.forEach((z, j) => z.forEach((w0, i) => { const k = (d: number) => { z[i] = w0 + d; const v = (nz.aus([0.3, -0.7]) - 1) ** 2; z[i] = w0; return v; }; n++; if (Math.abs((k(1e-5) - k(-1e-5)) / 2e-5 - gr[l][j][i]) > 1e-7) F('animation/gradient', `${l}${j}${i}`); })));
  for (const [art, schicht, gut] of [['xor', [8], true], ['xor', [], false], ['kreis', [8], true]] as [string, number[], boolean][]) { const d = daten(art, 60, 5), m = new Netz([2, ...schicht, 1], zufall(3)); for (let e = 0; e < 1500; e++) d.forEach((q) => m.lerne(q.x, q.t, 1)); const q = d.filter((p) => (m.aus(p.x) >= 0.5 ? 1 : 0) === p.t).length / 60; if (gut ? q < 0.93 : q > 0.85) F('animation/training', `${art} ${schicht}: ${q}`); }
  const pl = (d: string, q: string) => loese(lesePl(fs.readFileSync(`content/informatik/prolog/${d}.pl`, 'utf8')), leseZiele(q)).loesungen;
  soll('prolog', [pl('familie', 'grosselternteil(ida, X)'), pl('familie', 'vorfahr(X, otto)'), pl('familie', 'vorfahr(ida, X)'), pl('familie', 'geschwister(karl, X)'), pl('karte', 'karte(A,B,C,D)').length, pl('karte', 'karte(A,B,C,D)')[0], pl('raetsel', 'loesung(A,B,C)'), pl('bahn', 'erreichbar(ahof, X)'), pl('familie', 'elternteil(ida, lena)'), pl('imkerei', 'nachkomme(X, alma), sanftmuetig(X)')],
    [['X = mia', 'X = noah'], ['X = mia', 'X = ida', 'X = karl'], ['X = karl', 'X = lena', 'X = mia', 'X = otto', 'X = noah'], ['X = lena'], 6, 'A = rot, B = gelb, C = blau, D = rot', ['A = vogel, B = katze, C = hund'], ['X = birk', 'X = cella', 'X = eich', 'X = dorn'], ['true'], ['X = olga', 'X = paula']]);
  if (heizung(20, 20, 2).sch <= heizung(19, 21, 2).sch) F('animation/heizung', 'Hysterese bringt nichts'); for (const a of [-15, 2, 14]) { const { v } = heizung(19, 21, a); if (Math.max(...v.slice(40).map((x) => x.t)) > 22.5 || Math.min(...v.slice(40).map((x) => x.t)) < 18) F('animation/heizung', 'Raum läuft weg bei ' + a); }
  for (const g of ['lesen', 'aendern', 'falsch', 'nochmal']) for (const s of ['ohne', 'ver', 'mac', 'nr', 'alles']) soll(`Angriff ${g} ${s}`, ende('angriff', { g, s }).startsWith('Abgewehrt'), g === 'lesen' ? ['ver', 'alles'].includes(s) : g === 'nochmal' ? ['nr', 'alles'].includes(s) : ['mac', 'nr', 'alles'].includes(s));
  for (let w = 1; w <= 11; w++) for (const s of ['2', '3']) lauf('vorgehen', { w: String(w), s });
  return n;
}
