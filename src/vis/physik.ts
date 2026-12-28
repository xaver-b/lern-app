// Animationen für Physik. Jede besteht aus Reglern und einer Funktion, die daraus Bild und Text macht.
import { feldstaerke, graph } from '../graph';
import { de, schieber } from './schieber';
const h = 6.626e-34, c = 2.998e8, e = 1.602e-19, me = 9.109e-31, u = 1.6605e-27, mu0 = 4e-7 * Math.PI, eps0 = 8.854e-12, PI = Math.PI;
/** Drei gültige Stellen, bei sehr großen oder kleinen Zahlen mit Zehnerpotenz */
export const g3 = (v: number) => { if (!v) return '0'; const a = Math.abs(v); if (a >= 0.01 && a < 1e4) return String(+v.toPrecision(3)).replace('.', ',').replace('-', '−'); const [m, x] = v.toExponential(2).split('e'); return `${m.replace('.', ',').replace('-', '−')}·10<sup>${x.replace('+', '').replace('-', '−')}</sup>`; };
/** Zufallszahlen, die bei gleichem Startwert immer gleich sind */
const zufall = (s: number) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** Farbe von Licht der Wellenlänge l in nm */
const farbe = (l: number) => { const r = l >= 645 ? 1 : l >= 580 ? 1 : l >= 510 ? (l - 510) / 70 : l < 440 ? (440 - l) / 60 : 0, g = l >= 645 ? 0 : l >= 580 ? (645 - l) / 65 : l >= 490 ? 1 : l >= 440 ? (l - 440) / 50 : 0, b = l >= 510 ? 0 : l >= 490 ? (510 - l) / 20 : 1; return [r, g, b].map((q) => Math.round(255 * Math.min(1, Math.max(0, q)) ** 0.8)).join(); };
const licht = (l: number) => (l < 380 ? 'ultraviolett' : l < 430 ? 'violett' : l < 490 ? 'blau' : l < 570 ? 'grün' : l < 590 ? 'gelb' : l < 625 ? 'orange' : l <= 750 ? 'rot' : 'infrarot');
/** Schirm mit Helligkeit i(x) für x von −1 bis 1 */
const schirm = (rgb: string, i: (x: number) => number, n = 240) => `<svg class="dia" viewBox="0 0 480 60" style="max-width:480px" role="img" aria-label="Schirmbild"><rect width="480" height="60" rx="4" fill="#0b0f14"/>${Array.from({ length: n }, (_, k) => { const v = i((2 * (k + 0.5)) / n - 1); return v > 0.02 ? `<rect x="${((k * 480) / n).toFixed(1)}" y="4" width="${(480 / n + 0.3).toFixed(1)}" height="52" fill="rgb(${rgb})" opacity="${Math.min(1, v).toFixed(2)}"/>` : ''; }).join('')}</svg>`;

export const feldbild = schieber('feldbild', {
  felder: [{ id: 'a', name: 'Ladung links in nC', min: -3, max: 3, wert: 2 }, { id: 'b', name: 'Ladung rechts in nC', min: -3, max: 3, wert: -2 }, { id: 'x', name: 'Punkt P: x in cm', min: -4.5, max: 4.5, schritt: 0.1, wert: 0 }, { id: 'y', name: 'Punkt P: y in cm', min: -3, max: 3, schritt: 0.1, wert: 1.5 }], lauf: 'x',
  zeige: ({ a, b, x, y }) => {
    const nah = Math.min(Math.hypot(x + 2, y), Math.hypot(x - 2, y)) < 0.35, k = (1e-9 / (4 * PI * eps0)) * 1e4, E1 = feldstaerke([[-2, 0, a]], x, y), E2 = feldstaerke([[2, 0, b]], x, y), E = [E1[0] + E2[0], E1[1] + E2[1]], m = Math.max(Math.hypot(...E1), Math.hypot(...E2), Math.hypot(...E)) || 1, pf = (v: number[], f: number, n: string) => (Math.hypot(...v) / m > 0.03 ? `pfeil.${f} ${x} ${y} ${x + (1.8 * v[0]) / m} ${y + (1.8 * v[1]) / m} | ${n}\n` : '');
    const q = `-2 0 ${a} ; 2 0 ${b}`;
    return { graph: `titel Feldlinien\nleer\ngroesse 480 360\nx -5 5\ny -3.75 3.75\n${a || b ? `aequi ${q}\nfeld ${q}\n` : ''}${nah ? '' : `${pf(E1, 4, 'E₁')}${pf(E2, 4, 'E₂')}${pf(E, 2, 'E')}`}punkt.2 ${x} ${y} ${nah ? '' : 'P'}`,
      text: !a && !b ? 'Ohne Ladung gibt es kein Feld.' : nah ? 'P liegt fast auf einer Ladung. Schieb den Punkt etwas weg.' : `Feldstärke in P: links E₁ = ${g3(k * Math.hypot(...E1))} V/m, rechts E₂ = ${g3(k * Math.hypot(...E2))} V/m. Als Vektoren addiert: <b>E = ${g3(k * Math.hypot(...E))} V/m</b>. Potential in P: <b>${g3((1e-9 / (4 * PI * eps0)) * 100 * (a / Math.hypot(x + 2, y) + b / Math.hypot(x - 2, y)))} V</b>. Grau: Äquipotentiallinien, sie stehen senkrecht auf den Feldlinien.` };
  },
});

export const potential = schieber('potential', {
  felder: [{ id: 'U', name: 'Spannung U in V', min: 0, max: 500, schritt: 10, wert: 400 }, { id: 'd', name: 'Plattenabstand d in cm', min: 1, max: 5, schritt: 0.1, wert: 2 }, { id: 'x', name: 'Abstand von der negativen Platte in cm', min: 0, max: 5, schritt: 0.05, wert: 0.5 }], lauf: 'x',
  zeige: ({ U, d, x }) => { const w = Math.min(x, d), E = U / d, p = E * w; return { graph: `x 0 5.5 1\ny 0 520 100\nachse x in cm ; φ in V\nf ${E}*x ; 0 ${d}\nstrecke.2 ${d} 0 ${d} 520\nstrich.4 ${w} 0 ${w} ${p}\nstrich.4 0 ${p} ${w} ${p}\npunkt.2 ${w} ${p}`, text: `E = U/d = ${de(U)} V / ${de(d / 100, 3)} m = <b>${g3(E * 100)} V/m</b>, überall gleich groß. Das ist die Steigung im Diagramm. Potential bei x = ${de(w)} cm: φ = E·x = <b>${de(p, 1)} V</b>. Eine Ladung von 1 nC hat dort die Energie q·φ = ${g3(p)} nJ.` }; },
});

export const rcglied = schieber('rcglied', {
  felder: [{ id: 'U', name: 'Spannung U₀ in V', min: 1, max: 12, wert: 10 }, { id: 'R', name: 'Widerstand R in kΩ', min: 20, max: 200, schritt: 10, wert: 100 }, { id: 'C', name: 'Kapazität C in µF', min: 10, max: 100, schritt: 5, wert: 50 }, { id: 't', name: 'Zeit t in s', min: 0, max: 60, schritt: 0.5, wert: 5 }], lauf: 't',
  zeige: ({ U, R, C, t }) => {
    const T = (R * C) / 1000, I0 = (U / R) * 1000, um = 30, I = (s: number) => (s < um ? I0 * Math.exp(-s / T) : -(I0 * (1 - Math.exp(-um / T))) * Math.exp(-(s - um) / T)), Q = (s: number) => (s < um ? C * U * (1 - Math.exp(-s / T)) : C * U * (1 - Math.exp(-um / T)) * Math.exp(-(s - um) / T)), k = I0 * (1 - Math.exp(-um / T)), max = Math.max(60, I0) * 1.1;
    return { graph: `x 0 62 10\ny ${-max} ${max}\nachse t in s ; I in µA\nflaeche${t < um ? '' : '.2'} ${t < um ? `${I0}*e^(-x/${T})` : `-(${k})*e^(-(x-30)/${T})`} ; ${t < um ? 0 : um} ${Math.max(t, 0.01)}\nf ${I0}*e^(-x/${T}) ; 0 30\nf.2 -(${k})*e^(-(x-30)/${T}) ; 30 60\nstrich.4 30 ${-max} 30 ${max}\ntext.1 15 ${max * 0.85} Laden\ntext.2 45 ${-max * 0.85} Entladen\npunkt.3 ${t} ${I(t)}`,
      text: `Zeitkonstante R·C = <b>${de(T, 1)} s</b>. t = ${de(t)} s: Stromstärke <b>${de(I(t), 1)} µA</b>, Ladung auf dem Kondensator <b>${de(Q(t), 0)} µC</b>, Spannung ${de(Q(t) / C, 1)} V, Energie ½CU² = ${g3(0.5 * C * (Q(t) / C) ** 2)} µJ. Die farbige Fläche ist die ${t < um ? 'geflossene Ladung' : 'seit dem Umschalten abgeflossene Ladung'}.${T * 5 > um ? ' Hier reichen 30 s nicht, um ganz zu laden.' : ''}` };
  },
});

