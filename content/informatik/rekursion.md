<!-- lp: 12.1.K1 12.1.K2 12.1.I1 -->
## Was ist Rekursion?

Eine Methode ist **rekursiv**, wenn sie sich in ihrem Rumpf selbst aufruft. Das Problem wird dabei auf ein kleineres Problem derselben Art zurückgeführt, bis es so klein ist, dass die Lösung direkt dasteht.

Beispiel Fakultät: $5! = 5 \cdot 4!$ und $4! = 4 \cdot 3!$ und so weiter, bis $0! = 1$.

```java
heft/rekursion/Rekursion.java#fakultaet
```

Die Methode gilt für $n \ge 0$, mit `int` bis $12!$. Für negative Zahlen würde sie nie enden.

::: definition Bausteine
- **Abbruchbedingung:** entscheidet, wann kein weiterer Aufruf mehr nötig ist (hier `n == 0`).
- **Rekursiver Aufruf:** ruft dieselbe Methode mit einem kleineren Problem auf (hier `fakultaet(n - 1)`).
- **Fortschritt:** Jeder Aufruf muss näher an die Abbruchbedingung kommen, sonst endet die Rekursion nie.
:::

## Was passiert im Speicher?

Jeder Aufruf legt einen eigenen Rahmen mit eigenen Parametern und lokalen Variablen auf den **Aufrufstapel**. Die Aufrufe werden zuerst aufgebaut, dann in umgekehrter Reihenfolge abgebaut.

```text
fakultaet(3)
= 3 * fakultaet(2)
= 3 * (2 * fakultaet(1))
= 3 * (2 * (1 * fakultaet(0)))      Abbruchfall erreicht
= 3 * (2 * (1 * 1))                 jetzt wird zurückgerechnet
= 6
```

Fehlt die Abbruchbedingung oder wird sie nie erreicht, läuft der Stapel voll: Java meldet einen `StackOverflowError`.

## Lineare und verzweigte Rekursion

- **Linear:** Jeder Aufruf löst höchstens einen weiteren Aufruf aus. Die Aufrufe bilden eine Kette, zum Beispiel bei Fakultät und ggT.
- **Verzweigt:** Ein Aufruf löst mehrere weitere Aufrufe aus. Die Aufrufe bilden einen Baum, zum Beispiel bei Fibonacci und den Türmen von Hanoi.

```java
heft/rekursion/Rekursion.java#fib
```

Aufrufbaum von `fib(4)`: `fib(2)` wird zweimal berechnet, `fib(1)` sogar dreimal.

```baum
fib(4)(fib(3)(fib(2)(fib(1),fib(0)),fib(1)),fib(2)(fib(1),fib(0)))
```

::: merke
Verzweigte Rekursion kann sehr teuer werden, weil dieselben Teilprobleme immer wieder neu berechnet werden. `fib(4)` braucht 9 Aufrufe, `fib(30)` schon 2 692 537.
:::

## Rekursiv oder iterativ?

**Iterativ** heißt: mit einer Wiederholung (`for`, `while`) statt mit Selbstaufrufen.

```java
heft/rekursion/Rekursion.java#fakultaetIterativ
```

| | rekursiv | iterativ |
|---|---|---|
| Idee | Problem auf kleineres Problem zurückführen | Schritte wiederholen |
| Ende | Abbruchbedingung | Schleifenbedingung |
| Speicher | ein Rahmen pro offenem Aufruf | wenige Variablen |
| Passt gut zu | Bäumen, Graphen, Hanoi, rekursiven Listen | einfachen Zählvorgängen |

Jeder rekursive Algorithmus lässt sich auch iterativ schreiben. Bei Bäumen und Graphen ist die rekursive Form meist viel kürzer.

## Drei klassische Beispiele

### Größter gemeinsamer Teiler

Euklid: Der ggT von $a$ und $b$ ist gleich dem ggT von $b$ und dem Rest von $a : b$.

```java
heft/rekursion/Rekursion.java#ggt
```

### Türme von Hanoi

$n$ Scheiben sollen von A nach C, nie darf eine größere auf einer kleineren liegen. Idee: $n-1$ Scheiben auf B parken, die größte nach C legen, die $n-1$ Scheiben von B nach C holen.

