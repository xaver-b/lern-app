// Zeichnet Diagramme als SVG-Text. Wird beim Bauen (Schaubilder im Heft) und in den Animationen benutzt.
import type { Teil } from './logik/ebnf';
export interface Knoten { id: string; x: number; y: number; text: string[]; form?: 'kasten' | 'kreis' | 'doppelkreis' | 'text' | 'feld'; kl?: string; r?: number }
export interface Kante { von: string; nach: string; text?: string; art?: 'pfeil' | 'linie' | 'vererbung' | 'gestrichelt'; bogen?: number; kl?: string; schleife?: number; pos?: number }

export const esc = (s: unknown) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ZW = 7.7; // Zeichenbreite
const ZH = 18; // Zeilenhöhe
let nr = 0;

/** Zeilen eines Kastens; '---' ist eine Trennlinie. */
function mass(k: Knoten): { b: number; h: number } {
  if (k.form === 'kreis' || k.form === 'doppelkreis') {
    const r = k.r ?? Math.max(20, (Math.max(...k.text.map((t) => t.length)) * ZW) / 2 + 9);
    return { b: 2 * r, h: 2 * r };
  }
  const n = k.text.filter((t) => t !== '---').length;
  const b = Math.max(k.form === 'text' ? 0 : 40, Math.max(...k.text.map((t) => (t === '---' ? 0 : t.length))) * ZW + (k.form === 'text' ? 4 : 20));
  return { b, h: n * ZH + k.text.filter((t) => t === '---').length * 7 + 12 };
}

function rand(k: Knoten, zx: number, zy: number): [number, number] {
  const { b, h } = mass(k);
  const dx = zx - k.x, dy = zy - k.y, l = Math.hypot(dx, dy) || 1;
  if (k.form === 'kreis' || k.form === 'doppelkreis') return [k.x + (dx / l) * (b / 2), k.y + (dy / l) * (b / 2)];
  const s = Math.min(dx ? b / 2 / Math.abs(dx) : Infinity, dy ? h / 2 / Math.abs(dy) : Infinity);
  return [k.x + dx * s, k.y + dy * s];
}

