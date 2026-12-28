// Gemeinsamer Player: vor, zurück, abspielen, Tempo, eigene Werte. Jede Animation liefert nur eine Liste von Schritten.
import { farbe } from '../../plugins/farbe.mjs';
import { esc } from '../zeichnen';
import { $, $$, beimVerlassen } from '../hilfen';

export interface Schritt {
  bild: string;
  text: string;
  /** "datei#stueck@marke" in visCode, oder nur "datei#stueck" ohne markierte Zeile */
  z?: string;
  stapel?: string[];
  extra?: string;
  /** eigener Quelltext statt visCode */
  quelle?: { titel: string; text: string; zeile?: number };
}
export interface Feld { id: string; name: string; art?: 'text' | 'zahl' | 'wahl' | 'block'; wert: string; wahl?: [string, string][]; min?: number; max?: number; wenn?: (w: Werte) => boolean; breit?: number }
export type Werte = Record<string, string>;
export interface Opt { felder: Feld[]; lauf: (w: Werte) => Schritt[]; code?: Record<string, string>; hinweis?: string; vorlagen?: { feld: string; name: string; setzt: Record<string, Werte> } }

export const zahl = (s: string, name: string, min: number, max: number) => {
  const n = Number(s.replace(',', '.'));
  if (!s.trim() || !Number.isFinite(n) || !Number.isInteger(n)) throw new Error(`${name}: Bitte eine ganze Zahl eingeben.`);
  if (n < min || n > max) throw new Error(`${name}: Erlaubt sind Zahlen von ${min} bis ${max}.`);
  return n;
};
export const liste = (s: string, max: number, name = 'Werte') => {
  const l = s.split(/[,;\s]+/).filter(Boolean);
  if (l.length > max) throw new Error(`${name}: Höchstens ${max}, sonst wird das Bild zu groß.`);
  return l;
};
export const zahlen = (s: string, max: number, name = 'Werte', lo = 0, hi = 999) => liste(s, max, name).map((x) => zahl(x, name, lo, hi));
/** Natürliche Größe statt Einpassen, damit breite Bilder scrollen und lesbar bleiben. */
export const natur = (svg: string) => svg.replace(/style="max-width:(\d+)px[^"]*"/, 'style="width:$1px;max-width:none"');
export const tabelle = (kopf: string[], zeilen: (string | number)[][], an = -1) => `<div class="tab v-tab"><table><thead><tr>${kopf.map((k) => `<th>${k}</th>`).join('')}</tr></thead><tbody>${zeilen.map((z, i) => `<tr${i === an ? ' class="an"' : ''}>${z.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const sauber = (q: string) => q.replace(/[ \t]*\/\/@\w+/g, '');
export function codeHtml(q: string, an = -1) {
  return `<pre class="code v-code" tabindex="0"><code>${sauber(q).split('\n').map((l, i) => `<span class="zl${i === an ? ' an' : ''}">${farbe(l) || ' '}</span>`).join('')}</code></pre>`;
}
export const zeileVon = (q: string, marke?: string) => (marke ? q.split('\n').findIndex((l) => new RegExp(`//@${marke}\\s*$`).test(l)) : -1);
export function zeigeZeile(b: HTMLElement) {
  const p = $<HTMLElement>('.v-code', b), z = $<HTMLElement>('.an', b);
  if (p && z) p.scrollTop = z.offsetTop - p.offsetTop - p.clientHeight / 2 + 12;
}

/** Rollt breite Bilder waagrecht so, dass die aktive Stelle sichtbar ist. */
export function zeigeAktiv(b: HTMLElement) {
  if (b.scrollWidth <= b.clientWidth + 2) return;
  const a = [...b.querySelectorAll('.d-knoten.aktiv, .d-knoten.neu, .d-kante.aktiv, td.an')], z = a.find((x) => x.matches('.d-knoten.aktiv')) ?? a[a.length - 1]; if (!z) return;
  const r = z.getBoundingClientRect(), q = b.getBoundingClientRect(); if (r.left < q.left + 10 || r.right > q.right - 10) b.scrollLeft += r.left + r.width / 2 - q.left - q.width / 2;
}
export function feldHtml(f: Feld, w: Werte) {
  const zu = f.wenn && !f.wenn(w) ? ' hidden' : '', v = esc(w[f.id]);
  if (f.art === 'wahl') return `<label${zu} data-f="${f.id}">${f.name}<select name="${f.id}">${f.wahl!.map(([a, b]) => `<option value="${a}"${a === w[f.id] ? ' selected' : ''}>${b}</option>`).join('')}</select></label>`;
  if (f.art === 'block') return `<label${zu} data-f="${f.id}" style="flex:1 1 100%">${f.name}<textarea class="v-feld" name="${f.id}" spellcheck="false" autocapitalize="off" autocorrect="off">${v}</textarea></label>`;
  return `<label${zu} data-f="${f.id}">${f.name}<input name="${f.id}" value="${v}" size="${f.breit ?? (f.art === 'zahl' ? 5 : 22)}" ${f.art === 'zahl' ? 'inputmode="numeric"' : ''} autocomplete="off" autocapitalize="off" spellcheck="false"></label>`;
}

export function spieler(box: HTMLElement, o: Opt) {
  const w: Werte = Object.fromEntries(o.felder.map((f) => [f.id, f.wert]));
  let s: Schritt[] = [], i = 0, uhr = 0, tempo = 3, quelle = '';
  const block = o.felder.find((f) => f.art === 'block');
  box.innerHTML = `<div class="v-ein">${o.felder.filter((f) => f.art !== 'block').map((f) => feldHtml(f, w)).join('')}</div>${o.hinweis && !block ? `<p class="leise">${o.hinweis}</p>` : ''}<div class="v-text" aria-live="polite"></div>
    <div class="v-raster"><div class="v-links"><div class="v-bild"></div><div class="v-stapel" hidden><h4>Aufrufstapel (oben ist der aktuelle Aufruf)</h4><ol></ol></div></div><div class="v-rechts"></div></div><div class="v-extra"></div>${block ? `<div class="v-ein v-block">${feldHtml(block, w)}</div>${o.hinweis ? `<p class="leise">${o.hinweis}</p>` : ''}` : ''}
    <div class="v-steuer"><button data-a="anfang" aria-label="An den Anfang">⏮</button><button data-a="zurueck" aria-label="Schritt zurück">◀</button><button class="ab" data-a="ab">Abspielen</button><button data-a="vor" aria-label="Schritt vor">▶</button><button data-a="ende" aria-label="Ans Ende">⏭</button><span class="v-pos"></span><label>Tempo <input type="range" min="1" max="6" value="3" aria-label="Tempo"></label></div>`;
  const halt = () => { clearInterval(uhr); uhr = 0; $('.ab', box).textContent = 'Abspielen'; };
  const zeige = () => {
    const q = s[i]; if (!q) return;
    $('.v-text', box).innerHTML = q.text;
    const bild = $('.v-bild', box), sl = bild.scrollLeft; bild.innerHTML = q.bild; bild.scrollLeft = sl; $$('.tab', bild).concat(bild).forEach(zeigeAktiv);
    const st = $('.v-stapel', box); st.hidden = !s.some((x) => x.stapel);
    $('ol', st).innerHTML = (q.stapel ?? []).map((x) => `<li>${esc(x)}</li>`).join('');
    const ex = $('.v-extra', box), alt = ex.firstElementChild?.scrollLeft ?? 0; ex.innerHTML = q.extra ?? '';
    if (ex.firstElementChild) { ex.firstElementChild.scrollLeft = alt; zeigeAktiv(ex.firstElementChild as HTMLElement); }
    const re = $('.v-rechts', box), key = q.quelle ? 'q' + q.quelle.titel : (q.z?.split('@')[0] ?? quelle);
    $('.v-raster', box).classList.toggle('mitcode', s.some((x) => x.z || x.quelle));
    if (q.quelle) re.innerHTML = `<h4 class="v-datei">${q.quelle.titel}</h4>${codeHtml(q.quelle.text, q.quelle.zeile ?? -1)}`;
    else if (key && o.code?.[key] !== undefined) {
      const d = key.split('/').pop()!.split('#')[0];
      re.innerHTML = `<h4 class="v-datei">${d}</h4>${codeHtml(o.code[key], zeileVon(o.code[key], q.z?.split('@')[1]))}`; quelle = key;
    } else re.innerHTML = '';
    zeigeZeile(re);
    $('.v-pos', box).textContent = `${i + 1} / ${s.length}`;
    $<HTMLButtonElement>('[data-a=anfang]', box).disabled = $<HTMLButtonElement>('[data-a=zurueck]', box).disabled = i === 0;
    $<HTMLButtonElement>('[data-a=vor]', box).disabled = $<HTMLButtonElement>('[data-a=ende]', box).disabled = i === s.length - 1;
  };
  const neu = () => {
    halt(); i = 0; quelle = '';
    $$('[data-f]', box).forEach((l) => { const f = o.felder.find((x) => x.id === l.dataset.f)!; l.hidden = !!f.wenn && !f.wenn(w); });
    const steuer = $('.v-steuer', box), raster = $('.v-raster', box), ex = $('.v-extra', box);
    try { s = o.lauf(w); steuer.hidden = raster.hidden = ex.hidden = false; zeige(); }
    catch (e) { s = []; steuer.hidden = raster.hidden = ex.hidden = true; $('.v-text', box).innerHTML = `<b>Das geht so noch nicht.</b> ${esc((e as Error).message)}`; }
  };
  const spiele = () => { halt(); $('.ab', box).textContent = 'Pause'; uhr = window.setInterval(() => { if (i >= s.length - 1) return halt(); i++; zeige(); }, [2600, 1700, 1050, 600, 280, 90][tempo - 1]); };
  box.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement; if (!(t.name in w)) return; w[t.name] = t.value;
    if (o.vorlagen?.feld === t.name) { Object.assign(w, o.vorlagen.setzt[t.value]); $$<HTMLInputElement>('.v-ein [name]', box).forEach((x) => (x.value = w[x.name])); }
    neu();
  });
  $('.v-steuer', box).addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'ab') { if (uhr) return halt(); if (i >= s.length - 1) { i = 0; zeige(); } return spiele(); }
    halt();
    i = a === 'anfang' ? 0 : a === 'ende' ? s.length - 1 : Math.max(0, Math.min(s.length - 1, i + (a === 'vor' ? 1 : -1))); zeige();
  });
  $('.v-steuer input', box).addEventListener('input', (e) => { tempo = +(e.target as HTMLInputElement).value; if (uhr) spiele(); });
  const taste = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement).closest('input,select,textarea') || !s.length) return;
    if (e.key === 'ArrowRight' && i < s.length - 1) { halt(); i++; zeige(); } else if (e.key === 'ArrowLeft' && i > 0) { halt(); i--; zeige(); }
  };
  document.addEventListener('keydown', taste);
  beimVerlassen(() => { clearInterval(uhr); document.removeEventListener('keydown', taste); });
  neu();
}

export type Vis = (box: HTMLElement, code: Record<string, string>) => void;
/** Animation, die nur aus Feldern und Schritten besteht. So kann das Prüfwerkzeug sie ohne Browser durchrechnen. */
export const SCHRITTE: Record<string, Opt> = {};
export const plan = (id: string, o: Opt): Vis => { SCHRITTE[id] = o; return (box, code) => spieler(box, { ...o, code }); };
