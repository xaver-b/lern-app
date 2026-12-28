// Welche Animation zu welcher Kennung im Inhalt gehört
import type { Vis } from './spieler';
import { hanoi, rekursion, tiefensuche } from './rekursion';
import { baumVis, huffman, listenVis, stapelVis } from './struktur';
import { gatter, komplement, maschine } from './rechner';
import { deadlock, philosophen, puffer, scheduling } from './prozesse';
import { angriff, automat, ebnf, landau, mvc, passwort, reise, rucksack, sortieren, turing, vorgehen } from './algorithmen';
import { inferenz, iot, kmeansVis, netzVis, regler } from './ki';
import * as m from './mathe';
import * as p from './physik';
import * as w from './wirtschaft';
import * as dt from './deutsch';
export const vis: Record<string, Vis> = { rekursion, hanoi, tiefensuche, liste: listenVis, stapel: stapelVis, baum: baumVis, huffman, angriff, passwort, gatter, komplement, maschine, scheduling, puffer, deadlock, philosophen, mvc, vorgehen, automat, turing, ebnf, sortieren, landau, rucksack, rundreise: reise, kmeans: kmeansVis, netz: netzVis, inferenz, iot, regler,
  schar: m.schar, eschar: m.eschar, stammfunktion: m.stammfunktion, eableitung: m.eableitung, epotenz: m.epotenz, wachstum: m.wachstum, sinus: m.sinus, sinusform: m.sinusform, binomialv: m.binomialv, signifikanz: m.signifikanz, gebrochen: m.gebrochen, umkehr: m.umkehr, lntangente: m.lntangente, raum: m.raum, streifen: m.streifen, integralfunktion: m.integralfunktion, rotation: m.rotation, glocke: m.glocke, lage: m.lageVis, kugelebene: m.kugelebene, extrem: m.extrem,
  feldbild: p.feldbild, potential: p.potential, rcglied: p.rcglied, kondensatorv: p.kondensatorv, kreisbahn: p.kreisbahn, ablenkung: p.ablenkung, leiterschleife: p.leiterschleife, generator: p.generator, selbstinduktion: p.selbstinduktion, schwing: p.schwing, doppelspalt: p.doppelspalt, gitter: p.gitter, roentgen: p.roentgen, einzelelektronen: p.einzelelektronen, topf: p.topf, endlich: p.endlich, potentiale: p.potentiale, wasserstoff: p.wasserstoff, franckhertz: p.franckhertz, quarks: p.quarks, bindung: p.bindung, zerfall: p.zerfall, kettenreaktion: p.kettenreaktion,
  breakeven: w.breakeven, investition: w.investition, rentabilitaet: w.rentabilitaet, konjunkturzyklus: w.konjunkturzyklus, verwendung: w.verwendung, multiplikator: w.multiplikator, umlage: w.umlage, lohn: w.lohn, kaufhandlung: w.kaufhandlung, gutachten: w.gutachten, gutglaeubig: w.gutglaeubig, pruefung823: w.pruefung823, gewaehrleistung: w.gewaehrleistung, widerruf: w.widerruf, straftat: w.straftat, tagessatz: w.tagessatz, inflation: w.inflation, transmission: w.transmission, devisenmarkt: w.devisenmarkt, zoll: w.zoll,
  mondnacht: dt.mondnacht, erzaehlen: dt.erzaehlen, epochen: dt.epochen, klassikromantikv: dt.klassikromantikv, krugprozess: dt.krugprozess, krugdialog: dt.krugdialog, fontane: dt.fontane, sekundenstil: dt.sekundenstil, panther: dt.panther, weltende: dt.weltende, nachkriegszeit: dt.nachkriegszeit, argumentbau: dt.argumentbau, framing: dt.framing, zitieren: dt.zitieren, kohaesion: dt.kohaesion, vierohren: dt.vierohren, varietaeten: dt.varietaeten, redeanalyse: dt.redeanalyse, quellencheck: dt.quellencheck, hauszeit: dt.hauszeit, motivnetz: dt.motivnetz, kanonwaage: dt.kanonwaage, verfremden: dt.verfremden };
