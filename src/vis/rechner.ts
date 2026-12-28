import { diagramm, type Kante, type Knoten } from '../zeichnen';
import { $, $$ } from '../hilfen';
import { uebersetze, laufe } from '../logik/assembler';
import { natur, plan, tabelle, zahl, type Schritt, type Vis } from './spieler';
import { ASM } from './beispiele';

// ---------- Schaltungen ----------
type G = { id: string; op: 'und' | 'oder' | 'nicht' | 'nund' | 'xoder' | 'aus'; ein: string[]; x: number; y: number };
interface Schaltung { titel: string; ein: string[]; g: G[]; info: string }
const Z = { und: '&', oder: '≥1', nicht: '1 (NOT)', nund: '& (NAND)', xoder: '=1', aus: '' };
const eins = (titel: string, op: G['op'], ein: string[], info: string): Schaltung => ({ titel, ein, info, g: [{ id: 'g', op, ein, x: 2, y: (ein.length - 1) / 2 }, { id: 's', op: 'aus', ein: ['g'], x: 3.6, y: (ein.length - 1) / 2 }] });
export const SCHALTUNGEN: Record<string, Schaltung> = {
  und: eins('AND', 'und', ['a', 'b'], 'Der Ausgang ist 1, wenn beide Eingänge 1 sind.'),
  oder: eins('OR', 'oder', ['a', 'b'], 'Der Ausgang ist 1, wenn mindestens ein Eingang 1 ist.'),
  nicht: eins('NOT', 'nicht', ['a'], 'Der Ausgang ist das Gegenteil des Eingangs.'),
  nund: eins('NAND', 'nund', ['a', 'b'], 'Umgekehrtes AND. Aus NAND lassen sich alle anderen Gatter bauen.'),
  xoder: eins('XOR', 'xoder', ['a', 'b'], 'Der Ausgang ist 1, wenn genau ein Eingang 1 ist.'),
  halb: { titel: 'Halbaddierer', ein: ['a', 'b'], info: 's ist die Summenstelle, ü der Übertrag.', g: [{ id: 'x', op: 'xoder', ein: ['a', 'b'], x: 2.2, y: 0 }, { id: 'u', op: 'und', ein: ['a', 'b'], x: 2.2, y: 1.4 }, { id: 's', op: 'aus', ein: ['x'], x: 3.8, y: 0 }, { id: 'ü', op: 'aus', ein: ['u'], x: 3.8, y: 1.4 }] },
  voll: { titel: 'Volladdierer', ein: ['a', 'b', 'ü_ein'], info: 'Zwei Halbaddierer und ein OR. Er addiert drei Bits.', g: [{ id: 'x1', op: 'xoder', ein: ['a', 'b'], x: 1.9, y: 0.2 }, { id: 'u1', op: 'und', ein: ['a', 'b'], x: 1.9, y: 2.9 }, { id: 'x2', op: 'xoder', ein: ['x1', 'ü_ein'], x: 3.7, y: 0.4 }, { id: 'u2', op: 'und', ein: ['x1', 'ü_ein'], x: 3.7, y: 1.8 }, { id: 'o', op: 'oder', ein: ['u2', 'u1'], x: 5.2, y: 2.4 }, { id: 's', op: 'aus', ein: ['x2'], x: 6.5, y: 0.4 }, { id: 'ü_aus', op: 'aus', ein: ['o'], x: 6.5, y: 2.4 }] },
};
export function schalte(s: Schaltung, w: Record<string, number>) {
  const v = { ...w };
  for (const g of s.g) { const e = g.ein.map((x) => v[x]); v[g.id] = { und: e[0] & e[1], oder: e[0] | e[1], nicht: 1 - e[0], nund: 1 - (e[0] & e[1]), xoder: e[0] ^ e[1], aus: e[0] }[g.op]; }
  return v;
}
/** Baut aus einem Term wie „r oder (n und k)“ eine Schaltung aus Gattern mit höchstens zwei Eingängen. */
export function ausTerm(text: string): Schaltung {
  const W: Record<string, string> = { und: 'und', and: 'und', '&': 'und', '∧': 'und', '*': 'und', oder: 'oder', or: 'oder', '|': 'oder', '∨': 'oder', '+': 'oder', nicht: 'nicht', not: 'nicht', '!': 'nicht', '¬': 'nicht', nand: 'nund', xor: 'xoder' };
  const t = text.match(/[A-Za-zÄÖÜäöü_]\w*|[()&|!¬∧∨*+]|\S/g) ?? []; let i = 0; const g: G[] = [], ein = new Set<string>(), da = new Map<string, string>(), tiefe = new Map<string, number>();
  const akt = () => W[(t[i] ?? '').toLowerCase()];
  const neu = (op: G['op'], e: string[]) => { const k = op + e.join(); if (da.has(k)) return da.get(k)!; const id = 'g' + (g.length + 1), x = 1 + Math.max(...e.map((v) => tiefe.get(v) ?? 0)); tiefe.set(id, x); g.push({ id, op, ein: e, x: x * 1.6, y: 0 }); da.set(k, id); return id; };
  const faktor = (): string => { const z = t[i]; if (z === undefined) throw new Error('Der Term hört zu früh auf.'); if (akt() === 'nicht') { i++; return neu('nicht', [faktor()]); } if (z === '(') { i++; const r = stufe(0); if (t[i] !== ')') throw new Error('Eine schließende Klammer fehlt.'); i++; return r; } if (akt() || !/^[A-Za-zÄÖÜäöü_]/.test(z)) throw new Error(`„${z}“ passt an dieser Stelle nicht.`); if (/^g\d+$/.test(z)) throw new Error('Nimm einen anderen Namen als g mit Nummer.'); i++; ein.add(z); tiefe.set(z, 0); return z; };
  // oder bindet am schwächsten, dann xor, dann und/nand
  const stufe = (n: number): string => { if (n === 3) return faktor(); let l = stufe(n + 1); while (akt() && ({ oder: 0, xoder: 1, und: 2, nund: 2 } as Record<string, number>)[akt()] === n) { const op = akt() as G['op']; i++; l = neu(op, [l, stufe(n + 1)]); } return l; };
  const w = stufe(0); if (i < t.length) throw new Error(`„${t[i]}“ passt an dieser Stelle nicht.`); if (ein.size > 5) throw new Error('Höchstens fünf verschiedene Eingänge.'); if (g.length > 24) throw new Error('Das sind zu viele Gatter für die Anzeige.');
  const spalten = new Map<number, G[]>(); g.forEach((q) => spalten.set(q.x, [...(spalten.get(q.x) ?? []), q])); const hoch = Math.max(ein.size, ...[...spalten.values()].map((s) => s.length)) - 1;
  spalten.forEach((s) => s.forEach((q, k) => { q.y = s.length === 1 ? hoch / 2 + 0.15 : (k * hoch) / (s.length - 1); }));
  const name = ein.has('x') ? 'aus' : 'x', zahl = g.length; g.push({ id: name, op: 'aus', ein: [w], x: ((tiefe.get(w) ?? 0) + 1) * 1.6, y: hoch / 2 + 0.15 });
  return { titel: 'Eigener Term', ein: [...ein], g, info: `Dein Term braucht <b>${zahl} Gatter</b> mit höchstens zwei Eingängen.` };
}
export const gatter: Vis = (box) => {
  let art = 'und'; const w: Record<string, number> = {};
  box.innerHTML = `<div class="v-ein"><label>Schaltung<select>${Object.entries(SCHALTUNGEN).map(([k, s]) => `<option value="${k}">${s.titel}</option>`).join('')}<option value="vier">4-Bit-Addierer</option><option value="eigen">Eigener Term</option></select></label><label class="t-ein" hidden>Term mit und, oder, nicht, nand, xor<input value="r oder (n und k)" autocapitalize="off" autocorrect="off" spellcheck="false" size="34"></label></div><div class="v-text"></div><div class="reihe v-schalter"></div><div class="v-bild"></div><div class="v-extra"></div>`;
  const zeige = () => {
    let eigen: Schaltung | undefined; $('.t-ein', box).hidden = art !== 'eigen';
    if (art === 'eigen') try { eigen = ausTerm($<HTMLInputElement>('.t-ein input', box).value); } catch (e) { $('.v-text', box).textContent = (e as Error).message; return; }
    const vier = art === 'vier', s = eigen ?? SCHALTUNGEN[art], ein = vier ? ['a3', 'a2', 'a1', 'a0', 'b3', 'b2', 'b1', 'b0'] : s.ein; ein.forEach((e) => (w[e] ??= 0));
    $('.v-schalter', box).innerHTML = ein.map((e) => `<button class="schalter" data-e="${e}" aria-pressed="${!!w[e]}">${e} = ${w[e]}</button>`).join('');
    const kn: Knoten[] = [], ka: Kante[] = [];
    if (vier) {
      let u = 0, sum = ''; 
      for (let i = 0; i < 4; i++) {
        const v = schalte(SCHALTUNGEN.voll, { a: w['a' + i], b: w['b' + i], ü_ein: u }), x = (3 - i) * 125;
        kn.push({ id: 'v' + i, x, y: 90, text: ['VA'], kl: 'neu' }, { id: 'a' + i, x: x - 22, y: 0, text: [String(w['a' + i])], form: 'kreis', r: 14, kl: w['a' + i] ? 'aktiv' : '' }, { id: 'b' + i, x: x + 22, y: 0, text: [String(w['b' + i])], form: 'kreis', r: 14, kl: w['b' + i] ? 'aktiv' : '' }, { id: 's' + i, x, y: 175, text: [String(v.s)], form: 'kreis', r: 14, kl: v.s ? 'aktiv' : '' });
        ka.push({ von: 'a' + i, nach: 'v' + i, kl: w['a' + i] ? 'aktiv' : '' }, { von: 'b' + i, nach: 'v' + i, kl: w['b' + i] ? 'aktiv' : '' }, { von: 'v' + i, nach: 's' + i, kl: v.s ? 'aktiv' : '' });
        if (i < 3) ka.push({ von: 'v' + i, nach: 'v' + (i + 1), text: 'ü=' + v.ü_aus, kl: v.ü_aus ? 'aktiv' : '' }); else { kn.push({ id: 'u', x: x - 95, y: 90, text: ['ü=' + v.ü_aus], form: 'text' }); ka.push({ von: 'v3', nach: 'u', kl: v.ü_aus ? 'aktiv' : '' }); }
        u = v.ü_aus; sum = v.s + sum;
      }
      const n = (p: string) => [3, 2, 1, 0].reduce((r, i) => r * 2 + w[p + i], 0), z4 = (x: number) => (x > 7 ? x - 16 : x), e = parseInt(sum, 2);
      $('.v-text', box).innerHTML = `Ohne Vorzeichen: <b>${n('a')} + ${n('b')} = ${u ? '16 + ' : ''}${e}${u ? ` = ${16 + e}` : ''}</b>${u ? '. Der letzte Übertrag passt nicht in 4 Bit.' : ''}<br>Im Zweierkomplement: ${z4(n('a'))} + ${z4(n('b'))} = ${z4(e)}${z4(n('a')) + z4(n('b')) !== z4(e) ? ' <b>(Überlauf, falsch)</b>' : ''}`;
      $('.v-extra', box).innerHTML = '<p class="leise">Vier Volladdierer (VA) hintereinander. Der Übertrag wandert von rechts nach links.</p>';
    } else {
      const v = schalte(s, w), an = (id: string) => (v[id] ? 'aktiv' : '');
      s.ein.forEach((e, i) => kn.push({ id: e, x: 0, y: (art === 'voll' ? [0, 2.7, 1.5][i] : art === 'halb' ? i * 1.4 : eigen && s.ein.length > 1 ? (i * Math.max(s.ein.length - 1, ...s.g.map((g) => g.y))) / (s.ein.length - 1) : i) * 80, text: [`${e}=${v[e]}`], form: 'kreis', r: e.length > 1 ? 36 : 24, kl: an(e) }));
      s.g.forEach((g) => { kn.push({ id: g.id, x: g.x * 90, y: g.y * 80, text: [g.op === 'aus' ? `${g.id}=${v[g.id]}` : Z[g.op]], form: g.op === 'aus' ? 'kreis' : 'kasten', r: g.id.length > 1 ? 36 : 24, kl: g.op === 'aus' ? an(g.id) : v[g.id] ? 'neu' : '' }); g.ein.forEach((e) => ka.push({ von: e, nach: g.id, kl: an(e) })); });
      $('.v-text', box).innerHTML = `${s.info} <span class="leise">Dicke grüne Leitungen führen eine 1.</span>`;
      const aus = s.g.filter((g) => g.op === 'aus').map((g) => g.id), n = s.ein.length, zs = Array.from({ length: 2 ** n }, (_, i) => { const e = Object.fromEntries(s.ein.map((x, j) => [x, (i >> (n - 1 - j)) & 1])); const r = schalte(s, e); return [...s.ein, ...aus].map((k) => r[k]); });
      $('.v-extra', box).innerHTML = '<h4>Schaltbelegungstabelle</h4>' + tabelle([...s.ein, ...aus], zs, s.ein.reduce((r, e) => r * 2 + w[e], 0));
    }
    $('.v-bild', box).innerHTML = natur(diagramm(kn, ka, { titel: 'Schaltung' }));
  };
  $('select', box).addEventListener('change', (e) => { art = (e.target as HTMLSelectElement).value; zeige(); });
  $('.t-ein input', box).addEventListener('input', zeige);
  $('.v-schalter', box).addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-e]'); if (!b) return; const k = b.dataset.e!; w[k] = 1 - w[k]; zeige(); $$('.v-schalter button', box).find((x) => x.dataset.e === k)?.focus(); });
  zeige();
};