export function diagramm(knoten: Knoten[], kanten: Kante[] = [], opt: { titel?: string; minB?: number; minH?: number } = {}): string {
  const id = 'd' + ++nr;
  const map = new Map(knoten.map((k) => [k.id, k]));
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const dehne = (x: number, y: number) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  let linien = '', kaesten = '', texte = '';
  const beschrift = (x: number, y: number, t: string, kl = '') => {
    const w = t.length * 7.2 + 6;
    dehne(x - w / 2, y - 11); dehne(x + w / 2, y + 9);
    texte += `<rect class="d-lab" x="${(x - w / 2).toFixed(1)}" y="${(y - 10).toFixed(1)}" width="${w.toFixed(1)}" height="18" rx="4"/><text class="d-kt ${kl}" x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}">${esc(t)}</text>`;
  };
  for (const e of kanten) {
    const a = map.get(e.von), z = map.get(e.nach);
    if (!a || !z) throw new Error(`Diagramm: Kante ${e.von} → ${e.nach} ohne Knoten`);
    const art = e.art ?? 'pfeil';
    const mk = art === 'linie' ? '' : ` marker-end="url(#${id}-${art === 'vererbung' ? 'v' : 'p'})"`;
    const kl = `d-kante${art === 'gestrichelt' ? ' d-strich' : ''} ${e.kl ?? ''}`;
    if (a === z) {
      const r = mass(a).b / 2, unten = e.schleife === -1, s = unten ? 1 : -1;
      const yy = a.y + s * mass(a).h / 2;
      linien += `<path class="${kl}" d="M${a.x - r * 0.5} ${yy - s * r * 0.13}C${a.x - r * 1.1} ${yy + s * 38} ${a.x + r * 1.1} ${yy + s * 38} ${a.x + r * 0.5} ${yy - s * r * 0.13}"${mk}/>`;
      dehne(a.x, yy + s * 34);
      if (e.text) beschrift(a.x, yy + s * 38, e.text, e.kl);
      continue;
    }
    const mx = (a.x + z.x) / 2, my = (a.y + z.y) / 2, l = Math.hypot(z.x - a.x, z.y - a.y) || 1;
    const bo = e.bogen ?? 0, cx = mx + ((z.y - a.y) / l) * bo, cy = my - ((z.x - a.x) / l) * bo;
    const [ax, ay] = rand(a, bo ? cx : z.x, bo ? cy : z.y), [zx, zy] = rand(z, bo ? cx : a.x, bo ? cy : a.y);
    linien += `<path class="${kl}" d="M${ax.toFixed(1)} ${ay.toFixed(1)}${bo ? `Q${cx.toFixed(1)} ${cy.toFixed(1)} ` : 'L'}${zx.toFixed(1)} ${zy.toFixed(1)}"${mk}/>`;
    dehne(ax, ay); dehne(zx, zy);
    if (e.text && e.pos) beschrift(ax + (zx - ax) * e.pos, ay + (zy - ay) * e.pos, e.text, e.kl);
    else if (e.text) beschrift(bo ? 0.25 * ax + 0.5 * cx + 0.25 * zx : (ax + zx) / 2, bo ? 0.25 * ay + 0.5 * cy + 0.25 * zy : (ay + zy) / 2 - (!bo && Math.abs(ay - zy) < 6 ? 13 : 0), e.text, e.kl); // waagrechte Pfeile: Text darüber
  }
  for (const k of knoten) {
    const { b, h } = mass(k);
    dehne(k.x - b / 2, k.y - h / 2); dehne(k.x + b / 2, k.y + h / 2);
    const g = `<g class="d-knoten d-${k.form ?? 'kasten'} ${k.kl ?? ''}">`;
    if (k.form === 'kreis' || k.form === 'doppelkreis') {
      kaesten += `${g}<circle cx="${k.x}" cy="${k.y}" r="${b / 2}"/>${k.form === 'doppelkreis' ? `<circle cx="${k.x}" cy="${k.y}" r="${b / 2 - 4}"/>` : ''}${k.text.map((t, i) => `<text x="${k.x}" y="${k.y + 5 + (i - (k.text.length - 1) / 2) * 15}">${esc(t)}</text>`).join('')}</g>`;
      continue;
    }
    let y = k.y - h / 2 + 19, inner = '';
    const mitte = !k.text.includes('---');
    k.text.forEach((t, i) => {
      if (t === '---') { inner += `<line x1="${k.x - b / 2}" x2="${k.x + b / 2}" y1="${y - 11}" y2="${y - 11}"/>`; y += 7; return; }
      const kopf = mitte || k.text.indexOf('---') > i;
      inner += `<text class="${kopf ? 'd-kopf' : 'd-links'}" x="${kopf ? k.x : k.x - b / 2 + 10}" y="${y}">${esc(t)}</text>`;
      y += ZH;
    });
    kaesten += `${g}${k.form === 'text' ? '' : `<rect x="${k.x - b / 2}" y="${k.y - h / 2}" width="${b}" height="${h}" rx="${k.form === 'feld' ? 0 : 5}"/>`}${inner}</g>`;
  }
  if (!knoten.length) { x0 = y0 = 0; x1 = y1 = 10; }
  const p = 8, br = Math.max(x1 - x0 + 2 * p, opt.minB ?? 0), ho = Math.max(y1 - y0 + 2 * p, opt.minH ?? 0);
  return `<svg class="dia" viewBox="${(x0 - p).toFixed(0)} ${(y0 - p).toFixed(0)} ${br.toFixed(0)} ${ho.toFixed(0)}" style="max-width:${br.toFixed(0)}px;--b:${br.toFixed(0)}px" role="img" aria-label="${esc(opt.titel ?? 'Diagramm')}"><defs><marker id="${id}-p" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path class="d-spitze" d="M0 0L10 5L0 10z"/></marker><marker id="${id}-v" viewBox="0 0 12 12" refX="11" refY="6" markerUnits="userSpaceOnUse" markerWidth="19" markerHeight="19" orient="auto"><path class="d-dreieck" d="M1 1L11 6L1 11z"/></marker></defs>${linien}${kaesten}${texte}</svg>`;
}

