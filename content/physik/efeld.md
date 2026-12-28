<!-- lp: 12.1.K1 12.1.I1 -->
## Wozu ein Feld?

Ein geriebener Luftballon zieht Haare an, ohne sie zu berühren. Statt zu sagen „die Ladung wirkt in die Ferne“, beschreibt man es in zwei Schritten: Eine Ladung verändert den Raum um sich herum, es entsteht ein **elektrisches Feld**. Dieses Feld übt auf andere Ladungen am jeweiligen Ort eine Kraft aus.

::: definition Elektrische Feldstärke
$$\vec{E} = \frac{\vec{F}_{el}}{q}$$
$q$ ist eine kleine positive **Probeladung**. Einheit: $1\ \frac{N}{C} = 1\ \frac{V}{m}$. $\vec{E}$ zeigt in Richtung der Kraft auf eine **positive** Ladung.
:::

Die Kraft hängt von der Probeladung ab, die Feldstärke nicht. Sie gehört zum Ort. Umgekehrt gilt $\vec{F}_{el} = q \cdot \vec{E}$, für negative Ladungen also entgegen der Feldrichtung.

### Feldlinienbilder

Feldlinien beginnen an positiven und enden an negativen Ladungen, schneiden sich nie und stehen senkrecht auf Leiteroberflächen. Je dichter sie liegen, desto stärker ist das Feld.

**Radialfeld einer Punktladung:** $E = \frac{1}{4\pi\varepsilon_0} \cdot \frac{|Q|}{r^2}$ mit $\varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \frac{As}{Vm}$

**Dipolfeld** (zwei entgegengesetzte Ladungen) und zwei gleiche Ladungen:

```graph
titel Dipolfeld
leer
groesse 420 300
x -5 5
y -3.5 3.5
feld -2 0 1 ; 2 0 -1
```

```graph
titel Zwei gleiche positive Ladungen
leer
groesse 420 300
x -5 5
y -3.5 3.5
feld -2 0 1 ; 2 0 1
```

**Homogenes Feld** im Plattenkondensator: parallele Feldlinien mit gleichem Abstand, $E = \frac{U}{d}$.

```graph
titel Plattenkondensator
leer
groesse 420 220
x -5 5
y -2.4 2.4
strecke.2 -3 1.6 3 1.6
strecke.4 -3 -1.6 3 -1.6
pfeil -2.4 1.5 -2.4 -1.5
pfeil -1.2 1.5 -1.2 -1.5
pfeil 0 1.5 0 -1.5
pfeil 1.2 1.5 1.2 -1.5
pfeil 2.4 1.5 2.4 -1.5
text.2 -3.8 1.6 +
text.4 -3.8 -1.7 −
```

::: merke Modell und Wirklichkeit
Feldlinien gibt es nicht wirklich, sie sind ein Modell. Die Punktladung ist eine Idealisierung: Sie passt für eine Kugel von außen, aber nicht für beliebige Körper. Am Rand eines echten Kondensators ist das Feld nicht homogen. Sag bei Rechnungen dazu, welche Annahme du machst.
:::

**Alltag:** Kopierer und Laserdrucker lenken Toner mit elektrischen Feldern, Elektrofilter reinigen Abgase, Blitze entstehen, wenn das Feld in der Luft zu stark wird (in trockener Luft ab etwa $3 \cdot 10^6\ \frac{V}{m}$).

<!-- lp: 12.1.K2 12.1.K3 12.1.I2 -->
## Felder überlagern sich

::: merke Superpositionsprinzip
Mehrere Ladungen erzeugen ein gemeinsames Feld. An jedem Punkt ist $\vec{E} = \vec{E}_1 + \vec{E}_2 + …$ Die Pfeile werden wie Kräfte addiert.
:::

::: beispiel Feldstärke auf der Verbindungslinie
$Q_1 = +2{,}0\ nC$ und $Q_2 = -2{,}0\ nC$ im Abstand $20\ cm$. In der Mitte ($r = 0{,}10\ m$) hat jede einzelne Feldstärke den Betrag $\frac{1}{4\pi\varepsilon_0} \cdot \frac{2{,}0 \cdot 10^{-9}}{0{,}10^2} = 1{,}8 \cdot 10^3\ \frac{V}{m}$. Beide zeigen von + nach −, also zusammen $3{,}6 \cdot 10^3\ \frac{V}{m}$.
:::

