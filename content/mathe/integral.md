<!-- lp: 13.1.K1 -->
## Das bestimmte Integral als Flächenbilanz

Man zerlegt $[a; b]$ in $n$ gleich breite Streifen und nähert die Fläche durch Rechtecke an. **Untersumme** und **Obersumme** nehmen den kleinsten bzw. größten Funktionswert im Streifen. Für $n \to \infty$ gehen beide gegen denselben Wert.

::: definition Bestimmtes Integral
$\int_a^b f(x)\,dx$ ist dieser gemeinsame Grenzwert. Anschaulich ist es die **Flächenbilanz**: Flächen über der x-Achse zählen positiv, Flächen darunter negativ.
:::

```graph
x -0.5 5
y -2.5 3
f 2-x+0.1x^2 ; -0.4 4.8 
flaeche 2-x+0.1x^2 ; 0 2.764
flaeche.2 2-x+0.1x^2 ; 2.764 4.5
text 0.8 0.5 +
text.2 3.9 -0.35 −
```

**Damit argumentieren:**

- $\int_{-3}^{3} x^3\,dx = 0$ ohne Rechnung, weil sich gleich große Flächen aufheben.
- $\int_a^b f + \int_b^c f = \int_a^c f$, $\int_a^b k \cdot f = k\int_a^b f$, $\int_b^a f = -\int_a^b f$.
- Ist das Integral 0, muss $f$ nicht null sein.

<!-- lp: 13.1.K2 -->
## Integralfunktion

::: definition
$I_a(x) = \int_a^x f(t)\,dt$ heißt **Integralfunktion** von $f$ zur unteren Grenze $a$. Sie gibt die Flächenbilanz von $a$ bis $x$ an.
:::

Es gilt immer $I_a(a) = 0$. Verschiebst du in der Animation die rechte Grenze, siehst du, wie die Bilanz wächst, solange $f$ positiv ist, und schrumpft, wenn $f$ negativ ist. Links von $a$ dreht sich das Vorzeichen um.

<!-- lp: 13.1.K3 -->
## Hauptsatz

::: merke Hauptsatz der Differential- und Integralrechnung
Ist $f$ stetig, dann ist jede Integralfunktion $I_a$ differenzierbar, und es gilt $I_a'(x) = f(x)$.
:::

**Anschauliche Begründung:** Geht man von $x$ um ein kleines Stück $h$ weiter, kommt ein schmaler Streifen dazu. Er ist fast ein Rechteck mit Breite $h$ und Höhe $f(x)$: $I_a(x+h) - I_a(x) \approx h \cdot f(x)$. Teilt man durch $h$ und lässt $h$ gegen 0 gehen, bleibt $f(x)$.

**Folgerung:** Ist $F$ irgendeine Stammfunktion, dann unterscheidet sie sich von $I_a$ nur um eine Konstante. Deshalb gilt
$$\int_a^b f(x)\,dx = [F(x)]_a^b = F(b) - F(a)$$

**Integralfunktion und Stammfunktion** sind nicht dasselbe: Jede Integralfunktion ist eine Stammfunktion. Umgekehrt braucht eine Integralfunktion eine Nullstelle (an der unteren Grenze). $F(x) = x^2 + 1$ ist eine Stammfunktion von $2x$, aber keine Integralfunktion.

<!-- lp: 13.1.K4 -->
## Zwischen den Graphen wechseln

| $f$ (Integrand) | $I_a$ |
|---|---|
| positiv / negativ | steigt / fällt |
| Nullstelle mit Vorzeichenwechsel | Extremstelle |
| Extremstelle | Wendestelle |
| Stelle $a$ | Nullstelle |

Rückwärts: Die Steigung von $G_{I}$ an einer Stelle ist dort der Wert von $f$.

```graph
x -1 5
y -3 3
f 2-x | f
f.2 2x-x^2/2-1.5 | I₁
punkt.2 1 0
punkt.2 2 0.5
strich.4 2 0 2 0.5
```

Hier ist $f(x) = 2 - x$ und $I_1(x) = \int_1^x f(t)\,dt$. Nullstelle von $I_1$ bei der unteren Grenze 1, Maximum bei der Nullstelle 2 von $f$.

<!-- lp: 13.1.K5 -->
## Stammfunktionen finden

