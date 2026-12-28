<!-- lp: 12.1.K4 12.1.I3 -->
## Kapazität

Ein Kondensator besteht aus zwei Leitern mit einem Isolator dazwischen. Lädt man ihn, sitzt auf der einen Platte $+Q$, auf der anderen $-Q$. Verdoppelt man die Spannung, verdoppelt sich die Ladung.

::: definition Kapazität
$$C = \frac{Q}{U}$$
Einheit: $1\ F = 1\ \frac{C}{V}$. Übliche Werte liegen zwischen pF und mF.
:::

**Plattenkondensator:** $C = \varepsilon_0 \cdot \varepsilon_r \cdot \frac{A}{d}$

| Änderung | Kapazität |
|---|---|
| Fläche $A$ verdoppelt | verdoppelt |
| Abstand $d$ verdoppelt | halbiert |
| Dielektrikum mit $\varepsilon_r = 5$ | fünfmal so groß |
| Spannung verdoppelt | bleibt gleich |

**Warum hilft ein Dielektrikum?** Im Feld verschieben sich die Ladungen in seinen Molekülen ein wenig (Polarisation). Sie schwächen das Feld zwischen den Platten. Bei gleicher Spannung passt deshalb mehr Ladung auf die Platten.

### Energie im Kondensator

Je voller der Kondensator, desto mehr Arbeit kostet die nächste Ladungsportion. Im $Q$-$U$-Diagramm ist die Energie die Dreiecksfläche:

$$E_{el} = \frac{1}{2}QU = \frac{1}{2}CU^2$$

```graph
x 0 5 1
y 0 5 1
ohne
achse Q ; U
f x ; 0 4
flaeche x ; 0 4
strich.4 4 0 4 4
strich.4 0 4 4 4
```

**Anwendungen als Energiespeicher:** Fotoblitz, Defibrillator, Superkondensatoren in Bussen und Straßenbahnen (Bremsenergie), Glättung von Spannungen in Netzteilen. Kondensatoren geben Energie sehr schnell ab, speichern pro Masse aber viel weniger als Akkus.

### Hypothesen prüfen

Aus „Die Ladung wächst mit der Spannung“ wird erst eine prüfbare **Hypothese**, wenn man sie genauer fasst: $Q \sim U$.

1. Nur **eine** Größe verändern, alle anderen konstant halten.
2. Genug Messwerte in einem sinnvollen Bereich aufnehmen.
3. Auswerten: Quotienten bilden oder so auftragen, dass eine Gerade entstehen müsste ($E$ gegen $U^2$, $C$ gegen $\frac{1}{d}$).
4. Messunsicherheiten beachten.

Ein Experiment kann eine Hypothese **widerlegen** oder **stützen**, aber nie endgültig beweisen. Prüfe immer, ob ein vorgeschlagenes Experiment überhaupt die richtige Größe verändert.

<!-- lp: 12.1.K5 12.1.I4 -->
## Laden und Entladen

```bild
titel RC-Glied mit Wechselschalter
kasten q 0 0 Quelle U₀
kasten s 2 0 Wechselschalter
kasten r 4 0 Widerstand R
kasten c 4 1.5 Kondensator C
kasten a 2 1.5 Strommesser
linie q s
linie s r
linie s a
linie r c
linie c a
linie a q
```

Stellung 1 des Schalters: Der Strom fließt über die Quelle (Laden). Stellung 2: an der Quelle vorbei (Entladen).

**Aufladen:** Am Anfang ist der Kondensator leer, am Widerstand liegt die ganze Quellenspannung, es fließt $I_0 = \frac{U_0}{R}$. Mit wachsender Ladung steigt die Kondensatorspannung, die Spannung am Widerstand sinkt, der Strom wird kleiner.

**Entladen:** Die Quelle ist weg, der Kondensator treibt den Strom in umgekehrter Richtung. Der Strom ist proportional zur Restladung, deshalb nimmt er exponentiell ab:

::: merke Entladung
$$I(t) = I_0 \cdot e^{-\frac{t}{RC}}$$
$\tau = RC$ heißt **Zeitkonstante**. Halbwertszeit: $T = RC \cdot \ln 2$.
:::

```graph
x -1 12 2
y -1.1 1.1 0.5
achse t ; I
f e^(-x/1.2) ; 0 6
f.2 -e^(-(x-6)/1.2) ; 6 12
text 2.6 0.5 Laden
text.2 9 -0.5 Entladen
```

**Welche Auswirkung hat …?**

| Versuchsparameter | Anfangsstrom | Dauer | Ladung (Fläche) |
|---|---|---|---|
| $R$ größer | kleiner | länger | gleich |
| $C$ größer | gleich | länger | größer |
| $U_0$ größer | größer | gleich | größer |

### Ladung aus dem Diagramm

Weil $I = \dot{Q}$ ist, ist die Ladung die **Fläche** unter dem $t$-$I$-Graphen: $Q = \int I\,dt$. Man zählt Kästchen, zerlegt in Trapeze oder lässt die Software integrieren. In der Tabellenkalkulation geht das so: Spalte A Zeit, Spalte B Stromstärke, in Spalte C pro Zeile $\frac{I_1 + I_2}{2} \cdot \Delta t$, am Ende die Summe von C. In GeoGebra passt man eine Exponentialfunktion an und lässt sie mit dem Befehl „Integral“ von Anfang bis Ende integrieren.

**Warum weicht das Ergebnis ab?** Die Messung wird abgebrochen, bevor der Strom null ist. Bauteile haben Toleranzen (Elkos oft 20 %). Der Kondensator verliert Ladung durch Leckströme. Das Messgerät misst nicht beliebig genau (Nullpunktfehler, nur alle paar Millisekunden ein Wert). Sein Innenwiderstand ändert nur $I_0$ und die Dauer, nicht die Ladung.

::: fehler
- µF und nF falsch umrechnen: $1\ \mu F = 10^{-6}\ F$, $1\ nF = 10^{-9}\ F$.
- Beim Quadrat der Spannung nur einmal malnehmen.
- „Kapazität hängt von der Spannung ab“, weil $U$ in der Formel steht. $\frac{Q}{U}$ ist konstant.
- Nicht unterscheiden, ob der Kondensator noch an der Quelle hängt ($U$ konstant) oder nicht ($Q$ konstant).
- Nach einer Zeitkonstante den Kondensator für leer halten. Es sind noch 37 % der Ladung da.
:::

::: abitur Darauf kommt es an
Exponentialfunktion aufstellen, Diagramme für andere Parameter skizzieren, Ladung als Fläche bestimmen, Energie berechnen und Abweichungen vom theoretischen Wert erklären.
:::
