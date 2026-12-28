<!-- lp: 12.4-3.K1 -->
## Umkehrfunktion der e-Funktion

$e^x$ ist auf $\mathbb{R}$ streng monoton steigend, also umkehrbar. Die Umkehrfunktion heißt **natürliche Logarithmusfunktion** $\ln x$.

| | $e^x$ | $\ln x$ |
|---|---|---|
| Definitionsmenge | $\mathbb{R}$ | $\mathbb{R}^+$ |
| Wertemenge | $\mathbb{R}^+$ | $\mathbb{R}$ |
| besonderer Punkt | $(0 \mid 1)$ | $(1 \mid 0)$ |
| Asymptote | $y = 0$ | $x = 0$ |

Es gilt $\ln(e^x) = x$ für alle $x$ und $e^{\ln x} = x$ für $x > 0$.

```graph
x -3 5
y -3 5
groesse 440 440
f e^x | eˣ
f.2 ln(x) ; 0.04 5 | ln x
f.4 x | y = x
punkt 0 1
punkt.2 1 0
```

### Herleitung der Ableitung

Leite beide Seiten von $e^{\ln x} = x$ ab, links mit der Kettenregel:

$$e^{\ln x} \cdot (\ln x)' = 1 \quad\Rightarrow\quad x \cdot (\ln x)' = 1 \quad\Rightarrow\quad (\ln x)' = \frac{1}{x}$$

::: merke
$$(\ln x)' = \frac{1}{x} \qquad (\ln v(x))' = \frac{v'(x)}{v(x)}$$
:::

Anschaulich: Beim Spiegeln an $y = x$ wird aus der Steigung $m$ der Kehrwert $\frac{1}{m}$. Die e-Kurve hat im Punkt $(a \mid e^a)$ die Steigung $e^a$. Die ln-Kurve hat im Spiegelpunkt $(e^a \mid a)$ die Steigung $\frac{1}{e^a}$, also $\frac{1}{x}$.

<!-- lp: 12.4-3.K2 -->
## Rechenregeln und Gleichungen

Für $a, b > 0$:

$$\ln(ab) = \ln a + \ln b \qquad \ln\frac{a}{b} = \ln a - \ln b \qquad \ln(a^r) = r\ln a$$

Damit werden Ableitungen einfacher: $\ln\frac{x^3}{x+1} = 3\ln x - \ln(x + 1)$ für $x > 0$, Ableitung $\frac{3}{x} - \frac{1}{x+1}$.

Logarithmusgleichungen: Definitionsmenge festhalten, zu $\ln(…) = c$ zusammenfassen, $e^{…}$ anwenden, Lösungen mit der Definitionsmenge vergleichen.

## Grenzwerte

::: merke
$$\lim_{x \to +\infty} \frac{\ln x}{x^n} = 0 \qquad \lim_{x \to 0^+} x^n \ln x = 0 \qquad (n > 0)$$
Jede Potenz mit positivem Exponenten setzt sich gegen $\ln$ durch.
:::

Zum Vergleich: Für $x = 10^6$ ist $\ln x \approx 13{,}8$, aber $\sqrt{x} = 1000$.

## Funktionen mit ln untersuchen

::: beispiel $f(x) = x \cdot \ln x$
- $D_f = \mathbb{R}^+$, Nullstelle $x = 1$.
- $x \to 0^+$: $f(x) \to 0$. $x \to +\infty$: $f(x) \to +\infty$.
- $f'(x) = \ln x + 1 = 0$ für $x = \frac{1}{e}$, Wechsel von − nach +: Tiefpunkt $(\frac{1}{e} \mid -\frac{1}{e})$.
- $f''(x) = \frac{1}{x} > 0$: überall linksgekrümmt, kein Wendepunkt.
:::

```graph
x -0.3 3
y -1 3
f x*ln(x) ; 0.001 2.5 | x·ln x
f.2 ln(x)+1 ; 0.12 3 | Ableitung
punkt 0.3679 -0.3679 T
```

::: beispiel $g(x) = \ln(x^2 + 1)$
$D_g = \mathbb{R}$, achsensymmetrisch zur y-Achse. $g'(x) = \frac{2x}{x^2+1}$, Tiefpunkt $(0 \mid 0)$. $g''(x) = \frac{2 - 2x^2}{(x^2+1)^2}$, Wendepunkte $(\pm 1 \mid \ln 2)$.
:::

::: fehler
- $\ln(a + b) = \ln a + \ln b$ ist falsch.
- $\ln(x^2) = 2\ln x$ gilt nur für $x > 0$. Für alle $x \ne 0$ ist es $2\ln|x|$.
- Definitionsmenge am Anfang vergessen und falsche Lösungen behalten.
- $(\ln 3x)' = \frac{1}{3x}$. Die innere Ableitung fehlt.
- $\frac{\ln a}{\ln b}$ mit $\ln\frac{a}{b}$ verwechseln.
- „$\ln x$ hat eine waagrechte Asymptote.“ Nein, $\ln x \to +\infty$, nur sehr langsam.
:::

::: abitur Darauf kommt es an
Definitionsmenge bestimmen, Grenzwerte begründen, Extrempunkt mit $e$ als exaktem Wert, Zusammenhang mit der e-Funktion über die Umkehrfunktion.
:::
