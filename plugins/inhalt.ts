// Liest content/ (YAML, Markdown, Java-Dateien) und liefert es als Modul "virtual:inhalt".
import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';
import MarkdownIt from 'markdown-it';
import container from 'markdown-it-container';
import texmath from 'markdown-it-texmath';
import katex from 'katex';
import type { Plugin } from 'vite';
import { ausText, baumBild, parseBaum, sequenzAusText, syntaxbild } from '../src/zeichnen';
import { graph } from '../src/graph';
import { leseEbnf } from '../src/logik/ebnf';
import { leseTm } from '../src/logik/turing';
import { farbe } from './farbe.mjs';

const V = 'virtual:inhalt', R = '\0' + V;
const OFFEN: Record<string, string> = { definition: 'Definition', merke: 'Merke', fehler: 'Typische Fehler', abitur: 'Fürs Abitur' };
const ZU: Record<string, string> = { beispiel: 'Beispiel', vertiefung: 'Vertiefung' };

/** Holt einen Abschnitt aus einer echten Java-Datei: "Datei.java#name" zwischen "//# name" und "//# ende". */
export function javaStueck(dir: string, verweis: string): string {
  const [datei, stueck] = verweis.trim().split('#');
  const zeilen = fs.readFileSync(path.join(dir, 'java', datei), 'utf8').split('\n');
  let z = zeilen;
  if (stueck) {
    const a = zeilen.findIndex((l) => l.trim() === '//# ' + stueck);
    if (a < 0) throw new Error(`${verweis}: Abschnitt fehlt`);
    const b = zeilen.findIndex((l, i) => i > a && l.trim() === '//# ende');
    z = zeilen.slice(a + 1, b < 0 ? undefined : b);
  }
  z = z.filter((l) => !/^\s*\/\/#/.test(l));
  const ein = Math.min(...z.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length));
  return z.map((l) => l.slice(ein)).join('\n').trim();
}

