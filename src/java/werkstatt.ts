// Editor mit Java-Hervorhebung, echter Ausführung und Testfällen.
import { EditorState, StateEffect, StateField } from '@codemirror/state';
import { Decoration, type DecorationSet, drawSelection, EditorView, highlightActiveLine, keymap, lineNumbers } from '@codemirror/view';
import { bracketMatching, HighlightStyle, indentOnInput, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { java } from '@codemirror/lang-java';
import { tags as t } from '@lezer/highlight';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import type { Programm, Thema } from '../inhalt';
import { sichern, z } from '../speicher';
import { $, $$, h } from '../hilfen';
import { esc } from '../zeichnen';
import { kannJava, starte, vorbereiten } from './laufzeit';
import { ausnahme, deutsch } from './meldungen';
import { zeigeFrage } from '../ansichten/sitzung';
import { zip } from './zip';
import pruefer from '../../content/informatik/java/Pruefer.java?raw';
import { farbe } from '../../plugins/farbe.mjs';

const stil = HighlightStyle.define([
  { tag: [t.keyword, t.modifier, t.controlKeyword, t.definitionKeyword], class: 'j-w' }, { tag: [t.typeName, t.className], class: 'j-t' },
  { tag: [t.lineComment, t.blockComment], class: 'j-c' }, { tag: t.string, class: 'j-s' }, { tag: [t.number, t.bool, t.null], class: 'j-z' }, { tag: t.function(t.variableName), class: 'j-m' },
]);
const setzFehler = StateEffect.define<number[]>();
const fehlerFeld = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(d, tr) {
    d = d.map(tr.changes);
    for (const e of tr.effects) if (e.is(setzFehler)) d = Decoration.set([...new Set(e.value)].filter((n) => n >= 1 && n <= tr.state.doc.lines).sort((a, b) => a - b).map((n) => Decoration.line({ class: 'cm-fehler' }).range(tr.state.doc.line(n).from)));
    return d;
  },
  provide: (f) => EditorView.decorations.from(f),
});

