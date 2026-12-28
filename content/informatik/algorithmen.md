<!-- lp: 13.4.K1 13.4.I1 -->
## Was ist ein Algorithmus?

::: definition Algorithmus
Eine Handlungsvorschrift zur Lösung eines Problems, die

- **endlich** beschrieben ist,
- aus **eindeutigen**, **ausführbaren** Schritten besteht und
- für die vorgesehenen Eingaben nach endlich vielen Schritten ein Ergebnis liefert.
:::

Was heißt „ausführbar“ genau? Man legt ein Rechenmodell fest, zum Beispiel die Turingmaschine.

::: definition Turing-berechenbar
Eine Funktion heißt **Turing-berechenbar**, wenn es eine Turingmaschine gibt, die zu jeder Eingabe aus dem Definitionsbereich hält und dann den Funktionswert auf dem Band stehen hat.
:::

### Beispiel: Binärzahl um 1 erhöhen

Idee: Ans rechte Ende laufen. Von rechts jede 1 zu 0 machen, bis eine 0 oder das leere Feld kommt. Dort eine 1 schreiben.

```tm
start q0
ende qe
q0 0 -> q0 0 R
q0 1 -> q0 1 R
q0 □ -> q1 □ L
q1 1 -> q1 0 L
q1 0 -> qe 1 N
q1 □ -> qe 1 N
```

### Beispiel: Summe zweier Binärzahlen

Auf dem Band steht `a+b`, zum Beispiel `10+11`. Idee: b um 1 verringern, a um 1 erhöhen, und das wiederholen, bis b gleich 0 ist. Danach wird aufgeräumt.

```tm
start q0
ende qe
q0 0 -> q0 0 R
q0 1 -> q0 1 R
q0 + -> q0 + R
q0 □ -> m □ L
m 0 -> m 1 L
m 1 -> l 0 L
m + -> w + R
l 0 -> l 0 L
l 1 -> l 1 L
l + -> p + L
p 1 -> p 0 L
p 0 -> q0 1 R
p □ -> q0 1 R
w 1 -> w □ R
w □ -> k □ L
k □ -> k □ L
k + -> qe □ N
```

`m`: b um 1 verringern. `l`: nach links zum Plus. `p`: a um 1 erhöhen. `w` und `k`: Rest von b und das Pluszeichen löschen.

::: merke Church-Turing-These
Alles, was man im intuitiven Sinn berechnen kann, kann auch eine Turingmaschine berechnen. Beweisen lässt sich das nicht, weil „intuitiv“ kein mathematischer Begriff ist. Dafür spricht, dass kein bisher vorgeschlagenes Rechenmodell mehr kann als die Turingmaschine. Viele Modelle, zum Beispiel Registermaschinen und Java-Programme mit unbegrenztem Speicher, können genau dieselben Funktionen berechnen.
:::

<!-- lp: 13.4.K2 13.4.I2 -->
## Laufzeit bestimmen

**Zeitmessung:** Programm mit verschiedenen Größen $n$ starten und stoppen. Das Ergebnis hängt von Computer, Sprache und anderen laufenden Programmen ab.

```java
heft/sortieren/Sortierer.java#zeit
```

**Zählverfahren:** Man zählt die **zeitkritischen** Schritte in Abhängigkeit von $n$, zum Beispiel Vergleiche oder rekursive Aufrufe. Das ist unabhängig vom Computer.

**Rekursive Aufrufe zählen:** Ruft sich eine Methode für $n$ zweimal mit $n-1$ auf und endet bei $n = 0$, gibt es $1 + 2 + 4 + … + 2^n = 2^{n+1} - 1$ Aufrufe. Das wächst exponentiell. Bei nur einem Aufruf mit $n - 1$ sind es $n + 1$ Aufrufe, also lineares Wachstum.

| Fall | Bedeutung |
|---|---|
| **Best Case** | günstigste Eingabe der Größe $n$ |
| **Average Case** | Durchschnitt über alle Eingaben |
| **Worst Case** | ungünstigste Eingabe |

Beispiel lineare Suche in $n$ Elementen: best 1, worst $n$, im Mittel $\frac{n+1}{2}$ Vergleiche, wenn das Gesuchte vorhanden und jede Position gleich wahrscheinlich ist.

<!-- lp: 13.4.K3 13.4.I4 -->
## Landau-Notation

Für große $n$ zählt nur noch, **wie schnell** der Aufwand wächst.

