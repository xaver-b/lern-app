// Listen, Stapel, Bäume
import { baumBild, diagramm, sequenz, type BaumK, type Kante, type Knoten, type Nachricht } from '../zeichnen';
import { liste as teile, natur, plan, zahl, zahlen, tabelle, type Schritt } from './spieler';

/** Sammelt Schritte und baut Aufrufstapel und Sequenzdiagramm mit auf. */
class Ablauf {
  s: Schritt[] = []; stapel: string[] = []; ns: Nachricht[] = []; wer: number[] = []; obj: string[] = [];
  constructor(public bild: () => string) {}
  z(z: string, text: string) {
    const seq = this.ns.length ? `<div class="v-bild"><h4>Sequenzdiagramm</h4>${natur(sequenz(this.obj, this.ns.map((n, i) => ({ ...n, kl: i === this.ns.length - 1 ? 'aktiv' : '' }))))}</div>` : '';
    this.s.push({ z, text, stapel: [...this.stapel], extra: seq, bild: this.bild() });
  }
  objekt(n: string) { let i = this.obj.indexOf(n); if (i < 0) { this.obj.push(n); i = this.obj.length - 1; } return i; }
  auf(o: string, ruf: string) { const i = this.objekt(o), v = this.wer[this.wer.length - 1]; if (v !== undefined) this.ns.push({ von: v, nach: i, text: ruf }); this.wer.push(i); this.stapel.push(`${o.split(':')[0]}.${ruf}`); }
  zu(erg: string) { const i = this.wer.pop()!, v = this.wer[this.wer.length - 1]; this.stapel.pop(); if (v !== undefined) this.ns.push({ von: i, nach: v, text: erg, rueck: true }); }
}

