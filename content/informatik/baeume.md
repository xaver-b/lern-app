<!-- lp: 12.3.I1 12.3.I2 -->
## Begriffe rund um den Baum

Ein **Baum** besteht aus Knoten und Kanten. Er hat genau eine **Wurzel**, und zu jedem Knoten führt genau ein Weg von dort.

```bild
titel Begriffe am Baum
kreis.aktiv a 2 0 M
kreis b 1 0.9 F
kreis c 3 0.9 T
kreis.neu d 0.5 1.8 B
kreis.neu e 1.5 1.8 H
kreis.neu f 3.5 1.8 W
linie a b
linie a c
linie b d
linie b e
linie c f
text t0 5 0 Ebene 0: Wurzel
text t1 5 0.9 Ebene 1: innere Knoten
text t2 5 1.8 Ebene 2: Blätter
```

| Begriff | Bedeutung |
|---|---|
| Knoten | Element des Baums, trägt einen Inhalt |
| Wurzel | Knoten ohne Vorgänger |
| Kante | Verbindung zwischen einem Knoten und seinem Nachfolger |
| Blatt | Knoten ohne Nachfolger |
| Innerer Knoten | Knoten mit mindestens einem Nachfolger, auch die Wurzel kann einer sein |
| Teilbaum | ein Knoten zusammen mit allem, was unter ihm hängt |
| Pfad | Folge von Knoten, die durch Kanten verbunden sind |
| Ebene | alle Knoten mit gleichem Abstand zur Wurzel, die Wurzel liegt in Ebene 0 |
| Höhe | Anzahl der Kanten auf dem längsten Pfad von der Wurzel zu einem Blatt |

Der Baum oben hat Höhe 2 und drei Ebenen. Manche Bücher zählen bei der Höhe die Ebenen statt der Kanten. Schreib im Zweifel dazu, wie du zählst.

::: definition Binärbaum
In einem **Binärbaum** hat jeder Knoten höchstens zwei Nachfolger, links und rechts.

- **Vollständig:** Alle Ebenen sind voll besetzt. Bei Höhe $h$ sind das $2^{h+1} - 1$ Knoten.
- **Balanciert:** Bei jedem Knoten unterscheiden sich die Höhen von linkem und rechtem Teilbaum höchstens um 1.
- **Entartet:** Jeder Knoten hat höchstens einen Nachfolger, der Baum ist praktisch eine Liste.
:::

<!-- lp: 12.3.K1 12.3.I3 -->
## Geordneter Binärbaum

::: definition
Ein Binärbaum heißt **geordnet**, wenn für jeden Knoten gilt: Alle Schlüssel im linken Teilbaum sind kleiner, alle Schlüssel im rechten Teilbaum sind größer als sein eigener Schlüssel.
:::

**Suchen:** Vergleiche mit dem Schlüssel des Knotens. Gleich: gefunden. Kleiner: links weiter. Größer: rechts weiter. Am Abschluss angekommen: nicht vorhanden.

**Einfügen:** Suche die Stelle genauso und setze am erreichten Abschluss einen neuen Knoten ein. Ein neues Element wird also immer ein Blatt.

::: merke
Die Einfügereihenfolge bestimmt die Form. M, F, T, B, H, W ergibt den Baum oben. B, F, H, M, T, W ergibt einen entarteten Baum.
:::

<!-- lp: 12.3.K2 12.3.K3 12.3.K5 12.3.I4 12.3.I5 -->
## Umsetzung mit Kompositum

Die Idee ist dieselbe wie bei der Liste, nur hat jeder Knoten zwei Nachfolger. Genau das zeigt, wie gut sich ein Entwurfsmuster wiederverwenden lässt.

