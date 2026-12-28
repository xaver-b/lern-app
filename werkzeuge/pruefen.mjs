// Prüft alle Inhalte: Struktur, Lehrplanabdeckung und jeden Java-Code (kompilieren und ausführen).
// Aufruf: npm run pruefen [-- --ohne-java] [-- thema]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import * as yaml from 'js-yaml';
import { runnerImport } from 'vite';

const run = promisify(execFile);
const env = { ...process.env }; delete env.JAVA_TOOL_OPTIONS; delete env._JAVA_OPTIONS;
const arg = process.argv.slice(2), ohneJava = arg.includes('--ohne-java'), nur = arg.find((a) => !a.startsWith('--'));
const fehler = []; const F = (o, t) => fehler.push(`${o}: ${t}`);
const y = (p) => yaml.load(fs.readFileSync(p, 'utf8'));
const { faecher } = y('content/faecher.yaml');
const { module: inhalt } = await runnerImport('./plugins/inhalt.ts');

let daten;
try { daten = inhalt.ladeInhalt('content'); } catch (e) { console.log('FEHLER beim Einlesen: ' + e.message); process.exit(1); }

// Kein rohes Markdown darf im fertigen Text stehen bleiben (Code ausgenommen).
(function roh(x, wo) {
  if (typeof x === 'string') { if (x.includes('/**')) return; const m = x.replace(/<(pre|code|annotation|svg)[\s\S]*?<\/\1>/g, '').match(/.{0,40}(\*\*|:::|```).{0,40}/); if (m && /</.test(x)) F(wo, `rohes Markdown: ${m[0]}`); }
  else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) roh(v, v?.id ?? (/^\d+$/.test(k) ? wo : `${wo}/${k}`));
})(daten, 'Inhalt');

for (const f of faecher) {
  const dir = `content/${f.id}`, lpDatei = `${dir}/lehrplan.json`;
  const lp = fs.existsSync(lpDatei) ? JSON.parse(fs.readFileSync(lpDatei, 'utf8')) : [];
  const imFach = new Set();
  const alle = new Set(lp.flatMap((l) => l.punkte.map((p) => p.id)));
  for (const id of f.halbjahre.flatMap((h) => h.themen ?? [])) {
    if (nur && nur !== id) continue;
    const o = `${f.id}/${id}`, d = y(`${dir}/${id}.yaml`), md = fs.readFileSync(`${dir}/${id}.md`, 'utf8');
    if (d.karten.length < 10) F(o, `nur ${d.karten.length} Karten`);
    if (d.quiz.length < 10) F(o, `nur ${d.quiz.length} Quizfragen`);
    if (d.aufgaben.length < 6) F(o, `nur ${d.aufgaben.length} Aufgaben`);
    for (const n of ['leicht', 'mittel', 'abitur']) if (!d.aufgaben.some((a) => a.n === n)) F(o, `keine Aufgabe "${n}"`);
    if (!/::: fehler/.test(md)) F(o, 'Kasten „Typische Fehler“ fehlt');
    d.karten.forEach((k, i) => { if (!Array.isArray(k) || k.length < 2 || k.length > 3 || (k[2] && !Array.isArray(k[2])) || k.some((x, j) => j < 2 && typeof x !== 'string')) F(o, `Karte ${i + 1} kaputt: ${JSON.stringify(k)}`); });
    d.quiz.forEach((q, i) => {
      const w = `Quiz ${i + 1}`;
      if (!q.f || !q.e) F(o, `${w}: f oder e fehlt`);
      const gut = (r, n) => Number.isInteger(r) && r >= 0 && r < n;
      if (q.t === 'mc') { if (!(Array.isArray(q.r) ? q.r : [q.r]).every((r) => gut(r, q.o.length))) F(o, `${w}: r`); if (q.o.some((x) => typeof x !== 'string')) F(o, `${w}: Option ist kein Text`); if (new Set(q.o).size !== q.o.length) F(o, `${w}: doppelte Option`); }
      else if (q.t === 'luecke') q.luecken.forEach((l, j) => { if (l.o.length < 2 || l.o.some((x) => /[$]|\*\*/.test(x)) || /~~/.test(q.text) || !q.text.replace(/\$\S(?:[^$]*?\S)?\$/g, '').includes(`{${j}}`)) F(o, `${w}: Lücke ${j} mit Formel oder Resten, Auswahlfelder zeigen nur Text`); if (!gut(l.r, l.o.length) || !q.text.includes(`{${j}}`)) F(o, `${w}: Lücke ${j}`); });
      else if (q.t === 'sortieren') { if (q.schritte.length < 3) F(o, `${w}: zu wenig Schritte`); }
      else if (q.t === 'fehler') { if (!gut(q.r, q.schritte.length)) F(o, `${w}: r`); }
      else if (q.t === 'eingabe') { if (!Array.isArray(q.antwort) || q.antwort.some((x) => typeof x !== 'string')) F(o, `${w}: antwort`); }
      else F(o, `${w}: Typ ${q.t}`);
    });
    d.aufgaben.forEach((a, i) => { if (!a.titel || !a.text || !a.loesung || !(a.tipps?.length)) F(o, `Aufgabe ${i + 1} unvollständig`); if (alle.size && !a.lp?.length) F(o, `Aufgabe ${i + 1} ohne lp`); });
    (d.glossar ?? []).forEach((g, i) => { if (g.length !== 2 || g.some((x) => typeof x !== 'string')) F(o, `Glossar ${i + 1} kaputt: ${JSON.stringify(g)}`); });
    const benutzt = [...(md.match(/<!-- lp: ([^>]*?)-->/g) ?? []).flatMap((s) => s.match(/[\dD]+\.[\d.-]+\.[KI]\d+/g) ?? []), ...[...d.vis ?? [], ...d.aufgaben, ...d.programme ?? []].flatMap((x) => x.lp ?? [])];
    if (alle.size) for (const b of new Set(benutzt)) if (!alle.has(b)) F(o, `Lehrplanpunkt ${b} gibt es nicht`);
    benutzt.forEach((b) => imFach.add(b)); if (lp.length && !lp.some((l) => l.id === d.lernbereich)) F(o, `Lernbereich ${d.lernbereich} gibt es nicht`);
  }
  // Jeder Lehrplanpunkt muss irgendwo im Fach vorkommen (ein Lernbereich kann auf mehrere Themen verteilt sein).
  if (!nur) for (const l of lp) for (const p of l.punkte) if (!imFach.has(p.id)) F(f.id, `Lehrplanpunkt ${p.id} fehlt: ${p.text.slice(0, 70)}`);
}
for (const a of daten.abitur) {
  
  a.teile.forEach((t) => { if (!t.loesung) F('abitur/' + a.id, `${t.nr} ohne Lösung`); });
}
// Jeder Prüfungssatz muss mit der vorgeschriebenen Auswahl genau die BE des Fachs ergeben.
for (const f of faecher) for (const satz of new Set(daten.abitur.filter((a) => a.fach === f.id).map((a) => a.satz))) {
  let von = 0;
  for (const g of f.pruefung.gruppen) {
    const as = daten.abitur.filter((a) => a.fach === f.id && a.satz === satz && (a.gruppe ?? f.pruefung.gruppen[0].id) === g.id), b = new Set(as.map((a) => a.teile.reduce((x, t) => x + t.be, 0)));
    if (as.length < g.waehle) F(`abitur ${f.id} ${satz}`, `${g.titel}: nur ${as.length} Aufgaben`); else if (as.length > g.waehle && b.size !== 1) F(`abitur ${f.id} ${satz}`, `${g.titel}: unterschiedliche BE ${[...b]}`);
    von += as.slice(0, g.waehle).reduce((x, a) => x + a.teile.reduce((y, t) => y + t.be, 0), 0);
  }
  if (von !== f.pruefung.be) F(`abitur ${f.id} ${satz}`, `${von} BE statt ${f.pruefung.be}`);
}
{ const ids = daten.themen.map((t) => t.id), dop = ids.filter((x, i) => ids.indexOf(x) !== i); if (dop.length) F('faecher', 'Themen-Kennung doppelt: ' + dop); }
// Jedes Java-Verzeichnis kompilieren und starten
let java = 0, tests = 0;
if (!ohneJava) {
  const jobs = [];
  for (const f of faecher) {
    const j = path.resolve(`content/${f.id}/java`); if (!fs.existsSync(j)) continue;
    for (const art of ['heft', 'aufgaben']) for (const n of fs.existsSync(`${j}/${art}`) ? fs.readdirSync(`${j}/${art}`) : []) jobs.push({ j, art, n, d: `${j}/${art}/${n}` });
  }
  const starte = async (dateien, o) => {
    const aus = fs.mkdtempSync(path.join(os.tmpdir(), 'lern-'));
    try {
      await run('javac', ['-Xlint:all,-serial,-this-escape,-auxiliaryclass', '-encoding', 'UTF-8', '-d', aus, ...dateien], { env }).then((r) => { if (r.stderr.trim()) F(o, 'Warnung: ' + r.stderr.trim()); });
      const r = await run('java', ['-Xss2m', '-Dstdout.encoding=UTF-8', '-cp', aus, 'Test'], { timeout: 20000, env }).catch((e) => e);
      return (r.stdout ?? '') + (r.stderr ?? '') + (r.killed ? 'ZEIT ABGELAUFEN' : '');
    } catch (e) { return 'KOMPILIEREN: ' + (e.stderr ?? e.message); } finally { fs.rmSync(aus, { recursive: true }); }
  };
  const arbeite = async () => {
    for (let q; (q = jobs.shift());) {
      const o = `${q.art}/${q.n}`, ja = fs.readdirSync(q.d).filter((x) => x.endsWith('.java')).map((x) => `${q.d}/${x}`);
      const aus = await starte([...ja, `${q.j}/Pruefer.java`], o); java++;
      const e = aus.match(/\[ENDE\] (\d+) von (\d+)/);
      if (!e || e[1] !== e[2] || e[1] === '0') F(o, aus.split('\n').filter((l) => !l.startsWith('[OK]')).join('\n   ')); else tests += +e[1];
      if (q.art === 'aufgaben') {
        const v = fs.readdirSync(q.d).find((x) => x.endsWith('.vorlage'));
        if (!v) { F(o, 'keine Vorlage'); continue; }
        const t = fs.mkdtempSync(path.join(os.tmpdir(), 'vorl-')), ziel = v.replace('.vorlage', '.java');
        fs.copyFileSync(`${q.d}/${v}`, `${t}/${ziel}`);
        const a2 = await starte([...ja.filter((x) => !x.endsWith('/' + ziel)), `${t}/${ziel}`, `${q.j}/Pruefer.java`], o + ' (Vorlage)');
        fs.rmSync(t, { recursive: true });
        const e2 = a2.match(/\[ENDE\] (\d+) von (\d+)/);
        if (!e2) F(o, 'Vorlage läuft nicht: ' + a2.slice(0, 400)); else if (e2[1] === e2[2]) F(o, 'Vorlage besteht schon alle Tests');
      }
    }
  };
  await Promise.all(Array.from({ length: Math.max(2, os.cpus().length) }, arbeite));
}
// Assembler, Automaten usw. prüfen die Logikdateien der Animationen selbst
if (fs.existsSync('werkzeuge/logik.ts')) { const { module: l } = await runnerImport('./werkzeuge/logik.ts'); l.pruefe(F); }
{ const { module: a } = await runnerImport('./werkzeuge/animationen.ts'); console.log(a.pruefe(F) + ' Vergleiche für die Animationen'); }
console.log(`${daten.themen.length} Themen, ${daten.themen.reduce((s, t) => s + t.karten.length, 0)} Karten, ${daten.themen.reduce((s, t) => s + t.quiz.length, 0)} Fragen, ${daten.themen.reduce((s, t) => s + t.aufgaben.length, 0)} Aufgaben, ${daten.abitur.length} Abituraufgaben, ${java} Java-Ordner mit ${tests} bestandenen Tests`);
if (fehler.length) { console.log(`\n${fehler.length} Probleme:\n` + fehler.map((f) => ' - ' + f).join('\n')); process.exit(1); }
console.log('Alles in Ordnung.');
