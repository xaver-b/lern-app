<!-- lp: 13.2.K1 13.2.I1 -->
## Eingesperrt: der unendlich hohe Potentialtopf

Ein Elektron im Atom kann nicht weg. Das einfachste Modell dafür ist ein eindimensionaler Kasten der Breite $L$ mit unendlich hohen Wänden. Außen ist die Nachweiswahrscheinlichkeit 0, also muss $\psi$ an den Wänden 0 sein. Es passen nur **stehende Wellen** hinein:

$$L = n \cdot \frac{\lambda_n}{2} \qquad n = 1, 2, 3, …$$

Mit $p = \frac{h}{\lambda}$ und $E = \frac{p^2}{2m}$ folgt:

::: merke Energieniveaus
$$E_n = \frac{h^2}{8mL^2} \cdot n^2$$
Nur bestimmte Energien sind möglich (**diskrete** Werte). Die kleinste ist $E_1 > 0$.
:::

```graph
titel Wellenfunktionen im Topf
leer
groesse 380 330
x -0.35 1.3
y -0.6 10.5
strecke.4 0 0 0 10.3
strecke.4 1 0 1 10.3
strecke.4 0 0 1 0
strich.4 0 1 1 1
strich.4 0 4 1 4
strich.4 0 9 1 9
f 1+0.9*sin(3.14159x) ; 0 1
f 4+0.9*sin(6.28318x) ; 0 1
f 9+0.9*sin(9.42478x) ; 0 1
text -0.15 0.9 n = 1
text -0.15 3.9 n = 2
text -0.15 8.9 n = 3
text.4 1.13 0.9 E₁
text.4 1.13 3.9 4E₁
text.4 1.13 8.9 9E₁
```

$|\psi_n|^2$ hat $n$ Bäuche und $n - 1$ Knoten im Inneren. Je enger der Topf, desto höher und weiter auseinander liegen die Energien.

<!-- lp: 13.2.K2 13.2.I2 -->
## Andere Potentialverläufe

In Simulationen kann man die Form des Topfs verändern, auch hier in der Animation „Andere Potentiale“:

| Potential | Besonderheit |
|---|---|
| **endlich hohe Wände** | $\psi$ klingt in der Wand exponentiell ab, Energien etwas tiefer, nur endlich viele gebundene Zustände |
| **Coulomb-Potential** (Atomkern) | unten eng, oben weit: Die Niveaus rücken nach oben hin zusammen, es gibt unendlich viele |
| **Parabel** (Schwingung) | Die Niveaus haben gleiche Abstände |
| **Doppeltopf** (zwei Atome) | Jedes Niveau spaltet sich in zwei auf, eines tiefer, eines höher |
| **dünne Barriere** | $\psi$ ist dahinter noch nicht null: **Tunneleffekt** |

**Tunneleffekt:** Das Elektron kann hinter einer Barriere nachgewiesen werden, für die seine Energie klassisch nicht reicht. Je dünner und niedriger die Barriere, desto wahrscheinlicher. Anwendungen: Rastertunnelmikroskop, Flash-Speicher.

**Atombindung:** Nähern sich zwei Töpfe (Atome), überlagern sich die Wellenfunktionen. Aus zwei gleichen Niveaus entstehen zwei neue, ein tieferes und ein höheres. Im tieferen Zustand ist die Aufenthaltswahrscheinlichkeit zwischen den Kernen groß. Besetzen die Elektronen diesen Zustand, ist die Energie kleiner als bei getrennten Atomen: Das Molekül hält zusammen.

<!-- lp: 13.2.K3 13.2.I3 -->
## Orbitale des Wasserstoffatoms

In drei Dimensionen entstehen stehende Wellen im Raum. Eine Analogie: Auf einer gespannten Membran bilden sich statt Knotenpunkten Knotenlinien. Im Atom sind es **Knotenflächen**. Die Bereiche mit großer Aufenthaltswahrscheinlichkeit nennt man **Orbitale**.

| Quantenzahl | Werte | bestimmt |
|---|---|---|
| Hauptquantenzahl $n$ | $1, 2, 3, …$ | Größe und Energie, Zahl der Knotenflächen $n - 1$ |
| Nebenquantenzahl $l$ | $0, …, n - 1$ | Form: s (kugelförmig), p (hantelförmig), d, … |
| Magnetquantenzahl $m$ | $-l, …, l$ | Ausrichtung im Raum |

