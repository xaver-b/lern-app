import roh from 'virtual:inhalt';
export interface Karte { f: string; a: string; lp?: string[] }
export interface Frage { t: 'mc' | 'luecke' | 'sortieren' | 'fehler' | 'eingabe'; f: string; e: string; o?: string[]; r?: number | number[]; text?: string; luecken?: { o: string[]; r: number }[]; schritte?: string[]; antwort?: string[]; vorher?: string }
export interface Aufgabe { n: 'leicht' | 'mittel' | 'abitur'; titel: string; text: string; tipps: string[]; loesung: string }
export interface Programm { id: string; n: string; titel: string; text: string; tipps: string[]; datei: string; vorlage: string; loesung: string; test: string; weitere: Record<string, string> }
export interface Thema { id: string; fach: string; halbjahr: string; lernbereich: string; titel: string; kurz: string; heft: string; karten: Karte[]; quiz: Frage[]; aufgaben: Aufgabe[]; programme: Programm[]; vis: { id: string; titel: string }[]; visCode: Record<string, string> }
export interface AbiAufgabe { id: string; bereich: string; titel: string; satz: number; fach: string; gruppe?: string; einleitung?: string; teile: { nr: string; vor?: string; text: string; be: number; loesung: string }[] }
export interface Gruppe { id: string; titel: string; waehle: number; hinweis?: string }
export interface Pruefung { minuten: number; be: number; einheit?: string; intro: string; punkte: string[]; bereiche: [string, string][]; fussnote?: string; gruppen: Gruppe[]; raster: number[] }
export interface Fach { id: string; titel: string; niveau: string; pruefung: Pruefung; halbjahre: { id: string; themen: string[] }[] }
const d = roh as { faecher: Fach[]; themen: Thema[]; abitur: AbiAufgabe[]; glossar: { fach: string; thema: string; wort: string; text: string }[] };
export const { faecher, themen, abitur, glossar } = d;
export const thema = (id: string) => themen.find((t) => t.id === id);
export const imHalbjahr = (f: string, h: string) => themen.filter((t) => t.fach === f && t.halbjahr === h);
export const vonFach = (f: string) => themen.filter((t) => t.fach === f);
export const frageVon = (id: string) => { const [t, k] = id.split(':'); const th = thema(t); return k[0] === 'k' ? th?.karten[+k.slice(1)] : th?.quiz[+k.slice(1)]; };
