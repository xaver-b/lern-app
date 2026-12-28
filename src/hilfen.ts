export const $ = <T extends HTMLElement = HTMLElement>(s: string, w: ParentNode = document) => w.querySelector<T>(s)!;
export const $$ = <T extends HTMLElement = HTMLElement>(s: string, w: ParentNode = document) => [...w.querySelectorAll<T>(s)];
export const h = (html: string): HTMLElement => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
export const misch = <T>(a: T[]): T[] => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const text = (html: string) => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent ?? ''; };
let ab: (() => void)[] = [];
export const beimVerlassen = (f: () => void) => ab.push(f);
export const verlassen = () => { ab.forEach((f) => f()); ab = []; };
export const balken = (p: number) => `<span class="balken" role="img" aria-label="${p} Prozent geschafft"><i style="width:${p}%"></i></span>`;
export function speichereDatei(name: string, inhalt: string, art = 'text/plain') {
  const datei = new File([inhalt], name, { type: art });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(datei); a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}