type LK = { name: string; id: number };
export const listenVis = plan('liste', {
  felder: [
    { id: 'st', name: 'Entwicklungsstufe', art: 'wahl', wert: '1', wahl: [['1', '1: einfache Warteschlange'], ['2', '2: Struktur und Daten getrennt'], ['3', '3: Interface Datenelement'], ['4', '4: Kompositum mit Abschluss']] },
    { id: 'op', name: 'Methode', art: 'wahl', wert: 'hinten', wahl: [['hinten', 'hinten einfügen'], ['vorne', 'vorne einfügen (nur Stufe 4)'], ['sortiert', 'sortiert einfügen (nur Stufe 4)'], ['weg', 'vorne entfernen'], ['suchen', 'suchen'], ['laenge', 'Länge'], ['entfernen', 'bestimmtes Element entfernen (nur Stufe 4)']] },
    { id: 'l', name: 'Liste', wert: 'Ada, Cem, Eva', breit: 26 },
    { id: 'x', name: 'Name', wert: 'Fio', breit: 9, wenn: (w) => !['weg', 'laenge'].includes(w.op) },
  ],
  hinweis: 'Aufrufe an die Inhalte (zum Beispiel der Namensvergleich) sowie inhaltGeben() und naechsterGeben() sind im Sequenzdiagramm weggelassen.',
  lauf: (w) => {
    const st = +w.st, op = w.op, x = w.x.trim(); const D = `heft/liste${st}/`;
    if (st < 4 && ['vorne', 'sortiert', 'entfernen'].includes(op)) throw new Error('Diese Methode gibt es erst in Stufe 4. Stelle die Stufe um.');
    if (!['weg', 'laenge'].includes(op) && !/^[\wäöüßÄÖÜ]{1,10}$/.test(x)) throw new Error('Bitte einen Namen mit höchstens 10 Buchstaben eingeben.');
    let id = 0; const l: LK[] = teile(w.l, 7, 'Liste').map((name) => ({ name, id: ++id })); let akt: number | 'w' | 'a' | 0 = 0, neu = 0, rot = 0; const los: LK[] = [];
    if (op === 'sortiert' && l.some((k, i) => i && l[i - 1].name.localeCompare(k.name) > 0)) throw new Error('Für sortiertes Einfügen muss die Liste schon alphabetisch sortiert sein.');
    const kopf = st === 4 ? 'Liste' : 'Warteschlange', erstes = st === 1 ? 'erster' : 'anfang', art = st === 1 ? 'Patient' : 'Knoten';
    const bild = () => {
      const kn: Knoten[] = [{ id: 'w', x: 0, y: 0, text: [`:${kopf}`], kl: akt === 'w' ? 'aktiv' : '' }], ka: Kante[] = []; let vor = 'w';
      l.forEach((k, i) => {
        const X = 185 + i * 200, kl = akt === k.id ? 'aktiv' : neu === k.id ? 'neu' : rot === k.id ? 'rot' : '';
        kn.push({ id: 'k' + k.id, x: X, y: 0, text: st === 1 ? [`p${k.id}:Patient`, '---', `name="${k.name}"`] : [`k${k.id}:Knoten`], kl });
        if (st > 1) { kn.push({ id: 'd' + k.id, x: X, y: 92, text: [st >= 3 ? '«Datenelement»' : '', ':Patient', '---', `"${k.name}"`].filter(Boolean), kl: neu === k.id ? 'neu' : '' }); ka.push({ von: 'k' + k.id, nach: 'd' + k.id, text: 'inhalt' }); }
        ka.push({ von: vor, nach: 'k' + k.id, text: i ? 'naechster' : erstes }); vor = 'k' + k.id;
      });
      if (st === 4) { kn.push({ id: 'a', x: 185 + l.length * 200, y: 0, text: [':Abschluss'], kl: akt === 'a' ? 'aktiv' : '' }); ka.push({ von: vor, nach: 'a', text: l.length ? 'naechster' : erstes }); }
      else { kn.push({ id: 'n', x: 150 + l.length * 200, y: 0, text: ['null'], form: 'text' }); ka.push({ von: vor, nach: 'n', text: l.length ? 'naechster' : erstes }); }
      los.forEach((k, i) => kn.push({ id: 'los' + i, x: 60 + i * 150, y: st > 1 ? 185 : 100, text: [st === 1 ? 'p:Patient' : ':Patient', '---', `"${k.name}"`], kl: 'neu' }));
      return `<h4>Objektdiagramm</h4>${natur(diagramm(kn, ka, { titel: 'Objektdiagramm' }))}`;
    };
    const A = new Ablauf(bild), W = `${D}${kopf}.java#${kopf.toLowerCase()}`, K = `${D}${art}.java#${art.toLowerCase()}`, AB = `${D}Abschluss.java#abschluss`;
    const oname = (k: LK) => `${st === 1 ? 'p' : 'k'}${k.id}: ${art}`, wo = `${kopf.toLowerCase()}: ${kopf}`, abo = 'a: Abschluss';
    A.objekt('Aufrufer'); A.wer.push(0);
    const ausgang = (m: string, t: string, erg: string) => { A.z(m, t); A.zu(erg); akt = 0; };
    const start = (r: string) => { akt = 'w'; A.auf(wo, r); };
    const fertig = (t: string) => { akt = 0; A.z(W, t); };
    A.z(W, `Ausgangslage: ${l.length ? `${l.length} Elemente` : 'leere Liste'}.`);
    if (op === 'laenge') {
      start('laengeGeben()'); let r: number;
      if (st < 4) {
        A.z(W + '@l1', `Ist ${erstes} gleich null? ${l.length ? 'Nein.' : 'Ja.'}`);
        if (!l.length) { ausgang(W + '@l2', 'Die Länge ist 0.', '0'); r = 0; }
        else {
          A.z(W + '@l3', 'Die Frage geht an das erste Element weiter.');
          const g = (i: number): number => { akt = l[i].id; A.auf(oname(l[i]), 'restlaengeGeben()'); const e = i === l.length - 1; A.z(K + '@l1', `Gibt es einen Nachfolger? ${e ? 'Nein.' : 'Ja.'}`); if (e) { ausgang(K + '@l2', `${l[i].name} ist das letzte Element und liefert 1.`, '1'); return 1; } A.z(K + '@l3', 'Die Länge des Rests fehlt noch. Der Aufruf wartet.'); const q = 1 + g(i + 1); akt = l[i].id; ausgang(K + '@l3', `1 + ${q - 1} = ${q} wird zurückgegeben.`, String(q)); return q; };
          r = g(0); akt = 'w'; ausgang(W + '@l3', `Die Warteschlange gibt ${r} weiter.`, String(r));
        }
      } else {
        A.z(W + '@l1', 'Die Liste fragt ihr erstes Element.');
        const g = (i: number): number => { if (i === l.length) { akt = 'a'; A.auf(abo, 'restlaengeGeben()'); ausgang(AB + '@l1', 'Der Abschluss liefert 0. Damit endet die Rekursion, ganz ohne if.', '0'); return 0; } akt = l[i].id; A.auf(oname(l[i]), 'restlaengeGeben()'); A.z(K + '@l1', 'Die Länge des Rests fehlt noch. Der Aufruf wartet.'); const q = 1 + g(i + 1); akt = l[i].id; ausgang(K + '@l1', `1 + ${q - 1} = ${q} wird zurückgegeben.`, String(q)); return q; };
        r = g(0); akt = 'w'; ausgang(W + '@l1', `Die Liste gibt ${r} zurück.`, String(r));
      }
      fertig(`Ergebnis: <b>${r}</b>`);
    } else if (op === 'suchen') {
      start(`suchen("${x}")`); let r: string | null = null;
      if (st < 4) A.z(W + '@s1', `Ist ${erstes} gleich null? ${l.length ? 'Nein.' : 'Ja.'}`);
      if (st < 4 && !l.length) ausgang(W + '@s2', 'Leere Warteschlange: null.', 'null');
      else {
        A.z(W + (st < 4 ? '@s3' : '@s1'), 'Die Suche geht an das erste Element weiter.');
        const g = (i: number): string | null => {
          if (i === l.length) { akt = 'a'; A.auf(abo, `suchen("${x}")`); ausgang(AB + '@s1', 'Beim Abschluss angekommen: nicht gefunden, also null.', 'null'); return null; }
          const k = l[i], hit = k.name === x; akt = k.id; A.auf(oname(k), `suchen("${x}")`); A.z(K + '@s1', `Ist es ${k.name}? ${hit ? 'Ja.' : 'Nein.'}`);
          if (hit) { ausgang(K + '@s2', `${x} ist gefunden und wird zurückgegeben.`, `"${x}"`); return x; }
          if (st < 4) { const e = i === l.length - 1; A.z(K + '@s3', `Gibt es einen Nachfolger? ${e ? 'Nein.' : 'Ja.'}`); if (e) { ausgang(K + '@s4', 'Ende erreicht, also null.', 'null'); return null; } }
          const m = st < 4 ? '@s5' : '@s3'; A.z(K + m, 'Der Nachfolger soll weitersuchen.'); const q = g(i + 1); akt = k.id; ausgang(K + m, 'Das Ergebnis wird durchgereicht.', q ? `"${q}"` : 'null'); return q;
        };
        r = g(0); akt = 'w'; ausgang(W + (st < 4 ? '@s3' : '@s1'), 'Das Ergebnis geht an den Aufrufer.', r ? `"${r}"` : 'null');
      }
      fertig(r ? `<b>${r}</b> wurde gefunden.` : `<b>${x}</b> ist nicht enthalten, Ergebnis null.`);
    } else if (op === 'weg') {
      start(st === 4 ? 'vorneEntfernen()' : 'entfernen()'); const k = l[0];
      if (!l.length) {
        if (st === 1) { A.z(W + '@e1', 'alt wird null.'); A.z(W + '@e2', 'Die Warteschlange ist leer.'); ausgang(W + '@e4', 'Zurückgegeben wird null.', 'null'); }
        else if (st < 4) { A.z(W + '@e1', 'Ist anfang gleich null? Ja.'); ausgang(W + '@e2', 'Zurückgegeben wird null.', 'null'); }
        else { A.z(W + '@e1', 'Der Abschluss liefert als Inhalt null.'); A.z(W + '@e2', 'Der Nachfolger des Abschlusses ist er selbst, die Liste bleibt leer.'); ausgang(W + '@e3', 'Zurückgegeben wird null.', 'null'); }
        fertig('Aus einer leeren Liste kann nichts entfernt werden.');
      } else {
        const [m1, m2, m3] = st === 1 ? ['@e1', '@e3', '@e4'] : st < 4 ? ['@e3', '@e4', '@e5'] : ['@e1', '@e2', '@e3'];
        if (st === 2 || st === 3) A.z(W + '@e1', 'Ist anfang gleich null? Nein.');
        rot = k.id; A.z(W + m1, `${k.name} wird in alt gemerkt.`); if (st === 1) A.z(W + '@e2', 'Die Warteschlange ist nicht leer.');
        l.shift(); los.push(k); A.z(W + m2, `${erstes} zeigt jetzt auf den Nachfolger. ${st > 1 ? 'Den alten Knoten erreicht niemand mehr.' : 'Der entfernte Patient zeigt selbst noch auf seinen alten Nachfolger.'}`);
        ausgang(W + m3, `${k.name} wird zurückgegeben.`, `"${k.name}"`); fertig(`<b>${k.name}</b> wurde entfernt.`);
      }
    } else if (op === 'vorne') {
      start(`vorneEinfuegen("${x}")`); A.z(W + '@v1', 'Zuerst entsteht ein neuer Knoten. Sein Nachfolger ist der bisherige Anfang.');
      l.unshift({ name: x, id: ++id }); neu = id; ausgang(W + '@v1', 'Dann zeigt anfang auf den neuen Knoten.', ''); fertig(`<b>${x}</b> steht vorne. Der Aufwand hängt nicht von der Länge ab.`);
    } else if (op === 'hinten' && st < 4) {
      start(`einfuegen("${x}")`); A.z(W + '@w1', `Ist ${erstes} gleich null? ${l.length ? 'Nein.' : 'Ja, die Warteschlange ist leer.'}`);
      if (!l.length) { l.push({ name: x, id: ++id }); neu = id; ausgang(W + '@w2', `${x} wird das erste Element.`, ''); }
      else {
        A.z(W + '@w3', 'Der Auftrag geht an das erste Element.'); const n = l.length;
        const g = (i: number) => { akt = l[i].id; A.auf(oname(l[i]), `hintenEinfuegen("${x}")`); const e = i === n - 1; A.z(K + '@k1', `Hat ${l[i].name} einen Nachfolger? ${e ? 'Nein.' : 'Ja.'}`); if (e) { l.push({ name: x, id: ++id }); neu = id; ausgang(K + '@k2', `Hier ist das Ende. ${x} wird Nachfolger von ${l[i].name}.`, ''); return; } A.z(K + '@k3', 'Der Auftrag geht an den Nachfolger.'); g(i + 1); akt = l[i].id; ausgang(K + '@k3', 'Dieser Aufruf ist beendet.', ''); };
        g(0); akt = 'w'; ausgang(W + '@w3', 'Der Aufruf der Warteschlange ist beendet.', '');
      }
      fertig(`<b>${x}</b> steht hinten an.`);
    } else {
      const nm = op === 'hinten' ? 'hintenEinfuegen' : op === 'sortiert' ? 'sortiertEinfuegen' : 'entfernen', r = `${nm}("${x}")`, wm = op === 'hinten' ? '@w1' : op === 'sortiert' ? '@o1' : '@x1';
      start(r); A.z(W + wm, 'Die Liste beauftragt ihr erstes Element und merkt sich, was es zurückgibt.'); const n = l.length; let ok = true;
      const g = (i: number): string => {
        if (i === n) {
          akt = 'a'; A.auf(abo, r);
          if (op === 'entfernen') { ok = false; ausgang(AB + '@x1', 'Beim Abschluss angekommen: nicht vorhanden. Er gibt sich selbst zurück.', 'a'); return 'a'; }
          l.push({ name: x, id: ++id }); neu = id; ausgang(AB + (op === 'hinten' ? '@k1' : '@o1'), 'Der Abschluss erzeugt den neuen Knoten, stellt sich dahinter und gibt den Knoten zurück.', 'k' + id); return 'k' + id;
        }
        const k = l[i]; akt = k.id; A.auf(oname(k), r);
        if (op === 'hinten') { A.z(K + '@k1', `${k.name} reicht den Auftrag an den Nachfolger weiter.`); const e = g(i + 1); akt = k.id; A.z(K + '@k1', `Als naechster wird ${e} gespeichert.`); ausgang(K + '@k2', `${k.name} gibt sich selbst zurück.`, 'k' + k.id); return 'k' + k.id; }
        if (op === 'sortiert') {
          const kl = x.localeCompare(k.name) < 0; A.z(K + '@o1', `Kommt ${x} vor ${k.name}? ${kl ? 'Ja.' : 'Nein.'}`);
          if (kl) { l.splice(i, 0, { name: x, id: ++id }); neu = id; ausgang(K + '@o2', `Ein neuer Knoten mit ${x} kommt vor ${k.name} und wird zurückgegeben.`, 'k' + id); return 'k' + id; }
          A.z(K + '@o3', 'Der Nachfolger soll einfügen.'); const e = g(i + 1); akt = k.id; A.z(K + '@o3', `Als naechster wird ${e} gespeichert.`); ausgang(K + '@o4', `${k.name} gibt sich selbst zurück.`, 'k' + k.id); return 'k' + k.id;
        }
        const hit = k.name === x; A.z(K + '@x1', `Ist es ${k.name}? ${hit ? 'Ja.' : 'Nein.'}`);
        if (hit) { rot = k.id; const nf = i + 1 < l.length ? 'k' + l[i + 1].id : 'a'; A.z(K + '@x2', `${k.name} gibt statt sich selbst seinen Nachfolger ${nf} zurück.`); A.zu(nf); l.splice(i, 1); akt = 0; return nf; }
        A.z(K + '@x3', 'Der Nachfolger soll weitersuchen.'); const e = g(i + 1); akt = k.id; A.z(K + '@x3', `Als naechster wird ${e} gespeichert.`); ausgang(K + '@x4', `${k.name} gibt sich selbst zurück.`, 'k' + k.id); return 'k' + k.id;
      };
      const e = g(0); akt = 'w'; ausgang(W + wm, `anfang wird ${e}.`, '');
      fertig(op === 'entfernen' ? (ok ? `<b>${x}</b> ist aus der Liste verschwunden.` : `<b>${x}</b> war nicht enthalten, die Liste ist unverändert.`) : `<b>${x}</b> ist eingefügt.`);
    }
    return A.s;
  },
});

