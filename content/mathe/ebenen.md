<!-- lp: 13.3.K1 -->
## Geraden und Ebenen in Parameterform

**Gerade** durch $A$ mit Richtungsvektor $\vec{u}$: $\vec{X} = \vec{A} + \lambda\vec{u}$

**Ebene** durch $A$ mit Richtungsvektoren $\vec{u}$ und $\vec{v}$ (nicht parallel): $\vec{X} = \vec{A} + \lambda\vec{u} + \mu\vec{v}$

Eine Ebene ist festgelegt durch drei Punkte, die nicht auf einer Geraden liegen, durch eine Gerade und einen Punkt daneben, durch zwei sich schneidende oder durch zwei echt parallele Geraden.

::: definition Linear abhängig
Vektoren heißen **linear abhängig**, wenn sich mindestens einer als **Linearkombination** der anderen schreiben lässt, zum Beispiel $\vec{c} = r\vec{a} + s\vec{b}$. Sonst heißen sie **linear unabhängig**.
:::

| | linear abhängig bedeutet |
|---|---|
| zwei Vektoren | parallel |
| drei Vektoren | sie liegen (passend verschoben) in einer Ebene, das Spatprodukt ist 0 |

<!-- lp: 13.3.K2 -->
## Normalen- und Koordinatenform

::: definition
**Normalenform:** $\vec{n} \circ (\vec{X} - \vec{A}) = 0$. **Koordinatenform:** $n_1x_1 + n_2x_2 + n_3x_3 + c = 0$. $\vec{n}$ ist ein **Normalenvektor**.
:::

::: beispiel Von der Parameterform zur Koordinatenform
$\vec{X} = \begin{pmatrix}1\\0\\2\end{pmatrix} + \lambda\begin{pmatrix}1\\1\\0\end{pmatrix} + \mu\begin{pmatrix}0\\2\\1\end{pmatrix}$. $\vec{n} = \begin{pmatrix}1\\-1\\2\end{pmatrix}$, $A$ einsetzen: $1 - 0 + 4 = 5$. $E: x_1 - x_2 + 2x_3 - 5 = 0$.
:::

| Gleichung | besondere Lage |
|---|---|
| $x_1$ kommt nicht vor | parallel zur $x_1$-Achse |
| nur $x_3$ kommt vor, $x_3 = 4$ | parallel zur $x_1x_2$-Ebene |
| $c = 0$ | enthält den Ursprung |

**Spurpunkte** (Schnittpunkte mit den Achsen) helfen beim Zeichnen: die beiden anderen Koordinaten null setzen.

<!-- lp: 13.3.K3 -->
## Gegenseitige Lage

**Zwei Geraden:**

| Richtungsvektoren | gemeinsamer Punkt? | Lage |
|---|---|---|
| Vielfache | ja | identisch |
| Vielfache | nein | echt parallel |
| keine Vielfachen | ja | schneiden sich |
| keine Vielfachen | nein | windschief |

**Gerade und Ebene:** Gerade in die Koordinatenform einsetzen. Eine Lösung für $\lambda$: Schnittpunkt. Keine Lösung: parallel. Immer erfüllt: Gerade liegt in der Ebene.

**Zwei Ebenen:** Normalenvektoren Vielfache: parallel oder identisch. Sonst Schnittgerade: eine Koordinate als $\lambda$ wählen und die beiden Gleichungen lösen, oder die Parameterform der einen in die andere einsetzen.

**Schnittwinkel** sind immer höchstens 90°, deshalb der Betrag:

$$\text{Gerade/Gerade, Ebene/Ebene: } \cos\varphi = \frac{|\vec{a} \circ \vec{b}|}{|\vec{a}||\vec{b}|} \qquad \text{Gerade/Ebene: } \sin\varphi = \frac{|\vec{u} \circ \vec{n}|}{|\vec{u}||\vec{n}|}$$

$\vec{a}$ und $\vec{b}$ sind bei Geraden die Richtungsvektoren, bei Ebenen die Normalenvektoren. $\vec{u}$ ist der Richtungsvektor der Geraden, $\vec{n}$ der Normalenvektor der Ebene.

Beim zweiten steht Sinus, weil $\vec{n}$ senkrecht auf der Ebene steht. Kontrolliere Ergebnisse mit GeoGebra 3D.

<!-- lp: 13.3.K4 -->
## Abstände

| Abstand | Weg |
|---|---|
| Punkt–Punkt | $\lvert\overrightarrow{AB}\rvert$ |
| Punkt–Ebene | in die Hesse'sche Normalform einsetzen |
| Punkt–Gerade | Lotfußpunkt mit $\overrightarrow{PF} \circ \vec{u} = 0$ |
| parallele Geraden | Punkt der einen, dann Punkt–Gerade |
| Gerade parallel zu Ebene, parallele Ebenen | Punkt–Ebene |
| windschiefe Geraden | Hilfsebene durch $g$ parallel zu $h$, dann Punkt–Ebene |

::: merke Hesse'sche Normalform
$$\frac{n_1x_1 + n_2x_2 + n_3x_3 + c}{\sqrt{n_1^2 + n_2^2 + n_3^2}} = 0 \qquad d(P; E) = \frac{|n_1p_1 + n_2p_2 + n_3p_3 + c|}{|\vec{n}|}$$
:::