::: definition O-Notation
$f(n)$ liegt in $O(g(n))$, wenn es Konstanten $c > 0$ und $n_0$ gibt, sodass $f(n) \le c \cdot g(n)$ für alle $n \ge n_0$ gilt. Kurz: $f$ wächst höchstens so schnell wie $g$, bis auf einen festen Faktor.
:::

Praktisch: höchste Potenz behalten, Vorfaktoren weglassen. $3n^2 + 5n + 100$ liegt in $O(n^2)$, denn für $n \ge 1$ ist $3n^2 + 5n + 100 \le 108 n^2$.

| Klasse | Name | Beispiel | bei doppeltem $n$ |
|---|---|---|---|
| $O(1)$ | konstant | Zugriff auf ein Feldelement | bleibt gleich |
| $O(\log n)$ | logarithmisch | binäre Suche | ein Schritt mehr |
| $O(n)$ | linear | Liste durchlaufen | doppelt |
| $O(n \log n)$ | | Mergesort | etwas mehr als doppelt |
| $O(n^2)$ | quadratisch | Bubblesort | vierfach |
| $O(2^n)$ | exponentiell | alle Teilmengen durchprobieren | Quadrat des alten Werts |

**Polynomiell** heißen Laufzeiten in $O(n^k)$ mit festem $k$, zum Beispiel linear und quadratisch.

**Aus einer Messreihe schließen:** Verdopple $n$. Vervierfacht sich die Zeit ungefähr, ist quadratisches Verhalten plausibel. So liefen die Messungen mit Bubblesort auf einem Rechner:

| $n$ | 1000 | 2000 | 4000 | 8000 | 16 000 |
|---|---|---|---|---|---|
| Zeit in ms | 3 | 2 | 9 | 52 | 269 |

Die ersten Messungen sind ungenau, weil Java das Programm erst während des Laufens optimiert. Aussagekräftig sind große $n$: von 8000 auf 16 000 etwa das Fünffache. Das passt ungefähr zu quadratischem Verhalten, linear wäre es nur das Doppelte.

### Binäre Suche

In einem **sortierten** Feld halbiert jeder Vergleich den Suchbereich.

```java
heft/sortieren/Sortierer.java#binaer
```

<!-- lp: 13.4.I3 13.4.K6 13.4.I7 -->
## Sortieren

### Bubblesort

Benachbarte Elemente vergleichen und bei falscher Reihenfolge tauschen. Nach dem ersten Durchgang steht das größte Element hinten, nach dem zweiten das zweitgrößte davor und so weiter.

```java
heft/sortieren/Sortierer.java#bubble
```

Vergleiche: $(n-1) + (n-2) + … + 1 = \frac{n(n-1)}{2}$, also $O(n^2)$. Bricht man ab, sobald ein Durchgang ohne Tausch bleibt, genügen im Best Case (schon sortiert) $n - 1$ Vergleiche.

### Mergesort

Feld halbieren, beide Hälften rekursiv sortieren, dann mischen: Immer das kleinere der beiden vordersten Elemente übernehmen.

```java
heft/sortieren/Sortierer.java#merge
```

Durch das Halbieren entstehen etwa $\log_2 n$ Ebenen. In jeder Ebene werden beim Mischen insgesamt höchstens $n$ Elemente verglichen. Zusammen $O(n \log n)$, und zwar im besten wie im schlechtesten Fall. Nachteil: Zum Mischen braucht man zusätzlichen Speicher.

| $n$ | Bubblesort, Vergleiche | Mergesort, höchstens |
|---|---|---|
| 1 000 | 499 500 | 8 977 |
| 1 000 000 | 499 999 500 000 | 18 951 425 |

### Aufwand des Algorithmus, Komplexität des Problems

- **Komplexität eines Algorithmus:** wie viel Aufwand genau dieses Verfahren braucht.
- **Komplexität eines Problems:** wie viel Aufwand der **beste mögliche** Algorithmus für dieses Problem braucht.

Jeder bekannte Algorithmus liefert eine obere Schranke für das Problem. Beim Sortieren durch Vergleichen weiß man: Besser als $n \log n$ geht es im Worst Case nicht. Mergesort ist in diesem Sinn optimal.

Beim Rucksackproblem (nächster Abschnitt) liefert Brute-Force nur die obere Schranke $O(2^n)$. Ein polynomielles Verfahren ist nicht bekannt, aber auch nicht ausgeschlossen.

<!-- lp: 13.4.K5 13.4.I5 13.4.I6 -->
## Lösungsstrategien