export interface Nachricht { von: number; nach: number; text: string; rueck?: boolean; kl?: string }
/** Sequenzdiagramm: Lebenslinien und Nachrichten von oben nach unten. */
export function sequenz(objekte: string[], ns: Nachricht[], titel = 'Sequenzdiagramm'): string {
  const id = 's' + ++nr;
  const br = objekte.map((o) => Math.max(76, o.length * ZW + 18));
  const abst: number[] = objekte.map((_, i) => (i ? (br[i - 1] + br[i]) / 2 + 24 : 0));
  for (const n of ns) {
    const a = Math.min(n.von, n.nach), b = Math.max(n.von, n.nach), w = n.text.length * 7 + 22;
    if (b - a === 1) abst[b] = Math.max(abst[b], w);
  }
  const xs: number[] = []; let x = br[0] / 2 + 8;
  objekte.forEach((_, i) => { x += abst[i]; xs.push(x); });
  const H = 62 + ns.length * 30;
  let s = '', maxX = xs[xs.length - 1] + br[br.length - 1] / 2 + 8;
  objekte.forEach((o, i) => {
    s += `<line class="d-leben" x1="${xs[i]}" x2="${xs[i]}" y1="34" y2="${H - 6}"/><g class="d-knoten d-kasten"><rect x="${xs[i] - br[i] / 2}" y="6" width="${br[i]}" height="28" rx="3"/><text class="d-unter" x="${xs[i]}" y="25">${esc(o)}</text></g>`;
  });
  // Aktivierungsbalken: Eine Rückgabe beendet den letzten offenen Aufruf zwischen genau diesen beiden Partnern.
  const offen: { v: number; n: number; y: number; t: number }[] = [], tiefe = objekte.map(() => 0), balken: [number, number, number, number][] = [];
  ns.forEach((n, i) => {
    const y = 58 + i * 30;
    if (!tiefe[n.von] && !n.rueck) { offen.push({ v: -1, n: n.von, y: y - 8, t: 0 }); tiefe[n.von] = 1; } // wer von sich aus sendet, ist schon aktiv
    if (n.von === n.nach) balken.push([n.von, y - 2, y + 18, tiefe[n.von]]);
    else if (!n.rueck) offen.push({ v: n.von, n: n.nach, y, t: tiefe[n.nach]++ });
    else {
      let j = offen.length - 1; while (j >= 0 && !(offen[j].n === n.von && offen[j].v === n.nach)) j--;
      if (j >= 0) { const [o] = offen.splice(j, 1); balken.push([o.n, o.y, y, o.t]); tiefe[o.n]--; }
    }
  });
  offen.forEach((o) => balken.push([o.n, o.y, H - 8, o.t]));
  balken.sort((p, q) => p[3] - q[3]).forEach(([o, y1, y2, t]) => (s += `<rect class="d-aktiv" x="${xs[o] - 5 + t * 4}" y="${y1}" width="10" height="${y2 - y1}"/>`));
  ns.forEach((n, i) => {
    const y = 58 + i * 30, a = xs[n.von], z = xs[n.nach];
    if (n.von === n.nach) {
      s += `<path class="d-kante ${n.kl ?? ''}" d="M${a + 6} ${y - 6}h26v12h-24" marker-end="url(#${id})"/><text class="d-nt" x="${a + 38}" y="${y + 3}">${esc(n.text)}</text>`;
      maxX = Math.max(maxX, a + 44 + n.text.length * 7);
      return;
    }
    const r = z > a ? 1 : -1;
    s += `<path class="d-kante ${n.rueck ? 'd-strich' : ''} ${n.kl ?? ''}" d="M${a + 6 * r} ${y}L${z - 6 * r} ${y}" marker-end="url(#${id})"/><text class="d-nt d-mitte" x="${(a + (Math.abs(n.nach - n.von) > 1 ? xs[n.von + r] : z)) / 2}" y="${y - 5}">${esc(n.text)}</text>`;
  });
  return `<svg class="dia seq" viewBox="0 0 ${maxX.toFixed(0)} ${H}" style="max-width:${maxX.toFixed(0)}px;--b:${maxX.toFixed(0)}px" role="img" aria-label="${esc(titel)}"><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path class="d-spitze" d="M0 0L10 5L0 10z"/></marker></defs>${s}</svg>`;
}

