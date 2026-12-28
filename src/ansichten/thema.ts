import { faecher, thema, type Thema } from '../inhalt';
import { fortschritt, kartenIds, quizIds, sichern, z } from '../speicher';
import { $, $$, balken, beimVerlassen } from '../hilfen';

const TEILE = { theorie: [['heft', 'Heft'], ['karten', 'Karten'], ['quiz', 'Quiz']], praxis: [['animation', 'Animation'], ['aufgaben', 'Aufgaben'], ['programmieren', 'Programmieren']] } as const;
export function themaSeite(root: HTMLElement, id: string, teil: string, tab: string, extra?: string) {
  const t = thema(id); if (!t) { location.hash = '#/'; return; }
  if (z.fach !== t.fach) { z.fach = t.fach; sichern(); }
  const T = teil === 'praxis' ? 'praxis' : 'theorie';
  const tabs = TEILE[T].filter(([k]) => k !== 'programmieren' || t.programme.length).filter(([k]) => k !== 'animation' || t.vis.length);
  const akt = tabs.some(([k]) => k === tab) ? tab : tabs[0][0];
  const p = fortschritt([t]);
  root.innerHTML = `<article class="themenseite h${t.halbjahr.replace('/', '')}"><header class="kopf"><p class="leise">${faecher.find((f) => f.id === t.fach)!.titel} ${t.halbjahr}</p><h1>${t.titel}</h1><p>${t.kurz}</p><div class="t-fuss">${balken(p)}<small>${p} %</small></div></header>
    <nav class="teile" aria-label="Teil"><a href="#/thema/${id}/theorie" ${T === 'theorie' ? 'aria-current="page"' : ''}>Theorie</a><a href="#/thema/${id}/praxis" ${T === 'praxis' ? 'aria-current="page"' : ''}>Praxis</a></nav>
    <nav class="tabs" aria-label="Abschnitt">${tabs.map(([k, l]) => `<a href="#/thema/${id}/${T}/${k}" ${k === akt ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav><div class="inhalt"></div></article>`;
  const b = $('.inhalt', root);
  if (akt === 'heft') heft(b, t);
  else if (akt === 'karten' || akt === 'quiz') lernstart(b, t, akt);
  else if (akt === 'animation') animation(b, t, extra);
  else if (akt === 'aufgaben') aufgaben(b, t, extra);
  else programmieren(b, t, extra);
}
function heft(b: HTMLElement, t: Thema) {
  b.innerHTML = `<div class="heft">${t.heft}</div>`;
  const h2 = $$('.heft h2', b);
  if (h2.length > 2) {
    const nav = document.createElement('details'); nav.className = 'inhaltsv'; nav.innerHTML = `<summary>Inhalt</summary><ol>${h2.map((x, i) => `<li><button data-i="${i}">${x.textContent}</button></li>`).join('')}</ol>`;
    b.prepend(nav); $$('button', nav).forEach((k) => k.addEventListener('click', () => { nav.removeAttribute('open'); h2[+k.dataset.i!].scrollIntoView({ behavior: 'smooth' }); }));
  }
}
function lernstart(b: HTMLElement, t: Thema, art: 'karten' | 'quiz') {
  const ids = art === 'karten' ? kartenIds(t) : quizIds(t), sitzt = ids.filter((i) => (z.lern[i]?.s ?? 0) >= 3).length, da = ids.filter((i) => z.lern[i] && z.lern[i].f <= Date.now()).length;
  b.innerHTML = `<p class="gross">${ids.length} ${art === 'karten' ? 'Karteikarten' : 'Fragen'}</p><p>${sitzt} sitzen sicher, ${da} sind wieder dran.</p><p class="leise">Was du nicht weißt, kommt in derselben Runde noch einmal und danach nach 1, 3, 7, 16 und 35 Tagen.</p>
  <div class="reihe"><a class="knopf" href="#/lernen/${art}/${t.id}">${art === 'karten' ? 'Karten lernen' : 'Quiz starten'}</a>${art === 'quiz' ? `<a class="knopf hell" href="#/lernen/test/${t.id}">Kurztest mit 10 Fragen</a>` : ''}</div>`;
}
async function animation(b: HTMLElement, t: Thema, wahl?: string) {
  const v = t.vis.find((x) => x.id === wahl) ?? t.vis[0];
  b.innerHTML = `${t.vis.length > 1 ? `<nav class="vis-wahl" aria-label="Animation wählen">${t.vis.map((x) => `<a href="#/thema/${t.id}/praxis/animation/${x.id}" ${x === v ? 'aria-current="page"' : ''}>${x.titel}</a>`).join('')}</nav>` : ''}<div class="vis"></div>`;
  const { vis } = await import('../vis/verzeichnis');
  const box = $('.vis', b); if (!box.isConnected) return;
  vis[v.id](box, t.visCode);
}
const NIV = { leicht: 'leicht', mittel: 'mittel', abitur: 'Abiturniveau' } as Record<string, string>;
function aufgaben(b: HTMLElement, t: Thema, auf?: string) {
  b.innerHTML = t.aufgaben.map((a, i) => { const k = `${t.id}:a${i}`; return `<section class="aufgabe" id="a${i}"><header><span class="niv n-${a.n}">${NIV[a.n]}</span><h3>${a.titel}</h3><label><input type="checkbox" data-k="${k}" ${z.fertig[k] ? 'checked' : ''}> geschafft</label></header><div>${a.text}</div><div class="tipps"></div><div class="reihe"><button class="knopf hell tipp">Tipp 1 von ${a.tipps.length}</button><button class="knopf hell loesb">Lösung zeigen</button></div><div class="loesung" hidden><h4>Musterlösung</h4>${a.loesung}</div></section>`; }).join('');
  $$('.aufgabe', b).forEach((s, i) => {
    const a = t.aufgaben[i]; let n = 0;
    $('.tipp', s).addEventListener('click', (e) => { $('.tipps', s).insertAdjacentHTML('beforeend', `<div class="kasten k-tipp"><h4>Tipp ${n + 1}</h4><div>${a.tipps[n]}</div></div>`); n++; const k = e.currentTarget as HTMLElement; if (n >= a.tipps.length) k.remove(); else k.textContent = `Tipp ${n + 1} von ${a.tipps.length}`; });
    $('.loesb', s).addEventListener('click', (e) => { const l = $('.loesung', s); l.hidden = !l.hidden; (e.currentTarget as HTMLElement).textContent = l.hidden ? 'Lösung zeigen' : 'Lösung verbergen'; });
    $('input', s).addEventListener('change', (e) => { const x = e.target as HTMLInputElement; z.fertig[x.dataset.k!] = x.checked; sichern(); });
  });
  if (auf) setTimeout(() => document.getElementById('a' + auf)?.scrollIntoView(), 30);
}
async function programmieren(b: HTMLElement, t: Thema, wahl?: string) {
  const p = t.programme.find((x) => x.id === wahl) ?? t.programme[0];
  b.innerHTML = `<nav class="vis-wahl" aria-label="Programmieraufgabe wählen">${t.programme.map((x) => `<a href="#/thema/${t.id}/praxis/programmieren/${x.id}" ${x === p ? 'aria-current="page"' : ''}>${z.fertig[`${t.id}:p:${x.id}`] ? '✓ ' : ''}${x.titel}</a>`).join('')}</nav><section class="prog"></section>`;
  const { werkstatt } = await import('../java/werkstatt');
  const box = $('.prog', b); if (box.isConnected) beimVerlassen(werkstatt(box, t, p));
}
