// Animationen für Wirtschaft und Recht: Modelle mit Reglern und Fallprüfungen zum Durchklicken
import { de, schieber } from './schieber';

const eur = (v: number) => { const r = Math.round(v); return (r < 0 ? '−' : '') + String(Math.abs(r)).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0€'; };
const pz = (v: number, n = 1) => de(v, n) + ' %';
const liste = (zeilen: [string, string, string?][]) => `<div class="tab"><table><tbody>${zeilen.map(([a, b, k]) => `<tr${k ? ` class="${k}"` : ''}><th>${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div>`;
const jn: [string, string][] = [['j', 'ja'], ['n', 'nein']];

export const breakeven = schieber('breakeven', {
  felder: [{ id: 'x', name: 'Menge', min: 0, max: 1000, schritt: 10, wert: 300 }, { id: 'F', name: 'Fixkosten in €', min: 1000, max: 20000, schritt: 500, wert: 8000 }, { id: 'v', name: 'variable Stückkosten in €', min: 5, max: 40, wert: 15 }, { id: 'p', name: 'Preis in €', min: 10, max: 60, wert: 35 }], lauf: 'x',
  zeige: ({ x, F, v, p }) => {
    const db = p - v, be = db > 0 ? F / db : Infinity, G = db * x - F, m = Math.max(p * 1000, F + v * 1000) / 1000, gx = G >= 0;
    const s = [1, 2, 5, 10, 20].find((k) => m / k <= 7)!;
    return { graph: `x 0 1080 200\ny 0 ${m * 1.08} ${s}\nachse Menge ; Tausend €\nf ${p / 1000}x ; 0 1000 | Erlös\nf.2 ${F / 1000}+${v / 1000}x ; 0 1000 | Kosten\n${be <= 1000 ? `punkt.3 ${be} ${(p * be) / 1000} Gewinnschwelle` : ''}\nstrecke.${gx ? 1 : 2} ${x} ${(p * x) / 1000} ${x} ${(F + v * x) / 1000}\nstrich.4 ${x} 0 ${x} ${Math.max(p * x, F + v * x) / 1000}`,
      text: `Deckungsbeitrag: ${p} € − ${v} € = <b>${db < 0 ? '−' : ''}${Math.abs(db)} €</b> pro Stück. ${db > 0 ? `Gewinnschwelle: ${eur(F)} : ${db} € = <b>${de(be, 1)} Stück</b>${be > 1000 ? ', das liegt über der Kapazität von 1000 Stück' : ''}. ` : 'Jedes Stück bringt keinen Beitrag zu den Fixkosten, es gibt keine Gewinnschwelle. '}Bei ${x} Stück: ${G >= 0 ? 'Gewinn' : 'Verlust'} <b>${eur(Math.abs(G))}</b>. ${db > 0 ? `Größter Gewinn bei 1000 Stück: ${eur(db * 1000 - F)}.` : ''}` };
  },
});

export const investition = schieber('investition', {
  felder: [{ id: 'A', name: 'A: Anschaffung in €', min: 20000, max: 200000, schritt: 5000, wert: 80000 }, { id: 'a', name: 'A: Überschuss vor Abschreibung pro Jahr in €', min: 5000, max: 80000, schritt: 1000, wert: 26000 }, { id: 'B', name: 'B: Anschaffung in €', min: 20000, max: 200000, schritt: 5000, wert: 120000 }, { id: 'b', name: 'B: Überschuss vor Abschreibung pro Jahr in €', min: 5000, max: 80000, schritt: 1000, wert: 33000 }, { id: 'n', name: 'Nutzungsdauer in Jahren', min: 3, max: 10, wert: 6 }], lauf: 'n',
  zeige: ({ A, a, B, b, n }) => {
    const ga = a - A / n, gb = b - B / n, ta = A / a, tb = B / b, y = [-A, -B, a * n - A, b * n - B].map((k) => k / 1000), lo = Math.min(...y), hi = Math.max(...y, 20), s = [10, 20, 50, 100, 200].find((k) => (hi - lo) / k <= 8)!;
    const w = (v: number) => (v === 0 ? 'gleich' : v > 0 ? 'A' : 'B');
    return { graph: `x 0 ${n + 0.8} 1\ny ${lo * 1.08} ${hi * 1.12} ${s}\nachse Jahre ; Tausend €\nf ${-A / 1000}+${a / 1000}x ; 0 ${n} | A\nf.2 ${-B / 1000}+${b / 1000}x ; 0 ${n} | B\n${ta <= n ? `punkt.3 ${ta} 0` : ''}\n${tb <= n ? `punkt.3 ${tb} 0` : ''}`,
      text: `${liste([['', '<b>A</b> | <b>B</b>'], ['Abschreibung pro Jahr', `${eur(A / n)} | ${eur(B / n)}`], ['Gewinn pro Jahr', `${eur(ga)} | ${eur(gb)}`], ['Amortisation', `${de(ta, 1)} Jahre | ${de(tb, 1)} Jahre`]])}Mehr Gewinn: <b>${w(Math.round(ga - gb))}</b>. Geld schneller zurück: <b>${w(tb - ta)}</b>. Die Linien zeigen, wie viel Geld seit dem Kauf zurückgeflossen ist. Restwert und Zinsen sind weggelassen.` };
  },
});

export const rentabilitaet = schieber('rentabilitaet', {
  felder: [{ id: 'q', name: 'Anteil Fremdkapital in %', min: 0, max: 90, schritt: 5, wert: 50 }, { id: 'r', name: 'Rendite des Unternehmens vor Zinsen in %', min: -4, max: 15, wert: 8 }, { id: 'i', name: 'Kreditzins in %', min: 1, max: 12, wert: 4 }], lauf: 'q',
  zeige: ({ q, r, i }) => {
    const K = 1000000, FK = (K * q) / 100, EK = K - FK, G = (K * r) / 100 - (FK * i) / 100, ek = (G / EK) * 100;
    const f = `(${r}-x/100*${i})/(1-x/100)`, e90 = (r - 0.9 * i) / 0.1, hi = Math.max(r, e90, 5), lo = Math.min(0, r, e90), s = [2, 5, 10, 20, 50].find((k) => (hi - lo) / k <= 7)!;
    return { graph: `x 0 98 10\ny ${lo * 1.1} ${hi * 1.1} ${s}\nachse Fremdkapital in % ; Rentabilität in %\nf ${f} ; 0 90\nstrich.4 0 ${r} 90 ${r} | vor Zinsen\npunkt.2 ${q} ${ek}`,
      text: `Kapital 1 000 000 €, davon ${eur(EK)} Eigenkapital. Ergebnis vor Zinsen ${eur((K * r) / 100)}, Zinsen ${eur((FK * i) / 100)}, ${G < 0 ? 'Verlust' : 'Gewinn'} ${eur(Math.abs(G))}. Eigenkapitalrentabilität: <b>${pz(ek)}</b>. ${r > i ? 'Die Rendite liegt über dem Kreditzins: Mehr Fremdkapital hebt die Eigenkapitalrentabilität. Das Risiko steigt mit.' : r === i ? 'Rendite und Kreditzins sind gleich, Fremdkapital ändert nichts.' : 'Die Rendite liegt unter dem Kreditzins: Fremdkapital drückt die Eigenkapitalrentabilität.'}` };
  },
});

export const konjunkturzyklus = schieber('konjunkturzyklus', {
  felder: [{ id: 't', name: 'Zeit (ein Zyklus = 100)', min: 0, max: 200, wert: 20 }], lauf: 't',
  zeige: ({ t }) => {
    const x = (t / 100) * 6.2832, y = 2 + 0.25 * x + Math.sin(x), ph = ((t % 100) + 100) % 100;
    const n = ph < 13 || ph >= 87 ? 0 : ph < 38 ? 1 : ph < 63 ? 2 : 3;
    const P = [['Aufschwung', 'steigende Aufträge und Produktion', 'nimmt zu', 'noch hoch, beginnt zu sinken', 'steigen leicht'], ['Hochkonjunktur', 'hoch, wachsen aber kaum noch weiter', 'voll ausgelastet', 'niedrig, Arbeitskräfte knapp', 'steigen stark'], ['Abschwung', 'gehen zurück', 'nimmt ab', 'beginnt zu steigen, Kurzarbeit', 'steigen noch, aber langsamer'], ['Tiefphase', 'niedrig, erste Aufträge kommen zurück', 'gering', 'hoch', 'steigen kaum']][n];
    return { graph: `x 0 13.2 2\ny 0 7 1\nohne\nachse Zeit ; reales BIP\nf 2+0.25x+sin(x) ; 0 12.57\nf.4 2+0.25x ; 0 12.57 | Trend\npunkt.2 ${x} ${y}`,
      text: `Phase: <b>${P[0]}</b>${liste([['Aufträge (Frühindikator)', P[1]], ['Auslastung (Gegenwart)', P[2]], ['Arbeitslosigkeit (Spätindikator)', P[3]], ['Preise (Spätindikator)', P[4]]])}Modell mit gleichmäßigen Wellen. In Wirklichkeit sind Dauer und Stärke jedes Mal anders.` };
  },
});

export const verwendung = schieber('verwendung', {
  felder: [{ id: 'C', name: 'Konsum C in Mrd. €', min: 1000, max: 3000, schritt: 50, wert: 2200 }, { id: 'I', name: 'Investitionen I', min: 200, max: 1500, schritt: 50, wert: 850 }, { id: 'G', name: 'Konsum des Staats G', min: 200, max: 1500, schritt: 50, wert: 950 }, { id: 'X', name: 'Exporte Ex', min: 0, max: 2500, schritt: 50, wert: 1700 }, { id: 'M', name: 'Importe Im', min: 0, max: 2500, schritt: 50, wert: 1550 }], lauf: 'X',
  zeige: ({ C, I, G, X, M }) => {
    const A = X - M, B = C + I + G + A, d = B - 4150;
    return { graph: `x 0 4.2 1\ny ${Math.min(0, A * 1.15)} 3200 500\nohne\nachse  ; Mrd. €\nbalken 0.3 ${C} 0.5\nbalken.2 1.2 ${I} 0.5\nbalken.3 2.1 ${G} 0.5\nbalken.4 3 ${A} 0.5\ntext 0.55 ${C + 120} C\ntext 1.45 ${I + 120} I\ntext 2.35 ${G + 120} G\ntext 3.25 ${Math.max(A, 0) + 120} Ex−Im`,
      text: `BIP = ${C} + ${I} + ${G} + (${X} − ${M}) = <b>${B} Mrd. €</b>. Außenbeitrag: ${A < 0 ? '−' : ''}${Math.abs(A)} Mrd. €. Gegenüber dem Startwert von 4150 Mrd. €: ${d === 0 ? 'keine Änderung' : `<b>${d > 0 ? '+' : '−'}${pz(Math.abs(d / 41.5))}</b>, ${d > 0 ? 'expansiv' : 'kontraktiv'}`}. ${A < 0 ? 'Das Land importiert mehr, als es exportiert.' : ''}` };
  },
});

export const multiplikator = schieber('multiplikator', {
  felder: [{ id: 'n', name: 'Runde', min: 1, max: 12, wert: 1 }, { id: 'c', name: 'Anteil, der wieder für inländische Güter ausgegeben wird, in %', min: 10, max: 80, schritt: 5, wert: 50 }, { id: 'g', name: 'Staatsauftrag in Mrd. €', min: 1, max: 20, wert: 10 }], lauf: 'n',
  zeige: ({ n, c, g }) => {
    const q = c / 100, r = Array.from({ length: n }, (_, k) => g * q ** k), S = r.reduce((a, b) => a + b, 0), E = g / (1 - q);
    return { graph: `x 0.4 12.9 1\ny 0 ${g * 1.12} ${g > 10 ? 5 : g > 4 ? 2 : 1}\nachse Runde ; Mrd. €\n${r.map((v, k) => `balken${k ? '.2' : ''} ${k + 0.65} ${v} 0.7`).join('\n')}`,
      text: `Runde ${n}: zusätzliche Einkommen von ${de(r[n - 1], 2)} Mrd. €. Bisher zusammen <b>${de(S, 2)} Mrd. €</b>, am Ende höchstens ${g} : (1 − ${de(q)}) = <b>${de(E, 2)} Mrd. €</b>. ${c < 35 ? 'Es wird viel gespart, versteuert oder importiert, der Impuls verpufft schnell.' : 'Jede Runde ist kleiner, weil ein Teil gespart, versteuert oder für Importe ausgegeben wird.'} Modellannahme: freie Kapazitäten, feste Preise und Zinsen.` };
  },
});

export const umlage = schieber('umlage', {
  felder: [{ id: 'r', name: 'Rentner je 100 Beitragszahler', min: 25, max: 90, wert: 50 }, { id: 'n', name: 'Durchschnittsrente in % des Durchschnittslohns', min: 30, max: 60, wert: 48 }, { id: 'z', name: 'Bundeszuschuss in % der Ausgaben', min: 0, max: 50, schritt: 5, wert: 25 }], lauf: 'r',
  zeige: ({ r, n, z }) => {
    const b = (r / 100) * n * (1 - z / 100), hi = Math.max(20, 0.9 * n * (1 - z / 100)) * 1.1, F = 18.6 / ((r / 100) * (1 - z / 100));
    return { graph: `x 20 95 10\ny 0 ${hi} 5\nachse Rentner je 100 Zahler ; Beitragssatz in %\nf ${(n * (1 - z / 100)) / 100}x ; 25 90\nstrich.4 20 18.6 90 18.6 | 18,6 %\npunkt.2 ${r} ${b}`,
      text: `Nötiger Beitragssatz: ${de(r / 100)} · ${n} % · ${de(1 - z / 100)} = <b>${pz(b)}</b>. Auf einen Rentner kommen ${de(100 / r, 1)} Beitragszahler. Bliebe der Beitrag bei 18,6 %, könnte die Durchschnittsrente <b>${pz(F)}</b> des Durchschnittslohns betragen. Vereinfachtes Modell: Alle zahlen vom vollen Lohn, Rücklagen und andere Ausgaben fehlen.` };
  },
});

export const lohn = schieber('lohn', {
  felder: [{ id: 'l', name: 'Lohnerhöhung in %', min: 0, max: 10, schritt: 0.5, wert: 5 }, { id: 'i', name: 'Inflationsrate in %', min: 0, max: 8, schritt: 0.5, wert: 2.5 }, { id: 'p', name: 'Produktivitätszuwachs in %', min: 0, max: 4, schritt: 0.5, wert: 1 }], lauf: 'l',
  zeige: ({ l, i, p }) => {
    const R = ((1 + l / 100) / (1 + i / 100) - 1) * 100, L = ((1 + l / 100) / (1 + p / 100) - 1) * 100, v = i + p;
    return { graph: `x 0 3.2 1\ny ${Math.min(-1, R, L) * 1.25} 11 2\nohne\nachse  ; %\nbalken 0.2 ${l} 0.5\nbalken.3 1.1 ${R} 0.5\nbalken.2 2 ${L} 0.5\ntext 0.45 ${Math.max(l, 0) + 0.6} Lohn\ntext 1.35 ${Math.max(R, 0) + 0.6} Reallohn\ntext 2.25 ${Math.max(L, 0) + 0.6} Stückkosten`,
      text: `Reallohn: <b>${R >= 0 ? '+' : ''}${pz(R)}</b>, Lohnstückkosten: <b>${L >= 0 ? '+' : ''}${pz(L)}</b> (genau gerechnet, die Faustregel gibt ${de(l - i, 1)} und ${de(l - p, 1)}). Orientierungsgröße Inflation + Produktivität: ${pz(v)}. ${l > v ? 'Der Abschluss liegt darüber: Er verteilt zugunsten der Beschäftigten um, das Kostenargument wird wichtiger.' : l === v ? 'Der Abschluss ist verteilungsneutral.' : 'Der Abschluss liegt darunter: Die Unternehmen werden entlastet, das Kaufkraftargument fällt schwächer aus.'}` };
  },
});

export const kaufhandlung = schieber('kaufhandlung', {
  felder: [{ id: 's', name: 'Schritt', min: 0, max: 5, wert: 0 }], lauf: 's',
  zeige: ({ s }) => {
    const T = ['Vera besitzt ein Fahrrad, das ihr gehört. Karl hat 200 €.', '<b>Antrag:</b> Vera bietet Karl das Rad für 200 € an (§ 145 BGB). Noch gibt es keinen Vertrag.', '<b>Annahme:</b> Karl sagt „einverstanden“. Damit steht der <b>Kaufvertrag</b> (§ 433 BGB). Es entstehen nur Pflichten, das Rad gehört weiter Vera.', '<b>Übereignung des Rads</b> (§ 929 S. 1 BGB): Beide sind sich einig, Vera übergibt es. Jetzt wird Karl Eigentümer, obwohl er noch nicht bezahlt hat.', '<b>Übereignung des Geldes</b> (§ 929 S. 1 BGB): Karl übergibt die Scheine, Vera wird ihre Eigentümerin.', 'Alle Pflichten sind erfüllt (§ 362 I BGB). <b>Drei Rechtsgeschäfte</b>: ein Verpflichtungs- und zwei Verfügungsgeschäfte.'];
    const pf = s < 2 ? 'keine' : s === 2 ? 'Vera: Rad übereignen und übergeben. Karl: zahlen und abnehmen' : s === 3 ? 'nur noch Karl: zahlen' : 'alle erfüllt';
    return { svg: liste([['Eigentümer des Rads', s >= 3 ? 'Karl' : 'Vera'], ['Eigentümer des Geldes', s >= 4 ? 'Vera' : 'Karl'], ['Kaufvertrag', s >= 2 ? 'geschlossen' : 'noch nicht'], ['offene Pflichten', pf]]), text: T[s] };
  },
});

export const gutachten = schieber('gutachten', {
  felder: [{ id: 'f', name: 'Fall', wert: 'k', wahl: [['k', 'Kaufpreis verlangen'], ['h', 'Fahrrad herausverlangen']] }, { id: 's', name: 'Satz', min: 1, max: 8, wert: 1 }], lauf: 's',
  zeige: ({ s }, { f }) => {
    const F: Record<string, [string, [string, string][]]> = {
      k: ['Mia sagt zu Jo: „Mein Rucksack für 30 €?“ Jo: „Gekauft!“ Jo zahlt nicht. Beide sind volljährig.', [['Obersatz', 'Mia könnte gegen Jo einen Anspruch auf Zahlung von 30 € aus § 433 II BGB haben.'], ['Voraussetzung', 'Dazu müsste zwischen beiden ein Kaufvertrag bestehen.'], ['Definition', 'Ein Vertrag kommt durch zwei übereinstimmende Willenserklärungen zustande, Antrag und Annahme (§§ 145 ff. BGB).'], ['Subsumtion', 'Mia nennt Sache, Preis und Vertragspartner und will sich binden. Ein Antrag liegt vor.'], ['Subsumtion', 'Jo stimmt mit „Gekauft!“ sofort und ohne Änderung zu. Eine Annahme liegt vor.'], ['Zwischenergebnis', 'Ein Kaufvertrag ist zustande gekommen.'], ['Subsumtion', 'Jo hat nicht gezahlt, der Anspruch ist also nicht durch Erfüllung erloschen (§ 362 I BGB).'], ['Ergebnis', 'Mia hat gegen Jo einen Anspruch auf Zahlung von 30 € aus § 433 II BGB.']]],
      h: ['Tariks Fahrrad wird gestohlen. Zwei Wochen später sieht er es bei Lea, die es ahnungslos vom Dieb gekauft hat.', [['Obersatz', 'Tarik könnte gegen Lea einen Anspruch auf Herausgabe des Fahrrads aus § 985 BGB haben.'], ['Voraussetzung', 'Dazu müsste er Eigentümer und Lea Besitzerin ohne Recht zum Besitz sein (§ 986 BGB).'], ['Subsumtion', 'Lea hat das Rad bei sich und übt die tatsächliche Herrschaft aus. Sie ist Besitzerin (§ 854 I BGB).'], ['Subsumtion', 'Tarik war Eigentümer. Er könnte sein Eigentum an Lea verloren haben (§§ 929 S. 1, 932 BGB).'], ['Definition', 'Gutgläubiger Erwerb scheidet aus, wenn die Sache abhandengekommen ist (§ 935 I BGB), also der Besitz unfreiwillig verloren ging.'], ['Subsumtion', 'Das Rad wurde gestohlen. Tarik hat den Besitz unfreiwillig verloren, es ist abhandengekommen.'], ['Zwischenergebnis', 'Tarik ist Eigentümer geblieben. Lea hat ihm gegenüber kein Recht zum Besitz, ihr Vertrag besteht nur mit dem Dieb.'], ['Ergebnis', 'Tarik kann von Lea Herausgabe des Fahrrads nach § 985 BGB verlangen.']]],
    };
    const [fall, z] = F[f];
    return { svg: liste(z.slice(0, s).map(([a, b], k) => [a, b, k === s - 1 ? 'neu' : ''])), text: `<b>Fall:</b> ${fall}` };
  },
});

export const gutglaeubig = schieber('gutglaeubig', {
  felder: [{ id: 'w', name: 'Wie verlor Eva den Besitz?', wert: 'l', wahl: [['l', 'an Nick verliehen'], ['g', 'gestohlen'], ['v', 'verloren']] }, { id: 's', name: 'Sache', wert: 'k', wahl: [['k', 'Kamera'], ['b', 'Bargeld']] }, { id: 'g', name: 'Erwerber Kai hält Nick für den Eigentümer?', wert: 'j', wahl: [['j', 'ja, ohne Grund zum Zweifel'], ['f', 'ja, aber nur wegen grober Fahrlässigkeit'], ['n', 'nein, Kai weiß Bescheid']] }, { id: 'e', name: 'Kai bekommt die Sache', wert: 'k', wahl: [['k', 'gegen Geld oder Ware im Wert von 200 €'], ['s', 'geschenkt']] }],
  zeige: (_, { w, s, g, e }) => {
    const ab = w !== 'l', hin = ab && s !== 'b', gut = g === 'j', erw = gut && !hin, S = s === 'k' ? 'die Kamera' : 'das Geld';
    const Z: [string, string, string?][] = [['Einigung und Übergabe (§ 929 S. 1)', 'ja'], ['Nick berechtigt?', 'nein, er ist nicht Eigentümer'], ['Kai gutgläubig (§ 932 II)?', gut ? 'ja' : g === 'f' ? 'nein, grobe Fahrlässigkeit' : 'nein, Kenntnis']];
    if (gut) Z.push(['abhandengekommen (§ 935 I)?', !ab ? 'nein, Eva gab den Besitz freiwillig auf' : s === 'b' ? 'ja, aber bei Geld unschädlich (§ 935 II)' : 'ja, Erwerb ausgeschlossen']);
    Z.push(['Eigentümer', erw ? 'Kai' : 'Eva', 'neu']);
    const a = !erw ? `Eva kann von Kai ${S} herausverlangen, § 985 BGB.${e === 'k' ? ' Kai kann sich wegen der 200 € an Nick halten.' : ''}` : e === 'k' ? 'Gegen Kai hat Eva keinen Anspruch. Von Nick kann sie den erlangten Gegenwert von 200 € verlangen, § 816 I 1 BGB, daneben Schadensersatz.' : `Kai ist Eigentümer, hat aber nichts bezahlt. Er muss ${S} nach § 816 I 2 BGB herausgeben, also zurückübereignen.`;
    return { svg: liste(Z), text: `<b>${erw ? 'Kai ist Eigentümer geworden.' : 'Eva bleibt Eigentümerin.'}</b> ${a}` };
  },
});

export const pruefung823 = schieber('pruefung823', {
  felder: [{ id: 'r', name: 'Was wurde verletzt?', wert: 'e', wahl: [['e', 'Eigentum'], ['k', 'Körper oder Gesundheit'], ['v', 'nur das Vermögen']] }, { id: 'k', name: 'Durch das Verhalten verursacht?', wert: 'j', wahl: jn }, { id: 'n', name: 'Rechtfertigung, etwa Notwehr?', wert: 'n', wahl: jn }, { id: 'v', name: 'Verhalten', wert: 'f', wahl: [['v', 'vorsätzlich'], ['f', 'fahrlässig'], ['o', 'ohne Verschulden']] }, { id: 'a', name: 'Alter des Schädigers', min: 4, max: 30, wert: 25 }, { id: 'S', name: 'Schaden in €', min: 100, max: 5000, schritt: 100, wert: 1000 }, { id: 'm', name: 'Mitverschulden des Geschädigten in %', min: 0, max: 100, schritt: 10, wert: 0 }],
  zeige: ({ a, S, m }, { r, k, n, v }) => {
    const Z: [string, string, string?][] = []; let aus = '';
    const p = (t: string, ok: boolean, j: string, nein: string) => { if (aus) return; Z.push([t, ok ? j : nein, ok ? '' : 'neu']); if (!ok) aus = t; };
    p('Rechtsgutsverletzung', r !== 'v', r === 'e' ? 'ja, Eigentum' : 'ja, Körper oder Gesundheit', 'nein, das Vermögen allein ist nicht geschützt');
    p('Handlung und Kausalität', k === 'j', 'ja', 'nein'); p('Rechtswidrigkeit', n === 'n', 'ja, sie wird vermutet', 'nein, gerechtfertigt');
    p('Verantwortlichkeit', a >= 7, a >= 18 ? 'ja, volljährig' : 'ja, wenn die nötige Einsicht vorhanden war (§ 828 III)', 'nein, unter 7 Jahren (§ 828 I)'); p('Verschulden', v !== 'o', v === 'v' ? 'Vorsatz' : 'Fahrlässigkeit (§ 276 II)', 'nein'); p('Schaden', true, eur(S), '');
    return { svg: liste(Z), text: aus ? `<b>Kein Anspruch aus § 823 I BGB.</b> Die Prüfung endet bei: ${aus}.${aus === 'Verantwortlichkeit' ? ' Vielleicht haften Aufsichtspflichtige (§ 832 BGB), wenn sie ihre Pflicht verletzt haben.' : ''}` : `<b>Anspruch auf ${eur(S * (1 - m / 100))}</b>${m ? ` (${eur(S)} minus ${m} % Mitverschulden, § 254 BGB)` : ''}.${r === 'k' ? ' Dazu kommt Schmerzensgeld nach § 253 II BGB.' : ''}${a >= 7 && a < 10 ? ' Achtung: Bei einem fahrlässig verursachten Unfall mit einem Kraftfahrzeug würde ein Kind unter 10 nicht haften (§ 828 II).' : ''}` };
  },
});

export const gewaehrleistung = schieber('gewaehrleistung', {
  felder: [{ id: 'p', name: 'Wer verkauft an die Verbraucherin?', wert: 'u', wahl: [['u', 'ein Händler'], ['p', 'eine Privatperson']] }, { id: 'n', name: 'Mangel zeigt sich nach … Monaten', min: 1, max: 30, wert: 5 }, { id: 'e', name: 'Der Mangel ist', wert: 'e', wahl: [['e', 'erheblich'], ['u', 'unerheblich']] }, { id: 's', name: 'Stand', wert: 'neu', wahl: [['neu', 'gerade erst gemeldet'], ['w', 'gemeldet, angemessene Zeit ist ohne Reparatur verstrichen'], ['f', 'ausdrücklich gesetzte Frist ist abgelaufen']] }, { id: 'v', name: 'Verkäufer hat den Mangel zu vertreten?', wert: 'n', wahl: jn }], lauf: 'n',
  zeige: ({ n }, { p, e, s, v }) => {
    if (n > 24) return { svg: liste([['Verjährung', 'zwei Jahre ab Ablieferung (§ 438 I Nr. 3, II) sind abgelaufen', 'neu']]), text: '<b>Die Rechte sind verjährt.</b> Der Verkäufer darf ablehnen. Ausnahmen gibt es zum Beispiel bei arglistigem Verschweigen oder wenn eine Reparatur die Frist verlängert hat.' };
    const U = p === 'u', zwei = s === 'f' || (s === 'w' && U);
    const Z: [string, string, string?][] = [['Beweis', U && n <= 12 ? 'Es wird vermutet, dass der Mangel von Anfang an da war (§ 477). Der Händler muss das Gegenteil beweisen.' : 'Die Käuferin muss beweisen, dass der Mangel schon bei der Übergabe da war.'], ['Nacherfüllung (§ 439)', 'ja: Reparatur oder neue Ware nach Wahl der Käuferin']];
    Z.push(['Frist', zwei ? (s === 'f' ? 'gesetzt und abgelaufen' : 'nicht nötig, angemessene Zeit seit der Mitteilung reicht (§ 475d I Nr. 1)') : s === 'w' ? 'Beim Privatkauf fehlt noch eine Fristsetzung (§ 323 I)' : 'Der Verkäufer hat noch seine zweite Chance']);
    Z.push(['Rücktritt (§ 323)', !zwei ? 'noch nicht' : e === 'e' ? 'ja, Geld gegen Ware' : 'nein, der Mangel ist unerheblich (§ 323 V 2)', zwei && e === 'e' ? 'neu' : ''], ['Minderung (§ 441)', zwei ? 'ja' : 'noch nicht', zwei ? 'neu' : ''], ['Schadensersatz', v === 'n' ? 'nein, kein Vertretenmüssen' : zwei ? `neben der Leistung ja, statt der Leistung ja${e === 'u' ? ', aber nicht statt der ganzen Leistung' : ''}` : 'nur für Schäden an anderen Rechtsgütern (§ 280 I)']);
    return { svg: liste(Z), text: `<b>${zwei ? (e === 'e' ? 'Rücktritt oder Minderung' : 'Nur Minderung') : 'Zuerst Nacherfüllung verlangen'}.</b> ${!U ? 'Eine Privatperson darf die Gewährleistung im Vertrag ausschließen („gekauft wie gesehen“). Hier ist angenommen, dass sie das nicht getan hat.' : 'Der Händler kann diese Rechte einer Verbraucherin gegenüber nicht im Voraus streichen (§ 476).'}` };
  },
});

export const widerruf = schieber('widerruf', {
  felder: [{ id: 'k', name: 'Kauf', wert: 'o', wahl: [['o', 'im Onlineshop'], ['l', 'im Laden'], ['m', 'online, Maßanfertigung'], ['p', 'online von Privatperson']] }, { id: 'b', name: 'Über das Widerrufsrecht belehrt?', wert: 'j', wahl: jn }, { id: 't', name: 'Widerruf am … Tag nach der Lieferung', min: 0, max: 420, wert: 10 }], lauf: 't',
  zeige: ({ t }, { k, b }) => {
    if (k !== 'o') return { text: `<b>Kein Widerrufsrecht.</b> ${k === 'l' ? 'Im Laden konntest du die Ware ansehen. Ein Umtausch ohne Mangel ist Kulanz.' : k === 'm' ? 'Ware nach persönlichen Vorgaben ist ausgenommen (§ 312g II Nr. 1 BGB).' : 'Nötig ist ein Unternehmer auf der anderen Seite (§ 312c BGB).'} Bei einem Mangel gelten trotzdem die Mängelrechte.` };
    const F = b === 'j' ? 14 : 379, ok = t <= F; // 12 Monate und 14 Tage, das Jahr mit 365 Tagen
    return { graph: `x 0 ${b === 'j' ? 32 : 440} ${b === 'j' ? 7 : 50}\ny 0 2 1\ngroesse 440 130\nohne\nachse Tage ; \nstrecke.1 0 0.6 ${F} 0.6 | Frist\n${b === 'j' && t > 30 ? '' : `punkt.${ok ? 1 : 2} ${t} 0.6\n`}text.1 ${F} 1.1 ${F}`,
      text: `${b === 'j' ? 'Frist: 14 Tage nach Erhalt der Ware (§§ 355 II, 356 II).' : 'Ohne Belehrung beginnt die 14-Tage-Frist nicht. Das Recht erlischt spätestens nach zwölf Monaten und 14 Tagen (§ 356 IV 1), hier 379 Tage.'} Tag ${t}: <b>${ok ? 'Widerruf möglich' : 'zu spät'}</b>. ${ok ? 'Es genügt, die Erklärung bis zum letzten Tag abzuschicken. Eine Begründung ist nicht nötig.' : 'Bei einem Mangel bleiben die Mängelrechte.'} Fällt der letzte Tag auf ein Wochenende oder einen Feiertag, endet die Frist am nächsten Werktag (§ 193).` };
  },
});

export const straftat = schieber('straftat', {
  felder: [{ id: 'f', name: 'Sache gehört', wert: 'a', wahl: [['a', 'einem anderen'], ['s', 'dem Täter selbst']] }, { id: 'w', name: 'Er steckt sie ein und geht', wert: 'j', wahl: [['j', 'gegen den Willen des Inhabers'], ['e', 'mit dessen Erlaubnis']] }, { id: 'v', name: 'Er', wert: 'v', wahl: [['v', 'weiß, dass sie fremd ist'], ['i', 'verwechselt sie mit seiner eigenen']] }, { id: 'z', name: 'Er will sie', wert: 'z', wahl: [['z', 'behalten'], ['r', 'nach zehn Minuten zurückbringen']] }, { id: 'a', name: 'Alter', min: 10, max: 30, wert: 20 }],
  zeige: ({ a }, { f, w, v, z }) => {
    const Z: [string, string, string?][] = []; let aus = '';
    const p = (t: string, ok: boolean, j: string, n: string) => { if (aus) return; Z.push([t, ok ? j : n, ok ? '' : 'neu']); if (!ok) aus = t; };
    p('objektiv: fremde bewegliche Sache', f === 'a', 'ja', 'nein, die eigene Sache ist nicht fremd'); p('objektiv: Wegnahme', w === 'j', 'ja, fremder Gewahrsam gebrochen, neuer begründet', 'nein, der Inhaber ist einverstanden');
    p('subjektiv: Vorsatz', v === 'v', 'ja', 'nein, Irrtum über Tatsachen (§ 16 I StGB)'); p('subjektiv: Zueignungsabsicht', z === 'z', 'ja, er will sie dauerhaft behalten', 'nein, der Eigentümer soll sie nicht auf Dauer verlieren');
    p('Rechtswidrigkeit', true, 'ja, kein Rechtfertigungsgrund erkennbar', ''); p('Schuld', a >= 14, a >= 18 ? 'ja' : 'ja, wenn er reif genug ist, das Unrecht einzusehen (§ 3 JGG)', 'nein, unter 14 Jahren (§ 19 StGB)');
    return { svg: liste(Z), text: aus ? `<b>Kein strafbarer Diebstahl.</b> Die Prüfung endet bei: ${aus}.` : `<b>Strafbar wegen Diebstahls (§ 242 I StGB).</b> ${a < 18 ? 'Es gilt Jugendstrafrecht.' : a < 21 ? 'Heranwachsender: Je nach Reife gilt Jugend- oder Erwachsenenstrafrecht (§ 105 JGG).' : 'Es gilt Erwachsenenstrafrecht.'}` };
  },
});

export const tagessatz = schieber('tagessatz', {
  felder: [{ id: 'n', name: 'Zahl der Tagessätze (nach Schuld)', min: 5, max: 360, schritt: 5, wert: 60 }, { id: 'e', name: 'Nettoeinkommen im Monat in €', min: 600, max: 9000, schritt: 300, wert: 2100 }], lauf: 'e',
  zeige: ({ n, e }) => ({ graph: `x 0 9800 2000\ny 0 ${(n * 300) / 1000 * 1.1} ${[0.5, 1, 2, 5, 10, 20].find((k) => (n * 0.3) / k <= 7)}\nachse Einkommen in € ; Strafe in Tsd. €\nf ${n / 30000}x ; 0 9000\npunkt.2 ${e} ${(n * e) / 30000}`,
    text: `Höhe eines Tagessatzes: ${eur(e)} : 30 = <b>${eur(e / 30)}</b>. Geldstrafe: ${n} · ${eur(e / 30)} = <b>${eur((n * e) / 30)}</b>. Das sind für jeden ${de(n / 30, 1)} Monatseinkommen, egal wie viel er verdient. ${n > 90 ? 'Mehr als 90 Tagessätze stehen im Führungszeugnis.' : 'Bis 90 Tagessätze steht eine erste Verurteilung in der Regel nicht im Führungszeugnis.'} Unterhaltspflichten und andere Umstände können den Tagessatz senken.` }),
});

export const inflation = schieber('inflation', {
  felder: [{ id: 'j', name: 'Jahre', min: 1, max: 30, wert: 10 }, { id: 'i', name: 'Inflationsrate in %', min: -2, max: 10, schritt: 0.5, wert: 3 }, { id: 'z', name: 'Sparzins in %', min: 0, max: 8, schritt: 0.5, wert: 1.5 }], lauf: 'j',
  zeige: ({ j, i, z }) => {
    const q = (1 + z / 100) / (1 + i / 100), N = 1000 * (1 + z / 100) ** j, R = 1000 * q ** j, hi = Math.max(1000, 1000 * (1 + z / 100) ** 30, 1000 * q ** 30) * 1.05, s = [200, 500, 1000, 2000, 5000].find((k) => hi / k <= 8)!;
    return { graph: `x 0 33 5\ny 0 ${hi} ${s}\nachse Jahre ; €\nf 1000*${1 + z / 100}^x ; 0 30\nf.2 1000*${q}^x ; 0 30\npunkt ${j} ${N} Konto\npunkt.2 ${j} ${R} Kaufkraft`,
      text: `Aus 1000 € werden nach ${j} Jahren <b>${eur(N)}</b> auf dem Konto. Kaufen kannst du dafür so viel wie heute für <b>${eur(R)}</b>. Realzins: ungefähr ${z} − ${i < 0 ? `(${de(i)})` : de(i)} = ${pz(z - i)}, genau ${pz((q - 1) * 100, 2)}. ${R < 999.5 ? 'Der Sparer verliert Kaufkraft, ein Schuldner mit diesem festen Zins gewinnt.' : i < 0 ? 'Deflation: Geld wird mehr wert, aber auch Schulden drücken stärker.' : 'Die Zinsen gleichen die Inflation aus.'}`.replace('ungefähr ' + z, 'ungefähr ' + de(z)) };
  },
});

export const transmission = schieber('transmission', {
  felder: [{ id: 'm', name: 'Maßnahme', wert: 'z', wahl: [['z', 'Leitzins ändern'], ['a', 'Anleihen kaufen oder abbauen']] }, { id: 'd', name: 'Richtung und Stärke (− locker, + straff)', min: -4, max: 4, wert: 2 }, { id: 'u', name: 'Ursache der Inflation', wert: 'n', wahl: [['n', 'Boom, hohe Nachfrage'], ['a', 'teure Energie']] }, { id: 's', name: 'Schritt der Kette', min: 1, max: 6, wert: 6 }], lauf: 's',
  zeige: ({ d, s }, { m, u }) => {
    if (!d) return { text: 'Die EZB ändert nichts. Stell eine Richtung ein.' };
    const str = d > 0, k = 0.3 * d, N = u === 'n' ? 9.6 : 8.4, B = u === 'n' ? 1 : 2.2, x0 = (N - B) / 1.6, x1 = (N - k * 1.5 - B) / 1.6;
    const Z: [string, string][] = [['Maßnahme', m === 'z' ? `Leitzins um ${de(Math.abs(d) * 0.25)} Prozentpunkte ${str ? 'erhöht' : 'gesenkt'}` : str ? 'EZB lässt Anleihen auslaufen oder verkauft sie: Kurse sinken, Renditen steigen' : 'EZB kauft Anleihen: Kurse steigen, Renditen sinken'], ['Banken', str ? 'Kredite und Spareinlagen werden höher verzinst' : 'Kredite werden billiger, Sparen lohnt weniger'], ['Haushalte und Unternehmen', str ? 'weniger Investitionen und Käufe auf Kredit' : 'mehr Investitionen und Käufe auf Kredit'], ['Wechselkurs', str ? 'Euro wertet tendenziell auf, Importe billiger, Exporte schwerer' : 'Euro wertet tendenziell ab, Importe teurer, Exporte leichter'], ['Gesamtnachfrage', str ? 'sinkt' : 'steigt'], ['Preise', str ? 'Preisauftrieb lässt nach, Wachstum aber auch' : 'Preisauftrieb und Wachstum nehmen zu']];
    return { svg: liste(Z.slice(0, s).map(([a, b], i) => [a, b, i === s - 1 ? 'neu' : ''])), graph: s >= 5 ? `x 0 10.5 2\ny 0 11 2\nohne\nachse reales BIP ; Preisniveau\nf ${N}-0.8x ; 0 10 | Nachfrage alt\nf.3 ${N - k * 1.5}-0.8x ; 0 10 | neu\nf.2 ${B}+0.8x ; 0 10 | Angebot\npunkt ${x0} ${B + 0.8 * x0}\npunkt.3 ${x1} ${B + 0.8 * x1}` : undefined,
      text: `<b>${str ? 'Kontraktiv' : 'Expansiv'}.</b> ${u === 'a' ? (str ? 'Die Ursache liegt beim Angebot. Der Zins senkt nur die Nachfrage und kostet zusätzlich Wachstum, er schafft keine Energie. Er kann aber verhindern, dass sich die Inflation festsetzt.' : 'Bei teurer Energie würde eine Lockerung die Preise weiter treiben. Sie stützt nur die Konjunktur.') : str ? 'Die Ursache ist die hohe Nachfrage, hier setzt die Maßnahme richtig an.' : 'Im Boom heizt eine Lockerung die Inflation weiter an.'} Es dauert oft ein bis zwei Jahre, bis die volle Wirkung ankommt. Das Bild zeigt die Richtung, keine Prognose.` };
  },
});

export const devisenmarkt = schieber('devisenmarkt', {
  felder: [{ id: 'e', name: 'Ereignis', wert: 'x', wahl: [['x', 'USA kaufen mehr europäische Waren'], ['z', 'Zinsen im Euroraum steigen'], ['u', 'Zinsen in den USA steigen'], ['r', 'mehr Europäer reisen in die USA'], ['i', 'Inflation im Euroraum höher als in den USA']] }, { id: 's', name: 'Stärke', min: 0, max: 10, wert: 5 }], lauf: 's',
  zeige: ({ s }, { e }) => {
    // Euro-Nachfrage p = 1,6 + n − 0,05x, Euro-Angebot p = 0,6 − a + 0,05x
    const k = s * 0.02, n = e === 'x' ? 1.5 * k : e === 'z' ? k : e === 'i' ? -0.75 * k : 0, a = e === 'z' ? -0.5 * k : e === 'u' || e === 'r' ? 1.5 * k : e === 'i' ? 0.75 * k : 0;
    const x = (1 + n + a) / 0.1, p = 0.6 - a + 0.05 * x, A = p > 1.1001, B = p < 1.0999;
    const w: Record<string, string> = { x: 'US-Käufer brauchen Euro: Die <b>Euro-Nachfrage steigt</b>.', z: 'Anlagen in Euro lohnen sich mehr: Die <b>Euro-Nachfrage steigt</b>, das Euro-Angebot sinkt.', u: 'Anleger tauschen Euro in Dollar: Das <b>Euro-Angebot steigt</b>.', r: 'Reisende brauchen Dollar und geben Euro ab: Das <b>Euro-Angebot steigt</b>.', i: 'Europäische Waren werden vergleichsweise teurer: Die Euro-Nachfrage sinkt, das Angebot steigt durch mehr Importe.' };
    return { graph: `x 0 22 4\ny 0.6 1.75 0.2\nachse Mrd. Euro ; $ pro €\nf 1.6-0.05x ; 0 19 | Nachfrage\nf.2 0.6+0.05x ; 0.5 20 | Angebot\n${n ? `f.3 ${1.6 + n}-0.05x ; 0 19` : ''}\n${a ? `f.3 ${0.6 - a}+0.05x ; ${Math.max(0, a / 0.05)} 20` : ''}\npunkt 10 1.1\npunkt.3 ${x} ${p}`,
      text: `${w[e]} Kurs: 1,10 $ → <b>${p.toFixed(2).replace('.', ',')} $</b> pro Euro${A ? ', der Euro <b>wertet auf</b>' : B ? ', der Euro <b>wertet ab</b>' : ''}. Eine Maschine für 100 000 € kostet in den USA ${eur(100000 * p).replace('€', '$')}, Öl für 100 000 $ kostet hier ${eur(100000 / p)}. ${A ? 'Exporte werden schwieriger, Importe billiger.' : B ? 'Exporte werden leichter, Importe teurer, das kann Inflation importieren.' : ''} (Modellzahlen)` };
  },
});

export const zoll = schieber('zoll', {
  felder: [{ id: 'z', name: 'Zollsatz in %', min: 0, max: 100, schritt: 5, wert: 25 }, { id: 'w', name: 'Weltmarktpreis in €', min: 10, max: 40, schritt: 2, wert: 20 }], lauf: 'z',
  zeige: ({ z, w }) => {
    // Nachfrage p = 100 − x, heimisches Angebot p = 5 + 0,8x (Menge in Tausend Stück)
    const g = (100 - 5) / 1.8, pg = 100 - g, P = Math.min(w * (1 + z / 100), pg), D = (p: number) => 100 - p, S = (p: number) => Math.max(0, (p - 5) / 0.8), imp0 = D(w) - S(w), imp = Math.max(0, D(P) - S(P)), T = (P - w) * imp, voll = w * (1 + z / 100) >= pg;
    return { graph: `x 0 108 20\ny 0 100 20\nachse Tausend Stück ; Preis in €\nf 100-x ; 0 100 | Nachfrage\nf.2 5+0.8x ; 0 95 | heimisch\nstrecke.4 0 ${w} 100 ${w}\nstrecke.3 0 ${P} 100 ${P}\nstrich.3 ${S(P)} 0 ${S(P)} ${P}\nstrich.3 ${D(P)} 0 ${D(P)} ${P}`,
      text: `Preis im Inland: ${de(w)} € → <b>${de(P)} €</b>. ${liste([['heimische Produktion', `${de(S(w), 1)} → <b>${de(S(P), 1)}</b> Tsd. Stück`], ['gekaufte Menge', `${de(D(w), 1)} → <b>${de(D(P), 1)}</b> Tsd. Stück`], ['Import', `${de(imp0, 1)} → <b>${de(imp, 1)}</b> Tsd. Stück`], ['Zolleinnahmen', `<b>${de(voll ? 0 : T, 0)}</b> Tsd. €`]])}${voll ? 'Der Zoll ist so hoch, dass gar nichts mehr importiert wird. Dann nimmt der Staat auch keinen Zoll ein.' : z ? 'Heimische Hersteller gewinnen, Verbraucher zahlen mehr und kaufen weniger.' : 'Freihandel: Der Weltmarktpreis gilt auch im Inland.'} Modell eines kleinen Landes, das den Weltmarktpreis nicht beeinflusst.` };
  },
});
