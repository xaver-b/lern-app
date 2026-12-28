import { diagramm, esc, type Kante, type Knoten } from '../zeichnen';
import { $, $$, beimVerlassen } from '../hilfen';
import { plane, zeiten, type Proz, type Strategie } from '../logik/scheduling';
import { codeHtml, natur, plan, tabelle, zahl, zeigeZeile, zeileVon, type Schritt, type Vis } from './spieler';

export const scheduling = plan('scheduling', {
  felder: [
    { id: 's', name: 'Strategie', art: 'wahl', wert: 'fcfs', wahl: [['fcfs', 'First-Come-First-Served'], ['sjf', 'Shortest-Job-First'], ['rr', 'Round-Robin'], ['prio', 'Priorität']] },
    { id: 'q', name: 'Zeitscheibe', art: 'zahl', wert: '2', wenn: (w) => w.s === 'rr' },
    { id: 'p', name: 'Prozesse: Name Ankunft Rechenzeit Priorität', wert: 'A 0 5 1; B 1 3 3; C 2 1 2; D 4 2 4', breit: 36 },
  ],
  hinweis: 'Alle Verfahren außer Round-Robin arbeiten hier ohne Verdrängung. Größere Zahl bedeutet höhere Priorität.',
  lauf: (w) => {
    const ps: Proz[] = w.p.split(/[;\n]+/).map((x) => x.trim()).filter(Boolean).map((x) => { const m = x.split(/\s+/); if (m.length < 3 || m.length > 4 || m[0].length > 6) throw new Error(`„${x}“ verstehe ich nicht. Muster: A 0 5 1`); return { name: m[0], an: zahl(m[1], m[0] + ', Ankunft', 0, 30), dauer: zahl(m[2], m[0] + ', Rechenzeit', 1, 15), prio: m[3] ? zahl(m[3], m[0] + ', Priorität', 0, 99) : 0 }; });
    if (!ps.length || ps.length > 6) throw new Error('Gib 1 bis 6 Prozesse an.'); if (new Set(ps.map((p) => p.name)).size < ps.length) throw new Error('Jeder Name darf nur einmal vorkommen.');
    const t = plane(ps, w.s as Strategie, w.s === 'rr' ? zahl(w.q, 'Zeitscheibe', 1, 10) : 1), z = zeiten(ps, t), s: Schritt[] = [];
    const bild = (n: number) => `<h4>Zeitdiagramm</h4><div class="tab v-tab"><table><tbody><tr><th>Zeit</th>${t.map((_, i) => `<th>${i}</th>`).join('')}</tr>${ps.map((p) => `<tr><th>${esc(p.name)}</th>${t.map((k, i) => `<td class="${i < n && k.aktiv === p.name ? 'an' : ''}">${i >= n ? '&nbsp;' : k.aktiv === p.name ? '■' : k.bereit.includes(p.name) ? '·' : '&nbsp;'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="leise">■ rechnet, · wartet als bereit</p>`;
    s.push({ text: 'Noch läuft nichts.', bild: bild(0) });
    t.forEach((k, i) => { const da = ps.filter((p) => p.an === i).map((p) => p.name), vor = t[i - 1]?.aktiv; s.push({ bild: bild(i + 1), text: `Zeit ${i}: ${da.length ? `${esc(da.join(', '))} kommt an. ` : ''}${k.aktiv ? `<b>${esc(k.aktiv)}</b> ${vor === k.aktiv ? 'rechnet weiter' : 'bekommt den Prozessor'}.` : 'Der Prozessor hat nichts zu tun.'} Bereit: ${esc(k.bereit.join(', ')) || 'niemand'}.` }); });
    const f = (x: number) => x.toLocaleString('de-DE', { maximumFractionDigits: 2 });
    s.push({ bild: bild(t.length), text: `Mittlere Verweilzeit <b>${f(z.verweil)}</b>, mittlere Wartezeit <b>${f(z.warte)}</b>. Vergleiche mit einer anderen Strategie.`, extra: tabelle(['Prozess', 'Ankunft', 'Rechenzeit', 'Ende', 'Verweilzeit', 'Wartezeit'], z.l.map((x, i) => [esc(x.name), ps[i].an, ps[i].dauer, x.ende, x.verweil, x.warte])) });
    return s;
  },
});

// ---------- Nebenläufigkeit: du bist der Scheduler ----------
export interface P { name: string; prog: Bef[]; pc: number; wartet?: string; runden: number }
export interface Bef { a: 'P' | 'V' | 'tu' | 'm'; sem?: string; text: string; marke?: string; f?: (z: Welt, p: P) => string | void }
export interface Welt { sem: Record<string, { wert: number; wer: string[] }>; ps: P[]; ware: string[]; nr: number; sperre?: string; schlaf: string[]; will: string[]; zuletzt?: string; text: string }
export const kopie = (z: Welt): Welt => ({ ...z, sem: Object.fromEntries(Object.entries(z.sem).map(([k, v]) => [k, { wert: v.wert, wer: [...v.wer] }])), ps: z.ps.map((p) => ({ ...p })), ware: [...z.ware], schlaf: [...z.schlaf], will: [...z.will] });
const weiter = (p: P) => { p.pc++; if (p.pc >= p.prog.length) { p.pc = 0; p.runden++; } };
/** Ein Schritt eines Prozesses. Gibt false zurück, wenn er gerade nichts tun kann. */
export function tick(z: Welt, i: number): boolean {
  const p = z.ps[i]; if (p.wartet) return false;
  const b = p.prog[p.pc]; z.zuletzt = p.name;
  if (b.a === 'P') { const s = z.sem[b.sem!]; if (s.wert > 0) { s.wert--; z.text = `${p.name}: P(${b.sem}) klappt.`; weiter(p); } else { s.wer.push(p.name); p.wartet = b.sem; z.text = `${p.name}: P(${b.sem}) klappt nicht, der Zähler ist 0. ${p.name} wird blockiert.`; } return true; }
  if (b.a === 'V') { const s = z.sem[b.sem!], n = s.wer.shift(); if (n) { const q = z.ps.find((x) => x.name === n)!; q.wartet = undefined; weiter(q); z.text = `${p.name}: V(${b.sem}) weckt ${n}.`; } else { s.wert++; z.text = `${p.name}: V(${b.sem}) erhöht den Zähler auf ${s.wert}.`; } weiter(p); return true; }
  if (b.a === 'm') { z.text = b.f!(z, p) as string; return true; }
  z.text = (b.f?.(z, p) as string) || `${p.name}: ${b.text}`; weiter(p); return true;
}
export const kreis = (z: Welt): string[] | undefined => {
  // Wartet A auf etwas, das B hält, und so weiter bis zurück zu A?
  const haelt = (n: string): string[] => z.ps.filter((p) => gehalten(p).includes(n)).map((p) => p.name);
  for (const s of z.ps) { let weg = [s.name], akt: P | undefined = s; while (akt?.wartet) { const h: string | undefined = haelt(akt.wartet)[0]; if (!h) break; if (weg.includes(h)) return weg.slice(weg.indexOf(h)); weg = [...weg, h]; akt = z.ps.find((p) => p.name === h); } }
};
/** Betriebsmittel, die ein Prozess gerade hält: P ohne passendes V bis zur aktuellen Stelle. */
export const gehalten = (p: P) => { const r: string[] = []; p.prog.slice(0, p.pc).forEach((b) => { if (b.a === 'P') r.push(b.sem!); if (b.a === 'V') r.splice(r.indexOf(b.sem!), 1); }); return r; };

interface NOpt { felder: { id: string; name: string; wahl: [string, string][] }[]; neu: (w: Record<string, string>) => Welt; bild: (z: Welt, w: Record<string, string>) => string; info: (w: Record<string, string>) => string; ende?: (z: Welt) => string | undefined; code?: (w: Record<string, string>) => string | undefined }
function wahlbuehne(box: HTMLElement, o: NOpt, code: Record<string, string>) {
  const w: Record<string, string> = Object.fromEntries(o.felder.map((f) => [f.id, f.wahl[0][0]])); let folge: Welt[] = [], i = 0, uhr = 0, tempo = 3;
  box.innerHTML = `<div class="v-ein">${o.felder.map((f) => `<label>${f.name}<select name="${f.id}">${f.wahl.map(([a, b]) => `<option value="${a}">${b}</option>`).join('')}</select></label>`).join('')}</div><p class="leise v-info"></p><div class="v-text" aria-live="polite"></div><h4>Du bist der Scheduler: Wer macht den nächsten Schritt?</h4><div class="reihe v-wer"></div><div class="v-raster"><div class="v-bild"></div><div class="v-rechts"></div></div>
    <div class="v-steuer"><button data-a="anfang" aria-label="An den Anfang">⏮</button><button data-a="zurueck" aria-label="Schritt zurück">◀</button><button class="ab" data-a="ab">Zufällig</button><button data-a="vor" aria-label="Ein zufälliger Schritt">▶</button><span class="v-pos"></span><label>Tempo <input type="range" min="1" max="6" value="3" aria-label="Tempo"></label></div>`;
  const halt = () => { clearInterval(uhr); uhr = 0; $('.ab', box).textContent = 'Zufällig'; };
  const zeige = () => {
    const z = folge[i], fertig = o.ende?.(z), key = o.code?.(w);
    $('.v-info', box).innerHTML = o.info(w); $('.v-text', box).innerHTML = z.text + (fertig ? `<br><b>${fertig}</b>` : '');
    $('.v-wer', box).innerHTML = z.ps.map((p, n) => `<button class="schalter" data-p="${n}" ${p.wartet ? 'disabled' : ''}>${p.name}: ${p.wartet ? `blockiert (${p.wartet})` : esc(p.prog[p.pc].text)}</button>`).join('');
    $('.v-bild', box).innerHTML = o.bild(z, w); $('.v-raster', box).classList.toggle('mitcode', !!key);
    const vor = folge[i - 1], wer = vor?.ps.find((p) => p.name === z.zuletzt), m = wer ? wer.prog[wer.pc].marke : undefined;
    $('.v-rechts', box).innerHTML = key ? `<h4 class="v-datei">Puffer.java</h4>${codeHtml(code[key], zeileVon(code[key], m))}` : ''; zeigeZeile($('.v-rechts', box));
    $('.v-pos', box).textContent = `Schritt ${i}`; $<HTMLButtonElement>('[data-a=anfang]', box).disabled = $<HTMLButtonElement>('[data-a=zurueck]', box).disabled = !i;
    $<HTMLButtonElement>('[data-a=vor]', box).disabled = z.ps.every((p) => p.wartet);
  };
  const mach = (n: number) => { const z = kopie(folge[i]); if (!tick(z, n)) return; folge = [...folge.slice(0, i + 1), z]; i++; zeige(); };
  const zufall = () => { const k = folge[i].ps.map((p, n) => (p.wartet ? -1 : n)).filter((n) => n >= 0); if (!k.length) return halt(); mach(k[Math.floor(Math.random() * k.length)]); };
  const neu = () => { halt(); folge = [o.neu(w)]; i = 0; zeige(); };
  const spiele = () => { halt(); $('.ab', box).textContent = 'Pause'; uhr = window.setInterval(zufall, [2600, 1700, 1050, 600, 280, 90][tempo - 1]); };
  $('.v-ein', box).addEventListener('change', (e) => { const t = e.target as HTMLSelectElement; w[t.name] = t.value; neu(); });
  $('.v-wer', box).addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-p]'); if (!b) return; halt(); mach(+b.dataset.p!); $$('.v-wer button', box)[+b.dataset.p!]?.focus(); });
  $('.v-steuer', box).addEventListener('click', (e) => { const a = (e.target as HTMLElement).closest<HTMLElement>('[data-a]')?.dataset.a; if (!a) return; if (a === 'ab') return uhr ? halt() : spiele(); halt(); if (a === 'vor') return i < folge.length - 1 ? (i++, zeige()) : zufall(); i = a === 'anfang' ? 0 : Math.max(0, i - 1); zeige(); });
  $('.v-steuer input', box).addEventListener('input', (e) => { tempo = +(e.target as HTMLInputElement).value; if (uhr) spiele(); });
  beimVerlassen(() => clearInterval(uhr)); neu();
}
const welt = (sem: Record<string, number>, ps: [string, Bef[]][], text: string): Welt => ({ sem: Object.fromEntries(Object.entries(sem).map(([k, wert]) => [k, { wert, wer: [] }])), ps: ps.map(([name, prog]) => ({ name, prog, pc: 0, runden: 0 })), ware: [], nr: 0, schlaf: [], will: [], text });
const semTab = (z: Welt) => tabelle(['Semaphor', 'Zähler', 'Warteschlange'], Object.entries(z.sem).map(([k, v]) => [k, v.wert, v.wer.join(', ') || '–']));
const PP = (sem: string): Bef => ({ a: 'P', sem, text: `P(${sem})` }), VV = (sem: string): Bef => ({ a: 'V', sem, text: `V(${sem})` });

const GR = 3;
const ablegen = (z: Welt, p: P) => { z.nr++; z.ware.push('W' + z.nr); return `${p.name} legt Ware W${z.nr} ab.`; };
const holen = (z: Welt, p: P) => `${p.name} holt Ware ${z.ware.pop()}.`;
/** Monitor: Die Sperre gehört dem Objekt. wait gibt sie frei, notifyAll weckt alle Schlafenden. */
const mon = (rein: boolean): Bef[] => {
  const v = rein ? 'a' : 'h', name = rein ? 'ablegen' : 'holen';
  const betreten = (z: Welt, p: P, ziel: number) => { if (z.sperre && z.sperre !== p.name) { p.wartet = 'Sperre'; z.will.push(p.name); return `${p.name} möchte in den Monitor, aber ${z.sperre} ist noch drin. ${p.name} wartet auf die Sperre.`; } z.sperre = p.name; p.pc = ziel; return `${p.name} betritt den Monitor und hat die Sperre.`; };
  return [
    { a: 'm', text: `${name}() aufrufen`, marke: v + '0', f: (z, p) => betreten(z, p, 1) },
    { a: 'm', text: rein ? 'Puffer voll?' : 'Puffer leer?', marke: v + '1', f: (z, p) => { const zu = rein ? z.ware.length === GR : !z.ware.length; p.pc = zu ? 2 : 3; return `${p.name} prüft: ${rein ? 'voll' : 'leer'}? ${zu ? 'Ja.' : 'Nein, es geht weiter.'}`; } },
    { a: 'm', text: 'wait()', marke: v + '2', f: (z, p) => { p.wartet = 'wait'; p.pc = 5; z.schlaf.push(p.name); frei(z); return `${p.name} ruft wait() auf: Sperre abgeben und schlafen.`; } },
    { a: 'm', text: rein ? 'Ware ablegen' : 'Ware nehmen', marke: rein ? 'a3' : 'h4', f: (z, p) => { p.pc = 4; return rein ? ablegen(z, p) : holen(z, p); } },
    { a: 'm', text: 'notifyAll() und verlassen', marke: v + '5', f: (z, p) => { const n = z.schlaf.length; z.schlaf.forEach((x) => { const q = z.ps.find((y) => y.name === x)!; q.wartet = 'Sperre'; z.will.push(x); }); z.schlaf = []; p.pc = 0; p.runden++; frei(z); return `${p.name} ${n ? `weckt ${n} schlafende Threads` : 'ruft notifyAll() auf, es schläft aber niemand'}, verlässt den Monitor und gibt die Sperre ab.`; } },
    { a: 'm', text: 'Monitor wieder betreten', marke: v + '2', f: (z, p) => betreten(z, p, 1) },
  ];
};
/** Sperre freigeben: Alle, die auf die Sperre warten, dürfen es wieder versuchen. */
const frei = (z: Welt) => { z.sperre = undefined; z.will.forEach((x) => (z.ps.find((p) => p.name === x)!.wartet = undefined)); z.will = []; };
export const pufferWelt = (art: string): Welt => art === 'monitor'
  ? welt({}, [['Erzeuger 1', mon(true)], ['Erzeuger 2', mon(true)], ['Verbraucher', mon(false)]], 'Der Puffer ist leer. Wähle, wer beginnt.')
  : welt({ frei: GR, belegt: 0, mutex: 1 }, ['Erzeuger 1', 'Erzeuger 2', 'Verbraucher'].map((n, i): [string, Bef[]] => { const v = i === 2, a = PP(v ? 'belegt' : 'frei'), m = PP('mutex'); return [n, [...(art === 'falsch' ? [m, a] : [a, m]), { a: 'tu', text: v ? 'Ware nehmen' : 'Ware ablegen', f: v ? holen : ablegen }, VV('mutex'), VV(v ? 'frei' : 'belegt')]]; }), 'Der Puffer ist leer. Wähle, wer beginnt.');
export const puffer: Vis = (box, code) => wahlbuehne(box, {
  felder: [{ id: 'art', name: 'Verfahren', wahl: [['monitor', 'Monitor in Java'], ['sem', 'drei Semaphore'], ['falsch', 'Semaphore in falscher Reihenfolge']] }],
  neu: (w) => pufferWelt(w.art),
  info: (w) => (w.art === 'monitor' ? 'Zwei Erzeuger, ein Verbraucher, drei Plätze. Lass den Verbraucher zuerst laufen und beobachte wait(). Nach dem Aufwachen wird die Bedingung noch einmal geprüft, deshalb while statt if.' : w.art === 'sem' ? 'frei zählt freie Plätze, belegt zählt Waren, mutex schützt den Zugriff.' : 'Hier kommt P(mutex) vor P(frei) und P(belegt). Lass den Verbraucher zuerst laufen und dann beide Erzeuger.'),
  code: (w) => (w.art === 'monitor' ? 'heft/puffer/Puffer.java#monitor' : undefined),
  ende: (z) => (z.ps.every((p) => p.wartet) ? 'Alle sind blockiert: Verklemmung! Niemand kann den anderen befreien.' : undefined),
  bild: (z, w) => `<h4>Puffer</h4><svg class="dia" viewBox="0 0 ${GR * 70 + 10} 64" style="max-width:${GR * 70 + 10}px" role="img" aria-label="Puffer mit ${z.ware.length} Waren">${Array.from({ length: GR }, (_, i) => `<g class="d-knoten ${z.ware[i] ? 'neu' : ''}"><rect x="${5 + i * 70}" y="8" width="62" height="46" rx="4"/><text x="${36 + i * 70}" y="36">${z.ware[i] ?? ''}</text></g>`).join('')}</svg>${w.art === 'monitor' ? tabelle(['Monitor', ''], [['Sperre hat', z.sperre ?? 'niemand'], ['schlafen (wait)', z.schlaf.join(', ') || '–'], ['warten auf Sperre', z.will.join(', ') || '–']]) : semTab(z)}`,
}, code);

const betriebsmittel = (z: Welt, ort: (n: string, i: number) => [number, number, boolean]) => {
  const zyk = kreis(z), kn: Knoten[] = [], ka: Kante[] = []; const m = Object.keys(z.sem);
  z.ps.forEach((p, i) => { const [x, y] = ort(p.name, i); kn.push({ id: p.name, x, y, text: [p.name], form: 'kreis', kl: zyk?.includes(p.name) ? 'rot' : p.wartet ? 'aktiv' : gehalten(p).length === 2 ? 'fertig' : '' }); });
  m.forEach((r, i) => { const [x, y, aus] = ort(r, z.ps.length + i); if (aus) kn.push({ id: r, x, y, text: [r] }); });
  z.ps.forEach((p) => { gehalten(p).forEach((r) => kn.some((k) => k.id === r) && ka.push({ von: r, nach: p.name, text: 'hält', kl: zyk?.includes(p.name) ? 'rot' : 'aktiv' })); if (p.wartet && kn.some((k) => k.id === p.wartet)) ka.push({ von: p.name, nach: p.wartet, text: 'fordert', art: 'gestrichelt', kl: zyk?.includes(p.name) ? 'rot' : '' }); });
  return natur(diagramm(kn, ka, { titel: 'Betriebsmittelzuteilungsgraph', minB: 320 }));
};
const nutze = (t: string): Bef => ({ a: 'tu', text: t });
export const deadlockWelt = (art: string) => welt({ Drucker: 1, Scanner: 1 }, [['A', [PP('Drucker'), PP('Scanner'), nutze('kopiert'), VV('Scanner'), VV('Drucker')]], ['B', art === 'gleich' ? [PP('Drucker'), PP('Scanner'), nutze('kopiert'), VV('Scanner'), VV('Drucker')] : [PP('Scanner'), PP('Drucker'), nutze('kopiert'), VV('Drucker'), VV('Scanner')]]], 'Beide Prozesse brauchen Drucker und Scanner.');
const COFF = 'Alle vier Bedingungen sind erfüllt: wechselseitiger Ausschluss, Halten und Warten, Ununterbrechbarkeit, zyklisches Warten.';
export const deadlock: Vis = (box, code) => wahlbuehne(box, {
  felder: [{ id: 'art', name: 'Reihenfolge', wahl: [['kreuz', 'A: Drucker zuerst, B: Scanner zuerst'], ['gleich', 'beide: Drucker zuerst']] }],
  neu: (w) => deadlockWelt(w.art), info: (w) => (w.art === 'kreuz' ? 'Schaffst du eine Verklemmung? Lass A und B abwechselnd einen Schritt machen.' : 'Mit fester Reihenfolge kann kein Kreis entstehen. Probiere alle Abläufe aus.'),
  ende: (z) => { const k = kreis(z); return k ? `Verklemmung! ${k.join(' wartet auf ')} wartet auf ${k[0]}. ${COFF}` : undefined; },
  bild: (z) => `<h4>Betriebsmittelzuteilungsgraph</h4>${betriebsmittel(z, (n) => ({ A: [0, 85, true], B: [330, 85, true], Drucker: [165, 0, true], Scanner: [165, 170, true] })[n] as [number, number, boolean])}`,
}, code);

export const philWelt = (n: number, art: string) => {
  const ps = Array.from({ length: n }, (_, i): [string, Bef[]] => { const l = 'G' + i, r = 'G' + ((i + 1) % n), [a, b] = art === 'ordnung' && i === n - 1 ? [r, l] : [l, r]; const kern = [PP(a), PP(b), nutze('isst'), VV(b), VV(a)]; return ['P' + i, [nutze('denkt'), ...(art === 'kellner' ? [PP('tisch'), ...kern, VV('tisch')] : kern)]]; });
  return welt({ ...Object.fromEntries(ps.map((_, i) => ['G' + i, 1])), ...(art === 'kellner' ? { tisch: n - 1 } : {}) }, ps, 'Alle denken. Gi ist eine Gabel, Pi ein Philosoph.');
};
export const philosophen: Vis = (box, code) => wahlbuehne(box, {
  felder: [{ id: 'art', name: 'Regel', wahl: [['naiv', 'alle zuerst links'], ['ordnung', 'letzter zuerst rechts'], ['kellner', 'höchstens n − 1 am Tisch']] }, { id: 'n', name: 'Philosophen', wahl: [['5', '5'], ['3', '3'], ['4', '4'], ['6', '6']] }],
  neu: (w) => philWelt(+w.n, w.art),
  info: (w) => ({ naiv: 'Lass alle nacheinander zur ersten Gabel greifen. Was passiert danach?', ordnung: 'Einer greift andersherum. So kann sich kein Kreis schließen.', kellner: 'Der Semaphor tisch lässt höchstens n − 1 Philosophen gleichzeitig nach Gabeln greifen. Dann bekommt immer mindestens einer beide.' })[w.art]!,
  ende: (z) => { const k = kreis(z); return k ? `Verklemmung! Jeder hält eine Gabel und wartet auf seinen Nachbarn. ${COFF}` : undefined; },
  bild: (z) => { const n = z.ps.length, r = 95 + n * 12; return `<h4>Tisch</h4>${betriebsmittel(z, (name) => { const i = +name.slice(1); if (name === 'tisch') return [0, 0, false]; const a = (2 * Math.PI * (i - (name[0] === 'G' ? 0.5 : 0))) / n - Math.PI / 2; return [Math.cos(a) * r, Math.sin(a) * r, true]; })}${z.sem.tisch ? `<p>Semaphor tisch: ${z.sem.tisch.wert}, es warten: ${z.sem.tisch.wer.join(', ') || 'niemand'}</p>` : ''}<p>Mahlzeiten: ${z.ps.map((p) => `${p.name} ${p.runden}`).join(', ')}</p>`; },
}, code);
