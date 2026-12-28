<!-- lp: 13.1-1.K1 13.1-1.I1 -->
## Elektronen machen Ringe

**Elektronenbeugungsröhre:** Eine Glühkathode gibt Elektronen ab, eine Spannung von einigen Kilovolt beschleunigt sie, sie durchqueren eine dünne Graphitschicht und treffen auf einen Leuchtschirm. Dort sieht man **konzentrische Ringe** um einen hellen Fleck.

```graph
titel Schirmbild
leer
groesse 260 260
x -3 3
y -3 3
kreis.1 0 0 1.2
kreis.1 0 0 1.25
kreis.1 0 0 2.1
kreis.1 0 0 2.14
punkt.1 0 0
```

Solche Muster kennt man von Licht an einem Gitter. **Hypothese:** Elektronen haben Welleneigenschaften, die Ringe sind Interferenzmaxima an den regelmäßig angeordneten Atomen.

**Prüfung:** Erhöht man die Spannung, werden die Ringe kleiner. Ein Magnet verschiebt sie, es sind also wirklich Elektronen. Ein weiteres Experiment: Elektronen an einem Doppelspalt.

<!-- lp: 13.1-1.K3 13.1-1.I3 -->
## De-Broglie-Beziehung

Messungen zeigen: Wellenlänge und Impuls sind indirekt proportional.

::: merke De Broglie
$$\lambda = \frac{h}{p} \qquad h = 6{,}63 \cdot 10^{-34}\ Js$$
Für Elektronen nach der Spannung $U$ (klassisch): $p = \sqrt{2meU}$.
:::

$h$ bestimmt man aus der Steigung im $\frac{1}{p}$-$\lambda$-Diagramm. Die Unsicherheit schätzt man ab, indem man die steilste und die flachste noch passende Gerade zeichnet.

<!-- lp: 13.1-1.K2 13.1-1.I2 -->
## Das Doppelspaltexperiment

Schickt man Elektronen **einzeln** auf einen Doppelspalt, sieht man in der Simulation:

| Beobachtung | Verhalten |
|---|---|
| Jedes Elektron erzeugt genau einen Punkt | **teilchenartig** |
| Wo der nächste Punkt erscheint, ist nicht vorhersagbar | **stochastisch** |
| Viele Punkte ergeben ein Interferenzmuster | **wellenartig** |

Kugeln würden zwei Haufen hinter den Spalten bilden. Eine klassische Welle würde nie einzelne Punkte erzeugen. Weder das Teilchen- noch das Wellenmodell reicht aus. Deshalb der neue Begriff **Quantenobjekt**.

Das Muster entsteht auch, wenn immer nur ein Elektron unterwegs ist. Die Elektronen beeinflussen sich also nicht gegenseitig.

<!-- lp: 13.1-1.K4 13.1-1.K5 13.1-1.I4 13.1-1.I5 -->
## Das Photon

Macht man Licht extrem schwach, zeigt der Detektor hinter dem Doppelspalt dasselbe: einzelne Punkte an zufälligen Orten, die mit der Zeit ein Interferenzmuster bilden. **Licht besteht aus Quantenobjekten, den Photonen.**

::: definition Photon
$$E = hf \qquad p = \frac{h}{\lambda}$$
Ruhemasse 0, Geschwindigkeit im Vakuum immer $c$.
:::

**$h$ aus Röntgenstrahlung:** Bei der Grenzfrequenz des Bremsspektrums ist $eU = hf_{max}$. Trägt man $eU$ gegen $f_{max}$ auf, ergibt sich eine Ursprungsgerade mit der Steigung $h$. Es ist dieselbe Konstante wie bei den Elektronen: $h$ ist **universell**.

**Impuls:** Aus $E^2 = (pc)^2 + (mc^2)^2$ mit $m = 0$ folgt $E = pc$, also $p = \frac{E}{c} = \frac{hf}{c} = \frac{h}{\lambda}$.

| | Elektron | Photon |
|---|---|---|
| Ruhemasse | $9{,}11 \cdot 10^{-31}\ kg$ | 0 |
| Ladung | $-e$ | 0 |
| Geschwindigkeit | kleiner als $c$ | $c$ |
| Wellenlänge | $\frac{h}{p}$ | $\frac{h}{p}$ |
| Interferenz, Zufall, ganze Portionen | ja | ja |

