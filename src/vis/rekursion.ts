import { baumBild, diagramm, type BaumK, type Kante, type Knoten } from '../zeichnen';
import { natur, plan, zahl, type Schritt } from './spieler';

const R = 'heft/rekursion/Rekursion.java#', G = 'heft/rekursion/Graph.java#graph';

export const rekursion = plan('rekursion', {
  felder: [
    { id: 'm', name: 'Methode', art: 'wahl', wert: 'fakultaet', wahl: [['fakultaet', 'fakultaet(n), linear'], ['ggt', 'ggt(a, b), linear'], ['fib', 'fib(n), verzweigt']] },
    { id: 'n', name: 'n', art: 'zahl', wert: '4', wenn: (w) => w.m !== 'ggt' },
    { id: 'a', name: 'a', art: 'zahl', wert: '48', wenn: (w) => w.m === 'ggt' },
    { id: 'b', name: 'b', art: 'zahl', wert: '18', wenn: (w) => w.m === 'ggt' },
  ],
  lauf: (w) => {
    const s: Schritt[] = [], stapel: { t: string; k: BaumK }[] = []; let wurzel: BaumK | undefined;
    const c = R + w.m;
    const merke = (marke: string, text: string) => {
      const akt = stapel[stapel.length - 1]?.k; if (akt) akt.kl = 'aktiv';
      s.push({ z: `${c}@${marke}`, text, stapel: stapel.map((x) => x.t), bild: wurzel ? natur(baumBild(wurzel, 'Aufrufbaum')) : '' });
      if (akt) akt.kl = '';
    };
    const ruf = (name: string, f: () => [number, string, string]) => {
      const k: BaumK = { t: name }; const e = stapel[stapel.length - 1];
      if (e) (e.k.kinder ??= []).push(k); else wurzel = k;
      stapel.push({ t: name, k }); merke('auf', `<b>${name}</b> wird aufgerufen und kommt oben auf den Stapel.`);
      const [erg, marke, text] = f();
      stapel[stapel.length - 1].t = `${name} → ${erg}`; merke(marke, text);
      stapel.pop(); k.t = `${name}=${erg}`; k.kl = 'fertig'; return erg;
    };
    const fak = (n: number): number => ruf(`fakultaet(${n})`, () => {
      merke('if', `Ist n gleich 0? ${n === 0 ? 'Ja, das ist die Abbruchbedingung.' : `Nein, n ist ${n}.`}`);
      if (!n) return [1, 'ab', 'Ohne weiteren Aufruf wird 1 zurückgegeben.'];
      merke('rek', `Für ${n} · fakultaet(${n - 1}) fehlt noch ein Wert. Dieser Aufruf wartet.`);
      const r = fak(n - 1); stapel[stapel.length - 1].t = `fakultaet(${n})`;
      return [n * r, 'rek', `fakultaet(${n - 1}) hat ${r} geliefert. Zurückgegeben wird ${n} · ${r} = <b>${n * r}</b>.`];
    });
    const ggt = (a: number, b: number): number => ruf(`ggt(${a}, ${b})`, () => {
      merke('if', `Ist b gleich 0? ${b ? `Nein, b ist ${b}.` : 'Ja, das ist die Abbruchbedingung.'}`);
      if (!b) return [a, 'ab', `Das Ergebnis ist a, also <b>${a}</b>.`];
      merke('rek', `${a} geteilt durch ${b} lässt den Rest ${a % b}. Weiter geht es mit ggt(${b}, ${a % b}).`);
      const r = ggt(b, a % b);
      return [r, 'rek', `Das Ergebnis <b>${r}</b> wird unverändert weitergereicht.`];
    });
    const fib = (n: number): number => ruf(`fib(${n})`, () => {
      merke('if', `Ist n ≤ 1? ${n <= 1 ? 'Ja, das ist die Abbruchbedingung.' : `Nein, n ist ${n}.`}`);
      if (n <= 1) return [n, 'ab', `Zurückgegeben wird <b>${n}</b>.`];
      merke('rek', `Zuerst wird fib(${n - 1}) berechnet.`); const x = fib(n - 1);
      merke('rek', `fib(${n - 1}) = ${x}. Jetzt fehlt noch fib(${n - 2}).`); const y = fib(n - 2);
      return [x + y, 'rek', `Zurückgegeben wird ${x} + ${y} = <b>${x + y}</b>.`];
    });
    let r: number, ruft = 0;
    if (w.m === 'fakultaet') r = fak(zahl(w.n, 'n', 0, 10)); else if (w.m === 'fib') r = fib(zahl(w.n, 'n', 0, 7)); else r = ggt(zahl(w.a, 'a', 0, 9999), zahl(w.b, 'b', 0, 9999));
    const z = (k: BaumK) => { ruft++; k.kinder?.forEach(z); }; z(wurzel!);
    s.push({ z: c, text: `Fertig. Ergebnis <b>${r}</b>. Insgesamt gab es <b>${ruft}</b> Aufrufe, der Stapel ist wieder leer.`, stapel: [], bild: natur(baumBild(wurzel!, 'Aufrufbaum')) });
    return s;
  },
});

