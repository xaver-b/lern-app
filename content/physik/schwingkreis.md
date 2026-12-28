<!-- lp: 12.2.K4 12.2.I4 -->
## Der Schwingkreis

Verbindet man einen geladenen Kondensator mit einer Spule, passiert etwas Überraschendes: Er entlädt sich nicht einfach, sondern die Ladung schwingt hin und her.

```bild
titel Schwingkreis
kasten c 0 0 Kondensator C
kasten l 3 0 Spule L
linie~40 c l
linie~-40 c l
```

| Zeit | Kondensator | Strom | Energie |
|---|---|---|---|
| $0$ | voll geladen | 0 | elektrisch |
| zwischen $0$ und $\frac{T}{4}$ | entlädt sich | steigt, aber durch Selbstinduktion verzögert | beides |
| $\frac{T}{4}$ | leer | maximal | magnetisch |
| zwischen $\frac{T}{4}$ und $\frac{T}{2}$ | lädt sich umgekehrt auf | sinkt, die Spule hält ihn aufrecht | beides |
| $\frac{T}{2}$ | umgekehrt voll geladen | 0 | elektrisch |

Danach läuft alles rückwärts, bis nach $T$ der Anfangszustand wieder erreicht ist.

## Vergleich mit dem Federpendel

| Federpendel | Schwingkreis |
|---|---|
| Auslenkung $s$ | Ladung $Q$ |
| Geschwindigkeit $v = \dot{s}$ | Stromstärke $I = \dot{Q}$ |
| Masse $m$ (Trägheit) | Induktivität $L$ |
| Federhärte $D$ | $\frac{1}{C}$ |
| Spannenergie $\frac{1}{2}Ds^2$ | elektrische Energie $\frac{1}{2}\frac{Q^2}{C} = \frac{1}{2}CU^2$ |
| kinetische Energie $\frac{1}{2}mv^2$ | magnetische Energie $\frac{1}{2}LI^2$ |
| $T = 2\pi\sqrt{\frac{m}{D}}$ | $T = 2\pi\sqrt{LC}$ |

## Energie und Funktionen

Ohne Dämpfung bleibt die Gesamtenergie gleich:

$$\frac{1}{2}CU(t)^2 + \frac{1}{2}LI(t)^2 = \frac{1}{2}C\hat{U}^2 = \frac{1}{2}L\hat{I}^2$$

Startet die Schwingung mit vollem Kondensator:

$$U(t) = \hat{U}\cos(\omega t) \qquad I(t) = -\hat{I}\sin(\omega t) \qquad \omega = \frac{2\pi}{T} = \frac{1}{\sqrt{LC}}$$

Spannung und Strom sind um eine Viertelperiode gegeneinander verschoben. Das Vorzeichen des Stroms hängt nur davon ab, welche Richtung man positiv nennt.

::: vertiefung Woher kommt die Thomson-Gleichung?
Die Spannungen im Kreis addieren sich zu 0: $L\ddot{Q} + \frac{1}{C}Q = 0$. Das ist dieselbe Gleichung wie beim Federpendel, $m\ddot{s} + Ds = 0$. Einsetzen von $Q = \hat{Q}\cos(\omega t)$ liefert $-L\omega^2 + \frac{1}{C} = 0$, also $\omega = \frac{1}{\sqrt{LC}}$.
:::

<!-- lp: 12.2.K5 12.2.I5 -->
## Experiment: Was bestimmt die Schwingungsdauer?

**Hypothesen**, die man mit der Analogie begründen kann:

- Größere Induktivität (mehr „Trägheit“) → längere Schwingungsdauer.
- Größere Kapazität („weichere Feder“) → längere Schwingungsdauer.
- Höhere Ladespannung → größere Amplitude, gleiche Schwingungsdauer.
- Größerer Widerstand → stärkere Dämpfung.

**Durchführung:** Kondensator über einen Umschalter laden, dann an die Spule legen. Ein computergestütztes Messsystem zeichnet $U(t)$ auf. Immer nur einen Parameter verändern.

::: merke Thomson-Gleichung
$$T = 2\pi\sqrt{LC}$$
:::

**Auswertung:** $T^2$ gegen $C$ auftragen. Eine Ursprungsgerade stützt die Hypothese $T \sim \sqrt{C}$, ihre Steigung ist $4\pi^2L$.

```graph
titel Gedämpfte Schwingung
x 0 12 2
y -1.2 1.2 0.5
ohne
achse t ; U
f e^(-0.18x)*cos(2.2x) | U(t)
f.4 e^(-0.18x)
f.4 -e^(-0.18x)
```

::: fehler
- $2\pi$ in der Thomson-Gleichung vergessen.
- mH und µF nicht in H und F umrechnen.
- „Der Strom ist maximal, wenn der Kondensator voll ist.“ Es ist genau umgekehrt.
- Die Schwingungsdauer von der Ladespannung abhängig machen.
- Die Energien mit derselben Periode zeichnen wie die Spannung. Sie haben die halbe Periode und werden nie negativ.
:::

::: abitur Darauf kommt es an
Vorgänge in Worten beschreiben, Analogie zum Federpendel, Energieerhaltung für die maximale Stromstärke, Diagramme zeichnen, Messreihen linearisieren.
:::