export function werkstatt(box: HTMLElement, th: Thema, p: Programm): () => void {
  const sk = `${th.id}:${p.id}`, fk = `${th.id}:p:${p.id}`;
  const andere = Object.entries(p.weitere);
  box.innerHTML = `<h3>${p.titel}</h3><div>${p.text}</div>
    ${andere.length ? `<details class="kasten"><summary><b>Vorhandene Klassen ansehen</b></summary>${andere.map(([n, c]) => `<h4>${n}</h4><pre class="code"><code>${farbe(c)}</code></pre>`).join('')}</details>` : ''}
    <div class="ed"></div><div class="reihe"><button class="knopf los">Ausführen und testen</button><button class="knopf hell tipp">Tipp 1 von ${p.tipps.length}</button><button class="knopf hell loes-b">Musterlösung</button><button class="knopf hell neu">Zurücksetzen</button><button class="knopf hell zip">Dateien für den PC</button></div>
    <p class="status leise" aria-live="polite"></p><div class="aus" aria-live="polite"></div><div class="tipps"></div><div class="loesung" hidden><h4>Musterlösung</h4><pre class="code"><code>${farbe(p.loesung)}</code></pre></div>
    <details class="kasten"><summary><b>Testfälle ansehen</b></summary><pre class="code"><code>${farbe(p.test)}</code></pre></details>`;
  const geht = kannJava(), aus = $('.aus', box), status = $('.status', box);
  $('.zip', box).addEventListener('click', () => {
    const d = { ...p.weitere, 'Pruefer.java': pruefer, 'Test.java': p.test, [p.datei + '.java']: geht ? ed!.state.doc.toString() : p.vorlage, 'LIESMICH.txt': `Entpacken, im Ordner ein Terminal öffnen und eingeben:\n\njavac -encoding UTF-8 *.java\njava Test\n\nDein Code steht in ${p.datei}.java.\n` };
    const a = document.createElement('a'); a.href = URL.createObjectURL(zip(d)); a.download = p.id + '.zip'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000);
  });
  let n = 0;
  $('.tipp', box).addEventListener('click', (e) => { $('.tipps', box).append(h(`<div class="kasten k-tipp"><h4>Tipp ${n + 1}</h4><div>${p.tipps[n]}</div></div>`)); n++; const k = e.currentTarget as HTMLElement; if (n >= p.tipps.length) k.remove(); else k.textContent = `Tipp ${n + 1} von ${p.tipps.length}`; });
  $('.loes-b', box).addEventListener('click', () => { const l = $('.loesung', box); l.hidden = !l.hidden; });

  let ed: EditorView | null = null;
  if (!geht) {
    // Kein Vortäuschen: ohne WebAssembly GC gibt es hier keine Ausführung, sondern Code sortieren.
    const v = new Set(p.vorlage.split('\n').map((s) => s.trim()));
    const zeilen = p.loesung.split('\n').filter((s) => s.trim() && !v.has(s.trim()));
    $('.ed', box).innerHTML = `<div class="kasten k-fehler"><h4>Java läuft auf diesem Gerät nicht</h4><p>Dafür brauchst du iOS 18.2 oder neuer, am PC ein aktuelles Edge, Chrome oder Firefox. Bring hier stattdessen die fehlenden Zeilen in die richtige Reihenfolge, oder lade die Dateien samt Tests für den PC.</p></div><pre class="code"><code>${farbe(p.vorlage)}</code></pre><div class="sortiere"></div>`;
    $('.los', box).remove(); $('.neu', box).remove();
    if (zeilen.length > 1) zeigeFrage($('.sortiere', box), { t: 'sortieren', f: 'Code sortieren', schritte: zeilen.map((s) => `<code>${esc(s)}</code>`), e: 'Vergleiche mit der Musterlösung.' }, (ok) => { if (ok) { z.fertig[fk] = true; sichern(); } });
    return () => {};
  }
  ed = new EditorView({
    parent: $('.ed', box),
    state: EditorState.create({
      doc: z.code[sk] ?? p.vorlage,
      extensions: [lineNumbers(), history(), drawSelection(), indentOnInput(), indentUnit.of('  '), bracketMatching(), closeBrackets(), highlightActiveLine(), java(), syntaxHighlighting(stil), fehlerFeld,
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
        EditorView.contentAttributes.of({ 'aria-label': 'Java-Editor', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' }),
        EditorView.updateListener.of((u) => { if (u.docChanged) { z.code[sk] = u.state.doc.toString(); sichern(); } })],
    }),
  });
  vorbereiten().catch(() => {});
  $('.neu', box).addEventListener('click', () => { if (confirm('Deinen Code durch die Vorlage ersetzen?')) ed!.dispatch({ changes: { from: 0, to: ed!.state.doc.length, insert: p.vorlage } }); });
  const los = $<HTMLButtonElement>('.los', box);
  los.addEventListener('click', async () => {
    los.disabled = true; aus.innerHTML = ''; ed!.dispatch({ effects: setzFehler.of([]) });
    const r = await starte({ ...p.weitere, 'Pruefer.java': pruefer, 'Test.java': p.test, [p.datei + '.java']: ed!.state.doc.toString() }, 'Test', (s) => (status.textContent = s));
    los.disabled = false; status.textContent = '';
    if (r.status === 'uebersetzung') {
      const f = r.diag.filter((d) => d.schwere === 'error'), eig = f.filter((d) => d.datei?.endsWith(p.datei + '.java')), zeig = eig.length ? eig : f;
      ed!.dispatch({ effects: setzFehler.of(eig.map((d) => d.zeile)) });
      aus.innerHTML = `<div class="kasten k-falsch"><h4>Der Code lässt sich noch nicht übersetzen</h4><ul class="ergebnisse">${zeig.slice(0, 6).map((d) => `<li>${eig.length ? `<b>Zeile ${d.zeile}:</b> ` : `<b>Beim Testen (${esc(d.datei)}):</b> `}${esc(deutsch(d.text))}</li>`).join('')}</ul>${eig.length ? '' : '<p>Die Tests finden etwas nicht. Prüfe Namen und Parameter deiner Methoden.</p>'}</div>`;
      return;
    }
    if (r.status === 'zeit') { aus.innerHTML = `<div class="kasten k-falsch"><h4>Abgebrochen</h4><p>Das Programm läuft nach 10 Sekunden immer noch. Wahrscheinlich steckt es in einer Endlosschleife oder die Threads warten gegenseitig aufeinander.</p></div>`; return; }
    if (r.status === 'kaputt') { aus.innerHTML = `<div class="kasten k-falsch"><h4>Java konnte nicht starten</h4><p>Öffne die App einmal mit Internet, damit der Compiler geladen wird. (${esc(r.ausnahme ?? '')})</p></div>`; return; }
    const zl = r.aus.split('\n'), tests = zl.filter((s) => /^\[(OK|FEHLER)\]/.test(s)), rest = zl.filter((s) => s && !/^\[(OK|FEHLER|ENDE)\]/.test(s));
    const alle = r.status === 'ok' && tests.length > 0 && zl.some((s) => s.startsWith('[ENDE]')) && tests.every((s) => s.startsWith('[OK]'));
    aus.innerHTML = `${r.status === 'ausnahme' ? `<div class="kasten k-falsch"><h4>Beim Ausführen ist etwas schiefgegangen</h4><p>${esc(ausnahme(r.ausnahme!))}</p></div>` : ''}
      ${alle ? '<div class="kasten k-ok"><h4>Alle Tests bestanden</h4></div>' : ''}
      <ul class="ergebnisse">${tests.map((s) => { const ok = s.startsWith('[OK]'), [n, ...d] = s.replace(/^\[\w+\] /, '').split(' | '); return `<li class="${ok ? 'ok' : 'falsch'}">${ok ? '✓' : '✗'} ${esc(n)}${d.length ? `<small>${d.map((x) => esc(x.startsWith('Ausnahme: ') ? ausnahme(x.slice(10)) : x)).join('<br>')}</small>` : ''}</li>`; }).join('')}</ul>${rest.length ? `<h4>Ausgabe</h4><pre class="code"><code>${esc(rest.join('\n'))}</code></pre>` : ''}`;
    if (alle) { z.fertig[fk] = true; sichern(); }
  });
  return () => ed?.destroy();
}
void $$;
