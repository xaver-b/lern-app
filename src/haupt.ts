import '@fontsource/atkinson-hyperlegible-next/400.css';
import '@fontsource/atkinson-hyperlegible-next/700.css';
import '@fontsource/jetbrains-mono/400.css';
import 'katex/dist/katex.min.css';
import './stil.css';
import { faecher } from './inhalt';
import { sichern, z } from './speicher';
import { $, $$, verlassen } from './hilfen';
import { einstellungen, glossarSeite, start, suche, ueben } from './ansichten/seiten';
import { themaSeite } from './ansichten/thema';
import { sitzung } from './ansichten/sitzung';
import { abiturSeite } from './ansichten/abitur';

const I = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const NAV = [['', 'Themen', 'M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z'], ['ueben', 'Üben', 'M4 7h12v12H4zM8 7V4h12v12h-4'], ['abitur', 'Abitur', 'M6 3h9l4 4v14H6zM9 11h7M9 15h7'], ['suche', 'Suche', 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0-13M15.5 15.5L21 21'], ['mehr', 'Mehr', 'M5 7h14M5 12h14M5 17h14']];
$('#app').innerHTML = `<nav class="haupt" aria-label="Hauptmenü">${NAV.map(([r, l, d]) => `<a href="#/${r}" data-r="${r}">${I(d)}<span>${l}</span></a>`).join('')}</nav><main id="ansicht" tabindex="-1"></main>`;
const dunkel = matchMedia('(prefers-color-scheme: dark)');
export function farbe() {
  const d = z.hell === 'dunkel' || (z.hell === 'auto' && dunkel.matches);
  document.documentElement.dataset.farbe = d ? 'dunkel' : 'hell';
  $<HTMLMetaElement>('meta[name=theme-color]').content = d ? '#18211f' : '#f4f6f3';
}
dunkel.addEventListener('change', farbe);
function weg() {
  verlassen();
  const [s = '', a = '', b = '', c = '', d] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (s === 'fach') { if (faecher.some((f) => f.id === a)) { z.fach = a; sichern(); } location.replace('#/' + b); return; }
  const v = $('#ansicht'); v.innerHTML = ''; v.className = 'a-' + (s || 'start');
  const reiter = s === 'thema' ? '' : s === 'lernen' ? 'ueben' : ['glossar', 'einstellungen'].includes(s) ? 'mehr' : s;
  $$('.haupt a').forEach((l) => (l.dataset.r === reiter ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current')));
  if (s === 'thema') themaSeite(v, a, b, c, d);
  else if (s === 'lernen') sitzung(v, a, b);
  else if (s === 'ueben') ueben(v);
  else if (s === 'abitur') abiturSeite(v);
  else if (s === 'suche') suche(v);
  else if (s === 'glossar') glossarSeite(v);
  else if (s === 'einstellungen') einstellungen(v, farbe);
  else if (s === 'mehr') v.innerHTML = `<header class="kopf"><h1>Mehr</h1></header><div class="themen"><a class="thema" href="#/glossar"><b>Glossar</b><span>Alle Fachbegriffe von A bis Z</span></a><a class="thema" href="#/einstellungen"><b>Einstellungen</b><span>Hell oder dunkel, Fortschritt sichern und laden, offline nutzen</span></a></div>`;
  else start(v);
  const leiste = v.querySelector<HTMLElement>('.faecher'), an = leiste?.querySelector<HTMLElement>('[aria-current]');
  if (leiste && an) leiste.scrollLeft = an.offsetLeft - leiste.offsetLeft - 20;
}
let letzter = '';
addEventListener('hashchange', () => { const p = location.hash.split('/').slice(0, 5).join('/'); weg(); if (p !== letzter && !/aufgaben\/\d/.test(location.hash)) scrollTo(0, 0); letzter = p; });
farbe(); weg();