<!-- lp: 13.1-2.K1 13.1-2.I1 -->
## Wellenfunktion und Wahrscheinlichkeit

Der Zustand eines Quantenobjekts wird durch eine **Wellenfunktion** $\psi$ beschrieben. Sie selbst kann man nicht messen. Ihr Betragsquadrat $|\psi|^2$ gibt an, wie wahrscheinlich der Nachweis an einem Ort ist.

**Superposition:** Sind zwei Wege möglich, addieren sich die Wellenfunktionen: $\psi = \psi_1 + \psi_2$. Weil erst danach quadriert wird, kann es Auslöschung geben.

```graph
titel Nachweiswahrscheinlichkeit am Doppelspalt
x -6 6 2
y 0 1.2 0.5
ohne
achse x ; Wahrscheinlichkeit
f cos(2.4x)^2*e^(-0.08x^2) | mit Interferenz
f.4 0.5*e^(-0.08x^2)
```

**Determiniert oder zufällig?** Wie sich $\psi$ mit der Zeit entwickelt, ist eindeutig festgelegt. Zufällig ist nur, welches Ergebnis eine einzelne Messung liefert. Vorhersagbar sind Wahrscheinlichkeiten, keine Einzelereignisse.

<!-- lp: 13.1-2.K2 13.1-2.I2 -->
## Komplementarität

Wellen- und Teilchenbild widersprechen sich, werden aber beide gebraucht. Sie sind **komplementär**: Je nach Experiment zeigt sich die eine oder die andere Seite, nie beide vollständig zugleich.

Besonders deutlich beim Doppelspalt: Entweder man weiß, durch welchen Spalt das Objekt ging, dann gibt es **keine Interferenz**. Oder man sieht Interferenz, dann gibt es **keine Weginformation**.

<!-- lp: 13.1-2.K3 13.1-2.I3 -->
## Messprozess und Weltbild

| | klassisch | quantenphysikalisch |
|---|---|---|
| vor der Messung | Eigenschaft liegt fest | nur Möglichkeiten mit Wahrscheinlichkeiten |
| Messung | liest den Wert ab | wählt zufällig einen Zustand aus, der Realität wird |
| Einfluss auf das Objekt | im Prinzip beliebig klein | unvermeidlich |
| gleiche Ausgangslage | gleiches Ergebnis | verschiedene Ergebnisse möglich |

**Kausalität:** Gleiche Ursachen führen nicht zu gleichen Einzelergebnissen, wohl aber zu gleichen Wahrscheinlichkeiten.

**Nicht-Lokalität:** Trifft ein Elektron links auf den Schirm, kann es im selben Moment rechts nicht mehr nachgewiesen werden. Der Zustand, der vorher über den ganzen Schirm ausgedehnt war, ändert sich als Ganzes. Noch deutlicher ist es bei **verschränkten** Photonen: Die Messung an einem legt das Ergebnis am weit entfernten anderen fest. Informationen lassen sich damit nicht schneller als Licht senden, weil die Einzelergebnisse zufällig sind.

**Grenzen der Anschauung:** Wörter wie Bahn, Ort, Welle oder Teilchen stammen aus dem Alltag. Auf Quantenobjekte passen sie nur begrenzt. Frag deshalb nicht „Was ist das Elektron wirklich?“, sondern „Was lässt sich in diesem Experiment vorhersagen?“

::: fehler
- „Das Elektron fliegt auf einer Wellenlinie.“ Die Welle beschreibt Wahrscheinlichkeiten, keine Bahn.
- „Elektronen stoßen sich gegenseitig ab und machen so das Muster.“ Es entsteht auch einzeln.
- $E = hf$ für Elektronen mit $c = \lambda f$ kombinieren. $c = \lambda f$ gilt nur für Licht.
- Einem Photon eine Masse $m = \frac{E}{c^2}$ als Ruhemasse zuschreiben.
- Zufall mit Unwissenheit verwechseln: Nach heutigem Stand war der Ort vorher nicht nur unbekannt, sondern nicht festgelegt.
:::

::: abitur Darauf kommt es an
Doppelspalt mit den drei Verhaltensweisen deuten, de-Broglie-Wellenlänge berechnen, $h$ aus Daten bestimmen, Messprozess und Komplementarität in genauer Sprache erklären.
:::
