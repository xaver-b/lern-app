<!-- lp: 12.2.K1 12.2.I1 -->
## Fluss und Induktionsgesetz

Bewegt man einen Magneten in eine Spule, zeigt ein Spannungsmesser einen Ausschlag. Ruht der Magnet in der Spule, zeigt er nichts. Entscheidend ist die **Änderung**.

::: definition Magnetischer Fluss
$$\Phi = B \cdot A \cdot \cos\alpha$$
$\alpha$ ist der Winkel zwischen den Feldlinien und der Senkrechten auf der Fläche. Einheit: $1\ Wb = 1\ Tm^2 = 1\ Vs$.
:::

::: merke Induktionsgesetz
$$U_{ind} = -N \cdot \dot{\Phi}$$
Bei gleichmäßiger Änderung: $U_{ind} = -N\frac{\Delta\Phi}{\Delta t}$.
:::

Der Fluss ändert sich, wenn sich $B$, die Fläche im Feld oder der Winkel ändert.

**Mit Diagrammen arbeiten:** $U$ ist (bis auf $-N$) die **Steigung** im $t$-$\Phi$-Diagramm. Umgekehrt ist die **Fläche** im $t$-$U$-Diagramm die Änderung von $N\Phi$. Bei konstantem Fluss ist $U = 0$, egal wie groß er ist.

### Lenz'sche Regel

Das Minuszeichen bedeutet: Die Induktionsspannung wirkt ihrer Ursache entgegen. Andernfalls würde sich ein einmal angestoßener Strom selbst verstärken, und Energie entstünde aus dem Nichts.

::: beispiel Magnet nähert sich einem Ring
Der Fluss im Ring wächst. Der induzierte Strom erzeugt ein Gegenfeld, der Ring wird abgestoßen. Entfernt man den Magneten, sinkt der Fluss, der Strom kehrt sich um und der Ring wird angezogen. Ein geschlitzter Ring reagiert nicht: Es entsteht zwar eine Spannung, aber kein Strom.
:::

### Wechselspannung

Dreht sich eine Spule gleichmäßig im homogenen Feld, ist $\Phi(t) = BA\cos(\omega t)$ und

$$U_{ind}(t) = NBA\omega \cdot \sin(\omega t) = \hat{U}\sin(\omega t)$$

```graph
x 0 7 1
y -1.4 1.4 0.5
ohne
achse t ; Φ, U
f cos(x) ; 0 6.6 | Φ
f.2 sin(x) ; 0 6.6 | U
```

Der Betrag der Spannung ist maximal, wenn der Fluss gerade 0 ist, denn dort ändert er sich am schnellsten.

<!-- lp: 12.2.K2 12.2.I2 -->
## Selbstinduktion

Ändert sich der Strom in einer Spule, ändert sich ihr eigenes Magnetfeld, also auch der Fluss durch sie selbst. Sie induziert eine Spannung in sich.

::: definition Induktivität
$$U_{ind} = -L \cdot \dot{I}$$
Für eine langgestreckte Spule: $L = \mu_0\mu_r\frac{N^2A}{l}$. Einheit Henry.
:::

**Einschalten – kausal richtig:** Schalter zu → Strom beginnt zu steigen → Magnetfeld und Fluss wachsen → Gegenspannung wird induziert → Strom steigt langsamer als ohne Spule → Anstieg wird immer flacher → am Ende konstanter Strom, keine Induktion mehr.

**Ausschalten:** Strom sinkt → Fluss sinkt → induzierte Spannung hält den Strom noch kurz aufrecht. Wird der Kreis plötzlich unterbrochen, ist $\dot{I}$ riesig, es entstehen Spannungen von Hunderten Volt und mehr.

```graph
x 0 12 2
y 0 1.2 0.5
ohne
achse t ; I
f 1-e^(-x) ; 0 6 | mit Spule
f e^(-(x-6)) ; 6 12
strich.4 0 1 6 1 | ohne Spule
```

**Energie im Magnetfeld:** $E_{mag} = \frac{1}{2}LI^2$

**Nutzen und Risiko:** Zündspule und Vorschaltgerät nutzen die hohe Spannung. An Schaltern von Motoren und Relais entstehen Funken, Elektronik kann zerstört werden. Eine **Freilaufdiode** parallel zur Spule schützt.

<!-- lp: 12.2.K3 12.2.I3 -->
## Technische Anwendungen

| Anwendung | Prinzip |
|---|---|
| Generator | Spule und Magnet drehen sich gegeneinander, mechanische Energie wird elektrisch |
| Transformator | Wechselstrom in Spule 1 erzeugt wechselnden Fluss im Eisenkern, in Spule 2 wird Spannung induziert: $\frac{U_1}{U_2} = \frac{N_1}{N_2}$ |
| Induktionskochfeld | Wirbelströme erwärmen den Topfboden, nicht die Platte |
| kabelloses Laden | Spule im Ladegerät und Spule im Handy, wie ein Transformator ohne Eisenkern |
| Wirbelstrombremse | Wirbelströme bremsen berührungslos (Achterbahn, ICE) |
| Rekuperation | Elektromotor arbeitet beim Bremsen als Generator |

**Warum Transformatoren wichtig sind:** Bei hoher Spannung fließt für dieselbe Leistung weniger Strom. Die Verluste $P = RI^2$ in den Leitungen sinken mit dem Quadrat. Ohne Induktion gäbe es weder die Erzeugung noch die Verteilung elektrischer Energie in der heutigen Form.

::: merke So recherchierst du sinnvoll
Suchbegriffe kombinieren („Induktionskochfeld Funktionsprinzip Wirbelstrom“), Universitäten, Museen und Schulbuchverlage bevorzugen, Herstellerseiten auf Werbung prüfen, Aussagen mit dem Induktionsgesetz abgleichen. Notiere, warum du eine Quelle gewählt hast.
:::

::: fehler
- „Es wird Strom induziert, weil ein Magnetfeld da ist.“ Nein: weil sich der **Fluss ändert**.
- Strom statt Spannung als Folge nennen. Induziert wird eine Spannung, Strom fließt nur im geschlossenen Kreis.
- $\cos$ mit dem falschen Winkel. $\alpha$ zählt ab der Senkrechten auf der Fläche.
- cm² falsch umrechnen: $1\ cm^2 = 10^{-4}\ m^2$.
- Bei $L$ den Faktor $N^2$ vergessen.
- Ursache und Wirkung vertauschen: „Weil der Strom langsam steigt, wird eine Spannung induziert, damit …“
:::

::: abitur Darauf kommt es an
$t$-$\Phi$- und $t$-$U$-Diagramme ineinander übersetzen, Kausalketten zur Selbstinduktion, Scheitelspannung herleiten, eine technische Anwendung erklären.
:::
