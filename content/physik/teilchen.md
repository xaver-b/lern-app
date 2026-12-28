<!-- lp: 12.1.K2 12.1.I8 -->
## Magnetische Flussdichte

**Magnetische Feldlinien** zeigen, wohin sich der Nordpol einer Kompassnadel dreht. Sie sind immer geschlossen:

| Magnet | Feldlinienbild |
|---|---|
| Stabmagnet | außen in Bögen vom Nord- zum Südpol, innen zurück zum Nordpol, an den Polen am dichtesten |
| gerader Leiter | Kreise um den Leiter, nach außen immer weiter auseinander (Daumen der rechten Hand in Stromrichtung, Finger zeigen die Feldrichtung) |
| lange Spule | innen parallel und gleich dicht (homogen), außen wie beim Stabmagneten |
| Hufeisenmagnet | zwischen den Schenkeln fast homogen |

Auf einen stromdurchflossenen Leiter wirkt im Magnetfeld eine Kraft. Messungen zeigen $F \sim I$ und $F \sim l$. Der Quotient beschreibt die Stärke des Felds:

::: definition Magnetische Flussdichte
$$B = \frac{F}{I \cdot l}$$
für einen Leiter **senkrecht** zum Feld. Einheit Tesla. Erdmagnetfeld in Bayern: etwa $50\ \mu T$, Kühlschrankmagnet: einige mT, MRT: 1,5 bis 3 T.
:::

**Langgestreckte Spule:** Im Inneren ist das Feld fast homogen: $B = \mu_0 \mu_r \frac{N}{l} I$ mit $\mu_0 = 4\pi \cdot 10^{-7}\ \frac{Vs}{Am}$.

**Einfluss von Materie:** Die Permeabilitätszahl $\mu_r$ ist für Luft praktisch 1. Bei Eisen (ferromagnetisch) kann sie einige Hundert bis Tausend betragen, weil sich magnetische Bereiche ausrichten. Holz, Kupfer oder Kunststoff ändern fast nichts.

<!-- lp: 12.1.I7 -->
## Teilchen im elektrischen Feld

**Längsfeld** (Beschleuniger): Die elektrische Arbeit wird zu kinetischer Energie.

$$qU = \frac{1}{2}mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2qU}{m}}$$

Praktische Einheit: $1\ eV = 1{,}60 \cdot 10^{-19}\ J$.

**Querfeld** (Ablenkplatten): In der ursprünglichen Richtung bleibt die Geschwindigkeit gleich, quer dazu wird gleichmäßig beschleunigt. Es entsteht eine **Parabel**, wie beim waagrechten Wurf. Je größer die Ablenkspannung und je langsamer das Teilchen, desto stärker die Ablenkung. Nach dem Feld fliegt es geradeaus weiter.

```graph
titel Elektron im Querfeld
leer
groesse 460 240
x 0 10
y -2.6 2.6
strecke.2 1 1.8 6 1.8
strecke.4 1 -1.8 6 -1.8
text.2 3.5 2.1 +
text.4 3.5 -2.3 −
f 0 ; 0 1
f 0.05*(x-1)^2 ; 1 6
f 1.25+0.5*(x-6) ; 6 8.4
strich.4 1 0 9 0
pfeil.3 3 0.2 3 1 | F
```

<!-- lp: 12.1.I9 12.1.K8 -->
## Lorentzkraft und Kreisbahn

::: definition Lorentzkraft
Auf eine Ladung $q$, die sich mit $v$ **senkrecht** zu $\vec{B}$ bewegt, wirkt $F_L = q \cdot v \cdot B$, senkrecht zu $\vec{v}$ und $\vec{B}$. Bei Bewegung parallel zum Feld ist sie 0.
:::

**Richtung:** Drei-Finger-Regel der rechten Hand. Daumen: Bewegungsrichtung positiver Ladungen, Zeigefinger: Feldrichtung, Mittelfinger: Kraft. Bei Elektronen die Richtung umdrehen (oder die linke Hand nehmen).

Weil die Kraft immer senkrecht zur Bewegung steht, bleibt $v$ gleich, nur die Richtung ändert sich: **Kreisbahn**.

$$qvB = \frac{mv^2}{r} \quad\Rightarrow\quad r = \frac{mv}{qB}$$

