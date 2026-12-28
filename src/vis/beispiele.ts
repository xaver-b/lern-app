// Startbeispiele für Maschinen zum Selberbauen. werkzeuge/logik.ts führt sie alle aus.
export const ASM: Record<string, string> = {
  'Summe 1 bis n': `        loadi 0
        store s
start:  load n
        jle ende
        load s
        add n
        store s
        load n
        subi 1
        store n
        jmp start
ende:   halt
n: word 4
s: word 0`,
  'größerer von zwei Werten': `        load a
        sub b
        jlt anders
        load a
        store max
        jmp ende
anders: load b
        store max
ende:   halt
a:   word 12
b:   word 19
max: word 0`,
  'ggT mit Rest': `start:  load b
        jeq ende
        load a
        mod b
        store rest
        load b
        store a
        load rest
        store b
        jmp start
ende:   halt
a:    word 48
b:    word 18
rest: word 0`,
  'Feld summieren (indirekt)': `start:  load anzahl
        jeq ende
        load summe
        add (zeiger)
        store summe
        load zeiger
        addi 1
        store zeiger
        load anzahl
        subi 1
        store anzahl
        jmp start
ende:   halt
summe:  word 0
anzahl: word 3
zeiger: word feld
feld:   word 7
        word 11
        word 2`,
};
export const AUTOMATEN: Record<string, { a: string; w: string }> = {
  'Wörter, die auf ab enden': { w: 'aabab', a: `start q0
ende q2
q0 b -> q0
q0 a -> q1
q1 a -> q1
q1 b -> q2
q2 a -> q1
q2 b -> q0` },
  'gerade Anzahl von a': { w: 'abba', a: `start g
ende g
g a -> u
u a -> g
g b -> g
u b -> u` },
  'nichtdeterministisch: vorletztes Zeichen ist 1': { w: '0110', a: `start q0
ende q2
q0 0,1 -> q0
q0 1 -> q1
q1 0,1 -> q2` },
  'Dezimalzahl mit Komma': { w: '-3,14', a: `start s
ende n
s - -> v
s 0-9 -> z
v 0-9 -> z
z 0-9 -> z
z , -> k
k 0-9 -> n
n 0-9 -> n` },
};
export const MASCHINEN: Record<string, { a: string; w: string }> = {
  'aⁿbⁿ erkennen': { w: 'aabb', a: `start q0
ende qe
q0 a -> q1 X R
q1 a -> q1 a R
q1 Y -> q1 Y R
q1 b -> q2 Y L
q2 a -> q2 a L
q2 Y -> q2 Y L
q2 X -> q0 X R
q0 Y -> q3 Y R
q3 Y -> q3 Y R
q3 _ -> qe _ N` },
  'Binärzahl um 1 erhöhen': { w: '1011', a: `start r
ende e
r 0 -> r 0 R
r 1 -> r 1 R
r _ -> p _ L
p 1 -> p 0 L
p 0 -> e 1 N
p _ -> e 1 N` },
  'Bits umkehren': { w: '10110', a: `start q
ende e
q 0 -> q 1 R
q 1 -> q 0 R
q _ -> e _ N` },
};
export const EBNF: Record<string, { a: string; w: string }> = {
  Dezimalzahl: { w: '-12,5', a: `Zahl = ['-'] Ziffer {Ziffer} [',' Ziffer {Ziffer}]
Ziffer = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'` },
  'Rechenausdruck mit Klammern': { w: '(1+2)*3', a: `Term = Faktor {('+' | '*') Faktor}
Faktor = Ziffer | '(' Term ')'
Ziffer = '1' | '2' | '3'` },
};
