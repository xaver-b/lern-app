// Start, Üben, Suche, Glossar, Einstellungen.
import { faecher, glossar, imHalbjahr, thema, themen, vonFach, abitur } from '../inhalt';
import { aktFach, einspielen, faellig, fortschritt, sichern, z, zuruecksetzen } from '../speicher';
import { $, $$, balken, speichereDatei, text } from '../hilfen';
import { esc } from '../zeichnen';

export const HINWEIS = 'Die Aufteilung auf Halbjahre ist ein Vorschlag. Der Lehrplan trennt nur nach Jahrgangsstufe 12 und 13, deine Lehrkraft kann die Themen anders legen.';

/** Fachwechsel. ziel: Seite, auf der man danach bleibt. */
export const faecherLeiste = (ziel: string) => faecher.length < 2 ? '' : `<nav class="faecher" aria-label="Fach">${faecher.map((f) => `<a href="#/fach/${f.id}${ziel}" ${f.id === aktFach().id ? 'aria-current="page"' : ''}>${f.titel}</a>`).join('')}</nav>`;

export function start(root: HTMLElement) {
  const f = aktFach(), n = faellig(vonFach(f.id)).length;
  root.innerHTML = `${faecherLeiste('')}<header class="kopf"><h1>${f.titel}</h1><p class="leise">${f.niveau}</p></header>
    ${n ? `<a class="hinweis" href="#/lernen/faellig/alle"><b>${n} ${n === 1 ? 'Frage ist' : 'Fragen sind'} wieder dran</b><span>Jetzt wiederholen</span></a>` : ''}
    ${f.halbjahre.map((hj) => { const ts = imHalbjahr(f.id, hj.id), p = fortschritt(ts); return `<section class="halbjahr h${hj.id.replace('/', '')}"><header><h2>${hj.id}</h2>${balken(p)}<span class="leise">${p} %</span></header>
      <div class="themen">${ts.map((t) => { const q = fortschritt([t]); return `<a class="thema" href="#/thema/${t.id}"><b>${t.titel}</b><span>${t.kurz}</span><span class="t-fuss">${balken(q)}<small>${q} %</small></span></a>`; }).join('')}</div></section>`; }).join('')}
    <p class="leise fussnote">${HINWEIS}</p>`;
}

export function ueben(root: HTMLElement) {
  const f = aktFach(), n = faellig(vonFach(f.id)).length;
  const reihe = (id: string, name: string) => `<li><b>${name}</b><span><a href="#/lernen/karten/${id}">Karten</a><a href="#/lernen/quiz/${id}">Quiz</a><a href="#/lernen/test/${id}">Kurztest</a></span></li>`;
  root.innerHTML = `${faecherLeiste('/ueben')}<header class="kopf"><h1>Üben</h1><p class="leise">Im Quiz siehst du nach jeder Frage die Erklärung. Im Kurztest gibt es die Auswertung erst am Schluss.</p></header>
    <a class="hinweis" href="#/lernen/faellig/alle"><b>${n ? `${n} ${n === 1 ? 'Frage ist' : 'Fragen sind'} wieder dran` : 'Gerade ist nichts fällig'}</b><span>Falsch Beantwortetes zuerst</span></a>
    <h2>Gemischt</h2><ul class="ueb">${reihe(f.id, `${f.titel}, alle Themen`)}</ul>
    ${f.halbjahre.map((hj) => `<h2>${hj.id}</h2><ul class="ueb">${reihe(f.id + '~' + hj.id.replace('/', '-'), 'Ganzes Halbjahr')}${imHalbjahr(f.id, hj.id).map((t) => reihe(t.id, t.titel)).join('')}</ul>`).join('')}
    ${z.tests.length ? `<h2>Letzte Kurztests</h2><ul class="liste">${z.tests.slice(-8).reverse().map((t) => `<li>${t.datum} <b>${esc(t.was)}</b> ${t.richtig} von ${t.von}</li>`).join('')}</ul>` : ''}`;
}

