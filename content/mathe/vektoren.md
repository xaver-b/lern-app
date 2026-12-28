<!-- lp: 12.5.K1 -->
## Das Koordinatensystem im Raum

Drei Achsen stehen paarweise senkrecht aufeinander. Im Schrägbild zeigt die $x_1$-Achse nach vorne links, meist im Winkel von 45° und mit dem Verkürzungsfaktor $\frac{1}{2}\sqrt{2}$ (eine Einheit ist eine Kästchendiagonale bei 1 LE = 2 Kästchen).

```graph
titel Schrägbild mit Punkt P(3|4|2)
x -3 6
y -3 4
groesse 440 340
ohne
achse x₂ ; x₃
strecke.4 0 0 -2.6 -2.6 | x₁
strich.4 0 0 -1.5 -1.5
strich.4 -1.5 -1.5 2.5 -1.5 | 4
strich.2 2.5 -1.5 2.5 0.5 | 2
strich.4 4 0 2.5 -1.5
punkt.2 2.5 0.5 P(3∣4∣2)
punkt.4 -1.5 -1.5 3
```

| Punkte mit | liegen |
|---|---|
| $x_3 = 0$ | in der $x_1x_2$-Ebene |
| $x_2 = 0$ und $x_3 = 0$ | auf der $x_1$-Achse |
| gleicher $x_3$-Koordinate | in einer Ebene parallel zur $x_1x_2$-Ebene |

**Symmetrie:** Beim Spiegeln ändern sich die Vorzeichen der Koordinaten, die **nicht** zum Spiegelobjekt gehören.

| Spiegeln von $P(a \mid b \mid c)$ an | Bildpunkt |
|---|---|
| $x_1x_2$-Ebene | $(a \mid b \mid -c)$ |
| $x_1$-Achse | $(a \mid -b \mid -c)$ |
| Ursprung | $(-a \mid -b \mid -c)$ |

In GeoGebra 3D oder in der Animation kannst du den Körper drehen und so deine Vorstellung prüfen.

<!-- lp: 12.5.K2 -->
## Rechnen mit Vektoren

$\overrightarrow{AB} = \vec{B} - \vec{A}$ („Spitze minus Fuß“). Addiert und vervielfacht wird koordinatenweise:

$$\begin{pmatrix}1\\2\\0\end{pmatrix} + \begin{pmatrix}3\\-1\\2\end{pmatrix} = \begin{pmatrix}4\\1\\2\end{pmatrix} \qquad -2 \cdot \begin{pmatrix}1\\2\\0\end{pmatrix} = \begin{pmatrix}-2\\-4\\0\end{pmatrix}$$

Graphisch: Pfeile **aneinanderhängen**. $\vec{a} - \vec{b}$ ist $\vec{a} + (-\vec{b})$ und zeigt von der Spitze von $\vec{b}$ zur Spitze von $\vec{a}$, wenn beide am selben Punkt beginnen.

Es gelten Kommutativgesetz, Assoziativgesetz, $r(\vec{a} + \vec{b}) = r\vec{a} + r\vec{b}$, $(r + s)\vec{a} = r\vec{a} + s\vec{a}$ und $r(s\vec{a}) = (rs)\vec{a}$. **Parallel** sind zwei Vektoren, wenn einer ein Vielfaches des anderen ist.

Mittelpunkt: $\vec{M} = \frac{1}{2}(\vec{A} + \vec{B})$. Schwerpunkt eines Dreiecks: $\vec{S} = \frac{1}{3}(\vec{A} + \vec{B} + \vec{C})$.

<!-- lp: 12.5.K3 -->
## Skalarprodukt: Längen und Winkel

::: definition Skalarprodukt
$$\vec{a} \circ \vec{b} = a_1b_1 + a_2b_2 + a_3b_3 = |\vec{a}| \cdot |\vec{b}| \cdot \cos\varphi$$
:::

- **Länge:** $|\vec{a}| = \sqrt{\vec{a} \circ \vec{a}}$
- **Winkel:** $\cos\varphi = \frac{\vec{a} \circ \vec{b}}{|\vec{a}| \cdot |\vec{b}|}$ mit $0° \le \varphi \le 180°$
- **Senkrecht:** $\vec{a} \circ \vec{b} = 0$

**Figuren nachweisen:**

