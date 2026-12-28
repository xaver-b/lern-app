<!-- lp: 12.4-2.K1 -->
## Umkehrfunktion

Eine Funktion ist **umkehrbar**, wenn jeder Funktionswert nur einmal vorkommt. Dann lässt sich die Zuordnung rückwärts lesen.

::: merke Kriterium
Ist $f$ auf einem Intervall **streng monoton**, dann ist $f$ dort umkehrbar. Es genügt also $f'(x) > 0$ (oder $f'(x) < 0$) im Inneren.
:::

$x^2$ ist auf $\mathbb{R}$ nicht umkehrbar, weil $f(2) = f(-2)$. Schränkt man auf $\mathbb{R}_0^+$ ein, geht es. Die Umkehrfunktion ist die **Wurzelfunktion**.

```graph
x -0.5 5
y -0.5 4
groesse 440 380
f x^2 ; 0 2.05 | x²
f.2 sqrt(x) ; 0 5 | √x
f.4 x ; -0.4 4 | y = x
punkt 1.5 2.25 P
punkt.2 2.25 1.5 P'
```

**Term bestimmen:** $y = f(x)$ nach $x$ auflösen, dann $x$ und $y$ vertauschen. Graphisch ist das die **Spiegelung an $y = x$**. Definitions- und Wertemenge tauschen die Rollen. Es gilt $f^{-1}(f(x)) = x$.

::: beispiel $f(x) = \frac{1}{2}x^2 + 1$ mit $D_f = \mathbb{R}_0^+$
$f'(x) = x > 0$ für $x > 0$, also umkehrbar. $y = \frac{1}{2}x^2 + 1 \Rightarrow x = \sqrt{2(y - 1)}$. $f^{-1}(x) = \sqrt{2x - 2}$ mit $D = [1; +\infty[$ und $W = \mathbb{R}_0^+$.
:::

$f^{-1}(x)$ ist nicht $\frac{1}{f(x)}$.

<!-- lp: 12.4-2.K2 -->
## Potenzen mit rationalen Exponenten ableiten

$\sqrt[n]{x^m} = x^{\frac{m}{n}}$ für $x > 0$. Die Regel $(x^r)' = r \cdot x^{r-1}$ gilt auch für rationale $r$:

| $f(x)$ | als Potenz | $f'(x)$ |
|---|---|---|
| $\sqrt{x}$ | $x^{\frac{1}{2}}$ | $\frac{1}{2}x^{-\frac{1}{2}} = \frac{1}{2\sqrt{x}}$ |
| $\sqrt[3]{x^2}$ | $x^{\frac{2}{3}}$ | $\frac{2}{3}x^{-\frac{1}{3}} = \frac{2}{3\sqrt[3]{x}}$ |
| $\frac{1}{\sqrt{x}}$ | $x^{-\frac{1}{2}}$ | $-\frac{1}{2x\sqrt{x}}$ |

Mit Produkt-, Quotienten- und Kettenregel:

- $(\sqrt{x^2 + 1})' = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}$
- $(x\sqrt{x+3})' = \sqrt{x+3} + \frac{x}{2\sqrt{x+3}} = \frac{3x + 6}{2\sqrt{x+3}}$
- $\left(\frac{\sqrt{x}}{x+1}\right)' = \frac{\frac{x+1}{2\sqrt{x}} - \sqrt{x}}{(x+1)^2} = \frac{1 - x}{2\sqrt{x}(x+1)^2}$

Eine Stammfunktion von $\sqrt{x}$ ist $\frac{2}{3}x^{\frac{3}{2}} = \frac{2}{3}x\sqrt{x}$.

<!-- lp: 12.4-2.K3 -->
## Verknüpfungen mit der Wurzelfunktion untersuchen

1. **Definitionsmenge:** Radikand $\ge 0$. Steht die Wurzel im Nenner, muss er $> 0$ sein.
2. **Nullstellen:** Produkt gleich 0, aber nur Werte aus $D_f$.
3. **Randstellen:** Funktionswert am Rand und Verhalten von $f'$ dort. Oft gibt es eine senkrechte Tangente.
4. **Extrempunkte:** $f'$ auf einen Bruchstrich bringen, Zähler null setzen, Randextrema beachten.

::: beispiel $f(x) = x\sqrt{x + 3}$
$D_f = [-3; +\infty[$, Nullstellen $-3$ und 0. $f'(x) = \frac{3x + 6}{2\sqrt{x + 3}} = 0$ für $x = -2$, Wechsel von − nach +: Tiefpunkt $(-2 \mid -2)$. Für $x \to -3^+$ geht $f'(x) \to -\infty$: senkrechte Tangente am linken Rand.
:::

```graph
x -4 3
y -3 6
f x*sqrt(x+3) ; -3 1.9 | f
punkt -2 -2 T
punkt.2 -3 0
```

**Wurzelgleichungen:** Wurzel allein auf eine Seite, quadrieren, lösen, **Probe** machen.

::: fehler
- $\sqrt{x^2} = x$. Richtig ist $|x|$.
- $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$ ist falsch.
- Innere Ableitung bei $\sqrt{v(x)}$ vergessen.
- Probe nach dem Quadrieren weglassen.
- $f^{-1}$ mit $\frac{1}{f}$ verwechseln.
- Definitionsmenge der Umkehrfunktion aus ihrem Term ablesen statt aus $W_f$: $x^2 + 1$ sieht überall definiert aus, gilt aber hier vielleicht nur für $x \ge 0$.
:::

::: abitur Darauf kommt es an
Umkehrbarkeit mit Monotonie begründen, Term und Definitionsmenge von $f^{-1}$, Graph durch Spiegeln, kleinste Abstände.
:::