export const stapelVis = plan('stapel', {
  felder: [
    { id: 'a', name: 'Struktur', art: 'wahl', wert: 'beide', wahl: [['beide', 'beide im Vergleich'], ['stapel', 'Stapel (LIFO)'], ['schlange', 'Warteschlange (FIFO)']] },
    { id: 'l', name: 'Befehle: +Wert legt ab, - nimmt weg', wert: '+A +B +C - +D - -', breit: 30 },
  ],
  lauf: (w) => {
    const bs = w.l.trim().split(/[\s,]+/).filter(Boolean); if (bs.length > 30) throw new Error('Höchstens 30 Befehle.');
    const st: string[] = [], q: string[] = [], s: Schritt[] = [], aus: [string, string][] = [];
    const reihe = (l: string[], art: 's' | 'q', an: string) => {
      const n = Math.max(l.length, 1), H = art === 's' ? n * 34 + 40 : 80, W = art === 's' ? 150 : n * 58 + 130;
      const kasten = l.map((x, i) => { const [X, Y] = art === 's' ? [30, H - 14 - (i + 1) * 34] : [62 + i * 58, 24]; const o = art === 's' ? i === l.length - 1 : i === 0; return `<g class="d-knoten ${x === an ? 'neu' : o ? 'aktiv' : ''}"><rect x="${X}" y="${Y}" width="${art === 's' ? 90 : 52}" height="30" rx="4"/><text x="${X + (art === 's' ? 45 : 26)}" y="${Y + 20}">${x.replace(/[<>&"]/g, '')}</text></g>`; }).join('');
      return `<h4>${art === 's' ? 'Stapel, oben wird abgelegt und entnommen' : 'Warteschlange, vorne entnehmen, hinten anstellen'}</h4><svg class="dia" viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="${art === 's' ? 'Stapel' : 'Warteschlange'}">${art === 's' ? `<path class="d-kante" d="M24 14V${H - 10}H126V14"/>` : `<path class="d-kante" d="M56 18H${W - 62}M56 60H${W - 62}"/><text x="28" y="44">vorne</text><text x="${W - 30}" y="44">hinten</text>`}${kasten}</svg>`;
    };
    const bild = (an = '') => (w.a !== 'schlange' ? reihe(st, 's', an) : '') + (w.a !== 'stapel' ? reihe(q, 'q', an) : '');
    const merke = (text: string, an = '') => s.push({ text, bild: bild(an), extra: aus.length ? tabelle(['Entnahme', ...(w.a !== 'schlange' ? ['Stapel'] : []), ...(w.a !== 'stapel' ? ['Warteschlange'] : [])], aus.map(([a, b], i) => [i + 1, ...(w.a !== 'schlange' ? [a] : []), ...(w.a !== 'stapel' ? [b] : [])]), aus.length - 1) : '' });
    merke('Am Anfang ist alles leer.');
    for (const b of bs) {
      if (b === '-') { if (!st.length) { merke('Entnehmen aus einer leeren Struktur: Ergebnis null.'); continue; } const x = st.pop()!, y = q.shift()!; aus.push([x, y]); merke(w.a === 'stapel' ? `<b>${x}</b> liegt oben und wird entnommen.` : w.a === 'schlange' ? `<b>${y}</b> steht vorne und wird entnommen.` : `Der Stapel liefert das zuletzt abgelegte Element <b>${x}</b>, die Warteschlange das älteste, <b>${y}</b>.`); }
      else if (/^\+[\wäöüß]{1,5}$/i.test(b)) { st.push(b.slice(1)); q.push(b.slice(1)); if (st.length > 10) throw new Error('Höchstens 10 Elemente gleichzeitig.'); merke(`<b>${b.slice(1)}</b> wird ${w.a === 'schlange' ? 'hinten eingefügt' : w.a === 'stapel' ? 'oben abgelegt' : 'eingefügt'}.`, b.slice(1)); }
      else throw new Error(`„${b}“ verstehe ich nicht. Beispiel: +A +B -`);
    }
    return s;
  },
});