export const kondensatorv = schieber('kondensatorv', {
  felder: [{ id: 'm', name: 'Der Kondensator …', wert: 'u', wahl: [['u', 'bleibt an 1000 V angeschlossen'], ['q', 'mit A = 200 cm², d = 2 mm, ohne Dielektrikum geladen und getrennt']] }, { id: 'A', name: 'Fläche A in cm²', min: 50, max: 400, schritt: 10, wert: 200 }, { id: 'd', name: 'Abstand d in mm', min: 1, max: 8, schritt: 0.1, wert: 2 }, { id: 'k', name: 'Dielektrikum εᵣ', min: 1, max: 6, schritt: 0.5, wert: 1 }], lauf: 'd',
  zeige: ({ A, d, k }, { m }) => {
    const C = eps0 * k * A * 1e-4 / (d * 1e-3), C0 = eps0 * 200e-4 / 2e-3, U = m === 'u' ? 1000 : (C0 * 1000) / C, Q = C * U, b = 1 + A / 70, n = Math.max(1, Math.min(9, Math.round((Q * 1e9) / k / 25))), y = d * 0.45, pf = Array.from({ length: n }, (_, i) => { const x = -b + ((i + 0.5) * 2 * b) / n; return `pfeil ${x} ${y / 2 - 0.1} ${x} ${-y / 2 + 0.1}`; }).join('\n');
    return { graph: `titel Plattenkondensator\nleer\ngroesse 460 250\nx -8 8\ny -2.4 2.4\n${k > 1 ? `flaeche.4 ${y / 2 - 0.05} ; ${-y / 2 + 0.05} ; ${-b} ${b}\n` : ''}${pf}\nstrecke.2 ${-b} ${y / 2} ${b} ${y / 2}\nstrecke.3 ${-b} ${-y / 2} ${b} ${-y / 2}\ntext.2 ${-b - 0.7} ${y / 2} +\ntext.3 ${-b - 0.7} ${-y / 2 - 0.1} −`,
      text: `C = ε₀·ε<sub>r</sub>·A/d = <b>${g3(C * 1e12)} pF</b>. Spannung U = ${g3(U)} V${m === 'u' ? ' (bleibt gleich)' : ''}, Ladung Q = C·U = <b>${g3(Q * 1e9)} nC</b>${m === 'q' ? ' (bleibt gleich)' : ''}, Feldstärke E = U/d = ${g3(U / (d * 1e-3))} V/m, Energie ½CU² = <b>${g3(0.5 * C * U * U * 1e6)} µJ</b>. ${m === 'q' ? 'Ziehst du die Platten auseinander, steigt die Energie: Sie kommt aus deiner Arbeit gegen die Anziehung.' : 'Ziehst du die Platten auseinander, fließt Ladung zur Quelle zurück.'}` };
  },
});

const TEILCHEN: Record<string, [string, number, number]> = { e: ['Elektron', me, -1], p: ['Proton', 1.6726e-27, 1], a: ['α-Teilchen', 6.6447e-27, 2] };
const wahlT = { id: 'q', name: 'Teilchen', wert: 'e', wahl: Object.entries(TEILCHEN).map(([k, v]) => [k, v[0]] as [string, string]) };
export const kreisbahn = schieber('kreisbahn', {
  felder: [wahlT, { id: 'U', name: 'Beschleunigungsspannung U in V', min: 100, max: 5000, schritt: 100, wert: 500 }, { id: 'B', name: 'Flussdichte B in mT', min: 0.5, max: 100, schritt: 0.5, wert: 1.5 }, { id: 't', name: 'Bahn in % eines Umlaufs', min: 1, max: 100, wert: 60 }], lauf: 't',
  zeige: ({ U, B, t }, { q }) => {
    const [n, m, z] = TEILCHEN[q], v = Math.sqrt((2 * Math.abs(z) * e * U) / m), r = (m * v) / (Math.abs(z) * e * B * 1e-3), R = r * 100, s = Math.sign(z), gr = [0.3, 1, 2.5, 6, 15, 30].find((k) => k >= R * 0.98) ?? 60, w = (t / 100) * 2 * PI, P = (k: number) => [R * Math.sin(k), s * R * (1 - Math.cos(k))];
    let bahn = ''; for (let i = 0; i < 80; i++) { const a = P((w * i) / 80), b = P((w * (i + 1)) / 80); if (Math.max(Math.abs(a[0]), Math.abs(b[0])) < gr * 1.45 && Math.abs(b[1]) < gr * 2.1) bahn += `strecke ${a[0]} ${a[1]} ${b[0]} ${b[1]}\n`; }
    const [x, y] = P(w), d = Math.abs(x) < gr * 1.4 && Math.abs(y) < gr * 2, M = Array.from({ length: 5 }, (_, i) => Array.from({ length: 4 }, (_, j) => `text.4 ${(i - 2) * gr * 0.65} ${s > 0 ? (j * 0.62 - 0.05) * gr : -(j * 0.62 - 0.05) * gr} ×`).join('\n')).join('\n');
    return { graph: `titel Kreisbahn, Feld zeigt in die Ebene hinein\ngroesse 460 340\nx ${-1.5 * gr} ${1.5 * gr}\ny ${s > 0 ? -0.2 * gr : -2.1 * gr} ${s > 0 ? 2.1 * gr : 0.2 * gr}\nachse x in cm ; y in cm\n${M}\n${bahn}pfeil.4 ${-1.3 * gr} 0 0 0\n${d ? `pfeil.3 ${x} ${y} ${x + 0.4 * gr * -Math.sin(w)} ${y + 0.4 * gr * s * Math.cos(w)} | F\npunkt.2 ${x} ${y}` : ''}`,
      text: `${n}: v = √(2qU/m) = <b>${g3(v)} m/s</b> (${de((v / c) * 100, 1)} % von c${v > 0.1 * c ? ', hier müsste man schon relativistisch rechnen' : ''}). Radius r = mv/(qB) = <b>${g3(R)} cm</b>. Die Lorentzkraft zeigt immer zum Mittelpunkt, deshalb bleibt v gleich. Umlaufdauer 2πm/(qB) = ${g3((2 * PI * m) / (Math.abs(z) * e * B * 1e-3))} s.${R > 60 ? ' Die Bahn ist hier fast gerade: Vergrößere B.' : ''}` };
  },
});

export const ablenkung = schieber('ablenkung', {
  felder: [wahlT, { id: 'U', name: 'Beschleunigungsspannung in V', min: 200, max: 3000, schritt: 100, wert: 1000 }, { id: 'A', name: 'Ablenkspannung in V', min: -300, max: 300, schritt: 10, wert: 100 }, { id: 't', name: 'Ort x in cm', min: 0, max: 20, schritt: 0.2, wert: 14 }], lauf: 't',
  zeige: ({ U, A, t }, { q }) => {
    const [n, , z] = TEILCHEN[q], l = 8, d = 4, k = (-Math.sign(z) * A) / (4 * U * d), Y = (x: number) => (x < 2 ? 0 : x < 2 + l ? k * (x - 2) ** 2 : k * l * l + 2 * k * l * (x - 2 - l)), an = Math.abs(k) * l * l > d / 2, ende = an ? 2 + Math.sqrt(d / 2 / Math.abs(k)) : 20, x = Math.min(t, ende);
    let b = ''; for (let i = 0; i < 100; i++) { const p = (x * i) / 100, r = (x * (i + 1)) / 100; if (Math.abs(Y(r)) < 4.9) b += `strecke ${p} ${Y(p)} ${r} ${Y(r)}\n`; }
    return { graph: `titel Teilchen im Querfeld\ngroesse 480 300\nx 0 20.5 2\ny -5 5 1\nachse x in cm ; y in cm\nstrecke.${A >= 0 ? 2 : 3} 2 2 10 2\nstrecke.${A >= 0 ? 3 : 2} 2 -2 10 -2\n${A ? `text.${A > 0 ? 2 : 3} 6 2.5 ${A > 0 ? '+' : '−'}\ntext.${A > 0 ? 3 : 2} 6 -2.9 ${A > 0 ? '−' : '+'}\n` : ''}${b}${Math.abs(Y(x)) < 4.9 ? `punkt.2 ${x} ${Y(x)}` : ''}`,
      text: `${n}: ${x <= 2 ? 'Vor den Platten fliegt es geradeaus.' : x < 10 && !(an && t >= ende) ? (A ? 'Zwischen den Platten wirkt eine konstante Kraft quer zur Flugrichtung: Parabel.' : 'Ohne Ablenkspannung wirkt keine Kraft: Es fliegt geradeaus.') : an ? '<b>Es trifft auf eine Platte.</b> Die Ablenkspannung ist zu groß.' : 'Hinter den Platten wirkt keine Kraft mehr: Es fliegt geradeaus weiter.'} Ablenkung bei x = ${de(x)} cm: <b>${de(Y(x))} cm</b>. Die Bahn y = U<sub>A</sub>·x²/(4·U·d) enthält weder Masse noch Ladung: ${z < 0 ? 'Protonen flögen spiegelbildlich.' : 'Alle Teilchen mit gleichem Vorzeichen fliegen dieselbe Bahn.'}` };
  },
});

