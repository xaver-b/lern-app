<!-- lp: 13.2.K1 -->
## Diskret und stetig

| | diskret | stetig |
|---|---|---|
| Werte | aufzählbar: 0, 1, 2, … | jeder Wert eines Intervalls |
| Beispiel | Anzahl der Sechsen | Länge, Zeit, Gewicht |
| Darstellung | Histogramm, $P(X = k)$ | Dichtefunktion $\varphi$ |
| Wahrscheinlichkeit | Säulen addieren | Fläche unter dem Graphen |

::: definition Dichtefunktion
Eine Funktion $\varphi$ mit $\varphi(x) \ge 0$ für alle $x$ und Gesamtfläche 1 unter dem Graphen heißt **Dichtefunktion**. Sie gehört zur Zufallsgröße $X$, wenn für alle $a \le b$ gilt:
$$P(a \le X \le b) = \int_a^b \varphi(x)\,dx$$
:::

Eine einzelne Stelle hat keine Fläche, also ist $P(X = a) = 0$. Deshalb macht es keinen Unterschied, ob man $<$ oder $\le$ schreibt.

Die **kumulative Verteilungsfunktion** $\Phi(x) = P(X \le x)$ ist die Fläche links von $x$. Es gilt $P(a \le X \le b) = \Phi(b) - \Phi(a)$.

<!-- lp: 13.2.K2 -->
## Warum gerade die Glockenkurve?

Misst man Körpergrößen, Längen von Werkstücken oder Messfehler und zeichnet ein Histogramm, entsteht sehr oft eine Glockenform: viele Werte in der Mitte, wenige außen. Der Grund: Solche Größen entstehen aus vielen kleinen, unabhängigen Einflüssen, die sich meist gegenseitig ausgleichen. Mit mehr Messwerten und schmaleren Klassen nähert sich das Histogramm einer glatten Kurve.

```graph
titel Histogramm mit Glockenkurve
x 150 200 10
y 0 0.065 0.02
achse Größe in cm ; Dichte
balken 155 0.004 5
balken 160 0.011 5
balken 165 0.034 5
balken 170 0.051 5
balken 175 0.054 5
balken 180 0.031 5
balken 185 0.013 5
balken 190 0.002 5
f.2 0.0569918*e^(-(x-175)^2/98)
```

Erfundene Körpergrößen in Klassen von 5 cm. Die Flächen der Säulen ergeben zusammen 1, die Kurve gehört zu $\mu = 175$, $\sigma = 7$.

Nicht alles ist normalverteilt: Einkommen, Wartezeiten oder Einwohnerzahlen von Städten sind deutlich schief verteilt.

<!-- lp: 13.2.K3 -->
## Eigenschaften der Normalverteilung

::: definition Normalverteilung
$$\varphi(x) = \frac{1}{\sigma\sqrt{2\pi}} \cdot e^{-\frac{(x-\mu)^2}{2\sigma^2}}$$
mit Erwartungswert $\mu$ und Standardabweichung $\sigma > 0$.
:::

- achsensymmetrisch zu $x = \mu$, Hochpunkt bei $\mu$
- Wendestellen bei $\mu - \sigma$ und $\mu + \sigma$
- x-Achse als Asymptote für $x \to \pm\infty$
- großes $\sigma$: breit und flach, kleines $\sigma$: schmal und hoch

```graph
titel Drei Normalverteilungen
x -2 12 2
y 0 0.45 0.1
achse x ; φ
f 0.398942*e^(-(x-4)^2/2)
f.2 0.199471*e^(-(x-4)^2/8)
f.3 0.265962*e^(-(x-8)^2/4.5)
text 4.4 0.42 μ = 4, σ = 1
text.3 8.4 0.285 μ = 8, σ = 1,5
text.2 1.4 0.175 σ = 2
```

**Parameter ablesen:** $\varphi(x) = \frac{1}{3\sqrt{2\pi}}e^{-\frac{(x-7)^2}{18}}$: $\mu = 7$, $\sigma = 3$ (Kontrolle: $2 \cdot 3^2 = 18$).

```graph
titel Kumulative Verteilungsfunktion
x 0 16 2
y 0 1.15 0.25
achse x ; Φ
f 1/(1+e^(-(0.07056*((x-8)/3)^3+1.5976*(x-8)/3)))
strich.3 8 0 8 0.5
punkt 8 0.5 Wendepunkt
punkt.2 5 0.1587 
punkt.2 11 0.8413 
text.2 2.6 0.22 μ − σ
text.2 8.8 0.9 μ + σ
```

Der Graph von $\Phi$ (hier $\mu = 8$, $\sigma = 3$) steigt S-förmig von 0 nach 1, hat bei $\mu$ den Wert 0,5 und dort seinen Wendepunkt. $\Phi$ lässt sich nicht mit bekannten Funktionen als Term schreiben, deshalb braucht man Taschenrechner oder Tabelle.

<!-- lp: 13.2.K4 -->
## Wahrscheinlichkeiten und Intervalle

::: merke Sigma-Regeln
| Intervall | Wahrscheinlichkeit |
|---|---|
| $[\mu - \sigma; \mu + \sigma]$ | 68,3 % |
| $[\mu - 2\sigma; \mu + 2\sigma]$ | 95,4 % |
| $[\mu - 3\sigma; \mu + 3\sigma]$ | 99,7 % |
| $[\mu - 1{,}64\sigma; \mu + 1{,}64\sigma]$ | 90 % |
| $[\mu - 1{,}96\sigma; \mu + 1{,}96\sigma]$ | 95 % |
| $[\mu - 2{,}58\sigma; \mu + 2{,}58\sigma]$ | 99 % |
:::

::: beispiel Laufzeit eines Akkus
$X$ in Stunden, $\mu = 10$, $\sigma = 0{,}5$.

- $P(9{,}5 \le X \le 10{,}5) \approx 68{,}3\ \%$ (1σ).
- $P(X > 11)$: Außerhalb von $2\sigma$ liegen 4,6 %, davon die Hälfte rechts: 2,3 %.
- Welche Laufzeit erreichen 95 % der Akkus mindestens? Gesucht ist $a$ mit $P(X \ge a) = 0{,}95$. Links liegen 5 %, also gehört $a$ zum symmetrischen 90-%-Intervall: $a = 10 - 1{,}64 \cdot 0{,}5 = 9{,}18$ Stunden.
:::

**Intervall zu gegebener Wahrscheinlichkeit:** Skizze machen, Fläche links bestimmen, dann mit den Sigma-Regeln oder der Umkehrfunktion von $\Phi$ am Taschenrechner (oft „InvNorm“) rechnen.

::: fehler
- Den Funktionswert $\varphi(x)$ für eine Wahrscheinlichkeit halten. Er kann sogar größer als 1 sein.
- Im Exponenten $2\sigma^2$ für $\sigma$ halten.
- Bei einseitigen Fragen vergessen, den Rest zu halbieren.
- Standardabweichung und Varianz verwechseln, wenn der Rechner nach $\sigma$ fragt.
- Jede Messgröße ungeprüft für normalverteilt halten.
:::

::: abitur Darauf kommt es an
Parameter aus Term oder Graph ablesen, Flächen als Wahrscheinlichkeit deuten, Sigma-Regeln ohne Rechner anwenden, Kombination mit der Binomialverteilung, Grenzen des Modells.
:::