// ---------- Zweierkomplement ----------
export const komplement = plan('komplement', {
  felder: [{ id: 'a', name: 'erste Zahl', art: 'zahl', wert: '45' }, { id: 'b', name: 'zweite Zahl', art: 'zahl', wert: '-18' }, { id: 'n', name: 'Bits', art: 'wahl', wert: '8', wahl: [['4', '4'], ['8', '8']] }],
  vorlagen: { feld: 'n', name: '', setzt: { 4: { a: '5', b: '-3' }, 8: { a: '45', b: '-18' } } },
  lauf: (w) => {
    const n = +w.n, lo = -(2 ** (n - 1)), hi = -lo - 1, a = zahl(w.a, 'erste Zahl', lo, hi), b = zahl(w.b, 'zweite Zahl', lo, hi), s: Schritt[] = [];
    const bin = (x: number) => (x & (2 ** n - 1)).toString(2).padStart(n, '0');
    const zeilen: [string, string, string][] = []; let ueb = ' '.repeat(n + 1), an = -1;
    const bild = () => `<div class="tab v-tab"><table><tbody>${[...zeilen, ...(ueb.trim() ? [['Übertrag', ueb, ''] as [string, string, string]] : [])].map(([k, z, r]) => `<tr><th>${k}</th>${[...z.padStart(n + 1)].map((c, i) => `<td${an === i ? ' class="an"' : ''}>${c === ' ' ? '&nbsp;' : c}</td>`).join('')}<td>${r}</td></tr>`).join('')}</tbody></table></div>`;
    const m = (text: string) => s.push({ text, bild: bild() });
    m(`Mit ${n} Bit gehen Zahlen von ${lo} bis ${hi}. Das vorderste Bit hat den Wert ${lo}.`);
    for (const [x, na] of [[a, 'a'], [b, 'b']] as [number, string][]) {
      if (x >= 0) { zeilen.push([na, bin(x), String(x)]); m(`<b>${x}</b> ist nicht negativ: ganz normal binär, vorne mit Nullen aufgefüllt.`); }
      else {
        zeilen.push([`|${na}|`, x === lo ? bin(x) : bin(-x), String(-x)]); m(`<b>${x}</b> ist negativ. Beginne mit dem Betrag ${-x}.`);
        zeilen[zeilen.length - 1] = ['umkehren', bin(~-x), '']; m('Alle Bits umkehren.');
        zeilen[zeilen.length - 1] = [na, bin(x), String(x)]; m('1 addieren. Das ist die Darstellung im Zweierkomplement.');
      }
    }
    let u = 0; const erg = Array(n + 1).fill(' '), us = Array(n + 1).fill(' '); zeilen.push(['Summe', erg.join(''), '']);
    for (let i = n; i >= 1; i--) {
      const x = +bin(a)[i - 1], y = +bin(b)[i - 1], q = x + y + u, v = u; erg[i] = String(q % 2); u = q >> 1; us[i - 1] = String(u);
      zeilen[zeilen.length - 1][1] = erg.join(''); ueb = us.join(''); an = i;
      m(`Stelle ${n - i + 1} von rechts: ${x} + ${y}${v ? ' + 1 Übertrag' : ''} = ${q}. Schreibe <b>${q % 2}</b>, Übertrag <b>${u}</b>.`);
    }
    an = -1; const r = parseInt(erg.join('').trim(), 2), e = r > hi ? r - 2 ** n : r; zeilen[zeilen.length - 1][2] = String(e);
    m(`${u ? 'Der Übertrag ganz vorne fällt weg. ' : ''}Ergebnis <b>${e}</b>. ${a + b === e ? 'Das stimmt.' : `Richtig wäre ${a + b}. Das passt nicht in ${n} Bit: <b>Überlauf</b>. Man erkennt ihn daran, dass zwei Zahlen mit gleichem Vorzeichen ein Ergebnis mit anderem Vorzeichen liefern.`}`);
    return s;
  },
});