export const leiterschleife = schieber('leiterschleife', {
  felder: [{ id: 'v', name: 'Geschwindigkeit v in cm/s', min: 1, max: 10, schritt: 0.5, wert: 5 }, { id: 'B', name: 'Flussdichte B in T', min: 0.1, max: 1, schritt: 0.1, wert: 0.5 }, { id: 'N', name: 'Windungen N', min: 1, max: 100, wert: 10 }, { id: 's', name: 'Weg der Vorderkante in cm', min: 0, max: 24, schritt: 0.25, wert: 5 }], lauf: 's',
  zeige: ({ v, B, N, s }) => {
    // Feld von 4 cm bis 14 cm, Schleife 6 cm breit und 6 cm hoch
    const a = 6, ein = (x: number) => Math.max(0, Math.min(x, 14) - Math.max(x - a, 4)), Phi = B * ein(s) * a * 1e-4, U = N * B * a * 0.01 * v * 0.01 * 1000, jetzt = s > 4 && s < 10 ? -U : s > 14 && s < 20 ? U : 0, P = B * a * a * 0.1, m = Math.max(U, 0.01);
    const kr = Array.from({ length: 5 }, (_, i) => [1.5, -1.5].map((y) => `text.4 ${5 + 2 * i} ${y * 1.2 - 0.3} ×`).join('\n')).join('\n');
    return { svg: graph(`titel Spule und Magnetfeld\nleer\ngroesse 480 170\nx -7 25\ny -5 5\nflaeche.4 4.5 ; -4.5 ; 4 14\n${kr}\nstrecke ${s - a} 3 ${s} 3\nstrecke ${s} 3 ${s} -3\nstrecke ${s} -3 ${s - a} -3\nstrecke ${s - a} -3 ${s - a} 3\npfeil.2 ${s} 0 ${s + 2} 0 | v`),
      graph: `titel Fluss und Spannung\ngroesse 480 260\nx 0 25 2\ny -1.5 1.5\nohne\nachse Weg s ; Φ, U\nstrecke 0 0 4 0\nstrecke 4 0 10 1\nstrecke 10 1 14 1\nstrecke 14 1 20 0\nstrecke 20 0 24 0\nstrecke.2 0 0.02 4 0.02\nstrecke.2 4 -0.7 10 -0.7\nstrecke.2 10 0.02 14 0.02\nstrecke.2 14 0.7 20 0.7\nstrecke.2 20 0.02 24 0.02\nstrich.4 ${s} -1.4 ${s} 1.4\npunkt ${s} ${ein(s) / a} Φ\npunkt.2 ${s} ${(jetzt / m) * 0.7} U`,
      text: `Fluss durch die Schleife: Φ = B·A = <b>${g3(Phi * 1000)} mWb</b> (höchstens ${g3(P)} mWb). Induzierte Spannung: <b>${g3(jetzt)} mV</b>. ${jetzt < 0 ? 'Die Schleife taucht ein, der Fluss wächst gleichmäßig.' : jetzt > 0 ? 'Die Schleife verlässt das Feld, der Fluss sinkt: Das Vorzeichen kehrt sich um.' : ein(s) ? 'Der Fluss ist groß, ändert sich aber nicht: keine Spannung.' : 'Kein Fluss, keine Änderung, keine Spannung.'} Doppelte Geschwindigkeit bedeutet doppelte Spannung in halber Zeit.` };
  },
});

export const generator = schieber('generator', {
  felder: [{ id: 'f', name: 'Drehfrequenz f in Hz', min: 5, max: 50, schritt: 5, wert: 25 }, { id: 'B', name: 'B in T', min: 0.05, max: 0.5, schritt: 0.05, wert: 0.15 }, { id: 'N', name: 'Windungen N', min: 10, max: 300, schritt: 10, wert: 100 }, { id: 'a', name: 'Drehwinkel in Grad', min: 0, max: 720, schritt: 5, wert: 40 }], lauf: 'a',
  zeige: ({ f, B, N, a }) => {
    const A = 0.01, Um = N * B * A * 2 * PI * f, w = (a * PI) / 180, T = 1000 / f, t = (a / 360) * T, k = 360 / T, max = 1.15;
    return { svg: graph(`titel Spule von der Seite, Feld nach rechts\nleer\ngroesse 300 170\nx -3 3\ny -1.7 1.7\npfeil.4 -2.8 1.2 2.8 1.2\npfeil.4 -2.8 0.4 2.8 0.4\npfeil.4 -2.8 -0.4 2.8 -0.4\npfeil.4 -2.8 -1.2 2.8 -1.2\nstrecke ${1.4 * Math.sin(w)} ${-1.4 * Math.cos(w)} ${-1.4 * Math.sin(w)} ${1.4 * Math.cos(w)}\npfeil.3 0 0 ${0.9 * Math.cos(w)} ${0.9 * Math.sin(w)}\npunkt.2 ${1.4 * Math.sin(w)} ${-1.4 * Math.cos(w)}`),
      graph: `titel Fluss und Spannung\ngroesse 480 250\nx 0 ${2 * T * 1.04}\ny ${-max} ${max} 0.5\nohne\nachse t ; Φ, U\nf cos(${2 * PI / T}*x) ; 0 ${2 * T} | Φ\nf.2 sin(${2 * PI / T}*x) ; 0 ${2 * T} | U\nstrich.4 ${t} ${-max} ${t} ${max}\npunkt ${t} ${Math.cos((k * t * PI) / 180)}\npunkt.2 ${t} ${Math.sin((k * t * PI) / 180)}`,
      text: `t = ${g3(t)} ms, Fläche ${de(A * 1e4)} cm². Fluss Φ = BA·cos(ωt) = <b>${g3(B * A * Math.cos(w) * 1000)} mWb</b>, Spannung U = NBAω·sin(ωt) = <b>${g3(Math.abs(Math.sin(w)) < 1e-9 ? 0 : Um * Math.sin(w))} V</b>. Scheitelspannung ${g3(Um)} V. ${Math.abs(Math.sin(w)) < 0.1 ? 'Der Betrag des Flusses ist gerade am größten, er ändert sich kaum: fast keine Spannung.' : Math.abs(Math.cos(w)) < 0.1 ? 'Kaum Fluss, aber die schnellste Änderung: größte Spannung.' : ''}` };
  },
});

export const selbstinduktion = schieber('selbstinduktion', {
  felder: [{ id: 'L', name: 'Induktivität L in H', min: 0, max: 2, schritt: 0.1, wert: 0.8 }, { id: 'R', name: 'Widerstand R in Ω', min: 5, max: 50, wert: 20 }, { id: 't', name: 'Zeit t in ms', min: 0, max: 400, schritt: 4, wert: 40 }], lauf: 't',
  zeige: ({ L, R, t }) => {
    const U = 12, T = L ? (L / R) * 1000 : 0.01, I0 = U / R, aus = 200, end = 1 - Math.exp(-aus / T), i = t < aus ? 1 - Math.exp(-t / T) : end * Math.exp(-(t - aus) / T), uL = (t < aus ? -Math.exp(-t / T) : end * Math.exp(-(t - aus) / T)) * U * (L ? 1 : 0);
    return { graph: `x 0 415 100\ny -13.5 13.5 5\nachse t in ms ; I/I₀ ·12, U in V\nstrich.4 0 12 200 12\nf 12*(1-e^(-x/${T})) ; 0 200\nf ${12 * end}*e^(-(x-200)/${T}) ; 200 400\n${L ? `f.2 -12*e^(-x/${T}) ; 0 200\nf.2 ${12 * end}*e^(-(x-200)/${T}) ; 200.01 400\n` : ''}strich.4 200 -13 200 13\ntext.1 100 9 Strom\n${L ? 'text.2 110 -5 induzierte Spannung\n' : ''}punkt ${t} ${12 * i}\npunkt.2 ${t} ${uL}`,
      text: `Quelle 12 V, nach 200 ms wird sie überbrückt. Endstromstärke U/R = ${g3(I0)} A. t = ${de(t)} ms: Strom <b>${g3(I0 * i)} A</b>, induzierte Spannung <b>${g3(Math.abs(uL) < 1e-6 ? 0 : uL)} V</b>, Energie im Magnetfeld ½LI² = ${g3(0.5 * L * (I0 * i) ** 2 * 1000)} mJ. ${!L ? 'Ohne Induktivität springt der Strom sofort.' : t < aus ? 'Der Strom wächst, die Spule induziert eine Gegenspannung und bremst den Anstieg.' : 'Der Strom sinkt, die Spule hält ihn noch eine Weile aufrecht.'}` };
  },
});

