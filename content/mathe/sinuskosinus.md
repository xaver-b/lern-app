<!-- lp: 12.1-3.K1 -->
## Die Ableitung von Sinus und Kosinus

Gerechnet wird im **Bogenmaß**: $180°$ entspricht $\pi$. Stell den Taschenrechner auf RAD.

Man liest die Steigung der Sinuskurve an besonderen Stellen ab:

| $x$ | 0 | $\frac{\pi}{2}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |
|---|---|---|---|---|---|
| Steigung der Sinuskurve | 1 | 0 | −1 | 0 | 1 |

Trägt man diese Werte als Punkte ein, liegen sie auf der Kosinuskurve.

```graph
x -0.5 6.8 1
y -1.6 1.6 0.5
f sin(x) | sin
f.2 cos(x) ; 0 6.28 | cos
strich.4 1.5708 0 1.5708 1
strich.4 4.7124 0 4.7124 -1
punkt.2 0 1
punkt.2 1.5708 0
punkt.2 3.1416 -1
punkt.2 4.7124 0
punkt.2 6.2832 1
```

Die Kosinuskurve ist die um $\frac{\pi}{2}$ nach links verschobene Sinuskurve. Ihre Ableitung ist deshalb die verschobene Kosinuskurve, und die ist $-\sin x$.

::: merke Ableitungen
$$(\sin x)' = \cos x \qquad (\cos x)' = -\sin x$$
Kreislauf: $\sin \to \cos \to -\sin \to -\cos \to \sin$. Für Stammfunktionen geht man rückwärts.
:::

<!-- lp: 12.1-3.K2 -->
## Die allgemeine Sinusfunktion

$f(x) = a \cdot \sin(b(x - c)) + d$

| Parameter | Wirkung |
|---|---|
| $a$ | Amplitude $\lvert a\rvert$, bei $a < 0$ zusätzlich Spiegelung an der Mittellinie |
| $b$ | Periode $p = \frac{2\pi}{\lvert b\rvert}$ |
| $c$ | Verschiebung in x-Richtung um $c$ (nach rechts für $c > 0$) |
| $d$ | Verschiebung in y-Richtung um $d$ |

Mit der Kettenregel: $f'(x) = a \cdot b \cdot \cos(b(x - c))$.

::: beispiel Term aus Angaben
Wasserstand schwankt zwischen 1 m und 5 m, Periode 12 Stunden, bei $t = 0$ mittlerer Stand und steigend: Mittellinie $d = 3$, Amplitude 2, $b = \frac{2\pi}{12} = \frac{\pi}{6}$, also $w(t) = 2\sin(\frac{\pi}{6}t) + 3$.
:::

## Verknüpfung mit linearen Funktionen

::: beispiel $f(x) = x + 2\cos x$ auf $[0; 2\pi]$
$f'(x) = 1 - 2\sin x = 0$ für $\sin x = \frac{1}{2}$, also $x = \frac{\pi}{6}$ und $x = \frac{5\pi}{6}$. $f'$ wechselt bei $\frac{\pi}{6}$ von + nach − (Hochpunkt) und bei $\frac{5\pi}{6}$ von − nach + (Tiefpunkt).

$f''(x) = -2\cos x = 0$ für $x = \frac{\pi}{2}$ und $x = \frac{3\pi}{2}$. Dort ist $f(x) = x$: Die Wendepunkte liegen auf der Geraden $y = x$.
:::

```graph
x -0.5 7 1
y -1 8.5
f x+2cos(x) ; -0.5 6.6 | f
f.4 x ; -0.5 6.6 | y = x
punkt.2 1.5708 1.5708 W
punkt.2 4.7124 4.7124 W
punkt 0.5236 2.2557 H
punkt 2.618 0.8859 T
```

**Trigonometrische Gleichungen** wie $\sin x = \frac{1}{2}$: Der Taschenrechner liefert nur **eine** Lösung. Die zweite findest du am Einheitskreis: $\sin(\pi - x) = \sin x$ und $\cos(2\pi - x) = \cos x$. Weitere entstehen durch Addieren der Periode.

| $x$ | 0 | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ |
|---|---|---|---|---|---|
| $\sin x$ | 0 | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | 1 |
| $\cos x$ | 1 | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | 0 |

::: fehler
- Taschenrechner steht auf DEG (Grad).
- Minus vergessen: $(\cos x)' = -\sin x$.
- Innere Ableitung vergessen: $(\sin 2x)' = 2\cos 2x$.
- Nur eine Lösung von $\sin x = c$ angeben.
- Bei $f'(x) \ge 0$ mit einzelnen Nullstellen „nicht streng monoton“ sagen. Einzelne Nullstellen ohne Vorzeichenwechsel stören die strenge Monotonie nicht.
- Randwerte bei größtem und kleinstem Wert vergessen.
:::

::: abitur Darauf kommt es an
Häufig: Term einer Schwingung aus Graph oder Text bestimmen, Verknüpfungen mit $ax$, Monotonie mit $-1 \le \sin x \le 1$ begründen, Deutung von $f'$ als Änderungsrate.
:::