type BN = { w: number; li?: BN; re?: BN };
export const baumVis = plan('baum', {
  felder: [
    { id: 'op', name: 'Methode', art: 'wahl', wert: 'einfuegen', wahl: [['aufbau', 'Baum Schritt für Schritt aufbauen'], ['einfuegen', 'einfügen'], ['suchen', 'suchen'], ['pre', 'Preorder'], ['in', 'Inorder'], ['post', 'Postorder']] },
    { id: 'l', name: 'Werte in Einfügereihenfolge', wert: '8, 3, 10, 1, 6, 14', breit: 28 },
    { id: 'x', name: 'Wert', art: 'zahl', wert: '7', wenn: (w) => ['einfuegen', 'suchen'].includes(w.op) },
  ],
  lauf: (w) => {
    const l = zahlen(w.l, 15), op = w.op; let wurzel: BN | undefined; let akt: BN | string | undefined, neu: BN | undefined; const fert = new Set<BN>(), aus: number[] = [];
    const rein = (k: BN | undefined, x: number): BN => { if (!k) return { w: x }; if (x < k.w) k.li = rein(k.li, x); else if (x > k.w) k.re = rein(k.re, x); return k; };
    if (op !== 'aufbau') l.forEach((x) => (wurzel = rein(wurzel, x)));
    const B = 'heft/baum/Baum.java#baum', K = 'heft/baum/Knoten.java#verwalten', D = 'heft/baum/Knoten.java#durchlaufen', AB = 'heft/baum/Abschluss.java#abschluss';
    const bk = (k: BN | undefined, pfad: string): BaumK => (k ? { t: String(k.w), kl: akt === k ? 'aktiv' : neu === k ? 'neu' : fert.has(k) ? 'fertig' : '', kinder: [bk(k.li, pfad + 'l'), bk(k.re, pfad + 'r')] } : { t: '-', kl: akt === pfad ? 'aktiv' : '' });
    const bild = () => `<h4>Baum, ⊥ steht für einen Abschluss</h4>${natur(baumBild(bk(wurzel, 'w'), 'Binärbaum', true))}${aus.length ? `<p>Ausgabe: <b>${aus.join(', ')}</b></p>` : ''}`;
    const A = new Ablauf(bild), on = (k: BN) => `k${k.w}: Knoten`, w0 = 'baum: Baum';
    const zu = (z: string, t: string, e: string) => { A.z(z, t); A.zu(e); akt = undefined; };
    const einfuegen = (x: number) => {
      A.obj = []; A.ns = []; A.wer = []; A.stapel = []; neu = undefined; A.objekt('Aufrufer'); A.wer.push(0);
      const r = `einfuegen(${x})`; A.auf(w0, r); A.z(B + '@w1', `<b>${x}</b> soll in den Baum. Die Wurzel übernimmt.`);
      const g = (k: BN | undefined, p: string): BN => {
        if (!k) { akt = p; A.auf('a: Abschluss', r); neu = { w: x }; A.z(AB + '@e1', `Freier Platz gefunden. Der Abschluss erzeugt einen Knoten mit ${x} und zwei neuen Abschlüssen.`); A.zu('k' + x); akt = undefined; return neu; }
        akt = k; A.auf(on(k), r); A.z(K + '@e1', `Ist ${x} kleiner als ${k.w}? ${x < k.w ? 'Ja, nach links.' : 'Nein.'}`);
        if (x < k.w) { A.z(K + '@e2', 'Der linke Teilbaum fügt ein.'); k.li = g(k.li, p + 'l'); akt = k; A.z(K + '@e2', `links ist jetzt k${k.li.w}.`); }
        else { A.z(K + '@e3', `Ist ${x} größer als ${k.w}? ${x > k.w ? 'Ja, nach rechts.' : 'Nein, der Wert ist schon da und wird nicht noch einmal eingefügt.'}`); if (x > k.w) { A.z(K + '@e4', 'Der rechte Teilbaum fügt ein.'); k.re = g(k.re, p + 'r'); akt = k; A.z(K + '@e4', `rechts ist jetzt k${k.re.w}.`); } }
        zu(K + '@e5', `Knoten ${k.w} gibt sich selbst zurück.`, 'k' + k.w); return k;
      };
      wurzel = g(wurzel, 'w'); zu(B + '@w1', `wurzel ist k${wurzel.w}.`, '');
    };
    if (op === 'aufbau') { if (!l.length) throw new Error('Bitte mindestens einen Wert eingeben.'); l.forEach(einfuegen); A.z(B, 'Alle Werte sind eingefügt.'); return A.s; }
    if (op === 'einfuegen') { const x = zahl(w.x, 'Wert', 0, 999); einfuegen(x); A.z(B, neu ? `<b>${x}</b> ist eingefügt.` : `<b>${x}</b> war schon vorhanden.`); return A.s; }
    if (op === 'suchen') {
      const x = zahl(w.x, 'Wert', 0, 999), r = `suchen(${x})`; let n = 0; A.objekt('Aufrufer'); A.wer.push(0); A.auf(w0, r); A.z(B + '@s1', `Gesucht ist <b>${x}</b>. Die Suche beginnt an der Wurzel.`);
      const g = (k: BN | undefined, p: string): string => {
        if (!k) { akt = p; A.auf('a: Abschluss', r); zu(AB + '@s1', 'Beim Abschluss angekommen: nicht vorhanden, also null.', 'null'); return 'null'; }
        n++; akt = k; A.auf(on(k), r); A.z(K + '@s1', `Ist es ${k.w}? ${k.w === x ? 'Ja.' : 'Nein.'}`); if (k.w === x) { zu(K + '@s2', 'Gefunden.', String(x)); return String(x); }
        A.z(K + '@s3', `Ist ${k.w} größer als ${x}? ${k.w > x ? 'Ja, also nach links.' : 'Nein, also nach rechts.'}`); const m = k.w > x ? '@s4' : '@s5'; A.z(K + m, 'Nur dieser Teilbaum wird durchsucht.');
        const e = k.w > x ? g(k.li, p + 'l') : g(k.re, p + 'r'); akt = k; zu(K + m, 'Das Ergebnis wird durchgereicht.', e); return e;
      };
      const e = g(wurzel, 'w'); zu(B + '@s1', 'Das Ergebnis geht an den Aufrufer.', e);
      A.z(B, `${e === 'null' ? `<b>${x}</b> ist nicht im Baum.` : `<b>${x}</b> ist gefunden.`} Besuchte Knoten: ${n} von ${new Set(l).size}.`); return A.s;
    }
    const nm = { pre: 'preorderAusgeben()', in: 'inorderAusgeben()', post: 'postorderAusgeben()' }[op as 'pre'], folge = { pre: ['w', 'l', 'r'], in: ['l', 'w', 'r'], post: ['l', 'r', 'w'] }[op as 'pre'];
    const klein = new Set(l).size <= 3; if (klein) { A.objekt('Aufrufer'); A.wer.push(0); A.auf(w0, nm); }
    A.z(B + (op === 'in' ? '@i1' : ''), `Reihenfolge: ${{ pre: 'Wurzel, links, rechts', in: 'links, Wurzel, rechts', post: 'links, rechts, Wurzel' }[op as 'pre']}.${klein ? '' : ' Bei höchstens drei Werten siehst du auch das Sequenzdiagramm.'}`.trim());
    const g = (k: BN | undefined, p: string) => {
      const n = k ? on(k) : 'a: Abschluss'; akt = k ?? p; if (klein) A.auf(n, nm); else A.stapel.push(`${n.split(':')[0]}.${nm}`);
      if (!k) A.z(AB, 'Der Abschluss tut nichts und kehrt zurück.');
      else folge.forEach((t, i) => { akt = k; const m = `${D}@${op}${i + 1}`; if (t === 'w') { aus.push(k.w); fert.add(k); A.z(m, `<b>${k.w}</b> wird ausgegeben.`); } else { A.z(m, `Knoten ${k.w}: jetzt der ${t === 'l' ? 'linke' : 'rechte'} Teilbaum.`); g(t === 'l' ? k.li : k.re, p + t); } });
      if (klein) A.zu(''); else A.stapel.pop(); akt = undefined;
    };
    g(wurzel, 'w'); if (klein) A.zu(''); A.z(B, `Fertig: <b>${aus.join(', ')}</b>${op === 'in' ? '. Inorder liefert die Werte sortiert.' : ''}`);
    return A.s;
  },
});