// ---------- Registermaschine ----------
export const maschine = plan('maschine', {
  felder: [
    { id: 'v', name: 'Beispiel', art: 'wahl', wert: Object.keys(ASM)[0], wahl: Object.keys(ASM).map((k) => [k, k]) },
    { id: 'd', name: 'Schritte', art: 'wahl', wert: 'phasen', wahl: [['phasen', 'Holen und Ausführen einzeln'], ['befehl', 'ein Schritt pro Befehl']] },
    { id: 'p', name: 'Programm zum Ändern', art: 'block', wert: ASM[Object.keys(ASM)[0]] },
  ],
  vorlagen: { feld: 'v', name: '', setzt: Object.fromEntries(Object.entries(ASM).map(([k, p]) => [k, { p }])) },
  lauf: (w) => {
    const p = uebersetze(w.p); if (!p.befehle.length) throw new Error('Schreibe mindestens einen Befehl.');
    const { schritte, fertig, fehler } = laufe(p), namen = new Map(p.speicher.map((x) => [x.adr, x.name]));
    const bild = (z: (typeof schritte)[0]) => `<h4>Prozessor</h4>${tabelle(['Befehlszähler', 'Befehlsregister', 'Akkumulator'], [[z.pc, z.register || '–', z.akku]])}<h4>Statusregister</h4>${tabelle(['null', 'negativ', 'Überlauf'], [[z.akku === 0 ? 'ja' : 'nein', z.akku < 0 ? 'ja' : 'nein', z.ueberlauf ? 'ja' : 'nein']])}<h4>Speicher</h4>${tabelle(['Adresse', 'Name', 'Wert'], Object.entries(z.mem).map(([a, v]) => [a, namen.get(+a) ?? '', v]), z.geaendert?.startsWith('m') ? Object.keys(z.mem).indexOf(z.geaendert.slice(1)) : -1)}`;
    const q = (z?: number) => ({ titel: 'Programm im Speicher', text: w.p, zeile: z === undefined ? -1 : p.befehle[z].nr - 1 });
    const mem0 = Object.fromEntries(p.speicher.map((x) => [x.adr, x.wert]));
    const s: Schritt[] = [{ text: 'Das Programm steht im Speicher. Der Befehlszähler zeigt auf Befehl 0.', bild: bild({ pc: 0, akku: 0, register: '', mem: mem0 } as never), quelle: q() }];
    for (const z of schritte) if (w.d === 'phasen' || z.phase !== 'holen') s.push({ text: z.text, bild: bild(z), quelle: q(z.zeile) });
    if (!fertig) s.push({ text: `<b>Abbruch:</b> ${fehler}`, bild: s[s.length - 1].bild, quelle: q() });
    return s;
  },
});