```java
heft/rekursion/Rekursion.java#hanoi
```

Für $n$ Scheiben sind $2^n - 1$ Züge nötig, für 10 Scheiben also 1023.

### Selbstähnliche Figuren

Eine Figur ist selbstähnlich, wenn sie sich selbst verkleinert enthält. Die Methode gibt ein Quadrat aus (eine Grafikbibliothek würde es zeichnen) und ruft sich für zwei halb so große auf. Abgebrochen wird, wenn die Seite zu klein ist.

```java
heft/rekursion/Rekursion.java#quadrate
```

So sieht die Figur für `quadrate(0, 0, 40)` aus. Sie besteht aus $1 + 2 + 4 = 7$ Quadraten.

<figure class="bild"><svg class="dia figur" viewBox="-2 -2 84 84" style="max-width:240px" role="img" aria-label="Großes Quadrat, rechts und darunter je ein halb so großes, daran wieder je zwei halb so große"><rect x="0" y="0" width="40" height="40"/><rect x="40" y="0" width="20.0" height="20.0"/><rect x="60.0" y="0" width="10.0" height="10.0"/><rect x="40" y="20.0" width="10.0" height="10.0"/><rect x="0" y="40" width="20.0" height="20.0"/><rect x="20.0" y="40" width="10.0" height="10.0"/><rect x="0" y="60.0" width="10.0" height="10.0"/></svg></figure>

<!-- lp: 12.1.K3 12.1.K4 12.1.I2 -->
## Tiefensuche in Graphen

Die **Tiefensuche** besucht alle Knoten, die von einem Startknoten aus erreichbar sind. Idee: Geh von einem Knoten zum ersten unbesuchten Nachbarn und von dort sofort weiter in die Tiefe. Erst wenn es nicht mehr weitergeht, geh einen Schritt zurück und probiere den nächsten Nachbarn.

```bild
titel Graph mit fünf Knoten, E ist nicht verbunden
kreis A 0 0 A
kreis B 1.4 -0.6 B
kreis C 2.8 0 C
kreis D 1.4 0.8 D
kreis E 4 0 E
linie A B
linie B C
linie A D
```

1. Markiere den aktuellen Knoten als besucht.
2. Gehe alle Nachbarn der Reihe nach durch.
3. Ist ein Nachbar noch nicht besucht, starte dort die Tiefensuche.

Start bei A (Nachbarn alphabetisch): **A, B, C, D**. E wird nie erreicht.

```java
heft/rekursion/Graph.java#graph
```

Der Graph steckt in einer **Adjazenzmatrix**: `matrix[v][n]` ist `true`, wenn eine Kante von `v` nach `n` führt.

### Anpassen an die Aufgabe

In Prüfungen musst du die Tiefensuche oft abwandeln. Der Kern bleibt gleich, geändert wird nur, was an einem Knoten passiert oder was zurückgegeben wird. Beispiel: erreichbare Knoten zählen.

```java
heft/rekursion/Graph.java#zaehlen
```

Genauso lassen sich nur **bestimmte** erreichbare Knoten auswählen: Man prüft an jedem besuchten Knoten die gewünschte Eigenschaft und gibt ihn nur dann aus.

::: merke
Ist nach einer Tiefensuche in einem ungerichteten Graphen jeder Knoten markiert, dann ist der Graph **zusammenhängend**.
:::

::: fehler
- Abbruchbedingung vergessen oder falsch herum formuliert.
- Der rekursive Aufruf bekommt denselben Wert: `fakultaet(n)` statt `fakultaet(n - 1)`.
- Rückgabewert verschenkt: `ggt(b, a % b);` ohne `return`.
- Tiefensuche ohne Markierung: In einem Kreis läuft sie endlos.
- `besucht` vor einer zweiten Suche nicht zurückgesetzt.
:::

::: abitur Darauf kommt es an
Oft sollst du einen Aufruf als Folge von Methodenaufrufen aufschreiben, Aufrufe zählen oder die Tiefensuche in Java anpassen. Trenne dabei immer die öffentliche Startmethode, die alles zurücksetzt, von der rekursiven Methode.
:::