type H = { n: number; t: string; k?: [H, H]; alt: number };
export function huffmanCodes(text: string) {
  const m = new Map<string, number>(); for (const c of text) m.set(c, (m.get(c) ?? 0) + 1);
  let nr = 0; const wald: H[] = [...m].sort((a, b) => a[0].localeCompare(b[0])).map(([t, n]) => ({ t, n, alt: nr++ })), stufen: { wald: H[]; neu?: H }[] = [{ wald: [...wald] }];
  while (wald.length > 1) { wald.sort((a, b) => a.n - b.n || a.alt - b.alt); const [a, b] = wald.splice(0, 2), neu: H = { n: a.n + b.n, t: a.t + b.t, k: [a, b], alt: nr++ }; wald.push(neu); stufen.push({ wald: [...wald], neu }); }
  const codes: Record<string, string> = {}; const g = (h: H, c: string) => { if (h.k) { g(h.k[0], c + '0'); g(h.k[1], c + '1'); } else codes[h.t] = c || '0'; }; g(wald[0], '');
  return { stufen, codes, zahl: m };
}
export const huffman = plan('huffman', {
  felder: [{ id: 't', name: 'Text', wert: 'ANANASSAFT', breit: 26 }],
  hinweis: 'Bei gleicher Häufigkeit gibt es mehrere richtige Bäume. Die Gesamtlänge ist immer gleich.',
  lauf: (w) => {
    const t = w.t; if (!t) throw new Error('Bitte einen Text eingeben.'); if (new Set(t).size > 10 || t.length > 200) throw new Error('Höchstens 10 verschiedene Zeichen und 200 Zeichen Text.');
    const { stufen, codes, zahl: m } = huffmanCodes(t), zn = (c: string) => (c === ' ' ? '␣' : c), s: Schritt[] = [];
    const bk = (h: H, neu?: H): BaumK => (h.k ? { t: String(h.n), kl: h === neu ? 'aktiv' : '', kinder: h.k.map((x, i) => ({ ...bk(x), kt: String(i) })) } : { t: `${zn(h.t)}:${h.n}`, kl: 'neu' });
    const bild = (st: (typeof stufen)[0]) => `<div style="display:flex;gap:18px;align-items:flex-start">${[...st.wald].sort((a, b) => a.n - b.n || a.alt - b.alt).map((h) => natur(baumBild(bk(h, st.neu), 'Teilbaum')).replace('style="', 'style="flex:none;')).join('')}</div>`;
    s.push({ text: `Häufigkeiten zählen: ${[...m].map(([c, n]) => `${zn(c)} ${n}-mal`).join(', ')}.`, bild: bild(stufen[0]) });
    stufen.slice(1).forEach((st) => s.push({ text: `Die zwei kleinsten Häufigkeiten <b>${st.neu!.k![0].n}</b> und <b>${st.neu!.k![1].n}</b> werden zu <b>${st.neu!.n}</b> zusammengefasst.`, bild: bild(st) }));
    const bits = [...t].reduce((a, c) => a + codes[c].length, 0), fest = Math.max(1, Math.ceil(Math.log2(m.size)));
    s.push({ bild: bild(stufen[stufen.length - 1]), text: `Der Weg von der Wurzel zum Blatt ist der Code. Zusammen <b>${bits} Bit</b>, mit fester Länge wären es ${fest * t.length} Bit, mit 8 Bit je Zeichen ${8 * t.length} Bit.`, extra: tabelle(['Zeichen', 'Häufigkeit', 'Code'], [...m].sort((a, b) => b[1] - a[1]).map(([c, n]) => [zn(c).replace(/[<&]/g, (q) => (q === '<' ? '&lt;' : '&amp;')), n, codes[c]])) + `<p style="overflow-wrap:anywhere"><code>${[...t].map((c) => codes[c]).join(' ')}</code></p>` });
    return s;
  },
});
