<!-- lp: 12.1-2.K1 -->
## Die Funktion, die ihre eigene Ableitung ist

Bei $g(x) = 2^x$ ist die Steigung überall proportional zum Funktionswert: $g'(x) \approx 0{,}69 \cdot 2^x$. Bei $3^x$ ist der Faktor etwa 1,10. Dazwischen liegt eine Basis mit Faktor genau 1.

::: definition Natürliche Exponentialfunktion
$f(x) = e^x$ mit der **Eulerschen Zahl** $e \approx 2{,}718$. Es gilt $f'(x) = e^x = f(x)$.
:::

Eigenschaften: $D = \mathbb{R}$, $W = \mathbb{R}^+$, streng monoton steigend, $f(0) = 1$, x-Achse als waagrechte Asymptote für $x \to -\infty$.

```graph
x -3 3
y -1 6
f e^x | e^x
f.2 e^(-x) | e^(−x)
f.4 x+1 | Tangente bei 0
punkt 0 1
```

### Ableitungsregeln

| Regel | Formel | Beispiel |
|---|---|---|
| **Produktregel** | $(u \cdot v)' = u'v + uv'$ | $(x^2 e^x)' = 2xe^x + x^2e^x = (x^2 + 2x)e^x$ |
| **Kettenregel** | $(u(v(x)))' = u'(v(x)) \cdot v'(x)$ | $(e^{-3x})' = -3e^{-3x}$ |

Erst die **Termstruktur** ansehen: Was wird zuletzt gerechnet? Ist es ein Produkt, beginnst du mit der Produktregel. Klammere am Ende den Faktor $e^{…}$ aus.

Eine Stammfunktion von $e^x$ ist $e^x$. Eine Stammfunktion von $e^{ax}$ ist $\frac{1}{a}e^{ax}$ ($a \ne 0$).

## Exponentialgleichungen

$\ln a$ ist die Lösung von $e^x = a$ (nur für $a > 0$). Also $\ln(e^x) = x$ und $e^{\ln a} = a$.

| Typ | Vorgehen | Beispiel |
|---|---|---|
| $e^{…} = a$ | logarithmieren | $e^{2x-1} = 7 \Rightarrow x = \frac{1 + \ln 7}{2}$ |
| Produkt gleich 0 | Faktoren einzeln, $e^{…} \ne 0$ | $(x-3)e^x = 0 \Rightarrow x = 3$ |
| $e^{2x}$ und $e^x$ | Substitution $z = e^x$ | $e^{2x} - 5e^x + 6 = 0 \Rightarrow x = \ln 2, x = \ln 3$ |

Rechenregeln: $\ln(ab) = \ln a + \ln b$, $\ln\frac{a}{b} = \ln a - \ln b$, $\ln(a^r) = r\ln a$.

<!-- lp: 12.1-2.K2 -->
## Exponentialfunktion gegen Potenz

| $x$ | 1 | 5 | 10 | 20 |
|---|---|---|---|---|
| $x^3$ | 1 | 125 | 1000 | 8000 |
| $e^x$ (gerundet) | 2,72 | 148 | 22 026 | 485 165 195 |
| $\frac{x^3}{e^x}$ | 0,37 | 0,84 | 0,045 | 0,000016 |

Erhöht man $x$ um 1, wird $e^x$ immer mit $e$ multipliziert. $x^3$ wird mit $(\frac{x+1}{x})^3$ multipliziert, und dieser Faktor nähert sich 1. Auf Dauer gewinnt deshalb die e-Funktion gegen **jede** Potenz.

::: merke Grenzwerte
$$\lim_{x \to +\infty} \frac{x^n}{e^x} = 0 \qquad \lim_{x \to -\infty} x^n \cdot e^x = 0$$
:::

<!-- lp: 12.1-2.K3 -->
## Verknüpfungen untersuchen