export const schwing = schieber('schwing', {
  felder: [{ id: 'L', name: 'Induktivität L in mH', min: 10, max: 100, schritt: 5, wert: 40 }, { id: 'C', name: 'Kapazität C in µF', min: 1, max: 40, wert: 10 }, { id: 'R', name: 'Widerstand R in Ω', min: 0, max: 40, wert: 0 }, { id: 't', name: 'Zeit t in ms', min: 0, max: 16, schritt: 0.1, wert: 0.5 }], lauf: 't',
  zeige: ({ L, C, R, t }) => {
    const l = L * 1e-3, k = C * 1e-6, d = R / (2 * l), w0 = 1 / Math.sqrt(l * k), w2 = w0 * w0 - d * d, U0 = 20;
    if (w2 <= 0) return { text: 'Der Widerstand ist so groß, dass keine Schwingung entsteht: Der Kondensator entlädt sich nur. Verkleinere R oder C, oder vergrößere L.' };
    const w = Math.sqrt(w2), U = (s: number) => U0 * Math.exp(-d * s) * (Math.cos(w * s) + (d / w) * Math.sin(w * s)), I = (s: number) => -k * U0 * Math.exp(-d * s) * (w0 * w0 / w) * Math.sin(w * s), s = t / 1000, Ee = 0.5 * k * U(s) ** 2 * 1000, Em = 0.5 * l * I(s) ** 2 * 1000, E0 = 0.5 * k * U0 * U0 * 1000, Im = U0 * Math.sqrt(k / l), q = U(s) / U0, i = I(s) / Im;
    const feder = Array.from({ length: 12 }, (_, j) => { const a = -4.6, b = q * 1.4 - 0.4, x = (n: number) => a + ((b - a) * n) / 12; return `strecke.4 ${x(j)} ${j % 2 ? 0.25 : -0.25} ${x(j + 1)} ${j % 2 ? -0.25 : 0.25}`; }).join('\n');
    return { svg: graph(`titel Federpendel zum Vergleich\nleer\ngroesse 480 110\nx -5 5\ny -1.1 1.2\nstrecke.4 -4.6 -0.7 -4.6 0.7\n${feder}\nflaeche 0.45 ; -0.45 ; ${q * 1.4 - 0.4} ${q * 1.4 + 0.4}\nstrich.4 0 -1 0 1\n${Math.abs(i) > 0.05 ? `pfeil.2 ${q * 1.4} 0 ${q * 1.4 + 1.5 * i} 0 | v\n` : ''}flaeche.1 ${-0.9 + (1.7 * Ee) / E0} ; -0.9 ; 2.8 3.2\ntext.1 3 1 E el\nflaeche.2 ${-0.9 + (1.7 * Em) / E0} ; -0.9 ; 3.8 4.2\ntext.2 4 1 E mag`),
      graph: `titel Schwingung\ngroesse 480 260\nx 0 16.6 2\ny -24 24 10\nachse t in ms ; U in V, I\nf ${U0}*e^(${-d / 1000}*x)*(cos(${w / 1000}*x)+${d / w}*sin(${w / 1000}*x)) ; 0 16\nf.2 ${-U0 * w0 / w}*e^(${-d / 1000}*x)*sin(${w / 1000}*x) ; 0 16\nstrich.4 ${t} -24 ${t} 24\npunkt ${t} ${U(s)} U\npunkt.2 ${t} ${20 * i} I`,
      text: `T = 2π√(LC) = <b>${g3((2 * PI / w0) * 1000)} ms</b>. t = ${de(t)} ms: Spannung <b>${de(U(s), 1)} V</b>, Strom <b>${de(I(s) * 1000, 0)} mA</b>. Elektrische Energie ${de(Ee)} mJ, magnetische Energie ${de(Em)} mJ, Summe <b>${de(Ee + Em)} mJ</b>${R ? `, am Anfang waren es ${de(E0)} mJ. Der Rest ist im Widerstand zu innerer Energie geworden.` : ' (bleibt gleich).'} Das Federpendel darüber zeigt den entsprechenden Zustand: Auslenkung wie die Ladung, Geschwindigkeit wie der Strom.` };
  },
});

export const doppelspalt = schieber('doppelspalt', {
  felder: [{ id: 'l', name: 'Wellenlänge λ in nm', min: 400, max: 700, schritt: 10, wert: 630 }, { id: 'b', name: 'Spaltabstand b in mm', min: 0.1, max: 0.5, schritt: 0.05, wert: 0.25 }, { id: 'a', name: 'Abstand zum Schirm a in m', min: 1, max: 4, schritt: 0.1, wert: 2.5 }, { id: 'd', name: 'Punkt P auf dem Schirm in mm', min: -20, max: 20, schritt: 0.1, wert: 6.3 }], lauf: 'd',
  zeige: ({ l, b, a, d }) => {
    const ab = (l * 1e-9 * a) / (b * 1e-3) * 1000, s = ((b * 1e-3 * d * 1e-3) / a) * 1e9, k = s / l, I = Math.cos(PI * k) ** 2, r = Math.abs(k - Math.round(k));
    return { svg: schirm(farbe(l), (x) => Math.cos((PI * x * 20) / ab) ** 2, 480), graph: `titel Helligkeit\ngroesse 480 210\nx -20 20 5\ny 0 1.25 0.5\nohne\nachse d in mm ; Helligkeit\nf cos(${PI / ab}*x)^2\npunkt.2 ${d} ${I} P`,
      text: `Abstand benachbarter heller Streifen λa/b = <b>${g3(ab)} mm</b>. Gangunterschied in P: b·sin α = <b>${g3(s)} nm</b> = ${de(k)}·λ. ${r < 0.06 ? `Ganzzahliges Vielfaches: <b>Maximum ${Math.abs(Math.round(k))}. Ordnung</b>.` : Math.abs(r - 0.5) < 0.06 ? '<b>Halbzahlig: Auslöschung</b>.' : 'Dazwischen: teilweise Verstärkung.'} (Vereinfacht: Alle Streifen sind gleich hell, die Beugung am Einzelspalt fehlt.)` };
  },
});

export const gitter = schieber('gitter', {
  felder: [{ id: 'q', name: 'Lichtquelle', wert: 'm', wahl: [['m', 'eine Wellenlänge (LED, Laser)'], ['w', 'weißes Licht']] }, { id: 'l', name: 'Wellenlänge λ in nm', min: 400, max: 700, schritt: 5, wert: 530 }, { id: 'n', name: 'Striche pro mm', min: 50, max: 800, schritt: 50, wert: 300 }], lauf: 'l',
  zeige: ({ l, n }, { q }) => {
    const b = 1e6 / n, max = Math.floor(b / l + 1e-9), win = (k: number, w: number) => (k * w) / b, pos = (x: number) => 240 + 235 * (Math.asin(x) / (PI / 2));
    let s = ''; if (q === 'w') { for (let k = 1; k * 400 < b && k < 12; k++) for (let w = 400; w <= 700; w += 4) if (win(k, w) < 1) for (const v of [-1, 1]) s += `<rect x="${pos(v * win(k, w)).toFixed(1)}" y="5" width="3" height="50" fill="rgb(${farbe(w)})" opacity="0.75"/>`; s += '<rect x="238" y="5" width="4" height="50" fill="#fff"/>'; }
    else for (let k = -max; k <= max; k++) s += `<rect x="${(pos(win(k, l)) - 1.5).toFixed(1)}" y="5" width="3" height="50" fill="rgb(${farbe(l)})"/>`;
    const st = Array.from({ length: Math.min(max, 5) }, (_, i) => i + 1);
    const str = st.flatMap((k) => { const w = Math.asin(win(k, l)); return [1, -1].map((v) => `strecke 0 0 ${3 * Math.cos(w)} ${v * 3 * Math.sin(w)}${v > 0 ? ` ` : ''}\ntext.1 ${3.25 * Math.cos(w)} ${v * 3.25 * Math.sin(w)} ${k}`); }).join('\n');
    return { svg: `<svg class="dia" viewBox="0 0 480 60" style="max-width:480px" role="img" aria-label="Schirmbild, Winkel von −90 bis 90 Grad"><rect width="480" height="60" rx="4" fill="#0b0f14"/>${s}</svg>`, graph: `titel Strahlen hinter dem Gitter\nleer\ngroesse 400 330\nx -1 3.8\ny -3.5 3.5\nstrich.4 0 -3 0 3\npfeil.4 -0.9 0 -0.1 0\nstrecke 0 0 3 0\ntext.1 3.25 -0.05 0\n${str}`,
      text: `Gitterkonstante b = 1 mm / ${n} = <b>${g3(b / 1000)} µm</b>. ${max ? `sin α<sub>k</sub> = k·λ/b: ${st.map((k) => `α<sub>${k}</sub> = <b>${de((Math.asin(win(k, l)) * 180) / PI, 1)}°</b>`).join(', ')}. ` : ''}${max ? `Größte Ordnung für ${l} nm: ${max}.` : 'Es gibt nur die nullte Ordnung, weil λ größer als b ist.'} ${q === 'w' ? 'Weißes Licht: In der Mitte bleibt es weiß, außen entstehen Spektren mit Violett innen und Rot außen. Die Strahlen unten gehören zur eingestellten Wellenlänge.' : `Farbe: ${licht(l)}.`}` };
  },
});