/** Baumtext "8(3(1,6),10(-,14))" in Knoten und Kanten; '-' ist ein Abschluss bzw. leerer Platz. */
export interface BaumK { t: string; li?: BaumK; re?: BaumK; kinder?: BaumK[]; kl?: string; kt?: string }
export function parseBaum(s: string): BaumK {
  let i = 0;
  const lies = (): BaumK => {
    let t = '';
    while (i < s.length && !'(,)'.includes(s[i])) t += s[i++];
    const k: BaumK = { t: t.trim() };
    if (s[i] === '(') { i++; k.kinder = [lies()]; while (s[i] === ',') { i++; k.kinder.push(lies()); } i++; }
    return k;
  };
  return lies();
}
export function baumBild(w: BaumK, titel = 'Baum', leer = false): string {
  const kn: Knoten[] = [], ka: Kante[] = []; let platz = 0, n = 0;
  const geh = (k: BaumK, tiefe: number): string => {
    const id = 'n' + n++, kinder = k.kinder ?? [];
    const ids: string[] = [];
    let x: number;
    if (!kinder.length) { const b = Math.max(46, k.t.length * 9 + 24); x = platz + b / 2; platz += b; }
    else {
      kinder.forEach((c) => ids.push(geh(c, tiefe + 1)));
      const pos = ids.map((q) => kn.find((z) => z.id === q)!.x);
      x = (pos[0] + pos[pos.length - 1]) / 2;
    }
    const abschluss = k.t === '-';
    kn.push({ id, x, y: tiefe * 62, text: [abschluss ? '⊥' : k.t], form: k.t.length > 4 ? 'kasten' : 'kreis', r: k.t.length > 4 ? undefined : abschluss ? 11 : 20, kl: (k.kl ?? '') + (abschluss ? (leer ? ' d-leer' : ' d-weg') : '') });
    ids.forEach((q, i) => ka.push({ von: id, nach: q, art: 'linie', text: kinder[i].kt, kl: kinder[i].t === '-' && !leer ? 'd-weg' : '' }));
    return id;
  };
  geh(w, 0);
  return diagramm(kn, ka, { titel });
}

/** Mini-Sprache für Schaubilder im Heft. Einheit: x mal 100, y mal 80 Pixel. */
export function ausText(quelle: string): string {
  const kn: Knoten[] = [], ka: Kante[] = []; let titel = 'Schaubild';
  for (const roh of quelle.split('\n')) {
    const z = roh.trim(); if (!z || z.startsWith('#')) continue;
    let m;
    if ((m = z.match(/^titel (.*)/))) { titel = m[1]; continue; }
    if ((m = z.match(/^(kasten|kreis|doppelkreis|text|feld)(\.\S+)? (\S+) (-?[\d.]+) (-?[\d.]+) (.*)$/))) {
      kn.push({ form: m[1] as Knoten['form'], kl: m[2]?.slice(1), id: m[3], x: +m[4] * 100, y: +m[5] * 80, text: m[6].split('|').map((t) => t.trim()) });
      continue;
    }
    if ((m = z.match(/^(pfeil|linie|vererbung|gestrichelt)(?:~(-?\d+))?(\.\S+)? (\S+) (\S+) ?(.*)$/))) {
      ka.push({ art: m[1] as Kante['art'], bogen: m[2] ? +m[2] : 0, schleife: m[2] ? Math.sign(+m[2]) : 1, kl: m[3]?.slice(1), von: m[4], nach: m[5], text: m[6] || undefined });
      continue;
    }
    throw new Error('Schaubild: Zeile nicht verstanden: ' + z);
  }
  return diagramm(kn, ka, { titel });
}
export function sequenzAusText(q: string): string {
  const z = q.split('\n').map((s) => s.trim()).filter(Boolean);
  const obj = z.shift()!.split(',').map((s) => s.trim());
  const ns = z.map((s) => {
    const m = s.match(/^(\d+) (->|-->) (\d+) ?(.*)$/); if (!m) throw new Error('Sequenz: ' + s);
    return { von: +m[1] - 1, nach: +m[3] - 1, text: m[4], rueck: m[2] === '-->' };
  });
  return sequenz(obj, ns);
}

