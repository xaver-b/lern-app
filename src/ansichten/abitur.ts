import { abitur, faecher, type AbiAufgabe } from '../inhalt';
import { faecherLeiste } from './seiten';
import { aktFach, sichern, z } from '../speicher';
import { $, $$, beimVerlassen } from '../hilfen';
import { h } from '../hilfen';
// Dauer, Auswahlregeln und Notenraster stehen je Fach in content/faecher.yaml unter "pruefung".
export const notenpunkte = (be: number, raster: number[]) => { let n = 0; raster.forEach((g, i) => { if (be >= g) n = i; }); return n; };
const vonSatz = (f: string, s: number) => abitur.filter((a) => a.fach === f && a.satz === s).sort((a, b) => a.id.localeCompare(b.id));
const zeit = (ms: number) => { const m = Math.max(0, Math.ceil(ms / 60_000)); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} Std.`; };
const kurz = (a: AbiAufgabe) => (/^[IVX]+$/.test(a.bereich) ? 'Aufgabe ' : '') + a.bereich;
const summeBe = (a: AbiAufgabe) => a.teile.reduce((s, t) => s + t.be, 0);
const blatt = (a: AbiAufgabe, loes: boolean) => `<section class="abi" id="abi-${a.id}"><h2>${kurz(a)}: ${a.titel}</h2>${a.einleitung ? `<div>${a.einleitung}</div>` : ''}${a.teile.map((t, i) => `${t.vor ? `<div class="vor">${t.vor}</div>` : ''}<div class="teil"><b>${t.nr}</b><div>${t.text}</div><span class="be">${t.be} BE</span></div>${loes ? `<div class="loesung"><h4>Erwartungshorizont</h4>${t.loesung}<label class="be-ein">Erreicht: <input type="number" inputmode="numeric" min="0" max="${t.be}" data-k="${a.id}:${i}" value="${z.laufend?.be[`${a.id}:${i}`] ?? ''}"> von ${t.be} BE</label></div>` : ''}`).join('')}<p class="summe">${summeBe(a)} BE</p></section>`;

export function abiturSeite(root: HTMLElement) {
  const l = z.laufend, F = (l && faecher.find((f) => f.id === (l.fach ?? 'informatik'))) || aktFach(), P = F.pruefung;
  if (!l) {
    const bisher = z.abi.filter((e) => (e.fach ?? 'informatik') === F.id), saetze = [...new Set(abitur.filter((a) => a.fach === F.id).map((a) => a.satz))].sort();
    root.innerHTML = `${faecherLeiste('/abitur')}<header class="kopf"><h1>Abiturprüfung ${F.titel}</h1><p>${P.intro}</p></header>
      <ul class="punkte">${P.punkte.map((p) => `<li>${p}</li>`).join('')}<li>Danach bewertest du dich selbst mit dem Erwartungshorizont und bekommst deine Notenpunkte.</li></ul>
      <div class="reihe">${saetze.map((s) => `<button class="knopf" data-s="${s}">Prüfung ${s} starten</button>`).join('')}</div>
      <h2>Aufbau</h2><div class="tab"><table>${P.bereiche.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table></div>${P.fussnote ? `<p class="leise">${P.fussnote}</p>` : ''}
      ${bisher.length ? `<h2>Bisherige Ergebnisse</h2><ul class="liste">${bisher.slice(-6).reverse().map((e) => `<li>${e.datum} <b>${e.np} Punkte</b> ${e.punkte} von ${P.be} BE</li>`).join('')}</ul>` : ''}`;
    $$('[data-s]', root).forEach((b) => b.addEventListener('click', () => { z.laufend = { fach: F.id, ende: Date.now() + P.minuten * 60_000, rest: null, wahl: vonSatz(F.id, +b.dataset.s!).map((a) => a.id), be: {}, abgegeben: false }; sichern(); abiturSeite(root); window.scrollTo(0, 0); }));
    return;
  }
  const as = l.wahl.map((id) => abitur.find((a) => a.id === id && a.fach === F.id)!).filter(Boolean);
  const inG = (g: string) => as.filter((a) => (a.gruppe ?? P.gruppen[0].id) === g), frei = P.gruppen.filter((g) => inG(g.id).length > g.waehle);
  if (!l.abgegeben) {
    root.innerHTML = `<div class="abileiste"><b class="uhr"></b><span>${as.map((a) => `<a href="#abi-${a.id}">${a.bereich.replace(/^.* /, '')}</a>`).join('')}</span><button class="knopf hell pause">${l.rest === null ? 'Pause' : 'Weiter'}</button><button class="knopf ab">Abgeben</button></div>${l.rest === null ? P.gruppen.map((g) => `${P.gruppen.length > 1 ? `<h2 class="gruppe">${g.titel}</h2>` : ''}${g.hinweis ? `<p class="hinweis">${g.hinweis}</p>` : ''}${inG(g.id).map((a) => blatt(a, false)).join('')}`).join('') : '<p class="gross">Pausiert</p><p>Die Aufgaben sind verdeckt, bis du weitermachst.</p>'}`;
    const tick = () => { const r = l.rest ?? l.ende - Date.now(); $('.uhr', root).textContent = r > 0 ? `Noch ${zeit(r)}` : 'Die Zeit ist um'; };
    tick(); const iv = setInterval(tick, 5000); beimVerlassen(() => clearInterval(iv));
    $$('.abileiste a', root).forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.querySelector(a.getAttribute('href')!)?.scrollIntoView({ behavior: 'smooth' }); }));
    $('.pause', root).addEventListener('click', () => { if (l.rest === null) l.rest = l.ende - Date.now(); else { l.ende = Date.now() + l.rest; l.rest = null; } sichern(); clearInterval(iv); abiturSeite(root); });
    $('.ab', root).addEventListener('click', () => {
      const d = h(`<dialog class="dialog"><h2>${frei.length ? 'Was hast du bearbeitet?' : 'Wirklich abgeben?'}</h2>${frei.map((g) => `<p><b>${frei.length > 1 || P.gruppen.length > 1 ? g.titel + ': ' : ''}${g.waehle === 1 ? 'eine Aufgabe' : g.waehle + ' Aufgaben'}</b></p>${inG(g.id).map((a) => `<label><input type="checkbox" data-g="${g.id}" value="${a.id}"> ${kurz(a)}: ${a.titel}</label>`).join('')}`).join('')}<div class="reihe"><button class="knopf" ${frei.length ? 'disabled' : ''}>Abgeben</button><button class="knopf hell">Weiterschreiben</button></div></dialog>`) as HTMLDialogElement;
      document.body.append(d); d.showModal(); const [ok, nein] = $$<HTMLButtonElement>('button', d); const w = () => $$<HTMLInputElement>('input:checked', d).map((i) => i.value);
      d.addEventListener('change', () => (ok.disabled = !frei.every((g) => $$(`input[data-g="${g.id}"]:checked`, d).length === g.waehle))); d.addEventListener('close', () => d.remove()); nein.addEventListener('click', () => d.close());
      ok.addEventListener('click', () => { const w1 = w(); l.wahl = as.filter((a) => !frei.some((g) => g.id === (a.gruppe ?? P.gruppen[0].id)) || w1.includes(a.id)).map((a) => a.id); l.abgegeben = true; sichern(); d.close(); clearInterval(iv); abiturSeite(root); window.scrollTo(0, 0); });
    });
    return;
  }
  root.innerHTML = `<header class="kopf"><h1>Auswertung</h1><p>Vergleiche deine Lösung mit dem Erwartungshorizont und trag die BE ein. Andere richtige Wege zählen genauso.</p></header><p class="gross ergebnis"></p>${as.map((a) => blatt(a, true)).join('')}<p class="gross ergebnis"></p><div class="reihe"><button class="knopf">Ergebnis speichern</button><button class="knopf hell">Verwerfen</button></div>`;
  const summe = () => Object.values(l.be).reduce((s, v) => s + v, 0);
  const zeig = () => $$('.ergebnis', root).forEach((e) => (e.textContent = `${summe()} von ${P.be} BE, ${notenpunkte(summe(), P.raster)} Notenpunkte`));
  $$<HTMLInputElement>('.be-ein input', root).forEach((i) => i.addEventListener('input', () => { const v = Math.max(0, Math.min(+i.max, Math.round(+i.value || 0))); if (i.value !== '' && +i.value !== v) i.value = String(v); l.be[i.dataset.k!] = v; sichern(); zeig(); }));
  zeig(); const [s, v] = $$('.reihe:last-child button', root);
  s.addEventListener('click', () => { z.abi.push({ datum: new Date().toLocaleDateString('de-DE'), punkte: summe(), np: notenpunkte(summe(), P.raster), aufgaben: l.wahl, fach: F.id }); z.laufend = null; sichern(); abiturSeite(root); window.scrollTo(0, 0); });
  v.addEventListener('click', () => { if (confirm('Auswertung wirklich verwerfen?')) { z.laufend = null; sichern(); abiturSeite(root); } });
}