```bild
titel Klassendiagramm des Binärbaums
kasten b 0 0 Baum
kasten e 2.8 0 «abstract» Baumelement
kasten k 1.4 1.9 Knoten
kasten a 4.2 1.9 Abschluss
kasten d 1.4 3.4 «interface» Datenelement
kasten w 1.4 4.8 Wort
pfeil b e wurzel 1
vererbung k e
vererbung a e
pfeil~-70 k e links, rechts 2
pfeil k d inhalt 1
vererbung w d
```

**Trennung von Struktur und Daten:** Baum, Knoten und Abschluss kümmern sich nur um den Aufbau. Was gespeichert wird und wie man es vergleicht, weiß allein die Klasse, die `Datenelement` implementiert.

```java
heft/baum/Datenelement.java#datenelement
heft/baum/Wort.java#wort
heft/baum/Baumelement.java#baumelement
heft/baum/Baum.java#baum
heft/baum/Knoten.java#verwalten
heft/baum/Abschluss.java#abschluss
```

Ist der Schlüssel schon da, trifft keine der beiden Bedingungen beim Einfügen zu. Es passiert nichts, doppelte Schlüssel werden also ignoriert.

::: vertiefung Anpassen an eine neue Aufgabe
Soll ein fertiger Baum andere Daten speichern, etwa Personen, dann schreibst du nur eine Klasse `Person implements Datenelement`. Baum, Knoten und Abschluss bleiben unverändert.

Neue Auswertungen wie „Anzahl der Personen über 18“ kommen als rekursive Methode in Baumelement, Knoten und Abschluss dazu, und `Baum` ruft sie an der Wurzel auf. Der Knoten kennt nur `Datenelement`. Deshalb muss das Interface die nötige Methode anbieten, zum Beispiel `alterGeben()`.
:::

<!-- lp: 12.3.I6 -->
## Traversierung: alle Knoten besuchen

Die Namen sagen, wann der Knoten selbst an der Reihe ist.

| Strategie | Reihenfolge | Ergebnis im Beispiel | Wofür? |
|---|---|---|---|
| **Preorder** | Knoten, links, rechts | M F B H T W | Baum so speichern, dass er gleich wieder entsteht |
| **Inorder** | links, Knoten, rechts | B F H M T W | sortierte Ausgabe |
| **Postorder** | links, rechts, Knoten | B H F W T M | erst die Teile, dann das Ganze, z. B. Terme auswerten |

```java
heft/baum/Knoten.java#durchlaufen
```

::: merke
Inorder liefert nur im **geordneten** Binärbaum eine sortierte Folge.
:::

Die Höhe folgt demselben rekursiven Muster:

```java
heft/baum/Knoten.java#hoehe
```

<!-- lp: 12.3.K4 -->
## Baum oder Liste: Wie viele Vergleiche?

Bei einer Suche zählt, wie viele Schlüsselvergleiche im schlechtesten Fall nötig sind. In der Liste sind das $n$. Im Baum ist es höchstens einer pro Ebene. Wir zählen einen Vergleich pro besuchtem Knoten, auch wenn das Programm dort erst auf „gleich“ und dann auf „größer“ prüft.

Ein Baum mit $e$ voll besetzten Ebenen hat $2^e - 1$ Knoten. Für $n$ Knoten braucht man also mindestens $\log_2(n+1)$ Ebenen, aufgerundet.

| Elemente | Liste | optimaler Baum | entarteter Baum |
|---|---|---|---|
| 1 000 | 1 000 | 10 | 1 000 |
| 10 000 | 10 000 | 14 | 10 000 |
| 1 000 000 | 1 000 000 | 20 | 1 000 000 |

Der Vorteil hängt also ganz an der Form des Baums. Werden sortierte Daten der Reihe nach eingefügt, entartet er und ist nicht besser als eine Liste. Gegenmittel: das mittlere Element zuerst einfügen, dann die Mitten der beiden Hälften und so weiter.

<!-- lp: 12.3.K6 -->
## Bäume, die nicht geordnet sind

### Huffman-Baum: Text komprimieren

Häufige Zeichen bekommen kurze Codewörter, seltene lange.