/** Syntaxdiagramm (Gleisplan) zu einem EBNF-Teil. */
export function syntaxbild(name: string, wurzel: Teil): string {
  type B = { w: number; o: number; u: number; m: (x: number, y: number) => string };
  const L = (d: string) => `<path class="d-kante" d="${d}"/>`, R = 10;
  const bau = (t: Teil, rueck = false): B => {
    if (t.a === 't' || t.a === 'n') {
      const s = t.v, w = Math.max(30, s.length * ZW + 20);
      return { w, o: 15, u: 15, m: (x, y) => `<g class="d-knoten ${t.a === 't' ? 'd-term' : 'd-nterm'}"><rect x="${x}" y="${y - 14}" width="${w}" height="28" rx="${t.a === 't' ? 14 : 2}"/><text x="${x + w / 2}" y="${y + 5}">${esc(s)}</text></g>` };
    }
    if (t.a === 'seq') {
      const k = (rueck ? [...t.k].reverse() : t.k).map((q) => bau(q, rueck)), g = 18; // rückwärts durchfahren: Reihenfolge drehen
      if (!k.length) return { w: 20, o: 6, u: 6, m: (x, y) => L(`M${x} ${y}h20`) };
      return { w: k.reduce((s, b) => s + b.w, 0) + g * (k.length - 1), o: Math.max(...k.map((b) => b.o)), u: Math.max(...k.map((b) => b.u)), m: (x, y) => { let r = '', cx = x; k.forEach((b, i) => { if (i) { r += L(`M${cx} ${y}h${g}`); cx += g; } r += b.m(cx, y); cx += b.w; }); return r; } };
    }
    if (t.a === 'alt' || t.a === 'opt') {
      const k = t.a === 'opt' ? [{ w: 20, o: 6, u: 6, m: (x: number, y: number) => L(`M${x} ${y}h20`) }, bau(t.k[0], rueck)] : t.k.map((q) => bau(q, rueck));
      const inn = Math.max(...k.map((b) => b.w)), w = inn + 4 * R; const ys: number[] = []; let y0 = 0;
      k.forEach((b, i) => { if (i) y0 += k[i - 1].u + b.o + 8; ys.push(y0); });
      return { w, o: k[0].o, u: y0 + k[k.length - 1].u, m: (x, y) => k.map((b, i) => {
        const yy = y + ys[i], a = x + 2 * R + (inn - b.w) / 2;
        const vor = i ? `M${x} ${y}q${R} 0 ${R} ${R}V${yy - R}q0 ${R} ${R} ${R}H${a}` : `M${x} ${y}H${a}`;
        const nach = i ? `M${a + b.w} ${yy}H${x + w - 2 * R}q${R} 0 ${R} ${-R}V${y + R}q0 ${-R} ${R} ${-R}` : `M${a + b.w} ${y}H${x + w}`;
        return L(vor) + b.m(a, yy) + L(nach); }).join('') };
    }
    const b = bau(t.k[0], !rueck), w = b.w + 4 * R, h = b.o + 12; // Wiederholung: Durchfahrt gerade, Schleife darüber (rückwärts)
    return { w, o: h + b.o, u: 6, m: (x, y) => L(`M${x} ${y}H${x + w}`) + L(`M${x + w - R} ${y}q${R} 0 ${R} ${-R}V${y - h + R}q0 ${-R} ${-R} ${-R}H${x + 2 * R + b.w}`) + b.m(x + 2 * R, y - h) + L(`M${x + 2 * R} ${y - h}H${x + R}q${-R} 0 ${-R} ${R}V${y - R}q0 ${R} ${R} ${R}`) + [x, x + w].map((px, i) => { const ab = (i === 0) !== rueck, py = y - h / 2; return `<path class="d-spitze" d="M${px - 3.5} ${ab ? py - 4 : py + 4}h7l-3.5 ${ab ? 8 : -8}z"/>`; }).join('') };
  };
  const b = bau(wurzel), y = b.o + 26, W = b.w + 60, H = y + b.u + 10, tb = name.length * 8 + 60;
  return `<svg class="dia syn" viewBox="0 0 ${Math.max(W, tb).toFixed(0)} ${H.toFixed(0)}" style="max-width:${Math.max(W, tb).toFixed(0)}px;--b:${Math.max(W, tb).toFixed(0)}px" role="img" aria-label="Syntaxdiagramm ${esc(name)}"><text class="d-name" x="6" y="15">${esc(name)}</text><circle class="d-punkt" cx="10" cy="${y}" r="4"/>${L(`M10 ${y}H30`)}${b.m(30, y)}${L(`M${30 + b.w} ${y}h16`)}<path class="d-spitze" d="M${30 + b.w + 16} ${y - 5}l10 5l-10 5z"/></svg>`;
}