export const roentgen = schieber('roentgen', {
  felder: [{ id: 'U', name: 'Röhrenspannung U in kV', min: 10, max: 60, wert: 35 }, { id: 'm', name: 'Anode', wert: 'mo', wahl: [['mo', 'Molybdän'], ['cu', 'Kupfer'], ['w', 'nur Bremsspektrum']] }], lauf: 'U',
  zeige: ({ U }, { m }) => {
    const lm = (h * c) / (e * U * 1e3) * 1e12, k = m === 'mo' ? { a: 71, b: 63.2, U: 20 } : m === 'cu' ? { a: 154.1, b: 139.2, U: 9 } : null, f = `(${U}/60)^2*9.5*(${lm}/x)^2*(1-${lm}/x)*4`, F = (x: number) => (U / 60) ** 2 * 9.5 * (lm / x) ** 2 * (1 - lm / x) * 4, an = k && U > k.U, ho = an ? Math.min(6, (U - k.U) * 0.2) : 0;
    return { graph: `x 0 200 20\ny 0 10 5\nohne\nachse λ ; Intensität\nf ${f} ; ${lm} 200\n${an ? `f.2 ${F(k.a)}+${ho}*e^(-((x-${k.a})/1)^2) ; ${k.a - 3} ${k.a + 3}\nf.2 ${F(k.b)}+${ho * 0.35}*e^(-((x-${k.b})/1)^2) ; ${k.b - 3} ${k.b + 3}\ntext.2 ${k.a + 8} ${F(k.a) + ho * 0.9} Kα\ntext.2 ${k.b - 7} ${F(k.b) + ho * 0.4} Kβ` : ''}\npunkt.3 ${lm} 0 λmin`,
      text: `Ein Elektron hat höchstens die Energie e·U = ${de(U)} keV. Kürzeste Wellenlänge λ<sub>min</sub> = hc/(eU) = <b>${de(lm, 1)} pm</b>. ${an ? `Dazu kommen Linien des Anodenmaterials: K<sub>α</sub> bei ${de(k.a, 1)} pm, K<sub>β</sub> bei ${de(k.b, 1)} pm. Ihre Lage hängt nicht von U ab.` : k ? `Für die charakteristischen Linien sind mindestens ${k.U} kV nötig, um ein Elektron aus der K-Schale zu schlagen.` : 'Das Bremsspektrum ist kontinuierlich.'} (Verlauf schematisch, λ<sub>min</sub> und Linienlagen berechnet.)` };
  },
});

export const einzelelektronen = schieber('einzelelektronen', {
  felder: [{ id: 'm', name: 'Experiment', wert: 'i', wahl: [['i', 'beide Spalte offen'], ['w', 'beide offen, Weg wird gemessen'], ['e', 'nur linker Spalt offen'], ['k', 'Kugeln durch zwei Schlitze']] }, { id: 'n', name: 'Zahl der Nachweise', min: 0, max: 3000, schritt: 10, wert: 200 }, { id: 's', name: 'Durchgang Nr.', min: 1, max: 20, wert: 1 }], lauf: 'n',
  zeige: ({ n, s }, { m }) => {
    const G = (x: number, a: number, b: number) => Math.exp(-(((x - a) / b) ** 2)), P = (x: number) => (m === 'i' ? Math.cos(2.6 * x) ** 2 * G(x, 0, 3) : m === 'w' ? 0.5 * G(x, 0, 3) : m === 'e' ? 0.5 * G(x, 0, 3) : 0.7 * (G(x, -1.6, 0.8) + G(x, 1.6, 0.8))), r = zufall(s * 7919), punkte: [number, number][] = [], zahl = Array(48).fill(0);
    while (punkte.length < n) { const x = -6 + 12 * r(), y = r(); if (r() < P(x) / 1.02) { punkte.push([x, y]); zahl[Math.min(47, Math.floor((x + 6) * 4))]++; } }
    const mz = Math.max(...zahl, 1);
    return { svg: `<svg class="dia" viewBox="0 0 480 130" style="max-width:480px" role="img" aria-label="Schirm mit ${n} Nachweisen"><rect width="480" height="130" rx="4" fill="#0b0f14"/><path fill="#7fe3b0" d="${punkte.map(([x, y]) => `M${((x + 6) * 40).toFixed(1)} ${(5 + y * 120).toFixed(1)}h2v2h-2z`).join('')}"/></svg>`,
      graph: `titel Häufigkeit\ngroesse 480 190\nx -6 6 2\ny 0 ${mz * 1.2}\nohne\nachse Ort ; Anzahl\n${zahl.map((z, i) => (z ? `balken ${-5.875 + i / 4} ${z} 0.23` : '')).join('\n')}`,
      text: `<b>${n}</b> Nachweise. ${n < 40 ? 'Jedes Objekt trifft an genau einem Punkt auf. Ein Muster ist noch nicht zu erkennen, der nächste Ort ist nicht vorhersagbar.' : m === 'i' ? 'Aus vielen zufälligen Einzelpunkten entsteht ein Interferenzmuster, obwohl immer nur ein Quantenobjekt unterwegs ist.' : m === 'w' ? 'Sobald der Weg gemessen wird, verschwindet die Interferenz. Es bleibt die Summe der Verteilungen beider Einzelspalte.' : m === 'e' ? 'Ein Spalt allein ergibt eine breite Verteilung ohne Streifen.' : 'Klassische Kugeln sammeln sich hinter den beiden Schlitzen, ohne Interferenz.'} Stell „Durchgang Nr.“ um: Die Punkte liegen anders, das Muster bleibt.` };
  },
});

export const topf = schieber('topf', {
  felder: [{ id: 'n', name: 'Quantenzahl n', min: 1, max: 6, wert: 2 }, { id: 'L', name: 'Topfbreite L in nm', min: 0.2, max: 2, schritt: 0.05, wert: 0.5 }, { id: 'a', name: 'Bereich von x/L =', min: 0, max: 1, schritt: 0.05, wert: 0 }, { id: 'b', name: 'bis x/L =', min: 0, max: 1, schritt: 0.05, wert: 0.25 }], lauf: 'n',
  zeige: ({ n, L, a, b }) => {
    const E = ((h * h) / (8 * me * (L * 1e-9) ** 2) / e) * n * n, S = (x: number) => x - Math.sin(2 * n * PI * x) / (2 * n * PI), p = Math.max(0, S(b) - S(a));
    return { graph: `titel Wellenfunktion im Topf\nx -0.1 1.1 0.25\ny -1.3 1.5 0.5\nohne\nachse x ; ψ\n${b > a ? `flaeche.2 sin(${n * PI}*x)^2 ; ${a} ${b}\n` : ''}f sin(${n * PI}*x) ; 0 1 | ψ\nf.2 sin(${n * PI}*x)^2 ; 0 1\nstrecke.4 0 -1.3 0 1.5\nstrecke.4 1 -1.3 1 1.5`,
      text: `Es passen ${n} halbe Wellen in den Topf: λ = 2L/n = ${g3((2 * L) / n)} nm. Energie E<sub>${n}</sub> = n²h²/(8mL²) = <b>${g3(E)} eV</b>${n > 1 ? ` = ${n * n}·E₁` : ''}. Orange: |ψ|², ${n} ${n === 1 ? 'Bauch' : 'Bäuche'}, ${n - 1} Knoten im Inneren. Wahrscheinlichkeit für den Nachweis im markierten Bereich: <b>${de(p * 100, 1)} %</b> (klassisch ${de(Math.max(0, b - a) * 100, 0)} %).` };
  },
});