| $f(x)$ | $F(x)$ |
|---|---|
| $x^r$ ($r \ne -1$) | $\frac{1}{r+1}x^{r+1}$ |
| $\frac{1}{x}$ | $\ln\lvert x\rvert$ |
| $e^x$, $\sin x$, $\cos x$ | $e^x$, $-\cos x$, $\sin x$ |
| $\frac{f'(x)}{f(x)}$ | $\ln\lvert f(x)\rvert$ |
| $f'(x) \cdot e^{f(x)}$ | $e^{f(x)}$ |
| $f(ax + b)$ | $\frac{1}{a}F(ax + b)$ |

::: beispiel Fehlenden Faktor ergänzen
$\int x \cdot e^{x^2}\,dx$: Die Ableitung von $x^2$ ist $2x$, es fehlt der Faktor 2. $x e^{x^2} = \frac{1}{2} \cdot 2x e^{x^2}$, also $F(x) = \frac{1}{2}e^{x^2}$.
:::

Kontrolliere durch Ableiten. Das dauert Sekunden und deckt fast jeden Fehler auf.

<!-- lp: 13.1.K6 -->
## Flächeninhalte

**Graph und x-Achse:** Nullstellen bestimmen, in jedem Abschnitt integrieren, **Beträge** addieren.

**Zwischen zwei Graphen:** Schnittstellen bestimmen, dann $\int (\text{oben} - \text{unten})\,dx$. Ob die Fläche über oder unter der x-Achse liegt, ist dabei egal.

::: beispiel Zwischen $f(x) = x^2$ und $g(x) = x + 2$
Schnittstellen $-1$ und 2, oben liegt $g$. $\int_{-1}^{2}(x + 2 - x^2)\,dx = \left[\frac{1}{2}x^2 + 2x - \frac{1}{3}x^3\right]_{-1}^{2} = \frac{10}{3} + \frac{7}{6} = \frac{9}{2}$.
:::

```graph
x -2.5 3.5
y -0.5 6
f x^2 | f
f.2 x+2 | g
flaeche.3 x+2 ; x^2 ; -1 2
```

**Uneigentliche Integrale:** Reicht die Fläche ins Unendliche, rechnet man mit einer Grenze $z$ und bildet den Grenzwert.
$$\int_0^{\infty} e^{-x}\,dx = \lim_{z \to \infty} [-e^{-x}]_0^z = \lim_{z \to \infty}(1 - e^{-z}) = 1$$
Nicht jede solche Fläche ist endlich: $\int_1^z \frac{1}{x}\,dx = \ln z \to \infty$.

<!-- lp: 13.1.K7 -->
## Integral als Gesamtänderung

Beschreibt $f$ die **Änderungsrate** einer Größe, dann ist $\int_a^b f(t)\,dt$ die **Gesamtänderung** dieser Größe. Neuer Bestand = alter Bestand + Integral.

| Änderungsrate | Integral |
|---|---|
| Geschwindigkeit $v(t)$ | Ortsänderung |
| Zuflussrate in l/min | zugeflossenes Volumen in l |
| Leistung in kW | Energie in kWh |
| Geburten minus Todesfälle pro Jahr | Bevölkerungsänderung ohne Zu- und Abwanderung |

::: beispiel Bremsen
$v(t) = 20 - 4t$ (m/s). Das Auto steht nach 5 s. Bremsweg $\int_0^5 (20 - 4t)\,dt = [20t - 2t^2]_0^5 = 50$ m.
:::

**Wechselt $v$ das Vorzeichen**, ist das Integral nur die Ortsänderung. Für den zurückgelegten Weg addiert man die Beträge der Teilstücke. Beispiel: $v(t) = 6 - 2t$ für $0 \le t \le 5$ (m/s). $\int_0^5 v(t)\,dt = 30 - 25 = 5$, das Fahrzeug steht am Ende 5 m vor dem Start. Bis $t = 3$ sind es $+9$ m, danach $-4$ m, der Weg ist also $9 + 4 = 13$ m.

<!-- lp: 13.1.K8 -->
## Rotationskörper

Rotiert $G_f$ auf $[a; b]$ um die x-Achse, ist jede dünne Scheibe fast ein Zylinder mit Radius $f(x)$:
$$V = \pi\int_a^b (f(x))^2\,dx$$

::: beispiel Kegel
$f(x) = \frac{r}{h}x$ auf $[0; h]$: $V = \pi\frac{r^2}{h^2}\int_0^h x^2\,dx = \pi\frac{r^2}{h^2} \cdot \frac{h^3}{3} = \frac{1}{3}\pi r^2 h$. Die bekannte Formel.
:::

::: fehler
- Über Nullstellen hinweg integrieren, wenn der Flächeninhalt gesucht ist.
- $\int (f(x))^2\,dx$ als $(\int f(x)\,dx)^2$ rechnen.
- $\pi$ beim Rotationsvolumen vergessen.
- Bei $f(ax+b)$ mit $a$ multiplizieren statt teilen.
- $F(a) - F(b)$ statt $F(b) - F(a)$.
- Klammern beim Einsetzen negativer Grenzen vergessen.
- Den Anfangsbestand vergessen, wenn nach dem Bestand gefragt ist.
:::

::: abitur Darauf kommt es an
Begründungen mit der Flächenbilanz, Graphen von $f$ und $I$ zuordnen, Fläche zwischen Graphen, Deutung im Sachzusammenhang mit Einheit, uneigentliche Integrale mit sauberem Grenzwert.
:::