export function machMd(dir: string) {
  const md: any = new MarkdownIt({ html: true, linkify: false });
  // Nebeneinander stehende Formeln (\\qquad) bekommen je eine eigene Zeile, damit sie auf das Handy passen
  const teile = (q: string) => q.replace(/^([ \t]*)\$\$([^\n$]+)\$\$[ \t]*$/gm, (alles, vor: string, f: string) => { const t = f.split('\\qquad').map((x) => x.trim()).filter(Boolean); const glatt = t.every((x) => (x.match(/[{(]/g) ?? []).length === (x.match(/[})]/g) ?? []).length); return t.length > 1 && glatt ? t.map((x) => `${vor}$$${x}$$`).join('\n\n') : alles; });
  const roh = md.render.bind(md); md.render = (q: string, e?: unknown) => roh(teile(q), e as object);
  md.use(texmath, { engine: katex, delimiters: 'dollars', katexOptions: { throwOnError: true, strict: 'ignore', output: 'html' } });
  const kasten = (n: string, l: string, zu: boolean) =>
    md.use(container, n, {
      render(t: any[], i: number) {
        const ti = t[i].info.trim().slice(n.length).trim();
        if (t[i].nesting === 1) return zu
          ? `<details class="kasten k-${n}"><summary><b>${l}</b> ${md.renderInline(ti)}</summary><div>`
          : `<section class="kasten k-${n}"><h4>${l}${ti ? ': ' + md.renderInline(ti) : ''}</h4>`;
        return zu ? '</div></details>' : '</section>';
      },
    });
  Object.entries(OFFEN).forEach(([n, l]) => kasten(n, l, false));
  Object.entries(ZU).forEach(([n, l]) => kasten(n, l, true));
  md.renderer.rules.table_open = () => '<div class="tab"><table>';
  md.renderer.rules.table_close = () => '</table></div>';
  md.renderer.rules.fence = (t: any, i: any) => {
    const art = t[i].info.trim(), c = t[i].content.replace(/\n$/, '').replace(/^@(\w+)$/gm, (_: string, n: string) => fs.readFileSync(path.join(dir, art, n + (art === 'python' ? '.py' : '.pl')), 'utf8').trim()); // @name: Datei aus content/<fach>/prolog
    if (art === 'java') return c.split('\n').map((v: string) => `<pre class="code"><code>${farbe(javaStueck(dir, v).replace(/[ \t]*\/\/@\w+/g, ''))}</code></pre>`).join('');
    if (art === 'bild') return `<figure class="bild">${ausText(c)}</figure>`;
    if (art === 'graph') return `<figure class="bild">${graph(c)}</figure>`;
    if (art === 'entscheidung') { // eingerückter Entscheidungsbaum, „ja:“ und „nein:“ vorn
      let h = '', tiefe = -1; for (const z of c.split('\n')) { const n = (z.length - z.trimStart().length) / 2, [, a, b] = /^(?:(ja|nein|klappt|klappt nicht): )?(.*)$/.exec(z.trim())!;
        if (n > tiefe) h += '<ul>'.repeat(n - tiefe); else h += '</li>' + '</ul></li>'.repeat(tiefe - n); tiefe = n; h += `<li>${a ? `<b>${a}</b> ` : ''}${md.renderInline(b)}`; }
      return `<div class="entscheidung">${h}${'</li></ul>'.repeat(tiefe + 1)}</div>`; }
    if (art === 'gedicht') { // „# Titel | Autor, Jahr“, dann Verse; Leerzeile trennt Strophen
      const [kopf, ...v] = c.split('\n'), [t1, a1] = kopf.replace(/^# /, '').split(' | '); let n = 0, h = '';
      for (const st of v.join('\n').trim().split(/\n\s*\n/)) h += `<p>${st.split('\n').map((z: string) => `<span class="vers"${++n % 5 ? '' : ` data-n="${n}"`}>${md.renderInline(z)}</span>`).join('')}</p>`;
      return `<blockquote class="gedicht"><b>${md.renderInline(t1)}</b>${h}<cite>${a1 ? md.renderInline(a1) : ''}</cite></blockquote>`; }
    if (art === 'quelle') return `<blockquote class="text-quelle">${md.render(c)}</blockquote>`;
    if (art === 'sequenz') return `<figure class="bild">${sequenzAusText(c)}</figure>`;
    if (art === 'baum') return `<figure class="bild">${baumBild(parseBaum(c.trim()))}</figure>`;
    if (art === 'syntax') return `<figure class="bild links">${[...leseEbnf(c)].map(([n, r]) => syntaxbild(n, r)).join('')}</figure>`;
    if (art === 'tm') { const tm = leseTm(c), e = md.utils.escapeHtml; return `<div class="tab tm"><table><thead><tr><th>Zustand</th><th>liest</th><th>schreibt</th><th>bewegt</th><th>neuer Zustand</th></tr></thead><tbody>${tm.regeln.map((r) => `<tr><td>${e(r.z)}</td><td>${e(r.l)}</td><td>${e(r.s)}</td><td>${r.b}</td><td>${e(r.nz)}</td></tr>`).join('')}</tbody></table></div><p class="leise">Startzustand ${e(tm.start)}, Endzustand ${e(tm.ende.join(', '))}</p>`; }
    if (['asm', 'prolog', 'python', 'text', 'pseudo', 'ebnf'].includes(art)) return `<pre class="code k-${art}"><code>${md.utils.escapeHtml(c)}</code></pre>`;
    throw new Error('Codeblock ohne bekannte Art: "' + art + '"');
  };
  return md;
}

const ROH = new Set(['id', 't', 'n', 'lp', 'be', 'r', 'antwort', 'java', 'vis', 'lernbereich', 'bereich', 'gruppe', 'zeilen', 'code']);
const tief = (md: any, v: any, k = ''): any => {
  if (typeof v === 'string') {
    if (ROH.has(k)) return v;
    const block = /\n/.test(v.trim()) || /^(\||- |\d\. |```)/.test(v);
    return block ? md.render(v) : md.renderInline(v);
  }
  if (Array.isArray(v)) return ROH.has(k) ? v : v.map((x) => tief(md, x, k));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([q, x]) => [q, tief(md, x, q)]));
  return v;
};

export function ladeInhalt(wurzel: string) {
  const y = (p: string): any => yaml.load(fs.readFileSync(p, 'utf8'));
  const { faecher } = y(path.join(wurzel, 'faecher.yaml'));
  const themen: any[] = [], abitur: any[] = []; let glossar: any[] = [];
  for (const f of faecher) {
    const dir = path.join(wurzel, f.id), md = machMd(dir);
    for (const h of f.halbjahre) for (const id of h.themen ?? []) {
      const p = path.join(dir, id);
      try {
        const d = y(p + '.yaml');
        const heft = md.render(fs.readFileSync(p + '.md', 'utf8').replace(/<!--[\s\S]*?-->/g, ''));
        const programme = (d.programme ?? []).map((q: any) => {
          const pd = path.join(dir, 'java', 'aufgaben', q.id);
          const lies = (n: string) => fs.readFileSync(path.join(pd, n), 'utf8').trimEnd();
          const extra = fs.readdirSync(pd).filter((n) => n.endsWith('.java') && !['Test.java'].includes(n));
          return { ...tief(md, q), id: q.id, datei: q.datei, vorlage: lies(q.datei + '.vorlage'), loesung: lies(q.datei + '.java'), test: lies('Test.java'),
            weitere: Object.fromEntries(extra.filter((n) => n !== q.datei + '.java').map((n) => [n, lies(n)])) };
        });
        for (const k of d.glossar ?? []) glossar.push({ fach: f.id, thema: id, wort: k[0], text: md.renderInline(k[1]) });
        const { glossar: _g, programme: _p, ...rest } = d;
        const karten = d.karten.map((k: any) => ({ f: k[0], a: k[1], lp: k[2] }));
        const visCode = Object.fromEntries((d.visCode ?? []).map((v: string) => [v, javaStueck(dir, v)]));
        themen.push({ ...tief(md, { ...rest, karten }), id, fach: f.id, halbjahr: h.id, heft, programme, visCode });
      } catch (e: any) { throw new Error(`${f.id}/${id}: ${e.message}`); }
    }
    const pa = path.join(dir, 'abitur');
    if (fs.existsSync(pa)) for (const n of fs.readdirSync(pa).filter((x) => x.endsWith('.yaml')).sort()) {
      try { abitur.push({ ...tief(md, y(path.join(pa, n))), fach: f.id }); } catch (e: any) { throw new Error(`abitur/${n}: ${e.message}`); }
    }
  }
  glossar.sort((a, b) => a.wort.localeCompare(b.wort, 'de'));
  return { faecher, themen, abitur, glossar };
}

export default function inhalt(): Plugin {
  const w = path.resolve('content');
  return {
    name: 'inhalt',
    resolveId: (id) => (id === V ? R : undefined),
    load(id) {
      if (id !== R) return;
      return 'export default ' + JSON.stringify(ladeInhalt(w));
    },
    configureServer(s) {
      s.watcher.add(w);
      s.watcher.on('change', (p) => { if (p.startsWith(w)) { const m = s.moduleGraph.getModuleById(R); if (m) s.moduleGraph.invalidateModule(m); s.ws.send({ type: 'full-reload' }); } });
    },
  };
}
