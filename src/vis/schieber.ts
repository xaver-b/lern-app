// Animationen mit Schiebereglern: aus den Werten entstehen ein Bild (graph) und ein Text mit der Rechnung.
import { $, $$, beimVerlassen } from '../hilfen';
import { graph } from '../graph';
import type { Vis } from './spieler';
export interface Regler { id: string; name: string; min?: number; max?: number; schritt?: number; wert: number | string; wahl?: [string, string][]; text?: boolean }
/** svg wird vor dem Graphen gezeigt */
export interface Bild { graph?: string; svg?: string; text: string }
export interface Schieber { felder: Regler[]; /** Regler, den „Abspielen“ bewegt */ lauf?: string; zeige: (w: Record<string, number>, t: Record<string, string>) => Bild }
export const de = (v: number, n = 2) => { const r = +v.toFixed(n); return String(Object.is(r, -0) ? 0 : r).replace('.', ',').replace('-', '−'); };
export const alle: Record<string, Schieber> = {};
export function schieber(name: string, o: Schieber): Vis {
  alle[name] = o;
  return (box) => {
    const w: Record<string, number> = {}, t: Record<string, string> = {}; let uhr = 0, tempo = 1;
    o.felder.forEach((f) => (f.wahl || f.text ? (t[f.id] = String(f.wert)) : (w[f.id] = +f.wert)));
    const l = o.felder.find((f) => f.id === o.lauf);
    box.innerHTML = `<div class="v-ein">${o.felder.map((f) => f.wahl ? `<label>${f.name}<select name="${f.id}">${f.wahl.map(([a, b]) => `<option value="${a}"${a === f.wert ? ' selected' : ''}>${b}</option>`).join('')}</select></label>` : f.text ? `<label>${f.name}<input name="${f.id}" value="${f.wert}" autocapitalize="off" autocorrect="off" spellcheck="false"></label>` : `<label>${f.name} <output data-o="${f.id}"></output><input type="range" name="${f.id}" min="${f.min}" max="${f.max}" step="${f.schritt ?? 1}" value="${f.wert}"></label>`).join('')}</div>
      <div class="v-text" aria-live="polite"></div><div class="v-bild"></div>${l ? `<div class="v-steuer"><button data-a="zur">Zurück</button><button class="ab" data-a="ab">Abspielen</button><button data-a="vor">Vor</button><label>Tempo <select data-tempo><option value="0.5">langsam</option><option value="1" selected>normal</option><option value="2.5">schnell</option></select></label></div>` : ''}`;
    const zeige = () => {
      $$('[data-o]', box).forEach((e) => (e.textContent = de(w[e.dataset.o!], 3)));
      try { const b = o.zeige(w, t); $('.v-text', box).innerHTML = b.text; $('.v-bild', box).innerHTML = (b.svg ?? '') + (b.graph ? graph(b.graph) : ''); }
      catch (e: any) { $('.v-text', box).innerHTML = `<b>Das geht so noch nicht.</b> ${String(e.message).replace(/</g, '&lt;')}`; }
    };
    const setze = (v: number) => { w[l!.id] = +Math.max(l!.min!, Math.min(l!.max!, v)).toFixed(6); $<HTMLInputElement>(`[name=${l!.id}]`, box).value = String(w[l!.id]); zeige(); };
    const halt = () => { clearInterval(uhr); uhr = 0; if (l) $('.ab', box).textContent = 'Abspielen'; };
    const los = () => { if (w[l!.id] >= l!.max!) setze(l!.min!); $('.ab', box).textContent = 'Pause'; const n = (l!.max! - l!.min!) / (l!.schritt ?? 1), k = Math.max(1, Math.round(n / 80)); uhr = window.setInterval(() => { setze(w[l!.id] + k * (l!.schritt ?? 1)); if (w[l!.id] >= l!.max!) halt(); }, (n <= 12 ? 3000 : Math.max(60, 7000 / Math.min(80, n))) / tempo); };
    box.addEventListener('input', (e) => { const q = e.target as HTMLInputElement; if (q.name in w) { if (q.name === o.lauf) halt(); w[q.name] = +q.value; zeige(); } else if (q.name in t) { t[q.name] = q.value; zeige(); } });
    box.addEventListener('change', (e) => { const q = e.target as HTMLSelectElement; if (q.dataset.tempo !== undefined) { tempo = +q.value; if (uhr) { halt(); los(); } } });
    box.addEventListener('click', (e) => { const a = (e.target as HTMLElement).dataset.a; if (!a || !l) return; if (a === 'ab') return uhr ? halt() : los(); halt(); setze(w[l.id] + (a === 'vor' ? 1 : -1) * (l.schritt ?? 1)); });
    beimVerlassen(() => clearInterval(uhr)); zeige();
  };
}