```graph
titel Positives Teilchen, Feld zeigt in die Zeichenebene hinein
leer
groesse 360 300
x -3 3
y -2.5 2.5
text.4 -2.4 1.9 ×
text.4 -1.2 1.9 ×
text.4 0 1.9 ×
text.4 1.2 1.9 ×
text.4 2.4 1.9 ×
text.4 -2.4 0 ×
text.4 2.4 0 ×
text.4 -2.4 -2 ×
text.4 -1.2 -2 ×
text.4 1.2 -2 ×
text.4 2.4 -2 ×
kreis 0 0 1.6
punkt.2 1.6 0 q
pfeil 1.6 0 1.6 1.1 | v
pfeil.3 1.6 0 0.6 0 | F
```

## Wenn Teilchen sehr schnell werden

Die klassische Formel liefert für Elektronen schon ab etwa 256 kV Geschwindigkeiten über $c$. Das ist unmöglich: Die Newton'sche Mechanik gilt nur für $v \ll c$. In der **Relativitätstheorie** gilt mit $\gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}}$:

::: merke Relativistische Größen
$$p = \gamma m v \qquad E = \gamma m c^2 = mc^2 + E_{kin} \qquad E^2 = (pc)^2 + (mc^2)^2$$
$m$ ist die Ruhemasse. Ruheenergie: Elektron 511 keV, Proton 938 MeV.
:::

| $\frac{v}{c}$ | 0,1 | 0,5 | 0,9 | 0,99 |
|---|---|---|---|---|
| $\gamma$ | 1,005 | 1,15 | 2,29 | 7,09 |

<!-- lp: 12.1.K9 12.1.I10 -->
## Technische Anwendungen

**Geschwindigkeitsfilter:** Elektrisches und magnetisches Feld stehen senkrecht aufeinander und auf der Flugrichtung. Nur für $v = \frac{E}{B}$ heben sich die Kräfte auf.

**Massenspektrometer:** Ionenquelle, Beschleunigung, Geschwindigkeitsfilter, Ablenkung im Magnetfeld, Detektor. Aus dem Radius folgt $\frac{m}{q} = \frac{Br}{v}$. Man trennt Isotope, bestimmt das Alter von Proben und findet Dopingmittel.

**Hall-Sonde:** Ladungsträger werden im Magnetfeld zur Seite gedrängt, bis die elektrische Kraft der getrennten Ladungen die Lorentzkraft ausgleicht. $U_H = vBb$ ist proportional zu $B$. Handys nutzen Hall-Sensoren als Kompass, Fahrräder zur Drehzahlmessung.

**Teilchenbeschleuniger:**

| | Linearbeschleuniger | Zyklotron | Synchrotron |
|---|---|---|---|
| Bahn | gerade | Spirale | Kreis mit festem Radius |
| Beschleunigung | Wechselspannung zwischen Röhren | Wechselspannung im Spalt | Hohlraumresonatoren |
| Magnetfeld | nur zum Bündeln | konstant | wächst mit dem Impuls |

Im Zyklotron ist die Umlaufdauer $T = \frac{2\pi m}{qB}$ unabhängig von $v$, solange $v \ll c$ ist.

### Ergebnisse präsentieren

Dieser Teil des Lehrplans ist zum selbstständigen Arbeiten gedacht. Für einen Vortrag, etwa zum Massenspektrometer:

1. **Schwerpunkt** wählen: Prinzip, eine Rechnung, eine Anwendung. Nicht alles.
2. **Eigene Skizze** statt kopierter Bilder, Größen beschriften.
3. **Quellen** prüfen: Wer steht dahinter, von wann ist sie, was ist belegt? Mindestens zwei unabhängige Quellen.
4. **Belegen:** Zitate mit Anführungszeichen und Quelle, Bilder mit Urheberin oder Urheber und Lizenz, Internetquellen mit Abrufdatum.
5. Folien mit wenig Text, einheitlicher Gestaltung und lesbarer Schrift.

::: fehler
- Lorentzkraft auf ruhende Ladungen ansetzen.
- Bei Elektronen die Kraftrichtung nicht umdrehen.
- Masse in u oder Energie in eV einsetzen, ohne in kg und J umzurechnen.
- Klassisch rechnen, obwohl $v$ über 10 % von $c$ liegt.
- $E_{kin}$ und Gesamtenergie $E$ verwechseln.
- Im Querfeld von einer Kreisbahn sprechen. Es ist eine Parabel.
:::

::: abitur Darauf kommt es an
Kreisbahn herleiten und berechnen, Massenspektrometer erklären, entscheiden, ob relativistisch gerechnet werden muss, Hall-Effekt als Ursache-Wirkungs-Kette formulieren.
:::