/** Gebundene Zustände im Topf mit der Tiefe V (eV) und der Breite L (nm): Energien in eV */
export function endlichE(V: number, L: number) {
  const K = (h / (2 * PI)) ** 2 / (2 * me) / e * 1e18, z0 = (L / 2) * Math.sqrt(V / K), r: number[] = [];
  for (let i = 0; i * PI / 2 < z0; i++) { let a = i * PI / 2 + 1e-9, b = Math.min(z0, ((i + 1) * PI) / 2 - 1e-9); const f = (z: number) => (i % 2 ? -z / Math.tan(z) : z * Math.tan(z)) - Math.sqrt(Math.max(0, z0 * z0 - z * z)); for (let j = 0; j < 60; j++) { const m = (a + b) / 2; if (f(m) > 0) b = m; else a = m; } r.push(((2 * a) / L) ** 2 * K); }
  return r;
}
export const endlich = schieber('endlich', {
  felder: [{ id: 'V', name: 'Tiefe des Topfs in eV', min: 1, max: 30, wert: 10 }, { id: 'L', name: 'Breite L in nm', min: 0.2, max: 1.5, schritt: 0.05, wert: 0.6 }, { id: 'n', name: 'Zustand n', min: 1, max: 8, wert: 2 }], lauf: 'V',
  zeige: ({ V, L, n }) => {
    const E = endlichE(V, L), i = Math.min(n, E.length) - 1, K = (h / (2 * PI)) ** 2 / (2 * me) / e * 1e18, k = Math.sqrt(E[i] / K), q = Math.sqrt(Math.max(1e-6, V - E[i]) / K), H = V * 1.25, s = H * 0.1, R = i % 2 ? Math.sin((k * L) / 2) : Math.cos((k * L) / 2), t = i % 2 ? 'sin' : 'cos', un = ((h * h) / (8 * me * (L * 1e-9) ** 2) / e) * (i + 1) ** 2;
    const innen = i % 2 ? L / 2 - Math.sin(k * L) / (2 * k) : L / 2 + Math.sin(k * L) / (2 * k), aus = (R * R) / q, P = aus / (innen + aus);
    return { graph: `titel Topf mit endlich hohen Wänden\nx -1.6 1.6\ny ${-H * 0.12} ${H}\nachse x in nm ; E in eV\nstrecke.4 -1.6 ${V} ${-L / 2} ${V}\nstrecke.4 ${-L / 2} ${V} ${-L / 2} 0\nstrecke.4 ${-L / 2} 0 ${L / 2} 0\nstrecke.4 ${L / 2} 0 ${L / 2} ${V}\nstrecke.4 ${L / 2} ${V} 1.6 ${V}\n${E.map((w, j) => `strich${j === i ? '.2' : '.3'} ${-L / 2} ${w} ${L / 2} ${w}`).join('\n')}\nf ${E[i]}+${s}*${t}(${k}*x) ; ${-L / 2} ${L / 2}\nf ${E[i]}+${s * R}*e^(${-q}*(x-${L / 2})) ; ${L / 2} 1.6\nf ${E[i]}+${s * R * (i % 2 ? -1 : 1)}*e^(${q}*(x+${L / 2})) ; -1.6 ${-L / 2}`,
      text: `${E.length === 1 ? 'Es gibt nur <b>einen</b> gebundenen Zustand' : `Es gibt <b>${E.length}</b> gebundene Zustände`}: ${E.slice(0, 6).map((w) => de(w)).join('; ')}${E.length > 6 ? '; …' : ''} eV.${n > E.length ? ` n = ${n} ist nicht gebunden, gezeigt wird n = ${i + 1}.` : ''} E<sub>${i + 1}</sub> = <b>${de(E[i])} eV</b>, im unendlich hohen Topf wären es ${de(un)} eV. Die Wellenfunktion ragt in die Wände: Mit <b>${de(P * 100, 1)} %</b> Wahrscheinlichkeit wird das Elektron dort nachgewiesen, wo es klassisch nicht sein dürfte.` };
  },
});

/** Löst die Schrödingergleichung −K·ψ'' + V·ψ = E·ψ auf [x0; x1] numerisch, ψ ist an beiden Rändern 0. Energien in eV, Längen in nm. */
export function zustand(V: (x: number) => number, x0: number, x1: number, n: number, lo: number, hi: number, N = 1600) {
  const K = (h / (2 * PI)) ** 2 / (2 * me) / e * 1e18, d = (x1 - x0) / N, v = Array.from({ length: N + 1 }, (_, i) => V(x0 + i * d));
  const lauf = (E: number, rueck = false) => { const y = [0, 1e-9]; let kn = 0; const g = (i: number) => ((v[rueck ? N - i : i] - E) * d * d) / (12 * K); for (let i = 1; i < N; i++) { let q = (2 * y[i] * (1 + 5 * g(i)) - (i > 1 ? y[i - 1] * (1 - g(i - 1)) : 0)) / (1 - g(i + 1)); if (Math.abs(q) > 1e60) { for (let j = 0; j <= i; j++) y[j] /= 1e60; q /= 1e60; } y.push(q); if (q * y[i] < 0) kn++; } return { y, kn }; };
  for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (lauf(m).kn >= n) hi = m; else lo = m; }
  const E = (lo + hi) / 2, a = lauf(E).y, b = lauf(E, true).y.reverse(); let t = 1; for (let i = 1; i < N; i++) if (v[i] < E) t = i; // von links und rechts rechnen, am rechten Umkehrpunkt zusammensetzen
  const mi = Math.min(t, N - 2), f = a[mi] / (b[mi] || 1e-300), y = a.map((q, i) => (i <= mi ? q : b[i] * f)), mx = Math.max(...y.map(Math.abs));
  return { E, x: y.map((_, i) => x0 + i * d), y: y.map((q) => q / mx) };
}
export const potentiale = schieber('potentiale', {
  felder: [{ id: 'p', name: 'Potential', wert: 'd', wahl: [['d', 'Doppeltopf (zwei Atome)'], ['c', 'Coulomb-Potential (Atomkern)'], ['o', 'Parabel (Schwingung)']] }, { id: 'n', name: 'Zustand n', min: 1, max: 4, wert: 1 }, { id: 's', name: 'nur Doppeltopf: Abstand der Töpfe in nm', min: 0, max: 0.5, schritt: 0.02, wert: 0.1 }], lauf: 's',
  zeige: ({ n, s }, { p }) => {
    const L = 0.3, T = 15, top = (x: number) => (Math.abs(Math.abs(x) - s / 2 - L / 2) <= L / 2 + 1e-9 ? 0 : T);
    const [V, a, b, lo, hi, yu, yo, st] = p === 'd' ? [top, -1.1, 1.1, 0, T, 0, 18, 5] as const : p === 'c' ? [(x: number) => -1.43996 / Math.max(x, 1e-6), 0, n < 3 ? 1.6 : 3.4, -40, 0, -16, 3, 5] as const : [(x: number) => 20 * x * x, -1.4, 1.4, 0, 40, 0, 22, 5] as const;
    const z = zustand(V, a, b, n, lo, hi), H = (yo - yu) * 0.11, alle4 = Array.from({ length: 4 }, (_, i) => (i + 1 === n ? z.E : zustand(V, a, b, i + 1, lo, hi, 800).E)), ex = p === 'c' ? 1.6 : b;
    const poly = (g: (i: number) => number, kl: string) => { let q = ''; const m = 8; for (let i = 0; i + m < z.x.length; i += m) { if (z.x[i + m] > ex) break; const u = g(i), w = g(i + m); if (u >= yu && w >= yu && u <= yo && w <= yo) q += `strecke${kl} ${z.x[i]} ${u} ${z.x[i + m]} ${w}\n`; } return q; };
    const da = alle4.map((E, i) => ({ E, i })).filter(({ E }) => p !== 'd' || E < T - 0.01), gibt = p !== 'd' || z.E < T - 0.01;
    const wand = p === 'd' ? (s > 0 ? `strecke.4 ${a} ${T} ${-s / 2 - L} ${T}\nstrecke.4 ${-s / 2 - L} ${T} ${-s / 2 - L} 0\nstrecke.4 ${-s / 2 - L} 0 ${-s / 2} 0\nstrecke.4 ${-s / 2} 0 ${-s / 2} ${T}\nstrecke.4 ${-s / 2} ${T} ${s / 2} ${T}\nstrecke.4 ${s / 2} ${T} ${s / 2} 0\nstrecke.4 ${s / 2} 0 ${s / 2 + L} 0\n` : `strecke.4 ${a} ${T} ${-L} ${T}\nstrecke.4 ${-L} ${T} ${-L} 0\nstrecke.4 ${-L} 0 ${L} 0\n`) + `strecke.4 ${s / 2 + L} 0 ${s / 2 + L} ${T}\nstrecke.4 ${s / 2 + L} ${T} ${b} ${T}\n` : poly((i) => V(z.x[i]), '.4');
    const einzel = p === 'd' ? zustand((x) => (Math.abs(x) <= L / 2 ? 0 : T), -1.1, 1.1, 1, 0, T, 800).E : 0;
    return { graph: `titel Potential und Wellenfunktion\nx ${a} ${ex} ${p === 'c' ? 0.4 : 0.5}\ny ${yu} ${yo} ${st}\nachse ${p === 'c' ? 'r' : 'x'} in nm ; E in eV\n${wand}${da.map(({ E, i }) => `strich.${i + 1 === n ? 2 : 3} ${a} ${E} ${ex} ${E}`).join('\n')}\n${gibt ? poly((i) => z.E + z.y[i] * H, '') : ''}`,
      text: `${gibt ? `Zustand ${n}: E = <b>${g3(z.E)} eV</b>. ` : `Einen gebundenen Zustand ${n} gibt es hier nicht. `}Niveaus: ${da.map(({ E }) => g3(E)).join('; ')} eV. ` + (p === 'd' ? `Ein einzelner Topf hätte sein tiefstes Niveau bei ${g3(einzel)} eV. ${s > 0.3 ? 'Weit getrennt haben beide Töpfe fast dieselbe Energie, die Niveaus liegen praktisch doppelt.' : 'Das Niveau spaltet sich auf: Zustand 1 liegt tiefer, dort ist das Elektron auch zwischen den Töpfen zu finden. Das bindet.'} (Modell mit einem Elektron, 15 eV tief, 0,3 nm breit.)` : p === 'c' ? 'Der Trichter wird nach oben breiter, die Niveaus rücken zusammen: −13,6 eV/n². Gezeigt sind die s-Zustände mit der Funktion r·ψ(r).' : 'Die Niveaus haben alle denselben Abstand. So beschreibt man zum Beispiel schwingende Moleküle.') + ' Die App löst die Gleichung numerisch.' };
  },
});

