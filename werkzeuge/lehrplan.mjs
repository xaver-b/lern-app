// Schreibt LEHRPLAN.md: jeder Lehrplanpunkt mit Haken und den Stellen in der App, an denen er vorkommt.
import fs from 'node:fs';
import * as yaml from 'js-yaml';
const y = (p) => yaml.load(fs.readFileSync(p, 'utf8'));
const { faecher } = y('content/faecher.yaml');
let aus = `# Lehrplan-Abgleich

Diese Datei erzeugt \`npm run lehrplan\`. Ein Haken bedeutet: Der Punkt kommt an den genannten Stellen in der App vor.
Quelle: LehrplanPLUS Gymnasium Bayern, jeweils Jahrgangsstufe 12 und 13 im angegebenen Anforderungsniveau.
Der Lehrplan trennt nur nach Jahrgangsstufen. Die Aufteilung auf Halbjahre ist ein Vorschlag (\`content/faecher.yaml\`).
Informatik 12.7.K6 verlangt ein Teamprojekt. Die App bereitet es vor, durchführen kann man es nur im Unterricht.
`;
let offen = 0, alle = 0;
for (const f of faecher) {
  const p = `content/${f.id}/lehrplan.json`; if (!fs.existsSync(p)) continue;
  const lp = JSON.parse(fs.readFileSync(p, 'utf8')); aus += `\n# ${f.titel} (${f.niveau})\n`;
  const wo = new Map(), thema = new Map(), merke = (id, t) => wo.set(id, [...(wo.get(id) ?? []), t]);
  for (const h of f.halbjahre) for (const id of h.themen ?? []) {
    const d = y(`content/${f.id}/${id}.yaml`), md = fs.readFileSync(`content/${f.id}/${id}.md`, 'utf8');
    const vor = thema.get(d.lernbereich); thema.set(d.lernbereich, { h: vor && vor.h !== h.id ? `${vor.h} und ${h.id}` : h.id });
    let kopf = '';
    let marke = null;
    for (const z of md.split('\n')) {
      const m = z.match(/<!-- lp: (.*?)-->/), k = z.match(/^#{2,3} (.*)/);
      if (m) marke = m[1].trim().split(/\s+/);
      if (k) kopf = k[1];
      if (marke && !m && z.trim()) { marke.forEach((x) => merke(x, `${d.titel}: Heft „${kopf}“`)); marke = null; }
    }
    d.vis?.forEach((v) => v.lp?.forEach((x) => merke(x, `${d.titel}: Animation „${v.titel}“`)));
    d.aufgaben.forEach((a, i) => a.lp?.forEach((x) => merke(x, `${d.titel}: Aufgabe ${i + 1} „${a.titel}“`)));
    d.programme?.forEach((a) => a.lp?.forEach((x) => merke(x, `${d.titel}: Programmieren „${a.titel}“`)));
  }
  for (const l of lp) {
    const t = thema.get(l.id); aus += `\n## ${l.id} ${l.titel}${l.stunden ? ` (${l.stunden})` : ''}${t ? `, in der App ${t.h}` : ''}\n`;
    for (const [art, name] of [['K', 'Kompetenzerwartungen'], ['I', 'Inhalte zu den Kompetenzen']]) {
      const ps = l.punkte.filter((q) => q.id.split('.').at(-1).startsWith(art)); if (!ps.length) continue;
      aus += `\n### ${name}\n\n`;
      for (const q of ps) { const s = wo.get(q.id) ?? []; alle++; if (!s.length) offen++; aus += `- [${s.length ? 'x' : ' '}] **${q.id}** ${q.text}\n${s.map((x) => `  - ${x}\n`).join('')}`; }
    }
  }
}
fs.writeFileSync('LEHRPLAN.md', aus);
console.log(`LEHRPLAN.md: ${alle - offen} von ${alle} Punkten abgedeckt`);
