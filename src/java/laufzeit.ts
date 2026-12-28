import type { Diag } from './meldungen';
export interface Ergebnis { status: 'ok' | 'uebersetzung' | 'ausnahme' | 'zeit' | 'kaputt'; diag: Diag[]; aus: string; ausnahme?: string }
/** Der Compiler braucht WebAssembly mit Garbage Collection (Safari ab iOS 18.2, Chrome und Edge ab 119). */
export const kannJava = () => { try { return typeof WebAssembly === 'object' && WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 95, 1, 120, 0])); } catch { return false; } };
let w: Worker | null = null, bereit: Promise<void> | null = null, nr = 0;
export function vorbereiten(): Promise<void> {
  if (bereit) return bereit;
  bereit = new Promise<void>((ok, no) => {
    w = new Worker(new URL('java/runner.js', document.baseURI), { type: 'module' });
    w.onmessage = (e) => (e.data.typ === 'bereit' ? ok() : no(new Error(e.data.text)));
    w.onerror = (e) => no(new Error(e.message || 'Worker startet nicht'));
  });
  bereit.catch(() => stopp());
  return bereit;
}
export function stopp() { w?.terminate(); w = null; bereit = null; }
export async function starte(quellen: Record<string, string>, start: string, status: (s: string) => void): Promise<Ergebnis> {
  const leer = { diag: [], aus: '' };
  status('Java wird geladen …');
  try { await vorbereiten(); } catch (e: any) { return { status: 'kaputt', ...leer, ausnahme: e.message }; }
  status('Wird übersetzt …');
  const id = ++nr, wk = w!;
  return new Promise((ok) => {
    let u: ReturnType<typeof setTimeout>;
    const frist = (ms: number) => { clearTimeout(u); u = setTimeout(() => { stopp(); vorbereiten().catch(() => {}); ok({ status: 'zeit', ...leer }); }, ms); };
    frist(60_000);
    wk.onerror = () => { clearTimeout(u); stopp(); ok({ status: 'kaputt', ...leer, ausnahme: 'Der Java-Teil ist abgestürzt.' }); };
    wk.onmessage = (e) => { if (e.data.id !== id) return; if (e.data.typ === 'laeuft') { status('Läuft …'); frist(10_000); } else { clearTimeout(u); ok(e.data); } };
    wk.postMessage({ quellen, start, id });
  });
}