export const wasserstoff = schieber('wasserstoff', {
  felder: [{ id: 'm', name: 'oberes Niveau', min: 2, max: 7, wert: 3 }, { id: 'n', name: 'unteres Niveau', min: 1, max: 6, wert: 2 }], lauf: 'm',
  zeige: ({ m, n }) => {
    const E = (k: number) => -13.6 / k ** 2, y = (k: number) => -14 + 14 * (1 - 1 / k ** 2), ok = m > n, l = ok ? 1239.84 / (E(m) - E(n)) : 0, sicht = l >= 380 && l <= 750;
    return { svg: ok ? schirm(sicht ? farbe(l) : '120,120,120', (x) => (Math.abs(x) < 0.015 ? 1 : 0)) : '', graph: `titel Energieniveaus des Wasserstoffatoms\nleer\ngroesse 420 340\nx 0 10\ny -14.8 1.2\n${[1, 2, 3, 4, 5, 6, 7].map((k) => `strecke.${k === m || k === n ? 1 : 4} 2 ${y(k)} 8 ${y(k)}${k < 5 ? `\ntext 1.1 ${y(k) - 0.2} n = ${k}\ntext 9 ${y(k) - 0.2} ${de(E(k))} eV` : ''}`).join('\n')}\nstrich.4 2 0 8 0\ntext.4 9 0.25 0 eV\n${ok ? `pfeil.2 5 ${y(m)} 5 ${y(n)}` : ''}`,
      text: ok ? `Übergang ${m} → ${n}: ΔE = E<sub>${m}</sub> − E<sub>${n}</sub> = ${de(E(m))} eV − (${de(E(n))} eV) = <b>${de(E(m) - E(n))} eV</b>. Wellenlänge hc/ΔE = <b>${de(l, 0)} nm</b> (${licht(l)}${sicht ? '' : ', für das Auge unsichtbar'}). Umgekehrt kann ein Photon mit genau dieser Energie das Atom von ${n} nach ${m} anregen.` : 'Für eine Emission muss das obere Niveau über dem unteren liegen.' };
  },
});

export const franckhertz = schieber('franckhertz', {
  felder: [{ id: 'g', name: 'Gas', wert: 'hg', wahl: [['hg', 'Quecksilber (4,9 eV)'], ['ne', 'Neon (rund 18,7 eV)']] }, { id: 'U', name: 'Beschleunigungsspannung U in V', min: 0, max: 60, schritt: 0.5, wert: 7 }, { id: 'v', name: 'Gegenspannung in V', min: 0.5, max: 3, schritt: 0.5, wert: 1.5 }], lauf: 'U',
  zeige: ({ U, v }, { g }) => {
    const A = g === 'hg' ? 4.9 : 18.7, max = g === 'hg' ? 30 : 60, w = Math.min(U, max), n = Math.floor(w / A), rest = w - n * A, I = (x: number) => { let i = 0; const s = A * 0.13; for (let j = -80; j <= 80; j++) { const q = x + (j / 80) * s * 2, r = q - Math.floor(Math.max(0, q) / A) * A, gew = Math.exp(-((j / 40) ** 2)); if (q > 0) i += gew * (0.18 + (r > v ? Math.min(1, (r - v) / (A * 0.45)) : 0)); } return (i / 70.6) * (x / max) * 9; };
    let k = ''; for (let i = 0; i < 180; i++) { const a = (max * i) / 180, b = (max * (i + 1)) / 180; k += `strecke${b <= w ? '' : '.4'} ${a} ${I(a)} ${b} ${I(b)}\n`; }
    const orte = Array.from({ length: n }, (_, i) => ((i + 1) * A) / (w || 1));
    return { svg: graph(`titel Röhre mit Stoßzonen\nleer\ngroesse 480 130\nx -0.12 1.32\ny -1.2 1.4\nstrecke.4 0 -0.8 0 0.8\nstrich.3 1 -0.8 1 0.8\nstrecke.4 1.2 -0.8 1.2 0.8\ntext.4 0 1.05 Kathode\ntext.3 1 1.05 Gitter\n${orte.map((x) => `flaeche.2 0.7 ; -0.7 ; ${Math.max(0, x - 0.02)} ${Math.min(1, x + 0.02)}`).join('\n')}\npfeil 0.02 0 ${rest > v ? 1.18 : 0.98} 0`),
      graph: `titel Franck-Hertz-Kurve\ngroesse 480 260\nx 0 ${max * 1.03} ${A}\ny 0 11 5\nachse U in V ; I\n${k}punkt.2 ${w} ${I(w)}`,
      text: `U = ${de(w)} V${U > max ? ' (Ende des Messbereichs)' : ''}. ${n === 0 ? 'Die Elektronen erreichen die Anregungsenergie nicht, alle Stöße sind elastisch.' : `Ein Elektron kann unterwegs <b>${n}-mal</b> ein Atom anregen (orange Zonen) und gibt jedes Mal ${de(A)} eV ab.`} Am Gitter bleiben ihm rund <b>${de(rest, 1)} eV</b>. ${rest > v ? 'Das reicht, um die Gegenspannung zu überwinden: Strom fließt.' : n ? 'Das reicht nicht gegen die Gegenspannung: Der Strom bricht ein.' : 'Das reicht noch nicht, um die Gegenspannung zu überwinden: Es fließt fast kein Strom.'} Der Abstand der Maxima beträgt ${de(A)} V. (Modellkurve, vereinfacht.)` };
  },
});

const Q: Record<string, [string, number]> = { u: ['u', 2], d: ['d', -1], s: ['s', -1], c: ['c', 2], b: ['b', -1] };
const HADRON: Record<string, string> = { uud: 'Proton', ddu: 'Neutron', uuu: 'Δ⁺⁺', ddd: 'Δ⁻', dsu: 'Λ oder Σ⁰', suu: 'Σ⁺', dds: 'Σ⁻', ssu: 'Ξ⁰', dss: 'Ξ⁻', sss: 'Ω⁻', cdu: 'Λc⁺ oder Σc⁺', 'u|d': 'π⁺', 'd|u': 'π⁻', 'u|s': 'K⁺', 's|u': 'K⁻', 'd|s': 'K⁰', 's|d': 'Anti-K⁰', 'c|c': 'J/ψ', 'c|d': 'D⁺', 'd|c': 'D⁻', 'c|u': 'D⁰', 'u|c': 'Anti-D⁰', 'u|b': 'B⁺', 'b|u': 'B⁻', 'b|b': 'Υ', 's|s': 'φ', 'u|u': 'π⁰ (Mischung aus uū und dd̄)', 'd|d': 'π⁰ (Mischung aus uū und dd̄)' };
const NAMEN = Object.fromEntries(Object.entries(HADRON).map(([k, v]) => [k.includes('|') ? k : [...k].sort().join(''), v]));
const wq = (id: string, name: string, wert: string) => ({ id, name, wert, wahl: Object.keys(Q).map((k) => [k, k] as [string, string]) });
export const quarks = schieber('quarks', {
  felder: [{ id: 'm', name: 'Baue ein', wert: 'b', wahl: [['b', 'Baryon (drei Quarks)'], ['m', 'Meson (Quark und Antiquark)']] }, wq('x', '1. Quark', 'u'), wq('y', '2. Quark (beim Meson: Antiquark)', 'u'), wq('z', '3. Quark (nur Baryon)', 'd')],
  zeige: (_, { m, x, y, z }) => {
    const bar = m === 'b', l = bar ? [x, y, z] : [x, y], lad = l.map((q, i) => Q[q][1] * (!bar && i ? -1 : 1)), S = lad.reduce((a, b) => a + b, 0) / 3, name = NAMEN[bar ? [...l].sort().join('') : l.join('|')], dr = (n: number) => `${n > 0 ? '+' : '−'}${Math.abs(n) === 1 ? '⅓' : '⅔'}`, ort = bar ? [[-1, 0.7], [1, 0.7], [0, -0.9]] : [[-1, 0], [1, 0]];
    return { graph: `titel Hadron\nleer\ngroesse 320 260\nx -3 3\ny -2.4 2.4\nkreis.4 0 0 2.1\n${ort.map(([a, b], i) => `kreis.${lad[i] > 0 ? 2 : 3} ${a} ${b} 0.6\ntext.${lad[i] > 0 ? 2 : 3} ${a} ${b} ${l[i]}${!bar && i ? '\u0305' : ''}\ntext.4 ${a} ${b - 0.42} ${dr(lad[i])}`).join('\n')}`,
      text: `Ladung ${lad.map(dr).join(' ')} = <b>${S > 0 ? '+' : ''}${de(S)} e</b>. Baryonenzahl ${bar ? '3·⅓ = <b>1</b>' : '⅓ − ⅓ = <b>0</b>'}. ${name ? `Das ist: <b>${name}</b>.` : 'Auch diese Kombination hat eine ganzzahlige Ladung.'} Alle Kombinationen aus drei Quarks oder Quark und Antiquark ergeben ganze Zahlen.` };
  },
});

