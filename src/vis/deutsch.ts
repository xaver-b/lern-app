// Animationen für Deutsch: Texte schrittweise lesen, Fassungen vergleichen, Modelle anwenden
import { schieber } from './schieber';

const liste = (z: [string, string, string?][]) => `<div class="tab"><table><tbody>${z.map(([a, b, k]) => `<tr${k ? ` class="${k}"` : ''}><th>${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div>`;
/** Text mit markierten Stellen; Leerzeile trennt Absätze, Zeilenumbruch bleibt */
const lesetext = (t: string, m: string[] = []) => { let h = t; for (const x of m) { if (!h.includes(x)) throw new Error('Stelle fehlt: ' + x); h = h.split(x).join(`<mark>${x}</mark>`); } return `<div class="lesetext">${h.split('\n\n').map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('')}</div>`; };
/** Regler „Schritt“, der nacheinander Stellen markiert und erklärt */
const lesen = (name: string, text: string, s: [string, string[], string][]) => schieber(name, { felder: [{ id: 'n', name: 'Schritt', min: 1, max: s.length, wert: 1 }], lauf: 'n', zeige: ({ n }) => ({ svg: lesetext(text, s[n - 1][1]), text: `<b>${s[n - 1][0]}</b> ${s[n - 1][2]}` }) });
/** Regler „Schritt“, der eine Tabelle Zeile für Zeile aufbaut */
const aufbau = (name: string, s: [string, string, string][]) => schieber(name, { felder: [{ id: 'n', name: 'Schritt', min: 1, max: s.length, wert: 1 }], lauf: 'n', zeige: ({ n }) => ({ svg: liste(s.slice(0, n).map(([a, b], i) => [a, b, i === n - 1 ? 'neu' : undefined])), text: s[n - 1][2] }) });
/** Zeitleiste mit Balken; die im Jahr laufenden sind hervorgehoben */
const leiste = (von: number, bis: number, jahr: number, z: [string, number, number][]) => {
  const L = 8, B = 584, X = (j: number) => L + ((Math.min(Math.max(j, von), bis) - von) / (bis - von)) * B, h = z.length * 30 + 34;
  let s = `<svg viewBox="0 0 600 ${h}" role="img" aria-label="Zeitleiste ${von} bis ${bis}" style="max-width:680px;width:100%">`;
  z.forEach(([n, a, b], i) => { const an = jahr >= a && jahr <= b, y = i * 30 + 6, r = X(a) > 350; s += `<rect x="${X(a)}" y="${y}" width="${Math.max(5, X(b) - X(a))}" height="22" rx="4" fill="var(--h,var(--ak))" opacity="${an ? 0.75 : 0.2}"/><text x="${r ? X(a) - 6 : X(b) + 6}" y="${y + 16}" text-anchor="${r ? 'end' : 'start'}" font-size="14" fill="currentColor"${an ? ' font-weight="700"' : ''}>${n}</text>`; });
  s += `<line x1="${X(jahr)}" x2="${X(jahr)}" y1="0" y2="${h - 22}" stroke="currentColor" stroke-width="2"/><text x="${Math.min(570, Math.max(24, X(jahr)))}" y="${h - 5}" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${jahr}</text></svg>`;
  return s;
};

const MOND = `Es war, als hätt der Himmel
Die Erde still geküßt,
Daß sie im Blütenschimmer
Von ihm nun träumen müßt.

Die Luft ging durch die Felder,
Die Ähren wogten sacht,
Es rauschten leis die Wälder,
So sternklar war die Nacht.

Und meine Seele spannte
Weit ihre Flügel aus,
Flog durch die stillen Lande,
Als flöge sie nach Haus.`;
export const mondnacht = lesen('mondnacht', MOND, [
  ['Aufbau:', ['Himmel', 'Felder', 'Seele'], 'Drei Strophen, drei Räume: erst Himmel und Erde, dann die Landschaft, dann das Innere.'],
  ['Konjunktiv:', ['als hätt', 'müßt', 'Als flöge'], 'Am Anfang und am Ende steht ein „Als-ob“. Der Sprecher behauptet nichts, er empfindet. Strophe 2 und der Beginn von Strophe 3 stehen im Indikativ.'],
  ['Personifikation:', ['geküßt', 'träumen'], 'Himmel und Erde sind ein Liebespaar. Die Natur wird beseelt, die Trennung von oben und unten ist für einen Moment aufgehoben.'],
  ['Klang:', ['sacht', 'leis', 'still'], 'Leise Wörter und fließende Laute. „still“ steckt auch in „stillen“ in der letzten Strophe und verbindet Anfang und Ende.'],
  ['Zeilensprung:', ['spannte', 'Weit ihre Flügel aus'], 'Der Satz spannt sich über das Versende. Die Form breitet die Flügel aus.'],
  ['Reim:', ['Himmel', 'schimmer', 'spannte', 'Lande'], 'Der Kreuzreim ist an zwei Stellen unrein. Man kann das als leisen Hinweis lesen: Die Einheit ist nicht vollkommen.'],
  ['Deutung:', ['nach Haus'], 'Naturerlebnis, Seele, Heimkehr: „Haus“ meint mehr als ein Gebäude, bei Eichendorff liegt die religiöse Heimat nahe. Der Konjunktiv lässt offen, ob sie erreicht wird.'],
]);

const ERZ: Record<string, [string, string]> = {
  auk: ['Jonas stieg aus dem Bus und ahnte nicht, dass er diese Haltestelle zum letzten Mal sah. Hätte er sich umgedreht, so wäre manches anders gekommen. Aber junge Menschen drehen sich selten um.', '<b>Auktorial:</b> Der Erzähler weiß mehr als Jonas, deutet voraus und kommentiert („junge Menschen drehen sich selten um“).'],
  per: ['Jonas stieg aus dem Bus. Es roch nach nassem Laub, wie immer hier. Hinter ihm klappte die Tür zu, viel zu laut. Er würde sich nicht umdrehen.', '<b>Personal:</b> Alles ist aus Jonas’ Wahrnehmung erzählt: Geruch, Lautstärke, Vorsatz. Der Erzähler tritt zurück.'],
  neu: ['Der Bus hielt um 7.12 Uhr. Ein Junge mit rotem Rucksack stieg aus. Die Tür schloss sich. Der Junge ging in Richtung der Kreuzung.', '<b>Neutral:</b> Wie eine Kamera. Keine Gedanken, keine Wertung, nicht einmal ein Name.'],
  erl: ['Jonas stieg aus dem Bus. Bloß nicht umdrehen! Was hatte sie noch gewollt? Morgen war das alles vorbei, morgen saß er im Zug.', '<b>Erlebte Rede:</b> 3. Person und Präteritum, aber der Ton ist der von Jonas. „Morgen war“ zeigt, dass wir seine Gedanken hören.'],
  inn: ['Raus jetzt. Bloß nicht umdrehen. Was will sie noch? Morgen ist das vorbei, morgen sitze ich im Zug. Kalt ist mir. Weitergehen, einfach weitergehen.', '<b>Innerer Monolog:</b> 1. Person und Präsens, keine Vermittlung. Die Gedanken springen.'],
};
export const erzaehlen = schieber('erzaehlen', { felder: [{ id: 'a', name: 'Erzählweise', wert: 'auk', wahl: [['auk', 'auktorial'], ['per', 'personal'], ['neu', 'neutral'], ['erl', 'erlebte Rede'], ['inn', 'innerer Monolog']] }], zeige: (_, { a }) => ({ svg: lesetext(ERZ[a][0]), text: ERZ[a][1] + ' Das Ereignis ist jedes Mal dasselbe. Es ändert sich, was wir wissen und wem wir nahe sind.' }) });

const EPO: [string, number, number, string][] = [
  ['Sturm und Drang', 1767, 1785, 'Gefühl und Genie gegen Regeln. Goethe, „Die Leiden des jungen Werthers“'], ['Weimarer Klassik', 1786, 1805, 'Humanität, Maß, Harmonie. Goethe, „Iphigenie auf Tauris“'], ['Romantik', 1795, 1835, 'Sehnsucht, Universalpoesie. Eichendorff, „Mondnacht“'], ['Vormärz und Biedermeier', 1815, 1848, 'Politischer Eingriff oder Rückzug. Heine, Büchner, Mörike'], ['Poetischer Realismus', 1848, 1890, 'Verklärte Wirklichkeit. Fontane, Storm, Keller'], ['Naturalismus', 1880, 1900, 'Milieu und Sekundenstil. Hauptmann, „Die Weber“'], ['Jahrhundertwende', 1890, 1914, 'Ästhetizismus, Symbolismus. Hofmannsthal, Rilke'], ['Expressionismus', 1910, 1925, 'Großstadt, Krieg, Aufbruch. Heym, Trakl'], ['Weimarer Republik', 1918, 1933, 'Neue Sachlichkeit, episches Theater. Keun, Brecht'], ['Exil', 1933, 1945, 'Flucht und Warnung. Seghers, „Transit“'], ['Nachkrieg, Ost und West', 1945, 1989, 'Aufarbeitung und Systemkritik. Celan, Grass, Wolf'], ['Seit 1989', 1989, 2026, 'Viele Stimmen. Erpenbeck, Stanišić'],
];
export const epochen = schieber('epochen', { felder: [{ id: 'j', name: 'Jahr', min: 1765, max: 2026, wert: 1800 }], lauf: 'j', zeige: ({ j }) => {
  const an = EPO.filter(([, a, b]) => j >= a && j <= b);
  return { svg: leiste(1765, 2026, j, EPO.map(([n, a, b]) => [n, a, b])), text: `${an.length ? an.map(([n, , , t]) => `<b>${n}:</b> ${t}.`).join(' ') : 'In diesem Jahr läuft in dieser Einteilung keine Epoche.'} ${an.length > 1 ? 'Mehrere Strömungen laufen gleichzeitig.' : ''} Die Jahreszahlen sind ungefähre Vereinbarungen.` };
} });

const KR: [string, string, 'k' | 'r', string][] = [
  ['a', '„Es hört sie jeder, / Geboren unter jedem Himmel“ (Iphigenie über die Stimme der Menschlichkeit, Goethe)', 'k', 'Humanität: Wahrheit und Güte sind allen Menschen möglich, egal woher sie kommen.'],
  ['b', 'Ein Maler zeigt einen Wanderer von hinten vor einem endlosen Nebelmeer.', 'r', 'Sehnsucht nach dem Unendlichen, der Einzelne vor der grenzenlosen Natur.'],
  ['c', 'Ein Roman bricht ab. Lieder, Träume und ein Märchen stehen mittendrin.', 'r', 'Universalpoesie: Gattungen vermischen sich, das Offene ist Programm.'],
  ['d', 'Eine Königin nimmt ihr ungerechtes Todesurteil gefasst an und gewinnt so innere Freiheit.', 'k', 'Erhabenheit: Der Geist siegt über das Schicksal, wie in Schillers „Maria Stuart“.'],
  ['e', 'Ein Student hält einen Automaten für seine große Liebe und wird wahnsinnig.', 'r', 'Schwarze Romantik: Das absolut gesetzte Ich verliert die Wirklichkeit.'],
  ['f', 'Ein Drama hat fünf Akte, einen Ort und durchgehend Blankverse.', 'k', 'Formstrenge nach antikem Vorbild. Sicher ist das allein aber nicht: Auch Kleist schreibt Blankverse.'],
];
export const klassikromantikv = schieber('klassikromantikv', { felder: [{ id: 'f', name: 'Beispiel', wert: 'a', wahl: KR.map(([a], i) => [a, `Beispiel ${i + 1}`]) }, { id: 'u', name: 'Dein Urteil', wert: '?', wahl: [['?', 'noch offen'], ['k', 'Klassik'], ['r', 'Romantik']] }], zeige: (_, { f, u }) => {
  const z = KR.find(([a]) => a === f)!;
  return { svg: lesetext(z[1]), text: u === '?' ? 'Entscheide dich, dann bekommst du die Begründung.' : `<b>${u === z[2] ? 'Passt.' : `Eher ${z[2] === 'k' ? 'Klassik' : 'Romantik'}.`}</b> ${z[3]}` };
} });

export const krugprozess = aufbau('krugprozess', [
  ['Vor Beginn', 'Adam weiß alles. Eve kennt den Täter, aber nicht den Betrug mit dem Brief. Ruprecht und Frau Marthe irren sich.', 'Die Tat ist in der Nacht geschehen. Das Stück beginnt erst danach: ein <b>analytisches</b> Drama.'],
  ['1. Auftritt', 'Licht sieht Wunden, Adam erzählt vom Sturz.', 'Der Schreiber und das Publikum schöpfen Verdacht. Adams Geschichte ist zu ausführlich.'],
  ['2. Auftritt', 'Die Perücke fehlt, die Ausrede wechselt.', 'Von nun an hört man Adams Sätze doppelt: Das ist <b>dramatische Ironie</b>.'],
  ['4. Auftritt', 'Walter trifft ein.', 'Die Kontrolle kommt genau am falschen Tag. Adam muss vor einem Prüfer richten.'],
  ['7. Auftritt', 'Frau Marthe klagt, Ruprecht berichtet.', 'Ruprecht hat den Flüchtenden am Kopf getroffen. Das Publikum denkt an Adams Wunden.'],
  ['9. Auftritt', 'Eve entlastet Ruprecht, nennt aber niemanden.', 'Sie schweigt aus Sorge um ihn. Die Wahrheit ist im Raum, darf aber nicht gesagt werden.'],
  ['11. Auftritt', 'Frau Brigitte bringt die Perücke, die Spur führt zum Haus des Richters.', 'Die Dinge sprechen, wo Menschen schweigen. Walter durchschaut Adam und will nur noch die Sitzung beenden.'],
  ['11. Auftritt, Ende', 'Adam verurteilt Ruprecht, Eve nennt den Täter.', 'Der Wendepunkt: Nicht das Gericht findet die Wahrheit, sondern Eve spricht sie aus.'],
  ['12. und letzter Auftritt', 'Der Brief ist gefälscht, das Paar versöhnt, der Krug bleibt kaputt.', 'Alles ist aufgedeckt, aber nicht alles gut: Frau Marthe zieht nach Utrecht weiter.'],
]);
export const krugdialog = lesen('krugdialog', `<i>Walter.</i> Ich befahl Euch,
Recht hier nach den Gesetzen zu erteilen;
Und hier in Huisum glaubt ich die Gesetze,
Wie anderswo in den vereinten Staaten.

<i>Adam.</i> Da muß submiß ich um Verzeihung bitten!
Wir haben hier, mit Euerer Erlaubnis,
Statuten, eigentümliche, in Huisum,
Nicht aufgeschriebene, muß ich gestehn, doch durch
Bewährte Tradition uns überliefert.

Verlangt Ihr den Beweis? Wohlan, befehlt!
Ich kann Recht so jetzt, jetzo so erteilen.`, [
  ['Vorwurf:', ['nach den Gesetzen'], 'Walter nennt den Maßstab: ein Recht für alle.'],
  ['1. Zug, Unterwerfung:', ['submiß', 'Verzeihung', 'Euerer Erlaubnis'], 'Adam macht sich klein. Wer sich schon entschuldigt, wird schwerer angegriffen.'],
  ['2. Zug, Umdeutung:', ['Statuten', 'Bewährte Tradition'], 'Aus Willkür wird ehrwürdiger Brauch.'],
  ['3. Zug, verstecktes Geständnis:', ['Nicht aufgeschriebene'], 'Das Entscheidende steht im Nebensatz: Niemand kann diese Regeln prüfen.'],
  ['4. Zug, Gegenangriff:', ['Verlangt Ihr den Beweis?', 'befehlt'], 'Er fordert Walter zum Handeln auf und gewinnt die Führung im Gespräch zurück.'],
  ['Entlarvung:', ['so jetzt, jetzo so'], 'Der Vers dreht sich um sich selbst. Adam will sein Können zeigen und zeigt, dass Recht für ihn beliebig ist. (Der Auszug ist gekürzt.)'],
]);

export const fontane = lesen('fontane', `An dem Schnittpunkte von Kurfürstendamm und Kurfürstenstraße, schräg gegenüber dem »Zoologischen«, befand sich in der Mitte der siebziger Jahre noch eine große, feldeinwärts sich erstreckende Gärtnerei, deren kleines, dreifenstriges, in einem Vorgärtchen um etwa hundert Schritte zurück gelegenes Wohnhaus, trotz aller Kleinheit und Zurückgezogenheit, von der vorübergehenden Straße her sehr wohl erkannt werden konnte. Was aber sonst noch zu dem Gesamtgewese der Gärtnerei gehörte, ja die recht eigentliche Hauptsache derselben ausmachte, war durch eben dies kleine Wohnhaus wie durch eine Kulisse versteckt, und nur ein rot und grün gestrichenes Holztürmchen mit einem halb weggebrochenen Zifferblatt unter der Turmspitze (von Uhr selbst keine Rede) ließ vermuten, daß hinter dieser Kulisse noch etwas anderes verborgen sein müsse`, [
  ['Wirklichkeit:', ['Kurfürstendamm und Kurfürstenstraße', 'dreifenstriges', 'hundert Schritte'], 'Echte Straßen, genaue Maße. Man könnte hingehen.'],
  ['Zeit:', ['siebziger Jahre noch'], '„Noch“ kündigt das Ende an: Diese Idylle gibt es bald nicht mehr.'],
  ['Schein:', ['Kulisse', 'versteckt', 'verborgen'], 'Vorn das kleine Haus, dahinter die Hauptsache. Der Roman handelt von einer Liebe, die verborgen bleiben muss.'],
  ['Symbol:', ['Holztürmchen', 'halb weggebrochenen Zifferblatt'], 'Das Türmchen spielt Schloss und ist aus Holz. Eine Uhr ohne Werk: Glück außerhalb der Zeit.'],
  ['Erzähler:', ['(von Uhr selbst keine Rede)'], 'Ein leiser, humorvoller Kommentar. Der Erzähler ist da, drängt sich aber nicht auf.'],
]);

const SEK: [string, number, string, string][] = [
  ['raff', 8, 'Den ganzen Winter wartete sie auf einen Brief. Im März hörte sie auf damit.', '<b>Zeitraffung:</b> Monate in zwei Sätzen. Der Blick ist weit, typisch für zusammenfassendes Erzählen, auch im Realismus.'],
  ['deck', 15, '„Post?“, fragte sie. – „Nichts.“ – „Sicher?“ – „Nichts, Anna.“ Er hob die leere Tasche hoch.', '<b>Zeitdeckung:</b> Lesen dauert etwa so lang wie das Gespräch. So wirkt eine Szene auf der Bühne.'],
  ['dehn', 20, 'Der Deckel … klapp. Noch mal. Klapp. Ein Tropfen, unten am Rand, wurde dick … dicker … hing … tik. Sie atmete ein. „Na …“ Der Wind, ganz leise, im Schlitz. „Na, dann …“', '<b>Sekundenstil:</b> Ein einziger Augenblick am Briefkasten wird in alle Reize zerlegt. Das ist die Technik des Naturalismus. Lesen dauert länger als das Geschehen.'],
];
export const sekundenstil = schieber('sekundenstil', { felder: [{ id: 'a', name: 'Erzähltempo', wert: 'raff', wahl: [['raff', 'raffen'], ['deck', 'decken'], ['dehn', 'dehnen (Sekundenstil)']] }], zeige: (_, { a }) => { const i = SEK.findIndex((z) => z[0] === a), z = SEK[i]; const e = [4, 30, 90][i], g = [90, 30, 12][i]; return { svg: lesetext(z[2]) + `<svg viewBox="0 0 320 74" role="img" aria-label="Vergleich von Erzählzeit und erzählter Zeit" style="max-width:420px;width:100%"><text x="0" y="22" font-size="14" fill="currentColor">Erzählzeit</text><rect x="110" y="8" width="${e * 2.2}" height="18" rx="3" fill="var(--h,var(--ak))"/><text x="0" y="56" font-size="14" fill="currentColor">erzählte Zeit</text><rect x="110" y="42" width="${g * 2.2}" height="18" rx="3" fill="currentColor" opacity=".45"/></svg>`, text: z[3] + ' Die Balken zeigen nur das Verhältnis, keine Messung.' }; } });

export const panther = lesen('panther', `Sein Blick ist vom Vorübergehn der Stäbe
so müd geworden, dass er nichts mehr hält.
Ihm ist, als ob es tausend Stäbe gäbe
und hinter tausend Stäben keine Welt.

Der weiche Gang geschmeidig starker Schritte,
der sich im allerkleinsten Kreise dreht,
ist wie ein Tanz von Kraft um eine Mitte,
in der betäubt ein großer Wille steht.

Nur manchmal schiebt der Vorhang der Pupille
sich lautlos auf -. Dann geht ein Bild hinein,
geht durch der Glieder angespannte Stille -
und hört im Herzen auf zu sein.`, [
  ['Blick:', ['Blick', 'müd'], 'Strophe 1 beginnt am Auge. Nicht der Panther geht, die Stäbe scheinen an ihm vorbeizuziehen.'],
  ['Gitter aus Klang:', ['Stäbe', 'gäbe'], 'Das Wort kehrt dreimal wieder, der Reim verdoppelt es. Der Vers wird selbst zum Gitter.'],
  ['Gang:', ['weiche', 'geschmeidig', 'starker', 'Kraft'], 'Strophe 2: Kraft ist noch da, sie hat nur keinen Raum.'],
  ['Kreis:', ['allerkleinsten Kreise', 'Mitte', 'betäubt'], 'Alles dreht sich um eine leere Mitte. „Betäubt“ steht gegen „großer Wille“.'],
  ['Inneres:', ['Vorhang der Pupille', 'Bild'], 'Strophe 3 geht nach innen. Für einen Moment dringt Welt ein.'],
  ['Schluss:', ['und hört im Herzen auf zu sein.'], 'Der letzte Vers hat vier statt fünf Hebungen. Er bricht früher ab, so wie das Bild erlischt.'],
]);

const WE: [string, string, string][] = [['1', 'Dem Bürger fliegt vom spitzen Kopf der Hut,', 'komisch'], ['2', 'In allen Lüften hallt es wie Geschrei.', 'bedrohlich'], ['3', 'Dachdecker stürzen ab und gehn entzwei', 'schrecklich'], ['4', 'Und an den Küsten – liest man – steigt die Flut.', 'bedrohlich, aber fern'], ['5', 'Die meisten Menschen haben einen Schnupfen.', 'belanglos'], ['6', 'Die Eisenbahnen fallen von den Brücken.', 'schrecklich']];
const ORD: Record<string, [number[], string]> = { o: [[0, 1, 2, 3, 4, 5], 'Original (gekürzt um zwei Verse): Schreckliches und Belangloses wechseln. Der Schnupfen steht direkt vor dem Eisenbahnunglück und macht beides gleich wichtig.'], s: [[0, 4, 1, 3, 2, 5], 'Steigerung: Jetzt gibt es eine Entwicklung vom Hut bis zur Katastrophe. Der Text bekommt eine Logik, das Groteske geht verloren.'], k: [[2, 5, 3, 1, 4, 0], 'Abfall: Der Text endet mit dem Hut und wirkt wie ein Witz.'] };
export const weltende = schieber('weltende', { felder: [{ id: 'o', name: 'Reihenfolge der Verse', wert: 'o', wahl: [['o', 'Original'], ['s', 'steigernd'], ['k', 'fallend']] }], zeige: (_, { o }) => ({ svg: liste(ORD[o][0].map((i) => [WE[i][1], WE[i][2]])), text: `${ORD[o][1]} Dass man die Verse überhaupt vertauschen kann, zeigt den <b>Reihungsstil</b>: Kein Satz begründet den nächsten.` }) });

const NK: [number, string, string, string][] = [
  [1945, 'Trümmerliteratur, Kurzgeschichte, Rückkehr und Neubeginn', 'Antifaschistische Literatur, viele kehren aus dem Exil in die Sowjetische Zone zurück', 'Noch gibt es keine zwei Staaten. Papier und Lizenzen vergeben die Besatzungsmächte.'],
  [1949, 'Kritik am Verdrängen: Böll, Koeppen, Bachmann. Gruppe 47', 'Sozialistischer Realismus wird Vorgabe. Brecht am Berliner Ensemble', 'Zwei Staaten, zwei Vorstellungen davon, wozu Literatur da ist.'],
  [1959, 'Grass, „Die Blechtrommel“. Später Dokumentartheater: Weiss, Hochhuth', 'Bitterfelder Weg. Ab 1963 Zweifel: Wolf, „Der geteilte Himmel“', '1961 trennt die Mauer auch Verlage und Leser.'],
  [1968, 'Politisierung, danach Neue Subjektivität', 'Wolf, „Nachdenken über Christa T.“ erscheint nur in kleiner Auflage', 'In beiden Staaten fragt eine junge Generation, wie man leben will.'],
  [1971, 'Väterliteratur, Frauenliteratur, Böll, „Katharina Blum“', 'Kurze Lockerung: Plenzdorf, „Die neuen Leiden des jungen W.“', 'Auf die Lockerung folgt der Rückschlag.'],
  [1976, 'Aufnahme vieler ausgereister Autorinnen und Autoren', 'Biermann ausgebürgert, Protest, Weggang vieler', 'Die DDR verliert einen großen Teil ihrer literarischen Stimmen.'],
  [1983, 'Postmoderne: Süskind, „Das Parfum“ (1985)', 'Wolf, „Kassandra“, Szene am Prenzlauer Berg', 'Aufrüstung und Umwelt werden auf beiden Seiten Thema.'],
  [1989, 'Rückschau und neue Fragen', 'Ende der Zensur, Verlust des besonderen Publikums', 'Die Mauer fällt. Der Literaturstreit um Christa Wolf folgt 1990.'],
];
export const nachkriegszeit = schieber('nachkriegszeit', { felder: [{ id: 'j', name: 'Jahr', min: 1945, max: 1990, wert: 1945 }], lauf: 'j', zeige: ({ j }) => { const z = [...NK].reverse().find(([a]) => j >= a)!; return { svg: liste([['Ab', String(z[0])], [z[0] < 1949 ? 'Westzonen' : 'Bundesrepublik', z[1]], [z[0] < 1949 ? 'Ostzone' : 'DDR', z[2]]]), text: `<b>${j}:</b> ${z[3]}` }; } });

export const argumentbau = lesen('argumentbau', `Unsere Schule sollte die Bibliothek auch am Nachmittag öffnen. Viele haben zu Hause keinen ruhigen Platz zum Lernen. In einer Klasse mit 25 Personen meldeten sich 9, als wir danach fragten. Zwar kostet die Aufsicht Geld. Doch ältere Schülerinnen und Schüler könnten sie gegen eine kleine Vergütung übernehmen. Eine längere Öffnung schafft also fairere Bedingungen für alle.`, [
  ['These:', ['Unsere Schule sollte die Bibliothek auch am Nachmittag öffnen.'], 'Eine Forderung. Man kann widersprechen, also muss sie begründet werden.'],
  ['Begründung:', ['Viele haben zu Hause keinen ruhigen Platz zum Lernen.'], 'Warum? Hier wird ein Bedürfnis genannt.'],
  ['Beleg:', ['In einer Klasse mit 25 Personen meldeten sich 9, als wir danach fragten.'], 'Überprüfbar, aber schwach: Eine Klasse steht nicht für die ganze Schule. Das sollte man dazusagen. (Das Beispiel ist erfunden.)'],
  ['Einräumung:', ['Zwar kostet die Aufsicht Geld.'], 'Der stärkste Einwand kommt selbst zur Sprache.'],
  ['Entkräftung:', ['Doch ältere Schülerinnen und Schüler könnten sie gegen eine kleine Vergütung übernehmen.'], 'Eine Lösung statt eines Wegwischens.'],
  ['Rückbindung:', ['Eine längere Öffnung schafft also fairere Bedingungen für alle.'], 'Zurück zur These, jetzt mit dem Wert, um den es geht: Fairness.'],
]);
const FR: Record<string, [string, string]> = {
  n: ['Der Gemeinderat hat beschlossen, 40 Bäume am Marktplatz zu fällen und 60 neue zu pflanzen.', 'Zahlen, Handelnde, beide Seiten der Maßnahme. Auch hier ist etwas ausgewählt: Der Grund fehlt.'],
  v: ['Kahlschlag am Marktplatz: Gemeinderat opfert 40 Bäume', '„Kahlschlag“ und „opfert“ rahmen den Beschluss als Zerstörung. Die Neupflanzung wird verschwiegen.'],
  e: ['Mehr Grün für die Stadt: 60 junge Bäume verschönern den Marktplatz', '„Mehr Grün“ und „verschönern“ rahmen ihn als Gewinn. Die Fällung wird verschwiegen.'],
  k: ['Schon wieder Bäume: Womit sich der Gemeinderat beschäftigt, während die Schule bröckelt', 'Der Rahmen verschiebt das Thema: Nun geht es um falsche Prioritäten.'],
};
export const framing = schieber('framing', { felder: [{ id: 'r', name: 'Rahmen', wert: 'n', wahl: [['n', 'möglichst neutral'], ['v', 'Verlust'], ['e', 'Gewinn'], ['k', 'Ablenkung']] }], zeige: (_, { r }) => ({ svg: lesetext(FR[r][0]), text: `${FR[r][1]} Der Beschluss ist in allen vier Fassungen derselbe. (Erfundenes Beispiel)` }) });

const ZI: [string, string, boolean, string][] = [
  ['1', 'Frau Marthe sagt zu Eve: „Dein guter Name lag in diesem Topfe“ (6. Auftritt).', true, 'Wörtlich, mit Redeeinleitung und Doppelpunkt. Die Fundstelle steht vor dem Schlusspunkt.'],
  ['2', 'Frau Marthe sagt, dass „dein guter Name lag in diesem Topfe“.', false, 'Der Satz ist nicht mehr grammatisch. Besser: Frau Marthe sagt, Eves „guter Name“ habe in dem Krug gelegen.'],
  ['3', 'Der „gute Name“ Eves liegt für ihre Mutter im Krug.', false, 'Im Original steht „guter Name“. Eine geänderte Endung gehört in eckige Klammern: Der „gute[] Name“, oder du zitierst nur „Name“.'],
  ['4', 'Für Frau Marthe ist mit dem Krug Eves Ruf zerbrochen (vgl. 6. Auftritt).', true, 'Sinngemäße Wiedergabe: keine Anführungszeichen, aber „vgl.“ und Fundstelle.'],
  ['5', '„Dein guter Name lag in diesem Topfe“ (6. Auftritt). „Und vor der Welt mit ihm ward er zerstoßen“ (6. Auftritt).', false, 'Formal richtig, aber zwei Zitate ohne ein Wort dazu. Ein Beleg braucht eine Aussage und eine Erläuterung.'],
];
export const zitieren = schieber('zitieren', { felder: [{ id: 'n', name: 'Beispiel', min: 1, max: 5, wert: 1 }, { id: 'u', name: 'Dein Urteil', wert: '?', wahl: [['?', 'noch offen'], ['j', 'in Ordnung'], ['n', 'verbessern']] }], zeige: ({ n }, { u }) => { const z = ZI[n - 1]; return { svg: lesetext(z[1]), text: u === '?' ? 'In Ordnung oder nicht?' : `<b>${(u === 'j') === z[2] ? 'Richtig erkannt.' : 'Nein, andersherum.'}</b> ${z[3]}` }; } });
const KO: Record<string, [string, string]> = {
  l: ['Der Text ist kurz. Er ist schwer zu verstehen. Er lässt vieles offen.', 'Drei Aussagen stehen nebeneinander. Was sie verbindet, muss der Leser raten.'],
  w: ['Der Text ist schwer zu verstehen, weil er vieles offenlässt, obwohl er so kurz ist.', '<b>Grund</b> (weil) und <b>Einräumung</b> (obwohl): Die Offenheit erklärt die Schwierigkeit.'],
  z: ['Zwar ist der Text kurz, doch er lässt so vieles offen, dass er schwer zu verstehen ist.', '<b>Einräumung</b> (zwar … doch) und <b>Folge</b> (so … dass): Der Satz widerspricht einer Erwartung.'],
  g: ['Während der Text kurz ist, bleibt seine Deutung lang umstritten, denn er lässt vieles offen.', '<b>Gegensatz</b> (während) und <b>Grund</b> (denn). Hier kommt ein neuer Gedanke dazu: die umstrittene Deutung.'],
};
export const kohaesion = schieber('kohaesion', { felder: [{ id: 'k', name: 'Verknüpfung', wert: 'l', wahl: [['l', 'keine'], ['w', 'weil, obwohl'], ['z', 'zwar … doch, sodass'], ['g', 'während, denn']] }], zeige: (_, { k }) => ({ svg: lesetext(KO[k][0]), text: KO[k][1] + ' Die Verknüpfung ist kein Schmuck, sie ist der Gedanke.' }) });

const OHR: Record<string, [string, string[]]> = {
  a: ['Du, da vorne ist grün.', ['Die Ampel zeigt Grün.', 'Ich habe es eilig. Oder: Ich passe auf.', 'Du brauchst meine Hilfe beim Fahren.', 'Fahr los!']],
  b: ['Hast du die Suppe selbst gekocht?', ['Frage nach dem Koch.', 'Mir schmeckt etwas ungewohnt. Oder: Ich bin beeindruckt.', 'Ich traue dir das nicht zu. Oder: Ich bewundere dich.', 'Erzähl mir davon! Oder: Gib mir etwas anderes!']],
  c: ['Schön, dass du auch schon da bist.', ['Du bist angekommen.', 'Ich habe gewartet und ärgere mich.', 'Du bist unzuverlässig.', 'Komm das nächste Mal pünktlich!']],
};
const OHRN: [string, string, string][] = [['sa', 'Sachinhalt', 'Reaktion: „Stimmt.“ Sachlich, aber vielleicht überhört man etwas Wichtiges.'], ['se', 'Selbstkundgabe', 'Reaktion: „Was ist mit dir los?“ Man hört, wie es dem anderen geht.'], ['be', 'Beziehung', 'Reaktion: „Immer hackst du auf mir herum!“ Auf diesem Ohr entstehen die meisten Kränkungen.'], ['ap', 'Appell', 'Reaktion: Man tut sofort, was verlangt scheint, auch wenn nichts verlangt war.']];
export const vierohren = schieber('vierohren', { felder: [{ id: 's', name: 'Satz', wert: 'a', wahl: Object.entries(OHR).map(([k, z]) => [k, z[0]]) }, { id: 'o', name: 'Ohr des Empfängers', wert: 'sa', wahl: OHRN.map(([a, b]) => [a, b]) }], zeige: (_, { s, o }) => { const i = OHRN.findIndex((z) => z[0] === o); return { svg: lesetext('„' + OHR[s][0] + '“') + liste(OHRN.map(([, n], k) => [n, OHR[s][1][k], k === i ? 'neu' : undefined])), text: `<b>${OHRN[i][1]}:</b> ${OHRN[i][2]} Welche Botschaft gemeint ist, entscheiden Ton, Situation und Beziehung.` }; } });
const VA: Record<string, [string, string]> = {
  s: ['Ich habe heute leider keine Zeit.', '<b>Standardsprache:</b> überall verständlich, höflich, neutral.'], b: ['I hob heid leider koa Zeit ned.', '<b>Bairisch:</b> Die doppelte Verneinung „koa … ned“ ist keine Unlogik, sondern Regel dieses Dialekts. Dialekt zeigt Nähe und Herkunft. (Die Schreibung ist nur eine Annäherung.)'],
  c: ['heute leider nix zeit :(', '<b>Chat:</b> getippt, aber wie gesprochen. Subjekt und Verb fallen weg, das Zeichen ersetzt die Mimik.'], v: ['Eine Teilnahme am heutigen Termin ist aus zeitlichen Gründen nicht möglich.', '<b>Verwaltungssprache:</b> Nominalstil, niemand sagt „ich“. Das schafft Abstand.'], w: ['Mein Terminkalender erlaubt mir diese Freude heute bedauerlicherweise nicht.', '<b>Gehobenes Register:</b> sehr höflich, je nach Situation auch ironisch.'],
};
export const varietaeten = schieber('varietaeten', { felder: [{ id: 'v', name: 'Varietät oder Register', wert: 's', wahl: [['s', 'Standard'], ['b', 'Dialekt'], ['c', 'Chat'], ['v', 'Verwaltung'], ['w', 'gehoben']] }], zeige: (_, { v }) => ({ svg: lesetext(VA[v][0]), text: VA[v][1] + ' Der Sachinhalt ist fast gleich. Verschieden ist, was der Satz über Sprecher und Beziehung sagt.' }) });

const RE = ['Im Netz steht alles, das stimmt.', 'Auch das Falsche.', 'Auch das Gekaufte.', 'Auch das, was nur dort steht, damit wir länger bleiben.', 'Eine Bibliothek will nicht, dass wir länger bleiben.', 'Sie freut sich nur.'];
const RET = ['Ruhig beginnen, zustimmend. Der Einwand bekommt recht.', 'Kürzere Sätze, Stimme fester. Davor eine Pause: Jetzt kommt die Wende.', 'Gleiche Betonung wie eben, so hört man die Anapher.', 'Tempo steigern, der Satz ist lang und führt zum Vorwurf.', 'Tempo herausnehmen, „nicht“ betonen.', 'Lange Pause davor, leise und warm. Die Pointe braucht Raum.'], REP = ['kurz', 'lang', 'kurz', 'kurz', 'lang', 'lang'];
export const redeanalyse = schieber('redeanalyse', { felder: [{ id: 'n', name: 'Satz', min: 1, max: 6, wert: 1 }], lauf: 'n', zeige: ({ n }) => ({ svg: liste(RE.slice(0, n).map((z, i) => [z, 'Pause davor: ' + (i ? REP[i] : 'Blickkontakt, dann los'), i === n - 1 ? 'neu' : undefined])), text: RET[n - 1] + ' Sprich den Satz laut nach. Der Text stammt aus der Übungsrede im Thema Sachtexte.' }) });
const jn: [string, string][] = [['j', 'ja'], ['n', 'nein']];
export const quellencheck = schieber('quellencheck', { felder: [{ id: 'a', name: 'Anbieter erkennbar?', wert: 'j', wahl: jn }, { id: 'b', name: 'Belege genannt und auffindbar?', wert: 'j', wahl: jn }, { id: 'c', name: 'Von unabhängiger Seite bestätigt?', wert: 'n', wahl: jn }, { id: 'd', name: 'Datum aktuell genug?', wert: 'j', wahl: jn }, { id: 'e', name: 'Eigenes Interesse des Anbieters?', wert: 'n', wahl: jn }], zeige: (_, t) => {
  const m = [t.a === 'n' && 'Ohne Verantwortlichen kannst du niemanden einschätzen. Such nach Impressum und Autor.', t.b === 'n' && 'Ohne Beleg bleibt es eine Behauptung. Such das Original.', t.c === 'n' && 'Such eine zweite Quelle, die nicht von der ersten abschreibt.', t.d === 'n' && 'Prüfe, ob sich etwas geändert hat, und nenne das Datum.', t.e === 'j' && 'Interesse macht eine Aussage nicht falsch. Nenne es und such die Gegenseite.'].filter(Boolean) as string[];
  const u = t.a === 'n' || t.b === 'n' ? 'Nicht als Beleg verwenden' : m.length ? 'Mit Vorbehalt verwenden' : 'Gut verwendbar';
  return { svg: m.length ? liste(m.map((z, i) => [`Nächster Schritt ${i + 1}`, z])) : '', text: `<b>${u}.</b> Das ist eine Faustregel, kein Automat. Auch eine gute Quelle kann sich irren.` };
} });

const HA: [number, string, string][] = [
  [1890, 'Großbauer und seine Töchter', 'Das Land gehört dem Bauern. Später lässt er seine Tochter Klara entmündigen und verkauft ihren Wald in drei Teilen. Klara ertrinkt. Die genaue Zeit lässt der Roman teilweise offen.'], [1933, 'Architekt, Tuchfabrikant', 'Der Architekt baut 1936 sein Haus. Die jüdischen Nachbarn verlieren Schritt für Schritt alle Rechte, 1939 übernimmt er ihr Grundstück zur Hälfte des Verkehrswerts.'], [1942, 'Mädchen, Frau des Architekten', 'Doris wird im besetzten Polen ermordet. Im Haus am See geht das Leben zunächst weiter.'], [1945, 'Rotarmist, Frau des Architekten', 'Die Rote Armee quartiert sich ein. Eine Begegnung im Schrank wird aus zwei Sichten erzählt.'], [1950, 'Architekt, dann Schriftstellerin', 'Der Architekt flieht in den Westen. Die Schriftstellerin zieht mit ihrem Mann ein.'], [1961, 'Schriftstellerin, Besucherin, Unterpächter, Kinderfreund', 'Familie, Gäste und Nachbarn verbringen Sommer am See. Ein Fluchtversuch scheitert, Zweifel wachsen.'], [1990, 'Unberechtigte Eigenbesitzerin', 'Alte Eigentumsansprüche leben auf. Die Enkelin nimmt Abschied.'], [2000, 'Epilog', 'Das Haus wird abgerissen. Für einen Augenblick gleicht die Landschaft wieder sich selbst.'],
];
export const hauszeit = schieber('hauszeit', { felder: [{ id: 'n', name: 'Station', min: 1, max: 8, wert: 1 }], lauf: 'n', zeige: ({ n }) => ({ svg: liste(HA.slice(0, n).map(([j, w], i) => [i === 7 ? 'um 2000' : (i ? 'ab ' : 'um ') + j, w, i === n - 1 ? 'neu' : undefined])), text: `${HA[n - 1][2]} <b>Durchgehend da:</b> der See und, fast bis zum Schluss, der Gärtner. Die Jahreszahlen sind eine Orientierung an der Geschichte, im Roman musst du sie erschließen.` }) });
const MO: Record<string, [string, string, string, string]> = {
  s: ['Schrank', 'Frau des Architekten: Versteck vor den Soldaten', 'Rotarmist: Ort einer Begegnung voller Gewalt und Verlorenheit', 'Was verborgen wird, verschwindet nicht.'], k: ['Dunkle Kammer', 'Das Mädchen: Versteck im Ghetto, am Ende Falle', 'Unberechtigte Eigenbesitzerin: Verstecken im leeren Haus', 'Dieselbe Handlung bedeutet einmal Leben oder Tod, einmal Abschied.'], w: ['See und Wasser', 'Großbauer: Klara ertrinkt', 'Mädchen und Kinderfreund: Schwimmen und Sommer', 'Das Wasser trägt und verschlingt. Es überdauert alle Besitzer.'], v: ['Vergraben', 'Architekt: Wertsachen vor der Flucht', 'Rückkehr des Verborgenen in späteren Zeiten', 'Der Boden wird zum Gedächtnis.'], p: ['Pflanzen und Pflegen', 'Gärtner: Arbeit im Rhythmus der Jahreszeiten', 'Tuchfabrikant: Bäume, deren Schatten er nicht mehr erleben wird', 'Pflanzen setzt auf Zukunft. Die Geschichte entscheidet, wer sie hat.'],
};
export const motivnetz = schieber('motivnetz', { felder: [{ id: 'm', name: 'Motiv', wert: 's', wahl: Object.entries(MO).map(([k, z]) => [k, z[0]]) }], zeige: (_, { m }) => ({ svg: liste([['Stelle 1', MO[m][1]], ['Stelle 2', MO[m][2]], ['Deine Seitenzahlen', 'im eigenen Buch suchen und notieren'], ['Mögliche Deutung', MO[m][3], 'neu']]), text: 'Ein <b>Motiv</b> verbindet Figuren, die einander nie begegnen. In der Prüfung überzeugt der Vergleich zweier genauer Stellen mehr als eine lange Liste.' }) });

const KW: [string, string, string][] = [['f', 'Passen Form und Inhalt zusammen?', 'Stimmigkeit'], ['s', 'Ist die Sprache genau und eigen?', 'Sprache'], ['v', 'Entdeckst du beim zweiten Lesen Neues?', 'Vielschichtigkeit'], ['o', 'Zeigt der Text etwas auf neue Weise?', 'Originalität'], ['e', 'Verändert er deinen Blick?', 'Erkenntnis']];
export const kanonwaage = schieber('kanonwaage', { felder: [...KW.map(([id, name]) => ({ id, name, min: 0, max: 4, wert: 2 })), { id: 'g', name: 'Gefällt er dir?', min: 0, max: 4, wert: 2 }], zeige: (w) => {
  const st = KW.filter(([k]) => w[k] >= 3).map((z) => z[2]), sw = KW.filter(([k]) => w[k] <= 1).map((z) => z[2]), m = KW.reduce((a, [k]) => a + w[k], 0) / 5;
  return { svg: liste([['Stärken', st.join(', ') || 'noch keine deutliche'], ['Schwächen', sw.join(', ') || 'noch keine deutliche'], ['Satzanfang für dein Urteil', st.length ? `Der Text überzeugt vor allem durch ${st[0] === 'Stimmigkeit' || st[0] === 'Vielschichtigkeit' || st[0] === 'Originalität' || st[0] === 'Sprache' ? 'seine ' : 'seinen Wert für die '}${st[0]}, denn …` : sw.length ? `Weniger überzeugend finde ich beim Kriterium ${sw[0]}, dass …` : 'Der Text ist solide gemacht, besonders auffällig ist …', 'neu']]), text: `${w.g - m >= 1.5 ? 'Du magst den Text mehr, als deine Kriterien erklären. Vielleicht fehlt ein Kriterium: Spannung, Humor, Erinnerung?' : m - w.g >= 1.5 ? 'Du hältst den Text für gut, magst ihn aber nicht. Das ist kein Widerspruch: Geschmack und Werturteil sind zwei Dinge.' : 'Geschmack und Kriterien liegen bei dir nah beieinander.'} Qualität lässt sich nicht ausrechnen, die Regler helfen nur beim Sortieren.` };
} });
const VF: Record<string, [string, string]> = {
  o: ['Warte nur, balde\nRuhest du auch.', 'Das Original: Trost und Todesahnung zugleich, weil „Ruhest“ offenbleibt.'], i: ['Ich warte, und balde\nRuhe auch ich.', 'Mit „ich“ wird es ein persönliches Bekenntnis. Im Original spricht das „du“ auch die Leser an.'],
  p: ['Bald wirst du schlafen.', 'Als Prosasatz eindeutig: Es geht um Schlaf. Verse, Pause und Doppelsinn sind verloren.'], w: ['Nur balde warte,\nAuch du ruhest.', 'Umgestellt fehlt der ruhige Ausklang auf „auch“, das im Original auf „Hauch“ reimt.'], h: ['warte nur\nbald offline', 'Die Aktualisierung zeigt, wie viel an „Ruhest“ hängt: „offline“ ist lustig, hat aber nur eine Bedeutung.'],
};
export const verfremden = schieber('verfremden', { felder: [{ id: 'v', name: 'Fassung', wert: 'o', wahl: [['o', 'Original'], ['i', 'Ich statt du'], ['p', 'Prosa'], ['w', 'umgestellt'], ['h', 'heute']] }], zeige: (_, { v }) => ({ svg: lesetext(VF[v][0]), text: VF[v][1] + ' Durch Verändern findest du heraus, was eine Stelle leistet.' }) });
