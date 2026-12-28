// Fortschritt bleibt nur auf dem Gerät (localStorage) und lässt sich als Datei sichern.
import { faecher, themen, frageVon, type Thema } from './inhalt';
const KEY = 'lern-app-v1';
export const TAG = 86_400_000;
const ABSTAND = [0, 1, 3, 7, 16, 35];
export interface Zustand {
  version: 1; fach: string; hell: 'auto' | 'hell' | 'dunkel';
  lern: Record<string, { s: number; f: number; falsch: number }>;
  fertig: Record<string, boolean>; code: Record<string, string>;
  tests: { datum: string; was: string; richtig: number; von: number }[];
  abi: { datum: string; punkte: number; np: number; aufgaben: string[]; fach?: string }[];
  laufend: null | { fach?: string; ende: number; rest: number | null; wahl: string[]; be: Record<string, number>; abgegeben: boolean };
}
const neu = (): Zustand => ({ version: 1, fach: faecher[0].id, hell: 'auto', lern: {}, fertig: {}, code: {}, tests: [], abi: [], laufend: null });
const lade = (): Zustand => { try { return { ...neu(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return neu(); } };
export const z: Zustand = lade();
export const aktFach = () => faecher.find((f) => f.id === z.fach) ?? faecher[0];
export const sichern = () => { try { localStorage.setItem(KEY, JSON.stringify(z)); } catch { /* Speicher voll oder gesperrt */ } };

export function merke(id: string, ok: boolean) {
  const a = z.lern[id] ?? { s: 0, f: 0, falsch: 0 };
  const s = ok ? Math.min(5, a.s + 1) : 0;
  z.lern[id] = { s, f: ok ? Date.now() + ABSTAND[s] * TAG : Date.now(), falsch: a.falsch + (ok ? 0 : 1) };
  sichern();
}
export const kartenIds = (t: Thema) => t.karten.map((_, i) => `${t.id}:k${i}`);
export const quizIds = (t: Thema) => t.quiz.map((_, i) => `${t.id}:q${i}`);
/** Alles, was schon geübt wurde und jetzt wieder dran ist, falsch Beantwortetes zuerst. */
export const faellig = (nur?: Thema[]) => {
  const ok = new Set((nur ?? themen).map((t) => t.id)), n = Date.now();
  return Object.entries(z.lern).filter(([id, l]) => l.f <= n && ok.has(id.split(':')[0]) && frageVon(id)).sort((a, b) => a[1].s - b[1].s || a[1].f - b[1].f).map(([id]) => id);
};
/** Anteil geschafft: Karten und Fragen zählen ab drei richtigen Antworten voll. */
export function fortschritt(ts: Thema[]): number {
  let hat = 0, von = 0;
  for (const t of ts) {
    for (const id of [...kartenIds(t), ...quizIds(t)]) { von++; hat += Math.min(1, (z.lern[id]?.s ?? 0) / 3); }
    t.aufgaben.forEach((_, i) => { von += 2; if (z.fertig[`${t.id}:a${i}`]) hat += 2; });
    t.programme.forEach((p) => { von += 2; if (z.fertig[`${t.id}:p:${p.id}`]) hat += 2; });
  }
  return von ? Math.round((100 * hat) / von) : 0;
}
export function einspielen(text: string) {
  const n = JSON.parse(text);
  if (!n || n.version !== 1 || typeof n.lern !== 'object' || n.lern === null || typeof n.fertig !== 'object') throw new Error('Das ist keine Sicherung dieser App.');
  Object.assign(z, neu(), n); sichern();
}
export const zuruecksetzen = () => { Object.assign(z, neu(), { hell: z.hell }); sichern(); };