Vorgehen bei jedem Punkt: 1. Pfeil jeder Ladung einzeichnen (weg von +, hin zu −). 2. Längen nach $\frac{|Q|}{r^2}$. 3. Parallelogramm zeichnen.

<!-- lp: 12.1.K6 12.1.I5 -->
## Energie, Potential, Spannung

Verschiebt man eine positive Ladung im Kondensator gegen die Feldrichtung um die Strecke $s$, ist die Arbeit $W = F \cdot s = qEs$ nötig. Die Ladung hat danach mehr **potentielle Energie**, wie ein Stein, den man anhebt.

::: definition Potential und Spannung
$$\varphi = \frac{E_{pot}}{q}$$
Das **Potential** ist die potentielle Energie pro Ladung bezogen auf einen frei gewählten Nullpunkt. Die **Spannung** ist die Potentialdifferenz: $U = \varphi_2 - \varphi_1 = \frac{W}{q}$.
:::

Im homogenen Feld: $U = \frac{W}{q} = \frac{qEd}{q} = E \cdot d$, also $E = \frac{U}{d}$.

### Vergleich der Felder

| | Gravitationsfeld | elektrisches Feld | magnetisches Feld |
|---|---|---|---|
| Ursache | Masse | Ladung | bewegte Ladung, Magnete |
| wirkt auf | Massen | Ladungen | bewegte Ladungen, Magnete |
| Stärke | Ortsfaktor $g = \frac{F}{m}$ | $E = \frac{F}{q}$ | $B = \frac{F}{I \cdot l}$ |
| Kräfte | nur Anziehung | Anziehung oder Abstoßung | senkrecht zur Bewegung |
| Feldlinien | enden an Massen | von + nach − | geschlossen |
| Energie pro Menge | $g \cdot h$ | $\varphi = E \cdot x$ | kein einfaches Gegenstück |

<!-- lp: 12.1.K7 12.1.I6 -->
## Äquipotentiallinien messen

**Äquipotentiallinien** verbinden Punkte gleichen Potentials, wie Höhenlinien auf einer Karte. Sie stehen senkrecht auf den Feldlinien. Verschiebt man eine Ladung auf einer solchen Linie, braucht man keine Arbeit.

**Messverfahren im elektrolytischen Trog:**

1. Zwei Elektroden der gewünschten Form in eine flache Wanne mit leitfähigem Wasser stellen, Spannung (etwa 10 V) anlegen.
2. Voltmeter zwischen eine Elektrode (Nullpunkt) und eine Messspitze schalten.
3. Mit der Spitze Punkte gleichen Potentials suchen und auf Millimeterpapier übertragen.
4. Vergleich mit einer Simulation: gleiche Anordnung einstellen, Linien übereinanderlegen, Abweichungen erklären (Rand der Wanne, Form der Elektroden, Ablesen).

**Auswertung mit Regression:** Eine lineare Regression im $x$-$\varphi$-Diagramm liefert beim Plattenkondensator als Steigung die Feldstärke. Um eine Kugel im Raum passt $\varphi = \frac{k}{r}$, um eine runde Elektrode im flachen Trog besser eine Logarithmusfunktion. Entscheide erst mit Physik, welcher Funktionstyp sinnvoll ist, und lass dann die Software rechnen. Eine Kurve, die durch alle Punkte geht, ist noch keine Erklärung.

::: fehler
- Feldstärke und Kraft gleichsetzen. $E$ hängt nicht von der Probeladung ab.
- Bei Elektronen die Kraft in Feldrichtung zeichnen.
- Feldstärken als Zahlen statt als Vektoren addieren.
- Zentimeter nicht in Meter umrechnen.
- „Potential“ ohne Nullpunkt angeben.
- Feldlinien für Bahnen von Teilchen halten.
- $\frac{1}{r}$ (Potential) und $\frac{1}{r^2}$ (Feldstärke) verwechseln.
:::

::: abitur Darauf kommt es an
Feldlinien- und Äquipotentialbilder zeichnen und deuten, Feldstärke im Kondensator, Pfeiladdition, Versuche beschreiben (Aufbau, Durchführung, Auswertung) und Modellgrenzen nennen.
:::