| Strategie | Idee | Beispiel | Bewertung |
|---|---|---|---|
| **Brute-Force** | alle Möglichkeiten durchprobieren | Passwort, Rucksack | findet sicher die beste Lösung, oft exponentiell |
| **Greedy** | in jedem Schritt das im Moment Beste wählen | Rucksack nach Wert pro kg, nächster Nachbar | schnell, aber nicht immer optimal |
| **Divide and Conquer** | teilen, Teile lösen, zusammensetzen | Mergesort | oft sehr effizient |
| **Zurückführen** (Reduktion) | Problem in ein schon gelöstes übersetzen | SAT auf Clique | nutzt vorhandene Lösungen |

Zur Strategie gehört die passende **Datenstruktur**: Für die Rundreise speichert man die Entfernungen in einer Adjazenzmatrix und die besuchten Städte in einem `boolean`-Feld. So kostet jede Abfrage nur $O(1)$. Für die binäre Suche braucht man ein sortiertes Feld, denn in einer verketteten Liste kommt man nicht direkt zur Mitte.

### Rucksackproblem

Gegeben sind Gegenstände mit Gewicht und Wert und ein Höchstgewicht. Gesucht ist die Auswahl mit dem größten Gesamtwert.

Beispiel mit Höchstgewicht 10 kg:

| Gegenstand | Gewicht | Wert | Wert pro kg |
|---|---|---|---|
| A | 6 | 30 | 5 |
| B | 5 | 20 | 4 |
| C | 5 | 19 | 3,8 |

**Greedy** nimmt A (Wert 30), danach passt nichts mehr. **Optimal** ist B und C mit Wert 39.

**Brute-Force** entscheidet bei jedem Gegenstand: mitnehmen oder nicht. Das sind bis zu $2^n$ Möglichkeiten.

```java
heft/rucksack/Rucksack.java#brute
```

### Problem des Handlungsreisenden

Gesucht ist die kürzeste Rundreise, die jede Stadt genau einmal besucht. Bei $n$ Städten und Entfernungen, die in beide Richtungen gleich sind, gibt es $\frac{(n-1)!}{2}$ Rundreisen. Bei 20 Städten sind das schon rund $6 \cdot 10^{16}$.

```bild
titel Vier Städte mit Entfernungen
kreis A 0 0 A
kreis B 3 0 B
kreis C 3 2.4 C
kreis D 0 2.4 D
linie A B 2
linie~60 A C 6
linie A D 9
linie B C 3
linie~60 B D 5
linie C D 8
```

**Nächster Nachbar** (Greedy) ab A: A, B, C, D, A mit Länge $2 + 3 + 8 + 9 = 22$. **Optimal:** A, B, D, C, A mit $2 + 5 + 8 + 6 = 21$. Die Näherungslösung ist hier nur wenig schlechter und wird in $O(n^2)$ gefunden.

### SAT und Clique

**SAT-Problem:** Gibt es für eine logische Formel eine Belegung der Variablen, die sie wahr macht? Mit $n$ Variablen gibt es $2^n$ Belegungen.

```java
heft/erfuellbar/Sat.java#formel
```

**Cliquenproblem:** Eine **Clique** ist eine Gruppe von Knoten in einem Graphen, die alle direkt miteinander verbunden sind. Gibt es eine Clique mit $k$ Knoten?

**Zurückführen von SAT auf Clique** für $f = (a \lor b) \land (\lnot a \lor b) \land (\lnot a \lor \lnot b)$:

Das Verfahren setzt voraus, dass die Formel aus Klammern besteht, die mit ∧ verbunden sind und in denen nur ∨ vorkommt (**konjunktive Normalform**). Jede Formel lässt sich in polynomieller Zeit in eine solche Form bringen, die genau dann erfüllbar ist, wenn die ursprüngliche es ist.

1. Für jeden Ausdruck in jeder Klammer einen Knoten zeichnen.
2. Zwei Knoten verbinden, wenn sie aus **verschiedenen** Klammern stammen und sich **nicht widersprechen** (also nicht $a$ und $\lnot a$).
3. $f$ ist genau dann erfüllbar, wenn es eine Clique mit so vielen Knoten gibt, wie $f$ Klammern hat, hier 3.

```bild
titel Graph zur Formel
kreis a1 0 0.8 a
kreis.aktiv b1 0 2 b
kreis.aktiv na2 1.9 -0.3 ¬a
kreis b2 3.1 -0.3 b
kreis.aktiv na3 5 0.8 ¬a
kreis nb3 5 2 ¬b
linie a1 b2
linie a1 nb3
linie b1 na2
linie b1 b2
linie b1 na3
linie na2 na3
linie na2 nb3
linie b2 na3
text t1 0 3 1. Klammer
text t2 2.5 -1.2 2. Klammer
text t3 5 3 3. Klammer
```

