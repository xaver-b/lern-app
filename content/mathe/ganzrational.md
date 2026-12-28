<!-- lp: 12.1-1.K1 -->
## Eigenschaften mit der Ableitung untersuchen

| Eigenschaft von $G_f$ | Bedingung |
|---|---|
| steigt streng monoton | $f'(x) > 0$ im Intervall |
| Hochpunkt bei $x_0$ | $f'(x_0) = 0$, Wechsel von $f'$ von + nach − |
| Tiefpunkt bei $x_0$ | $f'(x_0) = 0$, Wechsel von $f'$ von − nach + |
| Terrassenpunkt bei $x_0$ | $f'(x_0) = 0$, kein Vorzeichenwechsel von $f'$, aber von $f''$ |
| linksgekrümmt | $f''(x) > 0$ |
| Wendepunkt bei $x_0$ | $f''(x_0) = 0$ mit Vorzeichenwechsel |

**Ablauf einer Untersuchung:** Definitionsmenge, Symmetrie, Verhalten für $x \to \pm\infty$, Nullstellen, Extrempunkte, Wendepunkte, Graph.

::: beispiel $f(x) = \frac{1}{4}x^3 - \frac{3}{4}x^2$
- Nullstellen: $\frac{1}{4}x^2(x - 3) = 0$, also $x = 0$ (doppelt, $G_f$ berührt die x-Achse) und $x = 3$.
- $f'(x) = \frac{3}{4}x^2 - \frac{3}{2}x = \frac{3}{4}x(x-2)$. Hochpunkt $(0 \mid 0)$, Tiefpunkt $(2 \mid -1)$.
- $f''(x) = \frac{3}{2}x - \frac{3}{2}$, Wendepunkt $(1 \mid -\frac{1}{2})$.
- Wendetangente: $f'(1) = -\frac{3}{4}$, $y = -\frac{3}{4}x + t$ mit $-\frac{1}{2} = -\frac{3}{4} + t$, also $y = -\frac{3}{4}x + \frac{1}{4}$.
:::

```graph
x -2 4
y -3 3
f x^3/4-3x^2/4 | f
f.2 -3x/4+1/4 ; -1 3 | Wendetangente
punkt.2 1 -0.5 W
punkt 2 -1 T
punkt 0 0 H
```

## Funktionenscharen

Bei $f_a(x) = x^2 - 2ax$ steht der **Parameter** $a$ für eine feste, aber noch nicht genannte Zahl. Beim Ableiten behandelst du ihn wie eine Zahl: $f_a'(x) = 2x - 2a$.

Typische Fragen:

1. **Extrempunkte in Abhängigkeit von a:** $f_a'(x) = 0$ nach $x$ auflösen. Hier $x = a$, also $T_a(a \mid -a^2)$.
2. **Ortskurve:** Auf welcher Kurve liegen alle Tiefpunkte? $x = a$ einsetzen in $y = -a^2$ ergibt $y = -x^2$.
3. **Gemeinsame Punkte:** Für welche $x$ hängt $f_a(x)$ nicht von $a$ ab? $-2ax$ verschwindet für $x = 0$, also gehen alle Graphen durch $(0 \mid 0)$.
4. **Bestimmter Wert von a:** Bedingung aufstellen und nach $a$ auflösen.

```graph
x -4 4
y -5 5
f x^2-2x | a = 1
f.3 x^2-4x | a = 2
f.4 x^2+2x | a = −1
f.2 -x^2 | Ortskurve
punkt 1 -1
punkt 2 -4
punkt -1 -1
```

Achte auf **Fallunterscheidungen**: Durch einen Term mit $a$ darfst du nur teilen, wenn er nicht 0 ist. Beim Wurzelziehen und bei Ungleichungen kommt es auf das Vorzeichen von $a$ an.

Beispiel $f_a(x) = x^3 - 3ax$: $f_a'(x) = 3x^2 - 3a = 0$ bedeutet $x^2 = a$.

- $a > 0$: zwei Extremstellen $x = \pm\sqrt{a}$
- $a = 0$: $x = 0$ ist die einzige Nullstelle von $f_a'$, ohne Vorzeichenwechsel, also ein Terrassenpunkt
- $a < 0$: keine Extremstelle

::: merke Mit Software arbeiten
In GeoGebra legst du für $a$ einen Schieberegler an. So siehst du schnell, was sich ändert. Das Bild ersetzt aber keinen Nachweis: Es zeigt immer nur einzelne Werte von $a$. Die Animation „Funktionenschar“ zeigt das an der Schar $f_a(x) = x^3 - 3ax$.
:::

<!-- lp: 12.1-1.K2 -->
## Stammfunktionen

::: definition Stammfunktion
$F$ ist eine **Stammfunktion** von $f$, wenn $F'(x) = f(x)$ für alle $x \in D_f$ gilt.
:::

Mit $F$ ist auch jede Funktion $F + C$ eine Stammfunktion, denn Konstanten fallen beim Ableiten weg.

| $f(x)$ | $F(x)$ |
|---|---|
| $x^n$ ($n \ne -1$) | $\frac{1}{n+1}x^{n+1}$ |
| $c \cdot g(x)$ | $c \cdot G(x)$ |
| $g(x) + h(x)$ | $G(x) + H(x)$ |

::: beispiel Stammfunktion mit Bedingung
Gesucht ist die Stammfunktion von $f(x) = 6x^2 - 4x$ mit $F(1) = 3$. Allgemein $F(x) = 2x^3 - 2x^2 + C$. Einsetzen: $2 - 2 + C = 3$, also $F(x) = 2x^3 - 2x^2 + 3$.
:::

### Vom Graphen von f zum Graphen von F

Weil $F' = f$ ist, gibt $f$ an jeder Stelle die **Steigung** von $G_F$ an.

| $f$ | $F$ |
|---|---|
| positiv | $G_F$ steigt |
| negativ | $G_F$ fällt |
| Nullstelle, Wechsel + nach − | Hochpunkt |
| Nullstelle, Wechsel − nach + | Tiefpunkt |
| Nullstelle ohne Vorzeichenwechsel | Terrassenpunkt |
| Extremstelle | Wendestelle |

```graph
x -2.5 3
y -3.5 3.5
f x^2-1 | f
f.2 x^3/3-x | F
strich.4 -1 -3 -1 3
strich.4 1 -3 1 3
```

Wie hoch der Graph von $F$ liegt, kann man aus $f$ allein nicht ablesen. Dafür braucht man einen Punkt.

::: fehler
- $f'(x_0) = 0$ allein reicht nicht für einen Extrempunkt.
- y-Koordinate in $f'$ statt in $f$ ausrechnen.
- Bei $x^2 = c$ die negative Lösung vergessen.
- Beim Ableiten den Parameter wie die Variable behandeln: $(a^2x)' = a^2$, nicht $2ax$.
- Aus dem Graphen von $f$ auf Nullstellen von $F$ schließen. Das geht ohne Zusatzangabe nicht.
- Hochpunkt von $f$ mit Hochpunkt von $F$ verwechseln.
:::

::: abitur Darauf kommt es an
In Teil A ohne Hilfsmittel: kurze Begründungen am Graphen, Stammfunktionen, einfache Scharen. In Teil B: Parameter bestimmen, Ortskurven, Aussagen begründen oder widerlegen.
:::