let index: { ziel: string; wo: string; titel: string; text: string }[] | null = null;
function baueIndex() {
  index = [];
  for (const t of themen) {
    const F = faecher.find((f) => f.id === t.fach)!.titel + ', ';
    for (const s of t.heft.split(/(?=<h2)/)) { const x = text(s).trim(); if (x) index.push({ ziel: `#/thema/${t.id}/theorie/heft`, wo: `${F}${t.titel}, Heft`, titel: text(s.match(/<h2[^>]*>(.*?)<\/h2>/)?.[1] ?? t.titel), text: x }); }
    t.karten.forEach((k) => index!.push({ ziel: `#/thema/${t.id}/theorie/karten`, wo: `${F}${t.titel}, Karte`, titel: text(k.f), text: text(k.a) }));
    t.aufgaben.forEach((a, i) => index!.push({ ziel: `#/thema/${t.id}/praxis/aufgaben/${i}`, wo: `${F}${t.titel}, Aufgabe`, titel: text(a.titel), text: text(a.text) }));
    t.programme.forEach((p) => index!.push({ ziel: `#/thema/${t.id}/praxis/programmieren/${p.id}`, wo: `${F}${t.titel}, Programmieren`, titel: text(p.titel), text: text(p.text) }));
    t.vis.forEach((v) => index!.push({ ziel: `#/thema/${t.id}/praxis/animation/${v.id}`, wo: `${F}${t.titel}, Animation`, titel: text(v.titel), text: '' }));
  }
  glossar.forEach((g) => index!.push({ ziel: '#/glossar', wo: 'Glossar', titel: g.wort, text: text(g.text) }));
  abitur.forEach((a) => index!.push({ ziel: `#/fach/${a.fach}/abitur`, wo: `${faecher.find((f) => f.id === a.fach)!.titel}, Abitur`, titel: text(a.titel), text: '' }));
}
let letzte = '';
export function suche(root: HTMLElement) {
  if (!index) baueIndex();
  root.innerHTML = `<header class="kopf"><h1>Suche</h1></header><input class="suchfeld" type="search" placeholder="z. B. Abschluss, Integral, Induktion" aria-label="Suchbegriff"><div class="treffer" aria-live="polite"></div>`;
  const i = $<HTMLInputElement>('input', root); i.value = letzte;
  const los = () => {
    letzte = i.value; const w = i.value.toLowerCase().split(/\s+/).filter(Boolean), box = $('.treffer', root);
    if (!w.length || w.join('').length < 2) { box.innerHTML = '<p class="leise">Gib mindestens zwei Zeichen ein.</p>'; return; }
    const r = index!.map((e) => { const t = e.titel.toLowerCase(), x = e.text.toLowerCase(); return { e, p: w.every((q) => t.includes(q) || x.includes(q)) ? w.reduce((s, q) => s + (t.includes(q) ? (t.startsWith(q) ? 6 : 4) : 1), 0) : 0 }; }).filter((q) => q.p).sort((a, b) => b.p - a.p);
    box.innerHTML = r.length ? `<p class="leise">${r.length} Treffer</p><ul>${r.slice(0, 40).map(({ e }) => { const p = Math.max(0, e.text.toLowerCase().indexOf(w[0]) - 40); return `<li><a href="${e.ziel}"><small>${e.wo}</small><b>${esc(e.titel)}</b><span>${p ? '… ' : ''}${esc(e.text.slice(p, p + 140))}</span></a></li>`; }).join('')}</ul>` : '<p>Nichts gefunden. Versuch ein kürzeres Wort.</p>';
  };
  i.addEventListener('input', los); los(); i.focus();
}
export function glossarSeite(root: HTMLElement) {
  const gl = glossar.filter((g) => g.fach === aktFach().id);
  root.innerHTML = `${faecherLeiste('/glossar')}<header class="kopf"><h1>Glossar</h1><p class="leise">${gl.length} Fachbegriffe</p></header><input class="suchfeld" type="search" placeholder="Begriff filtern" aria-label="Begriff filtern"><dl class="glossar">${gl.map((g) => `<div><dt>${esc(g.wort)}</dt><dd>${g.text} <a href="#/thema/${g.thema}">${thema(g.thema)!.titel}</a></dd></div>`).join('')}</dl>`;
  $('input', root).addEventListener('input', (e) => { const w = (e.target as HTMLInputElement).value.toLowerCase(); $$('.glossar>div', root).forEach((d) => (d.hidden = !d.textContent!.toLowerCase().includes(w))); });
}
export function einstellungen(root: HTMLElement, farbe: () => void) {
  root.innerHTML = `<header class="kopf"><h1>Einstellungen</h1></header>
    <h2>Darstellung</h2><div class="wahlreihe" role="radiogroup">${(['auto', 'hell', 'dunkel'] as const).map((f) => `<button role="radio" aria-checked="${z.hell === f}" data-f="${f}">${{ auto: 'Wie das Gerät', hell: 'Hell', dunkel: 'Dunkel' }[f]}</button>`).join('')}</div>
    <h2>Fortschritt sichern</h2><p>Dein Fortschritt liegt nur auf diesem Gerät. Sichere ihn als Datei, wenn du auf iPhone und PC weiterlernen willst. Beim Laden wird der Stand auf diesem Gerät ersetzt.</p>
    <div class="reihe"><button class="knopf" id="sich">Als Datei sichern</button><label class="knopf hell">Datei laden<input type="file" accept=".json,application/json" hidden></label></div><p id="meld" aria-live="polite"></p>
    <h2>Offline nutzen</h2><p>iPhone: in Safari auf Teilen tippen, dann „Zum Home-Bildschirm“. Windows: in Edge oder Chrome in der Adressleiste auf „App installieren“. Nach dem ersten vollständigen Laden läuft alles ohne Internet.</p>
    <h2>Fortschritt löschen</h2><button class="knopf hell" id="weg">Alles zurücksetzen</button>
    <h2>Über die App</h2><p>${HINWEIS}</p><p class="leise">Alle Aufgaben sind selbst geschrieben. Java übersetzt die App mit javac aus OpenJDK (GPLv2 mit Classpath Exception) und TeaVM (Apache 2.0), siehe <a href="java/LIZENZEN.txt">Lizenzen</a>.</p>`;
  $$('[data-f]', root).forEach((b) => b.addEventListener('click', () => { z.hell = b.dataset.f as any; sichern(); farbe(); einstellungen(root, farbe); }));
  $('#sich', root).addEventListener('click', () => { speichereDatei(`lern-app-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(z), 'application/json'); $('#meld', root).textContent = 'Datei erstellt.'; });
  $<HTMLInputElement>('input[type=file]', root).addEventListener('change', async (e) => { const d = (e.target as HTMLInputElement).files?.[0]; if (!d) return; try { einspielen(await d.text()); farbe(); $('#meld', root).textContent = 'Fortschritt geladen.'; } catch { $('#meld', root).textContent = 'Diese Datei passt nicht. Wähle eine Datei, die du hier gesichert hast.'; } });
  $('#weg', root).addEventListener('click', () => { if (confirm('Wirklich den ganzen Fortschritt löschen? Das lässt sich nicht rückgängig machen.')) { zuruecksetzen(); einstellungen(root, farbe); } });
}