export const hanoi = plan('hanoi', {
  felder: [{ id: 'n', name: 'Scheiben', art: 'zahl', wert: '3' }],
  lauf: (w) => {
    const n = zahl(w.n, 'Scheiben', 1, 6), st: Record<string, number[]> = { A: [], B: [], C: [] }, s: Schritt[] = [], stapel: string[] = []; let zuege = 0;
    for (let i = n; i > 0; i--) st.A.push(i);
    const bild = (an = 0) => `<svg class="dia" viewBox="0 0 460 190" style="max-width:460px" role="img" aria-label="Türme von Hanoi">${['A', 'B', 'C'].map((t, i) => { const x = 80 + i * 150; return `<path class="d-kante" d="M${x} 30V160M${x - 68} 160h136"/><text x="${x}" y="182">${t}</text>${st[t].map((d, j) => `<g class="d-knoten ${d === an ? 'aktiv' : 'neu'}"><rect x="${x - 12 - d * 9}" y="${138 - j * 21}" width="${24 + d * 18}" height="20" rx="6"/><text x="${x}" y="${153 - j * 21}">${d}</text></g>`).join('')}`; }).join('')}</svg>`;
    const merke = (m: string, text: string, an = 0) => s.push({ z: `${R}hanoi@${m}`, text: `${text} <span class="leise">Züge: ${zuege}</span>`, stapel: [...stapel], bild: bild(an) });
    const h = (k: number, a: string, b: string, c: string) => {
      stapel.push(`hanoi(${k}, ${a}, ${b}, ${c})`); merke('auf', `Aufgabe: ${k === 0 ? 'keine Scheibe bewegen' : `${k} ${k === 1 ? 'Scheibe' : 'Scheiben'} von ${a} über ${b} nach ${c}`}.`);
      if (k > 0) {
        merke('r1', k === 1 ? 'Kleinere Scheiben gibt es nicht. Dieser Aufruf tut gleich nichts.' : `Zuerst ${k === 2 ? 'muss die kleinere Scheibe' : `müssen die ${k - 1} kleineren Scheiben`} von ${a} nach ${b}.`); h(k - 1, a, c, b);
        st[c].push(st[a].pop()!); zuege++; merke('zug', `Scheibe <b>${k}</b> wandert von ${a} nach ${c}.`, k);
        merke('r2', k === 1 ? 'Auch danach gibt es keine kleineren Scheiben.' : `Jetzt ${k === 2 ? 'die kleinere Scheibe' : `die ${k - 1} kleineren Scheiben`} von ${b} nach ${c}.`); h(k - 1, b, a, c);
      } else merke('if', 'n ist 0: Abbruchbedingung, es passiert nichts.');
      stapel.pop();
    };
    h(n, 'A', 'B', 'C');
    s.push({ z: R + 'hanoi', text: `Fertig nach <b>${zuege}</b> Zügen. Das sind 2<sup>${n}</sup> − 1.`, stapel: [], bild: bild() });
    return s;
  },
});