export const KERNE: [string, number, number, number][] = [['H-2', 1, 2, 2.014102], ['H-3', 1, 3, 3.016049], ['He-3', 2, 3, 3.016029], ['He-4', 2, 4, 4.002602], ['Li-6', 3, 6, 6.015123], ['Li-7', 3, 7, 7.016003], ['Be-9', 4, 9, 9.012183], ['C-12', 6, 12, 12], ['N-14', 7, 14, 14.003074], ['O-16', 8, 16, 15.994915], ['Ne-20', 10, 20, 19.99244], ['Mg-24', 12, 24, 23.985042], ['Si-28', 14, 28, 27.976927], ['S-32', 16, 32, 31.972071], ['Ca-40', 20, 40, 39.962591], ['Fe-56', 26, 56, 55.934936], ['Ni-62', 28, 62, 61.928345], ['Kr-84', 36, 84, 83.911498], ['Sr-88', 38, 88, 87.905613], ['Mo-98', 42, 98, 97.905404], ['Sn-120', 50, 120, 119.902202], ['Ba-138', 56, 138, 137.905247], ['Nd-142', 60, 142, 141.907729], ['Au-197', 79, 197, 196.966569], ['Pb-208', 82, 208, 207.976652], ['U-235', 92, 235, 235.04393], ['U-238', 92, 238, 238.050788]];
const defekt = ([, Z, A, m]: (typeof KERNE)[number]) => Z * 1.007825 + (A - Z) * 1.008665 - m;
export const bindung = schieber('bindung', {
  felder: [{ id: 'i', name: 'Kern Nr.', min: 0, max: KERNE.length - 1, wert: 3 }], lauf: 'i',
  zeige: ({ i }) => {
    const k = KERNE[i], D = defekt(k), E = D * 931.494, w = (q: (typeof KERNE)[number]) => (defekt(q) * 931.494) / q[2];
    return { graph: `titel Bindungsenergie pro Nukleon\nx 0 250 50\ny 0 10 2\nachse A ; E pro Nukleon in MeV\n${KERNE.slice(1).map((q, j) => `strecke.4 ${KERNE[j][2]} ${w(KERNE[j])} ${q[2]} ${w(q)}`).join('\n')}\n${KERNE.map((q) => `punkt ${q[2]} ${w(q)}`).join('\n')}\npunkt.2 ${k[2]} ${w(k)} ${k[0]}`,
      text: `<b>${k[0]}</b>: ${k[1]} Protonen, ${k[2] - k[1]} Neutronen, Atommasse ${String(k[3]).replace('.', ',')} u. Massendefekt <b>${de(D, 6)} u</b>, Bindungsenergie ${de(E, 1)} MeV, pro Nukleon <b>${de(w(k))} MeV</b>. ${k[2] < 50 ? 'Leichte Kerne können durch Fusion Energie abgeben.' : k[2] < 70 ? 'Hier liegt das Maximum: Weder Spaltung noch Fusion liefert Energie.' : 'Schwerere Kerne liegen wieder tiefer: Bei der Spaltung sehr schwerer Kerne wird Energie frei.'}` };
  },
});

export const zerfall = schieber('zerfall', {
  felder: [{ id: 'N', name: 'Anfangszahl der Kerne', min: 25, max: 400, schritt: 25, wert: 100 }, { id: 'T', name: 'Halbwertszeit T in s', min: 2, max: 20, wert: 8 }, { id: 't', name: 'Zeit t in s', min: 0, max: 40, schritt: 0.5, wert: 8 }, { id: 's', name: 'Durchgang Nr.', min: 1, max: 20, wert: 1 }], lauf: 't',
  zeige: ({ N, T, t, s }) => {
    const r = zufall(s * 104729), z = Array.from({ length: N }, () => (-T * Math.log(1 - r())) / Math.LN2), da = (x: number) => z.filter((q) => q > x).length, sp = 25, g = 480 / sp;
    let l = ''; for (let i = 0; i < 80; i++) l += `strecke ${i / 2} ${da(i / 2)} ${(i + 1) / 2} ${da((i + 1) / 2)}\n`;
    return { svg: `<svg class="dia" viewBox="0 0 480 ${Math.ceil(N / sp) * g}" style="max-width:480px" role="img" aria-label="Kerne">${z.map((q, i) => `<circle class="g-p ${q > t ? 'g1' : 'g4'}" opacity="${q > t ? 1 : 0.25}" cx="${(i % sp) * g + g / 2}" cy="${Math.floor(i / sp) * g + g / 2}" r="6.5"/>`).join('')}</svg>`,
      graph: `titel Zerfallskurve\ngroesse 480 250\nx 0 41 5\ny 0 ${N * 1.12}\nachse t in s ; N\nf.2 ${N}*2^(-x/${T}) ; 0 40\n${l}strich.4 ${t} 0 ${t} ${N}\npunkt.3 ${t} ${da(t)}`,
      text: `Nach ${de(t)} s sind noch <b>${da(t)}</b> von ${N} Kernen da. Das Zerfallsgesetz sagt im Mittel ${de(N * 2 ** (-t / T), 1)} voraus (orange Kurve). Welcher Kern als Nächstes zerfällt, ist Zufall. Bei vielen Kernen weicht die Messung <b>prozentual</b> weniger ab: Vergleiche 25 und 400 Kerne, und probiere andere Durchgänge.` };
  },
});

export const kettenreaktion = schieber('kettenreaktion', {
  felder: [{ id: 'st', name: 'Steuerstäbe eingefahren in %', min: 0, max: 100, schritt: 5, wert: 50 }, { id: 'mo', name: 'Moderator', wert: 'j', wahl: [['j', 'Wasser ist da'], ['n', 'Wasser fehlt']] }, { id: 'g', name: 'Generation', min: 0, max: 20, wert: 8 }], lauf: 'g',
  zeige: ({ st, g }, { mo }) => {
    const k = +((1.25 - 0.5 * (st / 100)) * (mo === 'j' ? 1 : 0.35)).toFixed(4), N = (i: number) => 100 * k ** i, max = Math.max(160, N(g) * 1.15);
    return { graph: `titel Spaltungen pro Generation\nx -1 21 5\ny 0 ${max}\nachse Generation ; Spaltungen\n${Array.from({ length: g + 1 }, (_, i) => `balken${i === g ? '.2' : ''} ${i} ${N(i)} 0.8`).join('\n')}\nstrich.4 0 100 21 100`,
      text: `Jede Spaltung löst im Mittel k = <b>${de(k)}</b> weitere aus. Aus 100 Spaltungen werden nach ${g} Generationen <b>${de(N(g), 0)}</b>. ${Math.abs(k - 1) < 1e-6 ? '<b>Kritisch:</b> Die Leistung bleibt gleich, so läuft ein Reaktor.' : k > 1 ? '<b>Überkritisch:</b> Die Leistung wächst. Fahr die Steuerstäbe weiter ein.' : '<b>Unterkritisch:</b> Die Kettenreaktion erlischt.'}${mo === 'n' ? ' Ohne Wasser bleiben die Neutronen schnell und spalten kaum. Die Spaltprodukte geben trotzdem weiter Wärme ab.' : ''} (Zahlenwerte für k sind ein einfaches Modell.)` };
  },
});
export const konstanten = { h, c, e, me, u, mu0, eps0 };
