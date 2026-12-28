// Karteikarten, Quiz und Kurztests.
import { faecher, frageVon, imHalbjahr, thema, vonFach, type Frage, type Karte } from '../inhalt';
import { aktFach, faellig, kartenIds, merke, quizIds, sichern, z } from '../speicher';
import { $, $$, h, misch, text } from '../hilfen';

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/,/g, '.').replace(/^0+(?=\d)/, '');
/** Zeigt eine Frage. fertig(ok) wird aufgerufen, sobald geantwortet wurde. */
export function zeigeFrage(box: HTMLElement, q: Frage, fertig: (ok: boolean) => void, still = false) {
  box.innerHTML = `<div class="frage">${q.f}</div>${q.vorher ? `<div class="vorher">${q.vorher}</div>` : ''}<div class="antwort"></div><div class="rueck" aria-live="polite"></div>`;
  const a = $('.antwort', box); let zu = false;
  const ende = (ok: boolean) => {
    if (zu) return; zu = true;
    $$<HTMLButtonElement>('button,select,input', a).forEach((b) => (b.disabled = true));
    if (!still) $('.rueck', box).innerHTML = `<div class="kasten ${ok ? 'k-ok' : 'k-falsch'}"><h4>${ok ? 'Richtig' : 'Noch nicht richtig'}</h4><div>${q.e}</div></div>`;
    fertig(ok);
  };
  const zeig = !still;
  if (q.t === 'mc') {
    const richtig = ([] as number[]).concat(q.r!), mehr = Array.isArray(q.r);
    const reihe = misch(q.o!.map((_, i) => i));
    a.innerHTML = (mehr ? '<p class="leise">Mehrere Antworten können richtig sein.</p>' : '') + reihe.map((i) => `<button class="wahl" data-i="${i}" ${mehr ? 'aria-pressed="false"' : ''}><span>${q.o![i]}</span></button>`).join('') + (mehr ? '<button class="knopf pruef">Prüfen</button>' : '');
    const loese = (w: number[]) => {
      if (zeig) $$('.wahl', a).forEach((b) => { const i = +b.dataset.i!; if (richtig.includes(i)) b.classList.add('ok'); else if (w.includes(i)) b.classList.add('falsch'); });
      ende(w.length === richtig.length && w.every((i) => richtig.includes(i)));
    };
    $$('.wahl', a).forEach((b) => b.addEventListener('click', () => {
      if (mehr) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      else { b.classList.add('gewaehlt'); loese([+b.dataset.i!]); }
    }));
    if (mehr) $('.pruef', a).addEventListener('click', () => loese($$('.wahl[aria-pressed=true]', a).map((b) => +b.dataset.i!)));
  } else if (q.t === 'luecke') {
    a.innerHTML = `<div class="lueckentext">${q.text!.replace(/\{(\d+)\}/g, (_, i) => `<select data-i="${i}" aria-label="Lücke ${+i + 1}"><option value="">…</option>${misch(q.luecken![+i].o.map((_, j) => j)).map((j) => `<option value="${j}">${text(q.luecken![+i].o[j]).replace(/</g, '&lt;')}</option>`).join('')}</select>`)}</div><button class="knopf pruef">Prüfen</button>`;
    $('.pruef', a).addEventListener('click', () => {
      let ok = true;
      $$<HTMLSelectElement>('select', a).forEach((s) => { const l = q.luecken![+s.dataset.i!], g = s.value !== '' && +s.value === l.r; ok &&= g; if (zeig) { s.classList.add(g ? 'ok' : 'falsch'); if (!g) s.insertAdjacentHTML('afterend', ` <b class="loes">${l.o[l.r]}</b>`); } });
      ende(ok);
    });
  } else if (q.t === 'sortieren') {
    const n = q.schritte!.length; let r = misch([...Array(n).keys()]); if (r.every((v, i) => v === i)) r.reverse();
    const mal = () => {
      a.innerHTML = `<ol class="sort">${r.map((i, p) => `<li><div>${q.schritte![i]}</div><span><button data-p="${p}" data-d="-1" aria-label="nach oben" ${p ? '' : 'disabled'}>↑</button><button data-p="${p}" data-d="1" aria-label="nach unten" ${p < n - 1 ? '' : 'disabled'}>↓</button></span></li>`).join('')}</ol><button class="knopf pruef">Prüfen</button>`;
      $$('[data-d]', a).forEach((b) => b.addEventListener('click', () => { const p = +b.dataset.p!, d = +b.dataset.d!; [r[p], r[p + d]] = [r[p + d], r[p]]; mal(); $$(`[data-d="${d}"]`, a)[p + d]?.focus(); }));
      $('.pruef', a).addEventListener('click', () => {
        // Gleiche Zeilen (z. B. zwei schließende Klammern) sind austauschbar.
        const ok = r.every((v, i) => q.schritte![v] === q.schritte![i]);
        if (zeig) { $$('li', a).forEach((l, i) => l.classList.add(q.schritte![r[i]] === q.schritte![i] ? 'ok' : 'falsch')); if (!ok) a.insertAdjacentHTML('beforeend', `<p class="leise">Richtige Reihenfolge:</p><ol class="sort">${q.schritte!.map((s) => `<li><div>${s}</div></li>`).join('')}</ol>`); }
        ende(ok);
      });
    };
    mal();
  } else if (q.t === 'fehler') {
    a.innerHTML = `<p class="leise">Tippe auf die Zeile mit dem Fehler.</p><div class="fzeilen">${q.schritte!.map((s, i) => `<button class="wahl fz" data-i="${i}"><small>${i + 1}</small><span>${s}</span></button>`).join('')}</div>`;
    $$('.wahl', a).forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.i!; b.classList.add('gewaehlt'); if (zeig) { b.classList.add(i === q.r ? 'ok' : 'falsch'); $$('.wahl', a)[q.r as number].classList.add('ok'); } ende(i === q.r); }));
  } else {
    a.innerHTML = `<form class="eingabe"><input autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Deine Antwort"><button class="knopf">Prüfen</button></form>`;
    $('form', a).addEventListener('submit', (e) => { e.preventDefault(); const v = $<HTMLInputElement>('input', a).value; if (!v.trim()) return; ende(q.antwort!.some((x) => norm(String(x)) === norm(v))); });
  }
}