| Behauptung | Nachweis |
|---|---|
| Parallelogramm | $\overrightarrow{AB} = \overrightarrow{DC}$ |
| Rechteck | dazu ein rechter Winkel |
| Raute | dazu zwei gleich lange Nachbarseiten |
| Quadrat | beides |
| Trapez | zwei Seiten parallel |

<!-- lp: 12.5.K4 -->
## Vektorprodukt: Flächen und Volumina

$$\vec{a} \times \vec{b} = \begin{pmatrix}a_2b_3 - a_3b_2\\a_3b_1 - a_1b_3\\a_1b_2 - a_2b_1\end{pmatrix}$$

Rechentrick: Beide Vektoren zweimal untereinander schreiben, erste und letzte Zeile streichen, dreimal über Kreuz rechnen. **Kontrolle:** Das Ergebnis muss zu beiden Vektoren senkrecht sein.

| Figur, aufgespannt von | Inhalt |
|---|---|
| Parallelogramm | $\lvert\vec{a} \times \vec{b}\rvert$ |
| Dreieck | $\frac{1}{2}\lvert\vec{a} \times \vec{b}\rvert$ |
| Spat | $\lvert\vec{a} \circ (\vec{b} \times \vec{c})\rvert$ |
| dreiseitiges Prisma | $\frac{1}{2}\lvert\vec{a} \circ (\vec{b} \times \vec{c})\rvert$ |
| Pyramide mit Parallelogramm als Grundfläche | $\frac{1}{3}\lvert\vec{a} \circ (\vec{b} \times \vec{c})\rvert$ |
| dreiseitige Pyramide | $\frac{1}{6}\lvert\vec{a} \circ (\vec{b} \times \vec{c})\rvert$ |

::: beispiel Dreiecksfläche
$\vec{a} = \begin{pmatrix}1\\2\\2\end{pmatrix}$, $\vec{b} = \begin{pmatrix}2\\0\\1\end{pmatrix}$: $\vec{a} \times \vec{b} = \begin{pmatrix}2 \cdot 1 - 2 \cdot 0\\2 \cdot 2 - 1 \cdot 1\\1 \cdot 0 - 2 \cdot 2\end{pmatrix} = \begin{pmatrix}2\\3\\-4\end{pmatrix}$, $A = \frac{1}{2}\sqrt{29} \approx 2{,}69$.
:::

<!-- lp: 12.5.K5 -->
## Den passenden Weg wählen

Nicht immer ist die Vektorrechnung am schnellsten. Schau zuerst auf die Figur:

- Liegt eine Fläche parallel zu einer Koordinatenebene? Dann liest du Längen direkt ab.
- Rechte Winkel, gleichseitige Dreiecke, Symmetrie? Dann helfen Pythagoras, Sinus und Kosinus und bekannte Formeln ($V = \frac{1}{3}Gh$, Kegel, Kugel).
- Ist die Lage beliebig? Dann Vektorprodukt und Spatprodukt.

::: beispiel Zwei Wege
Pyramide mit $O(0 \mid 0 \mid 0)$, $A(3 \mid 0 \mid 0)$, $B(0 \mid 4 \mid 0)$, $S(1 \mid 1 \mid 5)$. **Weg 1:** Grundfläche in der $x_1x_2$-Ebene, $G = 6$, Höhe ist $x_3$ von $S$, also 5: $V = 10$. **Weg 2:** $\frac{1}{6}|\vec{S} \circ (\vec{A} \times \vec{B})| = \frac{1}{6} \cdot 60 = 10$. Weg 1 ist hier kürzer.
:::

::: fehler
- $\overrightarrow{AB}$ als $\vec{A} - \vec{B}$ berechnen.
- Bei der zweiten Koordinate des Vektorprodukts das Vorzeichen falsch.
- Faktor $\frac{1}{2}$ beim Dreieck oder $\frac{1}{6}$ bei der Pyramide vergessen.
- Beim Viereck die Reihenfolge der Ecken nicht beachten: $\overrightarrow{AB} = \overrightarrow{DC}$, nicht $\overrightarrow{CD}$.
- Bei negativem Skalarprodukt den spitzen Winkel angeben. Der Winkel zwischen den **Vektoren** ist dann stumpf.
- Skalarprodukt für einen Vektor halten.
:::

::: abitur Darauf kommt es an
Fast immer beginnt die Geometrieaufgabe mit Lage im Koordinatensystem, Nachweis einer Figur, Flächeninhalt und Volumen. Skizze machen, Lösungsweg kurz begründen, Einheiten im Sachzusammenhang angeben.
:::
