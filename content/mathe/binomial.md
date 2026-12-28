<!-- lp: 12.2.K1 -->
## Was ist Wahrscheinlichkeit?

| Begriff | Idee | Grenze |
|---|---|---|
| **Laplace** | alle Ergebnisse gleich wahrscheinlich: günstige durch mögliche | gilt zum Beispiel nicht für eine Reißzwecke |
| **frequentistisch** | relative Häufigkeit bei sehr vielen Versuchen | Versuch muss wiederholbar sein |
| **subjektiv** | persönlicher Grad der Überzeugung | verschiedene Personen, verschiedene Werte |
| **axiomatisch** | nur die Rechenregeln werden festgelegt | sagt nicht, woher die Zahlen kommen |

::: definition Axiome von Kolmogorow
Eine Funktion $P$, die jedem Ereignis aus einer endlichen Ergebnismenge $\Omega$ eine reelle Zahl zuordnet, heißt Wahrscheinlichkeit, wenn gilt:

1. $P(A) \ge 0$ für jedes Ereignis $A$
2. $P(\Omega) = 1$
3. $P(A \cup B) = P(A) + P(B)$, falls $A \cap B = \emptyset$
:::

Daraus folgt alles Weitere, zum Beispiel:

- $P(\overline{A}) = 1 - P(A)$, denn $A$ und $\overline{A}$ sind unvereinbar und bilden zusammen $\Omega$.
- $P(\emptyset) = 0$ und $P(A) \le 1$.
- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Der Schnitt würde sonst doppelt gezählt.

<!-- lp: 12.2.K2 -->
## Zufallsgrößen

Eine **Zufallsgröße** $X$ ordnet jedem Ergebnis eine Zahl zu, zum Beispiel „Anzahl der Sechsen“. Ihre **Wahrscheinlichkeitsverteilung** gibt $P(X = k)$ für jeden Wert an, die **kumulative Verteilung** $P(X \le k)$.

Im **Histogramm** mit Rechtecksbreite 1 ist der Flächeninhalt jedes Rechtecks die Wahrscheinlichkeit. Alle Rechtecke zusammen haben den Inhalt 1. Beispiel: $X$ = Anzahl „Kopf“ bei drei Münzwürfen. Die kumulative Verteilung ist eine Treppe, jede Stufe ist so hoch wie das zugehörige Rechteck.

```graph
titel Histogramm und Treppe der kumulativen Verteilung
x -1 4.6 1
y 0 1.12 0.25
achse k ; P
balken -0.5 0.125 1
balken 0.5 0.375 1
balken 1.5 0.375 1
balken 2.5 0.125 1
strecke.2 0 0.125 1 0.125
strecke.2 1 0.5 2 0.5
strecke.2 2 0.875 3 0.875
strecke.2 3 1 4.3 1 | P(X ≤ k)
```

::: definition Kenngrößen
$$\mu = E(X) = \sum_{i} x_i \cdot P(X = x_i)$$
$$Var(X) = \sum_{i} (x_i - \mu)^2 \cdot P(X = x_i) \qquad \sigma = \sqrt{Var(X)}$$
:::

::: beispiel Zwei Würfel, $X$ = Anzahl der Sechsen
| $k$ | 0 | 1 | 2 |
|---|---|---|---|
| $P(X = k)$ | $\frac{25}{36}$ | $\frac{10}{36}$ | $\frac{1}{36}$ |
| $P(X \le k)$ | $\frac{25}{36}$ | $\frac{35}{36}$ | 1 |

$\mu = \frac{10}{36} + \frac{2}{36} = \frac{1}{3}$. $Var(X) = \frac{1}{9} \cdot \frac{25}{36} + \frac{4}{9} \cdot \frac{10}{36} + \frac{25}{9} \cdot \frac{1}{36} = \frac{90}{324} = \frac{5}{18}$, $\sigma \approx 0{,}53$.
:::

Der Erwartungswert muss kein möglicher Wert sein. Er sagt, was man **auf lange Sicht im Mittel** erwartet. Die Standardabweichung zeigt, wie stark die Werte typischerweise davon abweichen.

<!-- lp: 12.2.K3 -->
## Zählen mit Urnenmodellen

Aus einer Urne mit $n$ unterscheidbaren Kugeln wird $k$-mal gezogen:

| | mit Reihenfolge | ohne Reihenfolge |
|---|---|---|
| **mit Zurücklegen** | $n^k$ | (nicht nötig) |
| **ohne Zurücklegen** | $n \cdot (n-1) \cdot … \cdot (n-k+1) = \frac{n!}{(n-k)!}$ | $\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$ |