::: beispiel $f(x) = x \cdot e^{-x}$
- Nullstelle nur $x = 0$, weil $e^{-x} \ne 0$.
- $x \to +\infty$: $f(x) = \frac{x}{e^x} \to 0$, waagrechte Asymptote $y = 0$. $x \to -\infty$: $f(x) \to -\infty$.
- $f'(x) = (1 - x)e^{-x}$, Hochpunkt $(1 \mid \frac{1}{e})$.
- $f''(x) = (x - 2)e^{-x}$, Wendepunkt $(2 \mid \frac{2}{e^2})$.
:::

```graph
x -1.5 6
y -1.2 0.8 0.2
f x*e^(-x) | f
punkt 1 0.3679 H
punkt.2 2 0.2707 W
```

**Mit Parameter:** Bei $f_a(x) = x \cdot e^{-ax}$ ist $f_a'(x) = (1 - ax)e^{-ax}$. Der Hochpunkt liegt für $a > 0$ bei $x = \frac{1}{a}$. Je größer $a$ ist, desto weiter links und desto tiefer liegt er. In der Animation „Schar mit e-Funktion“ stellst du $a$ mit einem Schieberegler ein, in GeoGebra geht das genauso.

<!-- lp: 12.1-2.K4 -->
## Wachstum und Zerfall

::: definition Exponentielles Wachstum
$N(t) = N_0 \cdot e^{kt}$ mit Anfangswert $N_0$. Für $k > 0$ wächst der Bestand, für $k < 0$ nimmt er ab. Die Änderungsrate ist proportional zum Bestand: $N'(t) = k \cdot N(t)$.
:::

Jede Exponentialfunktion lässt sich umschreiben: $b \cdot a^t = b \cdot e^{t \cdot \ln a}$.

| Angabe im Text | Wachstumsfaktor $a$ | $k = \ln a$ |
|---|---|---|
| nimmt jede Stunde um 8 % zu | 1,08 | 0,0770 |
| nimmt jedes Jahr um 13 % ab | 0,87 | −0,139 |
| verdoppelt sich in 3 Tagen | $2^{1/3}$ | $\frac{\ln 2}{3}$ |

**Halbwertszeit** und **Verdopplungszeit:** $\frac{\ln 2}{|k|}$. Beide hängen nicht vom Anfangswert ab.

::: beispiel Abkühlung
Ein Tee hat 90 °C, das Zimmer 20 °C. Der Temperaturunterschied nimmt exponentiell ab: $T(t) = 20 + 70 \cdot e^{-kt}$. Nach 10 Minuten sind es 62 °C: $42 = 70e^{-10k}$, also $k = \frac{1}{10}\ln\frac{5}{3} \approx 0{,}0511$. 40 °C sind erreicht, wenn $e^{-kt} = \frac{2}{7}$, also nach $t = \frac{\ln 3{,}5}{k} \approx 24{,}5$ Minuten.
:::

**Bewerten:** Ein Modell gilt nur in einem Bereich. Unbegrenztes Wachstum gibt es in Wirklichkeit nicht. Frag immer: Passen die Werte zu den Messungen? Was passiert für große $t$? Ist die Einheit sinnvoll?

::: fehler
- $(e^{2x})' = e^{2x}$. Es fehlt die innere Ableitung 2.
- $(x \cdot e^x)' = 1 \cdot e^x$. Das ist keine Produktregel.
- $e^x = 0$ lösen wollen. $e^x$ ist immer positiv.
- $\ln(a + b) = \ln a + \ln b$ ist falsch.
- „Nimmt um 13 % ab“ mit $a = 0{,}13$ ansetzen. Richtig ist 0,87.
- $e$-Terme zu früh runden. Rechne exakt und runde erst das Ergebnis.
:::

::: abitur Darauf kommt es an
In Teil B kommen e-Funktionen häufig vor. Übe Produkt- und Kettenregel, das Ausklammern, Grenzwerte mit Begründung und das Deuten im Sachzusammenhang.
:::