::: beispiel Punkt–Gerade
$P(3 \mid 1 \mid 4)$, $g: \vec{X} = \begin{pmatrix}0\\1\\1\end{pmatrix} + \lambda\begin{pmatrix}1\\0\\1\end{pmatrix}$. $\overrightarrow{PF} = \begin{pmatrix}\lambda - 3\\0\\\lambda - 3\end{pmatrix}$, Skalarprodukt mit $\vec{u}$: $2\lambda - 6 = 0$, $\lambda = 3$, $F(3 \mid 1 \mid 4)$. Der Abstand ist 0, $P$ liegt auf $g$. Für $P(3 \mid 1 \mid 0)$: $(\lambda - 3) + (\lambda + 1) = 0$, $\lambda = 1$, $F(1 \mid 1 \mid 2)$, Abstand $\sqrt{4 + 4} = 2\sqrt{2}$.
:::

::: beispiel Parallele Geraden
$g: \vec{X} = \lambda\begin{pmatrix}1\\2\\2\end{pmatrix}$, $h: \vec{X} = \begin{pmatrix}3\\0\\3\end{pmatrix} + \mu\begin{pmatrix}1\\2\\2\end{pmatrix}$. Nimm $P(3 \mid 0 \mid 3)$ von $h$: $(\lambda - 3) + 4\lambda + 2(2\lambda - 3) = 0$, $\lambda = 1$, $F(1 \mid 2 \mid 2)$. Abstand $\sqrt{2^2 + 2^2 + 1^2} = 3$.
:::

<!-- lp: 13.3.K5 -->
## Kugeln

$$K: (x_1 - m_1)^2 + (x_2 - m_2)^2 + (x_3 - m_3)^2 = r^2$$

Steht die Gleichung ausmultipliziert da, ergänzt man **quadratisch**: $x_1^2 - 4x_1 + x_2^2 + x_3^2 + 2x_3 = 4$ wird zu $(x_1 - 2)^2 + x_2^2 + (x_3 + 1)^2 = 9$, also $M(2 \mid 0 \mid -1)$, $r = 3$.

Vergleiche den Abstand $d$ vom Mittelpunkt mit dem Radius:

| | Kugel und Ebene | Kugel und Gerade |
|---|---|---|
| $d > r$ | kein gemeinsamer Punkt | kein gemeinsamer Punkt (Passante) |
| $d = r$ | Tangentialebene, ein Punkt | Tangente |
| $d < r$ | Schnittkreis mit $r' = \sqrt{r^2 - d^2}$ | zwei Schnittpunkte (Sekante) |

Die Schnittpunkte mit einer Geraden erhält man durch Einsetzen der Geraden in die Kugelgleichung (quadratische Gleichung für $\lambda$).

::: beispiel Sekante
$K: x_1^2 + x_2^2 + x_3^2 = 9$, $g: \vec{X} = \begin{pmatrix}0\\5\\2\end{pmatrix} + \lambda\begin{pmatrix}1\\-3\\0\end{pmatrix}$. Einsetzen: $\lambda^2 + (5 - 3\lambda)^2 + 4 = 9$, also $10\lambda^2 - 30\lambda + 20 = 0$ und $\lambda = 1$ oder $\lambda = 2$. Schnittpunkte $(1 \mid 2 \mid 2)$ und $(2 \mid -1 \mid 2)$, $g$ ist eine Sekante.
:::

<!-- lp: 13.3.K6 -->
## Sachaufgaben sauber lösen

1. **Modell:** Welche Objekte sind Punkte, Geraden, Ebenen, Kugeln? Was wird vereinfacht?
2. **Skizze** und Plan in einem Satz: „Ich schneide die Lichtgerade durch S mit der Ebene E.“
3. **Rechnung** mit Zwischenüberschriften.
4. **Antwortsatz** mit Einheit und Kontrolle: Liegt der Punkt wirklich auf der begrenzten Fläche?

Für eine Aufgabe gibt es oft mehrere Wege. Vergleiche sie nach Aufwand und Fehleranfälligkeit: Den Abstand Punkt–Ebene liefert die Hesse'sche Normalform in einer Zeile. Den Lotfußpunkt braucht man nur, wenn nach ihm gefragt ist.

::: fehler
- Für beide Geraden denselben Parameter $\lambda$ verwenden.
- Beim Gleichsetzen die dritte Gleichung nicht prüfen.
- Beim Winkel Gerade–Ebene Kosinus statt Sinus.
- In der Hesse'schen Normalform durch $|\vec{n}|$ teilen vergessen.
- „Kein Schnittpunkt“ mit „parallel“ gleichsetzen. Geraden können windschief sein.
- $r^2$ für den Radius halten.
- Vorzeichen beim Mittelpunkt: $(x_1 + 2)^2$ gehört zu $m_1 = -2$.
:::

::: abitur Darauf kommt es an
Ebenengleichung durch drei Punkte, Neigungswinkel, Schatten und Schnittpunkte, Abstände, Kugel an Ebene. Im Sachzusammenhang immer prüfen, ob das Ergebnis innerhalb der begrenzten Fläche liegt.
:::