1. Zähle die Häufigkeit jedes Zeichens. Jedes Zeichen ist ein Blatt.
2. Fasse die zwei Knoten mit den kleinsten Häufigkeiten zu einem neuen Knoten zusammen, der die Summe trägt.
3. Wiederhole das, bis nur noch ein Knoten übrig ist.
4. Links heißt 0, rechts heißt 1. Der Weg zum Blatt ist das Codewort.

Beispiel MISSISSIPPI: I 4-mal, S 4-mal, P 2-mal, M 1-mal.

```bild
titel Huffman-Baum zu MISSISSIPPI
kreis w 2 0 11
kreis.neu s 1 1 S:4
kreis a 3 1 7
kreis.neu i 4 2 I:4
kreis b 2 2 3
kreis.neu m 1.2 3 M:1
kreis.neu p 2.8 3 P:2
linie w s 0
linie w a 1
linie a b 0
linie a i 1
linie b m 0
linie b p 1
```

S = 0, I = 11, M = 100, P = 101. Länge: $4 \cdot 1 + 4 \cdot 2 + 1 \cdot 3 + 2 \cdot 3 = 21$ Bit. Mit festen 2 Bit pro Zeichen wären es 22 Bit, mit 8 Bit pro Zeichen 88 Bit.

Weil Zeichen nur in Blättern stehen, ist kein Codewort der Anfang eines anderen. Man braucht deshalb kein Trennzeichen. Damit der Empfänger den Text lesen kann, muss aber der Baum oder die Codetabelle mitgespeichert werden. Bei kurzen Texten frisst das den Vorteil auf.

### Quadtree: Flächen einteilen

Jeder innere Knoten hat genau **vier** Nachfolger, einen für jedes Viertel einer quadratischen Fläche. Ein Viertel wird nur weiter geteilt, wenn es noch nicht einheitlich ist, zum Beispiel teils Wasser und teils Land. Ganze einfarbige Bereiche brauchen so nur ein einziges Blatt. Bei der Suche nach Orten auf einer Karte schließt man in jedem Schritt drei Viertel der Fläche aus.

### Hash-Baum: Veränderungen erkennen

Eine **Hashfunktion** berechnet aus Daten einen kurzen Prüfwert. Im Hash-Baum (Merkle-Baum) stehen in den Blättern die Hashwerte der Datenblöcke. Jeder innere Knoten enthält den Hashwert seiner beiden Nachfolger zusammen. Ändert sich ein Block, ändern sich alle Werte auf dem Weg bis zur Wurzel. Um die **Integrität** zu prüfen, berechnet man den Baum aus den vorliegenden Daten neu und vergleicht nur die Wurzel mit einem vertrauenswürdigen gespeicherten Wert. Dass zwei verschiedene Datenblöcke denselben Hashwert haben, ist bei guten Hashfunktionen praktisch ausgeschlossen. Einen fehlerhaften Block findet man, indem man dem Pfad mit den abweichenden Werten folgt.

::: fehler
- „Links kleiner“ nur für den direkten Nachfolger prüfen. Es muss für den ganzen Teilbaum gelten.
- Preorder und Postorder verwechseln: pre = vorher, post = nachher.
- Beim Suchen immer beide Teilbäume durchlaufen. Das Ergebnis stimmt, aber der Vorteil des geordneten Baums ist weg.
- Umgekehrt: nur einen Teilbaum durchsuchen, obwohl nach einem Attribut gefragt ist, das nicht der Schlüssel ist.
- Ein Element beim Einfügen zwischen zwei Knoten schieben. Es wird immer ein Blatt.
:::

::: abitur Darauf kommt es an
Prüfe bei jeder Baum-Aufgabe zuerst: Wird nach dem **Schlüssel** gesucht? Dann genügt ein Weg nach unten. Wird nach etwas anderem gefragt, musst du beide Teilbäume besuchen.
:::