export const tiefensuche = plan('tiefensuche', {
  felder: [{ id: 'k', name: 'Kanten', wert: 'A-B, A-D, B-C, C-F, D-E, G-H', breit: 34 }, { id: 'v', name: 'Start', wert: 'A', breit: 4 }],
  hinweis: 'Nachbarn werden in alphabetischer Reihenfolge betrachtet.',
  lauf: (w) => {
    const ks = w.k.split(/[,;]+/).map((x) => x.trim()).filter(Boolean).map((x) => { const m = x.match(/^(\w{1,3})\s*-\s*(\w{1,3})$/); if (!m) throw new Error(`„${x}“ verstehe ich nicht. Schreibe Kanten so: A-B, B-C`); return [m[1], m[2]]; });
    const ns = [...new Set(ks.flat())].sort(); const v0 = w.v.trim();
    if (ns.length > 12) throw new Error('Höchstens 12 Knoten.'); if (!ns.includes(v0)) throw new Error(`Den Startknoten „${v0}“ gibt es in keiner Kante.`);
    const nach = (a: string) => ns.filter((b) => ks.some(([x, y]) => (x === a && y === b) || (x === b && y === a)));
    const s: Schritt[] = [], stapel: string[] = [], da: string[] = [], weg: string[] = [];
    const bild = (pr?: string) => {
      const kn: Knoten[] = ns.map((n, i) => { const a = (2 * Math.PI * i) / ns.length - Math.PI / 2, r = 60 + ns.length * 11; return { id: n, x: Math.cos(a) * r, y: Math.sin(a) * r, text: [n], form: 'kreis', kl: stapel[stapel.length - 1] === `tiefensuche(${n})` ? 'aktiv' : da.includes(n) ? 'fertig' : '' }; });
      const ka: Kante[] = ks.filter(([a, b]) => a !== b).map(([a, b]) => ({ von: a, nach: b, art: 'linie', kl: pr && stapel.length && [a, b].includes(pr) && stapel[stapel.length - 1] === `tiefensuche(${a === pr ? b : a})` ? 'rot' : weg.includes(a + b) || weg.includes(b + a) ? 'aktiv' : '' }));
      return diagramm(kn, ka, { titel: 'Graph' }) + `<p class="leise">Ausgabe: ${da.join(', ') || 'noch nichts'}</p>`;
    };
    const merke = (m: string, text: string, pr?: string) => s.push({ z: `${G}@${m}`, text, stapel: [...stapel], bild: bild(pr) });
    const t = (v: string) => {
      stapel.push(`tiefensuche(${v})`); merke('auf', `tiefensuche(${v}) beginnt.`);
      da.push(v); merke('mark', `<b>${v}</b> wird als besucht markiert und ausgegeben.`);
      for (const n of nach(v)) {
        const neu = !da.includes(n); merke('if', `Nachbar ${n} von ${v}: ${neu ? 'noch nicht besucht.' : 'schon besucht, wird übersprungen.'}`, n);
        if (neu) { weg.push(v + n); merke('rek', `Die Suche geht bei <b>${n}</b> weiter, ${v} wartet.`); t(n); }
      }
      merke('ende', `Alle Nachbarn von ${v} sind geprüft. ${stapel.length > 1 ? 'Es geht zurück zum vorherigen Knoten.' : ''}`); stapel.pop();
    };
    t(v0);
    const rest = ns.filter((n) => !da.includes(n));
    s.push({ z: G, stapel: [], bild: bild(), text: `Fertig. Reihenfolge: <b>${da.join(', ')}</b>. ${rest.length ? `Nicht erreichbar: ${rest.join(', ')}. Der Graph ist nicht zusammenhängend.` : 'Alle Knoten sind erreichbar.'}` });
    return s;
  },
});