export function sitzung(root: HTMLElement, art: string, wo: string) {
  // wo: Themen-Kennung, "fach~13-1" für ein Halbjahr, "fach" oder "alle" für das ganze Fach
  const [fid, hz] = wo.split('~'), F = faecher.find((f) => f.id === fid) ?? aktFach(), hj = hz ? hz.replace('-', '/') : '', einzeln = thema(wo);
  const ts = einzeln ? [einzeln] : hj ? imHalbjahr(F.id, hj) : vonFach(F.id);
  const name = einzeln ? einzeln.titel : hj ? `${F.titel} ${hj}` : F.titel;
  const zurueck = einzeln ? `#/thema/${ts[0].id}/theorie/${art === 'karten' ? 'karten' : 'quiz'}` : '#/ueben';
  const test = art === 'test';
  let ids: string[];
  if (art === 'faellig') ids = faellig(ts).slice(0, 30);
  else if (art === 'karten') ids = misch(ts.flatMap(kartenIds)).sort((a, b) => (z.lern[a]?.s ?? 0) - (z.lern[b]?.s ?? 0)).slice(0, ts.length === 1 ? 99 : 20);
  else if (test) ids = misch(ts.flatMap(quizIds)).slice(0, einzeln ? 10 : 20);
  else ids = misch(ts.flatMap(quizIds)).sort((a, b) => (z.lern[a]?.s ?? 0) - (z.lern[b]?.s ?? 0)).slice(0, ts.length === 1 ? 99 : 20);
  const gesamt = ids.length; let richtig = 0, erst = 0; const gesehen = new Set<string>(), falsche: string[] = [];
  const kopf = { karten: 'Karteikarten', quiz: 'Quiz', test: 'Kurztest', faellig: 'Wiederholen' }[art] ?? 'Quiz';
  const naechste = () => {
    const id = ids.shift();
    if (!id) return schluss();
    const f = frageVon(id)!, neu = !gesehen.has(id); gesehen.add(id);
    root.innerHTML = `<div class="sitzung"><header><a href="${zurueck}" class="leise">Beenden</a><b>${kopf}: ${name}</b><span class="leise">${Math.min(gesehen.size, gesamt)} von ${gesamt}</span></header><div class="s-box"></div><footer></footer></div>`;
    const box = $('.s-box', root), fuss = $('footer', root);
    const werte = (ok: boolean) => {
      if (neu) { erst++; if (ok) richtig++; }
      merke(id, ok);
      if (!ok) { falsche.push(id); if (!test) ids.splice(Math.min(ids.length, 4), 0, id); }
    };
    if (id.split(':')[1][0] === 'k') {
      const k = f as Karte;
      box.innerHTML = `<div class="karte"><div class="k-vorn">${k.f}</div><div class="k-hinten" hidden>${k.a}</div></div>`;
      fuss.innerHTML = `<button class="knopf breit">Umdrehen</button>`;
      $('button', fuss).addEventListener('click', () => {
        $('.k-hinten', box).hidden = false;
        fuss.innerHTML = `<button class="knopf hell" data-ok="0">Nicht gewusst</button><button class="knopf" data-ok="1">Gewusst</button>`;
        $$('button', fuss).forEach((b) => b.addEventListener('click', () => { werte(b.dataset.ok === '1'); naechste(); }));
        $$('button', fuss)[1].focus();
      });
    } else zeigeFrage(box, f as Frage, (ok) => {
      werte(ok);
      if (test) return naechste();
      const b = h(`<button class="knopf breit">${ids.length ? 'Weiter' : 'Fertig'}</button>`); fuss.replaceChildren(b); b.addEventListener('click', naechste); b.focus();
    }, test);
    window.scrollTo(0, 0);
  };
  const schluss = () => {
    if (!gesamt) { root.innerHTML = `<div class="sitzung"><div class="leer"><h1>Gerade ist nichts fällig</h1><p>Falsch beantwortete Fragen und gelernte Karten tauchen hier wieder auf, sobald sie dran sind.</p><a class="knopf" href="#/ueben">Zurück</a></div></div>`; return; }
    if (test) { z.tests.push({ datum: new Date().toLocaleDateString('de-DE'), was: name, richtig, von: gesamt }); sichern(); }
    const p = Math.round((100 * richtig) / Math.max(1, erst));
    root.innerHTML = `<div class="sitzung"><h1>${test ? 'Kurztest ausgewertet' : 'Geschafft'}</h1><p class="gross">${richtig} von ${erst} ${test ? 'richtig' : 'beim ersten Versuch richtig'} (${p} %)</p>${falsche.length ? `<p>Diese Punkte kommen wieder dran:</p><div class="nochmal"></div>` : '<p>Alles richtig.</p>'}<div class="reihe"><a class="knopf" href="${zurueck}">Fertig</a><button class="knopf hell">Nochmal</button></div></div>`;
    const n = $('.nochmal', root);
    new Set(falsche).forEach((id) => { const f = frageVon(id) as any; n?.append(h(`<details class="kasten"><summary>${text(f.f).slice(0, 160)}</summary><div>${f.vorher ?? ''}${id.includes(':k') ? f.a : `${loesungstext(f)}<p>${f.e}</p>`}</div></details>`)); });
    $('button', root).addEventListener('click', () => sitzung(root, art, wo));
  };
  naechste();
}
function loesungstext(q: Frage): string {
  if (q.t === 'mc') return `<p><b>Richtig:</b> ${([] as number[]).concat(q.r!).map((i) => q.o![i]).join('; ')}</p>`;
  if (q.t === 'eingabe') return `<p><b>Richtig:</b> ${q.antwort![0]}</p>`;
  if (q.t === 'luecke') return `<p>${q.text!.replace(/\{(\d+)\}/g, (_, i) => `<b class="loes">${q.luecken![+i].o[q.luecken![+i].r]}</b>`)}</p>`;
  if (q.t === 'fehler') return `<p><b>Fehler in Zeile ${(q.r as number) + 1}:</b> ${q.schritte![q.r as number]}</p>`;
  return `<ol>${q.schritte!.map((s) => `<li>${s}</li>`).join('')}</ol>`;
}
