<!-- lp: 13.4-1.K1 13.4-1.I1 13.4-1.I4 -->
## Massendefekt und Bindungsenergie

Ein Kern ist **leichter** als seine Bausteine zusammen. Die fehlende Masse wurde beim Zusammenbau als Energie frei.

::: definition
**Massendefekt:** $\Delta m = Z \cdot m_p + N \cdot m_n - m_{Kern}$

**Bindungsenergie:** $E_B = \Delta m \cdot c^2$

Umrechnung: $1\ u = 1{,}66 \cdot 10^{-27}\ kg$ entspricht $931{,}5\ MeV$.
:::

Entscheidend für die Stabilität ist die **mittlere Bindungsenergie pro Nukleon** $\frac{E_B}{A}$:

```graph
titel Mittlere Bindungsenergie pro Nukleon
x 0 250 50
y 0 10 2
achse A ; E in MeV
strecke 2 1.11 3 2.8
strecke 3 2.8 4 7.07
strecke 4 7.07 6 5.33
strecke 6 5.33 9 6.46
strecke 9 6.46 12 7.68
strecke 12 7.68 16 7.98
strecke 16 7.98 28 8.45
strecke 28 8.45 40 8.6
strecke 40 8.6 56 8.79
strecke 56 8.79 90 8.71
strecke 90 8.71 140 8.38
strecke 140 8.38 208 7.87
strecke 208 7.87 238 7.57
punkt.2 4 7.07 He-4
punkt.2 56 8.79 Fe-56
punkt.2 235 7.59 U-235
pfeil.3 215 5.5 125 7.2 | Spaltung
pfeil.3 26 1.5 26 6.5 | Fusion
```

- **Fusion** leichter Kerne: Bindungsenergie pro Nukleon steigt, Energie wird frei (Sonne).
- **Spaltung** schwerer Kerne: ebenso (Kernkraftwerk).
- Das Maximum liegt bei Eisen und Nickel.

**Energiebilanz:** $Q = (m_{vorher} - m_{nachher}) \cdot c^2$. Bei $Q > 0$ wird Energie frei. Rechnest du mit Atommassen, prüfe, ob sich die Elektronen wegheben. Beim $\beta^+$-Zerfall bleiben zwei Elektronenmassen übrig ($2 \cdot 0{,}511\ MeV$), die man abziehen muss.

<!-- lp: 13.4-1.K2 13.4-1.I2 -->
## Der Kern als Potentialtopf

Nukleonen sind Quantenobjekte auf engem Raum. Der unendlich hohe Topf mit $L \approx 10^{-14}\ m$ liefert Energien von einigen MeV. Die Größenordnung passt, aber das Modell ist zu einfach. Es wird erweitert:

1. **Endliche Tiefe** (etwa 50 MeV), weil die starke Wechselwirkung nur zwischen direkten Nachbarn wirkt.
2. **Zwei Töpfe:** Protonen stoßen sich elektrisch ab. Ihr Topf ist weniger tief, und außen gibt es einen **Coulombwall**.
3. **Pauli-Prinzip:** Pro Niveau höchstens zwei Protonen und zwei Neutronen. Der Topf wird von unten aufgefüllt.

```graph
titel Potentialtöpfe für Neutronen (links) und Protonen (rechts)
leer
groesse 460 300
x -5 7
y -6 4
strich.4 -4.8 0 6.8 0
strecke.1 -4.8 0 -3 0
strecke.1 -3 0 -3 -5
strecke.1 -3 -5 0 -5
strecke.2 0 -4 3 -4
strecke.4 0 -5 0 2.2
strecke.2 3 -4 3 2.4
f.2 7.2/x ; 3 6.8
strecke.1 -3 -4.4 0 -4.4
strecke.1 -3 -3.4 0 -3.4
strecke.1 -3 -2.2 0 -2.2
strecke.2 0 -3.4 3 -3.4
strecke.2 0 -2.2 3 -2.2
text.1 -1.5 -5.7 Neutronen
text.2 1.5 -5.7 Protonen
text.2 5 2.4 Coulombwall
text.4 -4.2 0.3 E = 0
```

**Grenzen der Analogie:** Im Atom zieht ein festes Zentrum die Elektronen an. Im Kern erzeugen die Nukleonen ihr Potential selbst. Das Modell erklärt vieles, muss aber immer am Experiment geprüft werden.

<!-- lp: 13.4-1.K3 13.4-1.I3 -->
## Zerfälle im Modell

| Zerfall | im Modell | Spektrum |
|---|---|---|
| $\alpha$ | Zwei Protonen und zwei Neutronen bilden ein $\alpha$-Teilchen mit $E > 0$, das den Coulombwall **durchtunnelt** | Linien |
| $\beta^-$ | Zu viele Neutronen: Ein Neutron auf hohem Niveau wird zum Proton auf einem tieferen | kontinuierlich bis zur Maximalenergie |
| $\beta^+$ | Zu viele Protonen: Ein Proton wird zum Neutron | kontinuierlich |
| $\gamma$ | Nukleon springt auf ein tieferes Niveau, der angeregte Kern sendet ein Photon aus | Linien |

**Im Standardmodell:** $\beta^-$: $d \to u + W^-$, dann $W^- \to e^- + \overline{\nu}_e$. $\beta^+$: $u \to d + W^+$, dann $W^+ \to e^+ + \nu_e$.

**Stabilität:** Leichte stabile Kerne haben etwa gleich viele Protonen wie Neutronen. Bei schweren liegen die Protonenniveaus höher, sie brauchen einen Überschuss an Neutronen. Sehr schwere Kerne sind alle instabil, weil sich die Abstoßung der vielen Protonen summiert, die starke Kraft aber nur Nachbarn verbindet.

### Was die Spektren verraten

- **Linien bei $\alpha$ und $\gamma$** bestätigen, dass Kerne diskrete Energieniveaus haben. Fliegt nur **ein** Teilchen vom Kern weg, legen Energie- und Impulssatz die Energie fest. Der Tochterkern bekommt einen kleinen Rückstoß.
- **Das Kontinuum bei $\beta$** zeigt, dass ein drittes Teilchen beteiligt ist. Energie und Impuls verteilen sich auf Elektron, Antineutrino und Tochterkern.

::: fehler
- Beim $\beta$-Zerfall das Neutrino vergessen oder Neutrino und Antineutrino vertauschen.
- Bindungsenergie als Energie verstehen, die „im Kern gespeichert“ ist. Je größer sie ist, desto **stabiler** ist der Kern und desto weniger ist zu holen.
- Zu früh runden: Massendefekte stecken in den hinteren Nachkommastellen.
- Beim Vergleich von Kernen $E_B$ statt $\frac{E_B}{A}$ verwenden.
- $\gamma$-Zerfall mit einer Änderung von $Z$ verbinden.
:::

::: abitur Darauf kommt es an
Q-Werte sicher berechnen, Kurve der Bindungsenergie deuten, Zerfälle mit dem Topfmodell erklären, Spektren interpretieren, Grenzen des Modells benennen.
:::
