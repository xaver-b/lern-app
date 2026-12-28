<!-- lp: 12.4-1.K1 -->
## Ableiten mit der Quotientenregel

::: merke Quotientenregel
$$\left(\frac{u(x)}{v(x)}\right)' = \frac{u'(x) \cdot v(x) - u(x) \cdot v'(x)}{(v(x))^2}$$
Merkspruch: **N**enner mal **A**bleitung **Z**ähler minus **Z**ähler mal **A**bleitung **N**enner, durch Nenner zum Quadrat (NAZ − ZAN).
:::

::: beispiel $f(x) = \frac{2x}{x^2 + 1}$
$$f'(x) = \frac{2(x^2+1) - 2x \cdot 2x}{(x^2+1)^2} = \frac{2 - 2x^2}{(x^2+1)^2}$$
:::

- Den Nenner **nicht** ausmultiplizieren, den Zähler schon.
- Für das Vorzeichen von $f'$ zählt nur der Zähler, weil $v^2 > 0$ ist.
- Steht im Zähler nur eine Zahl, geht es schneller mit der Kettenregel: $\left(\frac{3}{2x+1}\right)' = 3 \cdot (-1)(2x+1)^{-2} \cdot 2 = -\frac{6}{(2x+1)^2}$.
- Oft hilft Aufteilen: $\frac{x^2 + 3}{x} = x + \frac{3}{x}$.

<!-- lp: 12.4-1.K2 -->
## Untersuchen

**Definitionsmenge:** Nullstellen des Nenners ausschließen. **Nullstellen:** Zähler gleich 0 setzen.

**Verhalten an einer Polstelle $x_0$:** Vorzeichen von Zähler und Nenner links und rechts betrachten. Senkrechte Asymptote $x = x_0$.

**Verhalten für $x \to \pm\infty$:**

| Zählergrad $z$, Nennergrad $n$ | Asymptote | Beispiel |
|---|---|---|
| $z < n$ | $y = 0$ | $\frac{x}{x^2+1}$ |
| $z = n$ | $y = \frac{\text{Leitkoeffizient oben}}{\text{Leitkoeffizient unten}}$ | $\frac{4x-1}{2x+3}$: $y = 2$ |
| $z = n + 1$ | schräg | $x - 1 + \frac{2}{x}$: $y = x - 1$ |

::: beispiel $f(x) = \frac{x^2}{x - 2} = x + 2 + \frac{4}{x - 2}$
- $D_f = \mathbb{R}\setminus\{2\}$, doppelte Nullstelle 0.
- $x \to 2^+$: $+\infty$, $x \to 2^-$: $-\infty$. Asymptoten $x = 2$ und $y = x + 2$.
- $f'(x) = \frac{2x(x-2) - x^2}{(x-2)^2} = \frac{x(x-4)}{(x-2)^2}$. Hochpunkt $(0 \mid 0)$, Tiefpunkt $(4 \mid 8)$.
:::

```graph
x -6 10
y -10 16
f x^2/(x-2) | f
strich.2 2 -10 2 16
f.2 x+2 | y = x + 2
punkt 0 0 H
punkt 4 8 T
```

**Achtung bei Monotonie:** Zwischen den Extremstellen liegt die Polstelle. „$f$ ist fallend auf $]0; 4[$“ ist falsch, denn 2 gehört nicht zu $D_f$. Richtig: fallend auf $]0; 2[$ und auf $]2; 4[$.

Bei Zähler und Nenner bis Grad 2 lässt sich $f'(x) = 0$ immer mit der Lösungsformel lösen, $f''(x) = 0$ oft nicht. Beispiel $f(x) = \frac{x+2}{x^2+1}$: $f'(x) = \frac{1 - 4x - x^2}{(x^2+1)^2}$, $f''(x) = \frac{2(x^3 + 6x^2 - 3x - 2)}{(x^2+1)^3}$. Eine Nullstelle dieses Zählers kann man nicht erraten. GeoGebra liefert die Wendestellen $x \approx -6{,}42$, $x \approx -0{,}39$ und $x \approx 0{,}81$. Die erste fehlt, wenn das Fenster nur von −5 bis 5 geht. In solchen Fällen liest man die Stelle in GeoGebra ab und sagt dazu, dass es ein Näherungswert ist. **Reflektiert** heißt auch: Prüfen, ob der gezeigte Ausschnitt wirklich alles Wichtige enthält.

<!-- lp: 12.4-1.K3 -->
## Andere Verknüpfungen

Die Quotientenregel gilt für alle Funktionstypen:

- $f(x) = \frac{x}{e^x}$: $f'(x) = \frac{e^x - xe^x}{e^{2x}} = \frac{1 - x}{e^x}$. Dasselbe wie $x \cdot e^{-x}$ mit der Produktregel.
- $g(x) = \frac{\sin x}{x}$: $g'(x) = \frac{x\cos x - \sin x}{x^2}$. Die x-Achse ist waagrechte Asymptote, weil $|\sin x| \le 1$ ist.
- $h(x) = \frac{1}{1 + e^{-x}}$: $h'(x) = \frac{e^{-x}}{(1 + e^{-x})^2} > 0$, streng monoton steigend, Asymptoten $y = 0$ und $y = 1$. Diese Funktion beschreibt logistisches Wachstum: erst fast exponentiell, dann immer langsamer auf eine Schranke zu.

::: fehler
- Reihenfolge im Zähler vertauschen: Es heißt $u'v - uv'$.
- Klammern beim Minus vergessen.
- Beim Kürzen einzelne Summanden streichen: $\frac{x + 3}{x} \ne 3$.
- Nullstelle des Zählers angeben, die gar nicht in $D_f$ liegt.
- Über eine Polstelle hinweg Monotonie behaupten.
- „Der Graph schneidet seine Asymptote nie.“ Eine waagrechte oder schräge Asymptote darf geschnitten werden, eine senkrechte nicht.
:::

::: abitur Darauf kommt es an
Term zu einem Graphen finden, Asymptoten begründen, Extrempunkte mit der Quotientenregel, Sachaufgaben mit Durchschnittswerten.
:::
