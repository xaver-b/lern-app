// Übersetzt Meldungen von javac und Ausnahmen in verständliches Deutsch.
export interface Diag { art: string; schwere: string; datei: string; zeile: number; text: string }
const kurz = (s: string) => s.replace(/java\.(lang|util)\.(function\.)?/g, '');
const REGELN: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^'(.+?)' expected/, (m) => ({ ';': 'Hier fehlt ein Strichpunkt (;). Oft fehlt er am Ende dieser Zeile.', ')': 'Hier fehlt eine schließende runde Klammer ).', '(': 'Hier fehlt eine öffnende runde Klammer (.', '}': 'Hier fehlt eine schließende geschweifte Klammer }.', '{': 'Hier fehlt eine öffnende geschweifte Klammer {.' })[m[1]] ?? `Hier wird ${m[1]} erwartet.`],
  [/^reached end of file while parsing/, () => 'Das Programm endet zu früh. Wahrscheinlich fehlt eine schließende geschweifte Klammer }.'],
  [/^class, interface, enum, or record expected/, () => 'Hier steht Code außerhalb einer Klasse. Wahrscheinlich ist weiter oben eine geschweifte Klammer } zu viel.'],
  [/^illegal start of (expression|type|statement)/, () => 'Hier beginnt etwas, das Java an dieser Stelle nicht erwartet. Prüfe Klammern und Strichpunkte davor.'],
  [/^not a statement/, () => 'Das ist keine vollständige Anweisung. Fehlt eine Zuweisung mit = oder die Klammern () eines Methodenaufrufs?'],
  [/^<identifier> expected/, () => 'Hier fehlt ein Name, zum Beispiel für eine Variable, einen Parameter oder eine Methode.'],
  [/^unclosed string literal/, () => 'Der Text ist nicht geschlossen. Es fehlt ein Anführungszeichen ".'],
  [/^missing return statement/, () => 'Die Methode soll etwas zurückgeben, aber nicht jeder Weg endet mit return.'],
  [/^missing return type|^invalid method declaration/, () => 'Vor dem Methodennamen fehlt der Rückgabetyp, zum Beispiel int oder void.'],
  [/^incompatible types: possible lossy conversion from (\S+) to (\S+)/, (m) => `Ein Wert vom Typ ${m[1]} passt nicht ohne Verlust in ${m[2]}.`],
  [/^incompatible types: unexpected return value/, () => 'Diese Methode ist void und darf keinen Wert zurückgeben.'],
  [/^incompatible types: missing return value/, () => 'Nach return fehlt der Rückgabewert.'],
  [/^incompatible types: (.+) cannot be converted to (.+)/, (m) => `Der Typ passt nicht: ${m[1]} lässt sich nicht in ${m[2]} umwandeln.`],
  [/^cannot find symbol[\s\S]*symbol:\s*(variable|method|class) ([^\n]+)(?:[\s\S]*location:\s*([^\n]+))?/, (m) => `${{ variable: 'Die Variable', method: 'Die Methode', class: 'Die Klasse' }[m[1]]} ${m[2]} gibt es hier nicht. Prüfe Schreibweise und Groß- und Kleinschreibung.`],
  [/^variable (\S+) is already defined/, (m) => `Die Variable ${m[1]} gibt es hier schon.`],
  [/^variable (\S+) might not have been initialized/, (m) => `Die Variable ${m[1]} hat vielleicht noch keinen Wert.`],
  [/^unreachable statement/, () => 'Diese Anweisung wird nie erreicht, zum Beispiel weil davor schon return steht.'],
  [/^(\S+) is abstract; cannot be instantiated/, (m) => `${m[1]} ist abstrakt, davon kann man kein Objekt mit new erzeugen.`],
  [/^(\S+) is not abstract and does not override abstract method (\S+)/, (m) => `Die Klasse ${m[1]} muss die abstrakte Methode ${m[2]} noch implementieren.`],
  [/^(\S+) has private access in (\S+)/, (m) => `${m[1]} ist in ${m[2]} privat und von hier nicht zugreifbar.`],
  [/^non-static (method|variable) (\S+) cannot be referenced/, (m) => `${m[2]} gehört zu einem Objekt und lässt sich nicht aus einem static-Bereich verwenden.`],
  [/^(?:method|constructor) (\S+) in (?:class|interface|record|enum) (\S+) cannot be applied/, (m) => `Der Aufruf von ${m[1]} passt nicht: Anzahl oder Typen der Parameter stimmen nicht.`],
  [/^no suitable (?:method|constructor) found for (\S+)/, (m) => `Es gibt keine passende Variante von ${m[1]} für diese Parameter.`],
  [/^bad operand types? for binary operator '(.+?)'/, (m) => `Der Operator ${m[1]} funktioniert nicht mit diesen Typen.`],
  [/^incomparable types|^incompatible types/, () => 'Diese Typen passen nicht zusammen.'],
  [/^(\S+) cannot be dereferenced/, (m) => `${m[1]} ist ein einfacher Datentyp und hat keine Methoden oder Attribute.`],
  [/^unreported exception (\S+);/, (m) => `Die Ausnahme ${m[1]} muss mit try und catch behandelt oder mit throws weitergegeben werden.`],
  [/^'else' without 'if'/, () => 'Zu diesem else gibt es kein if. Prüfe die geschweiften Klammern davor.'],
  [/^call to super must be first/, () => 'Der Aufruf von super(...) muss die erste Anweisung im Konstruktor sein.'],
  [/^cannot return a value from method whose result type is void/, () => 'Diese Methode ist void und darf keinen Wert zurückgeben.'],
  [/^attempting to assign weaker access privileges|weaker access privileges/, () => 'Eine Methode aus einem Interface muss public sein.'],
  [/^duplicate class/, () => 'Diese Klasse gibt es doppelt.'],
];
export function deutsch(t: string): string {
  const s = kurz(t);
  for (const [r, f] of REGELN) { const m = s.match(r); if (m) return f(m); }
  return `Meldung von javac: ${s}`;
}
const AUSN: Record<string, string> = {
  NullPointerException: 'Zugriff auf null: Du rufst eine Methode oder ein Attribut bei einer leeren Referenz auf (NullPointerException).',
  StackOverflowError: 'Endlose Rekursion: Der Aufrufstapel ist voll (StackOverflowError). Prüfe, ob der Abbruchfall fehlt oder nie erreicht wird.',
  ArrayIndexOutOfBoundsException: 'Falscher Index: Du greifst neben das Feld zu (ArrayIndexOutOfBoundsException).',
  IndexOutOfBoundsException: 'Falscher Index: Diese Position gibt es nicht (IndexOutOfBoundsException).',
  ArithmeticException: 'Division durch 0 (ArithmeticException).',
  ClassCastException: 'Falsche Typumwandlung (ClassCastException).',
  NumberFormatException: 'Der Text lässt sich nicht in eine Zahl umwandeln (NumberFormatException).',
};
export const ausnahme = (n: string) => { const k = n.split('.').pop()!; return AUSN[k] ?? `Das Programm ist abgebrochen: ${k}`; };