**Genau $k$ Schwarze beim Ziehen von $n$ Kugeln** aus einer Urne mit $N$ Kugeln, davon $S$ schwarz:

- Ohne Zurücklegen: $P(X = k) = \frac{\binom{S}{k} \cdot \binom{N-S}{n-k}}{\binom{N}{n}}$
- Mit Zurücklegen: $P(X = k) = \binom{n}{k} \cdot p^k \cdot (1-p)^{n-k}$ mit $p = \frac{S}{N}$

::: beispiel Lotterie im Kleinen
Von 10 Losen gewinnen 3. Jemand kauft 4 Lose. $P(\text{genau 2 Gewinne}) = \frac{\binom{3}{2}\binom{7}{2}}{\binom{10}{4}} = \frac{3 \cdot 21}{210} = 0{,}3$.
:::

<!-- lp: 12.2.K4 -->
## Bernoulli-Ketten

::: definition Binomialverteilung
Ein Experiment mit nur zwei Ergebnissen (Treffer mit $p$, Niete mit $1 - p$) wird $n$-mal **unabhängig** und mit **gleichem** $p$ wiederholt. Für die Anzahl $X$ der Treffer gilt
$$P(X = k) = \binom{n}{k} \cdot p^k \cdot (1-p)^{n-k}$$
:::

| Formulierung | Rechnung |
|---|---|
| genau $k$ | $P(X = k)$ |
| höchstens $k$ | $P(X \le k) = \sum\limits_{i=0}^{k} \binom{n}{i} p^i (1-p)^{n-i}$ |
| weniger als $k$ | $P(X \le k - 1)$ |
| mindestens $k$ | $1 - P(X \le k - 1)$ |
| mehr als $k$ | $1 - P(X \le k)$ |
| von $a$ bis $b$ | $P(X \le b) - P(X \le a - 1)$ |

Kumulative Werte liefern der Taschenrechner oder das Tafelwerk.

::: beispiel „Mindestens einmal“
Ein Los gewinnt mit $p = 0{,}2$. Wie viele Lose braucht man, um mit mehr als 95 % mindestens einmal zu gewinnen?

$1 - 0{,}8^n > 0{,}95 \Rightarrow 0{,}8^n < 0{,}05 \Rightarrow n > \frac{\ln 0{,}05}{\ln 0{,}8} \approx 13{,}4$. Also mindestens 14 Lose.
:::

<!-- lp: 12.2.K5 -->
## Form der Binomialverteilung

$$\mu = n \cdot p \qquad \sigma = \sqrt{n \cdot p \cdot (1-p)}$$

```graph
titel Binomialverteilung mit n = 20
x -0.5 20 2
y 0 0.22 0.05
achse k ; P(X = k)
balken 0 0.0008
balken 1 0.0068
balken 2 0.0278
balken 3 0.0716
balken 4 0.1304
balken 5 0.1789
balken.2 6 0.1916
balken 7 0.1643
balken 8 0.1144
balken 9 0.0654
balken 10 0.0308
balken 11 0.012
balken 12 0.0039
text 13 0.18 n = 20, p = 0,3, μ = 6
```

- Die höchste Säule liegt bei $\mu$ oder direkt daneben.
- Für $p = 0{,}5$ ist das Histogramm symmetrisch. Für kleines $p$ liegt es links, für großes rechts.
- Wächst $n$, rückt es nach rechts, wird breiter und flacher.
- Bei festem $n$ ist $\sigma$ für $p = 0{,}5$ am größten.

Stell $n$ und $p$ in der Animation ein und beobachte das.

::: fehler
- „Mindestens 3“ als $1 - P(X \le 3)$ rechnen. Richtig ist $1 - P(X \le 2)$.
- Binomialkoeffizient vergessen.
- Binomialverteilung beim Ziehen ohne Zurücklegen verwenden. Das ist nur eine Näherung, wenn die Gesamtzahl sehr groß ist.
- Beim Teilen durch $\ln(1-p)$ das Ungleichheitszeichen nicht umdrehen.
- Varianz und Standardabweichung verwechseln.
- $P(A \cup B) = P(A) + P(B)$ verwenden, obwohl sich die Ereignisse überschneiden.
:::

::: abitur Darauf kommt es an
Typisch: Annahmen für die Binomialverteilung nennen, Wahrscheinlichkeiten im Sachzusammenhang, „Dreimal-mindestens-Aufgaben“, zu einem Term das Ereignis beschreiben, Erwartungswert deuten.
:::
