<!-- lp: 13.4.K1 -->
## Verknüpfte Funktionen untersuchen

Jetzt kommt alles zusammen: e-Funktion, ln, Wurzel, Sinus, Brüche, Parameter und Integrale. Der Ablauf bleibt gleich:

1. **Struktur** ansehen: Summe, Produkt, Quotient oder Verkettung?
2. **Definitionsmenge** und Ränder.
3. Ableiten, **ausklammern**, Vorzeichen untersuchen.
4. Bei Parametern **Fälle** unterscheiden.
5. Mit einem Graphen (GeoGebra) prüfen, ob alles zusammenpasst.

::: beispiel $f_a(x) = \ln(x^2 + a)$ mit $a > 0$
$f_a'(x) = \frac{2x}{x^2 + a}$, Tiefpunkt $(0 \mid \ln a)$. $f_a''(x) = \frac{2(x^2 + a) - 4x^2}{(x^2+a)^2} = \frac{2(a - x^2)}{(x^2+a)^2}$, Wendestellen $\pm\sqrt{a}$. Nullstellen: $x^2 = 1 - a$, also zwei für $a < 1$, eine für $a = 1$, keine für $a > 1$.
:::

<!-- lp: 13.4.K2 -->
## Parameter aus Bedingungen bestimmen

Übersetze jede Angabe in eine Gleichung:

| Text | Gleichung |
|---|---|
| geht durch $(2 \mid 3)$ | $f(2) = 3$ |
| Steigung 5 bei $x = 1$ | $f'(1) = 5$ |
| Extrempunkt $(2 \mid 3)$ | $f(2) = 3$, $f'(2) = 0$ |
| Wendestelle 1 | $f''(1) = 0$ |
| berührt die x-Achse bei 4 | $f(4) = 0$, $f'(4) = 0$ |
| schließt mit der x-Achse auf $[0; 2]$ die Fläche 6 ein ($f \ge 0$) | $\int_0^2 f(x)\,dx = 6$ |

Du brauchst so viele Gleichungen wie Unbekannte. **Symmetrie** spart Unbekannte. Am Ende **prüfen**: $f'(2) = 0$ allein garantiert noch keinen Hochpunkt.

::: beispiel
Dritter Grad, Wendepunkt $(0 \mid 1)$ mit Steigung $-3$, Tiefpunkt bei $x = 1$. $d = 1$, $b = 0$, $c = -3$, $3a + c = 0 \Rightarrow a = 1$. $f(x) = x^3 - 3x + 1$. Probe: $f''(1) = 6 > 0$.
:::

<!-- lp: 13.4.K3 -->
## Extremwertprobleme

::: merke Vorgehen
1. Gesuchte Größe als Term schreiben.
2. **Nebenbedingung** nutzen, bis nur eine Variable übrig ist: die **Zielfunktion**.
3. **Definitionsmenge** aus dem Sachzusammenhang.
4. Extremstelle bestimmen, Art begründen.
5. **Ränder** prüfen.
6. Antwort mit Einheit.
:::

::: beispiel Schachtel
Aus einem Quadrat mit 12 cm Seitenlänge schneidet man an den Ecken Quadrate der Seite $x$ aus und faltet eine offene Schachtel. $V(x) = x(12 - 2x)^2$, $0 < x < 6$. $V'(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x)$. Null bei $x = 2$ (und am Rand 6). Wechsel von + nach −, an beiden Rändern geht $V$ gegen 0. Größtes Volumen $V(2) = 128$ cm³.
:::

```graph
x -0.5 6.5 1
y -15 150
achse x ; V
f x*(12-2x)^2 ; 0 6 | V(x)
punkt.2 2 128 Maximum
```

Bei Abständen genügt es, das **Quadrat** des Abstands zu minimieren, denn die Wurzelfunktion ist streng monoton steigend.

<!-- lp: 13.4.K4 -->
## Sachzusammenhang: modellieren, rechnen, prüfen

| Frage im Text | Mathematik |
|---|---|
| Wie viel ist es zur Zeit t? | $f(t)$ |
| Wie schnell ändert es sich? | $f'(t)$ |
| Wann ändert es sich am schnellsten? | Extremstelle von $f'$ |
| Wie viel kommt insgesamt dazu? | $\int f'(t)\,dt$ |
| Wie groß ist es im Durchschnitt? | $\frac{1}{b - a}\int_a^b f(t)\,dt$ |

**Interpretieren und validieren:** Stimmt die Einheit? Ist die Größenordnung vernünftig? Für welche Zeiten gilt das Modell? Was wurde weggelassen?

Differential- und Integralrechnung steckt in vielen Berufen:

- **Wirtschaft:** Grenzkosten $K'(x)$, größter Gewinn
- **Statistik:** Wahrscheinlichkeiten als Flächen unter Dichtefunktionen
- **Klimaforschung:** Aus Emissionsraten werden durch Integrieren Gesamtmengen
- **Ingenieurwesen:** Trassen ohne Knick und ohne Krümmungsruck, Volumina von Bauteilen
- **Medizin:** Konzentration von Wirkstoffen

::: fehler
- Definitionsmenge der Zielfunktion vergessen und unsinnige Lösungen (negative Längen) angeben.
- Randwerte nicht prüfen.
- Bedingung für $f$ und $f'$ verwechseln: „Steigung 3“ heißt nicht $f(x) = 3$.
- Rate und Bestand verwechseln.
- Nur rechnen, ohne im Sachzusammenhang zu antworten.
- Extremstelle angeben, obwohl nach dem Extremwert gefragt ist.
:::

::: abitur Darauf kommt es an
Teil B verbindet meist eine untersuchte Funktion mit einer Sachsituation. Lies genau, ob $f$ ein Bestand oder eine Änderungsrate ist, und beantworte jede Teilfrage mit einem Satz.
:::