Für $n = 2$ gibt es also ein 2s- und drei 2p-Orbitale. Beim Wasserstoff haben sie dieselbe Energie:

$$E_n = -13{,}6\ eV \cdot \frac{1}{n^2}$$

Das Minuszeichen bedeutet: Das Elektron ist gebunden. Bei 0 eV ist es frei. Die **Ionisierungsenergie** aus dem Grundzustand ist 13,6 eV.

<!-- lp: 13.2.K4 13.2.K5 13.2.I4 -->
## Emission und Absorption

Leuchtende Gase senden kein kontinuierliches Spektrum aus, sondern einzelne **Linien**. Jede gehört zu einem Übergang zwischen zwei Niveaus:

$$hf = E_m - E_n \quad (m > n)$$

- **Emission:** Übergang nach unten, ein Photon wird ausgesendet.
- **Absorption:** Übergang nach oben, ein Photon mit genau passender Energie verschwindet. Im weißen Licht fehlt danach diese Linie (Fraunhoferlinien im Sonnenspektrum).

Die Übergänge des Wasserstoffs auf $n = 2$ ergeben 656, 486, 434 und 410 nm. Das stimmt mit den gemessenen Linien überein und bestätigt das Niveauschema. Praktische Formel: $\lambda = \frac{1240\ eV \cdot nm}{\Delta E}$.

**Beliebige Atome:** Man zeichnet ein Niveauschema für die **ganze Hülle**. Jedes Element hat eigene Niveaus und damit einen eigenen „Fingerabdruck“. So bestimmt man die Zusammensetzung von Sternen.

**Fluoreszenz:** Ein Atom kann in mehreren Stufen zurückkehren. Dann hat das ausgesendete Licht größere Wellenlängen als das absorbierte.

**Charakteristische Röntgenlinien:** Schlägt ein schnelles Elektron ein Elektron aus der K-Schale, rückt eines von weiter außen nach. Diese Übergänge haben Energien im keV-Bereich. Die Linien sitzen auf dem Bremsspektrum und verraten das Anodenmaterial.

<!-- lp: 13.2.K6 13.2.I5 -->
## Franck-Hertz-Versuch

Auch Stöße mit Elektronen können Atome anregen. Aufbau: Glühkathode – Beschleunigungsstrecke in Quecksilberdampf – Gitter – kleine Gegenspannung – Auffänger.

1. $U$ steigt: mehr Elektronen erreichen den Auffänger, $I$ steigt. Die Stöße sind elastisch.
2. Bei 4,9 eV: Elektronen regen Atome an und verlieren ihre Energie. Sie schaffen die Gegenspannung nicht mehr, $I$ sinkt.
3. $U$ steigt weiter: Nach dem Stoß werden sie erneut beschleunigt, $I$ steigt wieder.
4. Bei $2 \cdot 4{,}9\ V$: zwei Anregungen nacheinander, nächster Einbruch.

Die angeregten Atome senden Licht mit 253 nm aus. Das passt genau zu 4,9 eV. **Atome nehmen Energie nur in bestimmten Portionen auf**, egal ob durch Photonen oder Stöße.

| | Photon | Elektron |
|---|---|---|
| Energie muss | genau passen | mindestens so groß sein |
| danach | Photon ist verschwunden | Elektron fliegt mit dem Rest weiter |

::: fehler
- Beim Wasserstoff $E_n$ positiv schreiben oder mit $n^2$ multiplizieren statt teilen.
- Orbitale als Bahnen deuten.
- Bei Photonen einen Energieüberschuss „übrig lassen“ (außer bei Ionisation, da nimmt das freie Elektron ihn mit).
- $\Delta E$ in eV in eine Formel mit $h$ in Js einsetzen.
- Beim Franck-Hertz-Versuch die Lage des ersten Maximums statt den Abstand der Maxima verwenden.
- $n$ Knoten statt $n - 1$ im Inneren zeichnen.
:::

::: abitur Darauf kommt es an
Herleitung der Energien im Topf, Niveauschemata zeichnen und auswerten, Wellenlängen berechnen, Franck-Hertz-Versuch chronologisch erklären, Modellgrenzen nennen.
:::