Die Clique $b$, $\lnot a$, $\lnot a$ ergibt die Belegung $a$ = falsch, $b$ = wahr. Wer Cliquen finden kann, kann also auch SAT lösen.

<!-- lp: 13.4.K7 13.4.I8 -->
## P und NP

::: definition
- **P:** Menge der Entscheidungsprobleme, die ein Algorithmus in polynomieller Zeit **lösen** kann.
- **NP:** Menge der Entscheidungsprobleme, bei denen man eine vorgeschlagene Lösung in polynomieller Zeit **überprüfen** kann. Gleichwertig: Eine nichtdeterministische Turingmaschine löst sie in polynomieller Zeit.
:::

NP heißt nicht „nicht polynomiell“, sondern **nichtdeterministisch polynomiell**. Jedes Problem aus P liegt auch in NP.

Beispiel SAT: Eine gegebene Belegung einzusetzen geht schnell. Eine passende zu **finden** gelingt bisher nur mit Verfahren, die im schlechtesten Fall exponentiell lange brauchen.

**Die offene Frage: P ≟ NP.** Kann man alles, was man schnell überprüfen kann, auch schnell lösen? Die meisten Fachleute vermuten P ≠ NP, bewiesen ist es nicht.

**Bedeutung für Verschlüsselung:** Viele Verfahren beruhen darauf, dass eine Rechnung leicht, die Umkehrung aber schwer ist. Beim Verfahren RSA multipliziert man zwei große Primzahlen. Aus dem Produkt die Faktoren zu bestimmen, gelingt bisher nicht in polynomieller Zeit. Mit dem Schlüssel lässt sich eine Lösung schnell prüfen, solche Probleme liegen also in NP. Wäre P = NP und das Verfahren praktisch brauchbar, wären diese Verschlüsselungen unsicher.

<!-- lp: 13.4.K4 -->
### Hoher Aufwand als Schutz

Bei $z$ Zeichen und Länge $n$ muss Brute-Force bis zu $z^n$ Passwörter testen. Das ist exponentiell in $n$. Mit 62 Zeichen macht jedes zusätzliche Zeichen den Angriff 62-mal so teuer. Ein doppelt so schneller Computer hilft dem Angreifer kaum.

<!-- lp: 13.4.K8 13.4.I9 -->
## Das Halteproblem

::: definition Halteproblem
Gesucht ist ein Algorithmus, der für **jedes** Programm P und **jede** Eingabe E entscheidet, ob P mit E irgendwann anhält.
:::

So einen Algorithmus gibt es nicht. Beweis durch Widerspruch:

1. Angenommen, es gibt `haelt(P, E)`. Es liefert immer eine richtige Antwort.
2. Dann kann man dieses Programm schreiben:

```pseudo
Programm seltsam(P)
  wenn haelt(P, P) dann
    wiederhole endlos
    endeWiederhole
  sonst
    anhalten
  endeWenn
```

3. Was macht `seltsam(seltsam)`? Hält es an, liefert `haelt` wahr, und es läuft endlos. Läuft es endlos, liefert `haelt` falsch, und es hält an. Beides ist ein Widerspruch.

Also ist die Annahme falsch. Das Halteproblem ist **nicht berechenbar**. Für einzelne Programme kann man die Frage oft beantworten, aber nicht mit einem Verfahren für alle.

::: merke Schwer ist nicht unmöglich
SAT ist lösbar, nur möglicherweise sehr langsam. Das Halteproblem ist auch mit beliebig viel Zeit nicht lösbar.
:::

::: fehler
- „NP bedeutet nicht polynomiell.“
- „P ≠ NP ist bewiesen.“ Es ist eine Vermutung.
- $O(2n)$ als „langsamer“ als $O(n)$ bezeichnen. Beides ist dieselbe Klasse.
- Bei der Reduktion die Richtung verwechseln: SAT auf Clique zurückführen heißt, SAT **mit Hilfe** eines Verfahrens für Clique zu lösen.
- Von einem Beispiel, in dem Greedy optimal ist, auf alle schließen.
- „Endlosschleifen kann man nie erkennen.“ In Einzelfällen schon, nur nicht allgemein.
:::

::: abitur Darauf kommt es an
Typisch: rekursive Aufrufe zählen und die O-Klasse angeben, ein Verfahren an einem Beispiel durchführen, zeigen, dass Greedy nicht optimal ist, eine Reduktion erklären, P und NP definieren, den Widerspruchsbeweis zum Halteproblem erläutern.
:::
