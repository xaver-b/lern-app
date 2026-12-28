<!-- lp: 13.4-2.K1 13.4-2.I1 -->
## Strahlung ionisiert

$\alpha$-, $\beta$- und $\gamma$-Strahlung schlagen Elektronen aus Atomen heraus: Sie **ionisieren**. Darauf beruhen ihr Nachweis und ihre Gefahr.

| | $\alpha$ | $\beta$ | $\gamma$ |
|---|---|---|---|
| besteht aus | Heliumkernen | Elektronen oder Positronen | Photonen |
| Ionisation | sehr stark | mittel | schwach |
| Reichweite in Luft | wenige cm | einige m | sehr groß |
| Abschirmung | Papier | einige mm Aluminium | dickes Blei (nur Schwächung) |

**Geiger-Müller-Zähler:** Ein Metallrohr mit dünnem Fenster ist mit Gas gefüllt, in der Mitte verläuft ein Draht. Zwischen Rohr und Draht liegen einige Hundert Volt. Strahlung ionisiert ein Gasatom → das Elektron wird zum Draht beschleunigt → es ionisiert weitere Atome → eine **Lawine** entsteht → ein Stromstoß fließt → er wird gezählt. Danach ist das Rohr kurz unempfindlich (Totzeit).

Schon ohne Präparat zählt das Gerät die **Nullrate** durch natürliche Strahlung. Zieh sie immer ab.

<!-- lp: 13.4-2.K2 13.4-2.I2 -->
## Zerfallsgesetz

Wann ein einzelner Kern zerfällt, ist **zufällig** und durch nichts zu beeinflussen. Für viele Kerne ist die Zerfallswahrscheinlichkeit pro Zeit aber fest:

::: merke
$$N(t) = N_0 \cdot e^{-\lambda t} \qquad \lambda = \frac{\ln 2}{T} \qquad A(t) = \lambda N(t) = A_0 \cdot e^{-\lambda t}$$
Gleichwertig: $N(t) = N_0 \cdot \left(\frac{1}{2}\right)^{\frac{t}{T}}$ mit der Halbwertszeit $T$.
:::

```graph
x 0 5 1
y 0 1.1 0.25
achse t/T ; N/N₀
f 2^(-x)
strich.4 1 0 1 0.5
strich.4 0 0.5 1 0.5
strich.4 2 0 2 0.25
strich.4 0 0.25 2 0.25
punkt.2 1 0.5
punkt.2 2 0.25
```

**Messwerte streuen.** Das ist kein Messfehler, sondern Folge des Zufalls. Bei $n$ gezählten Impulsen schwankt der Wert typisch um etwa $\sqrt{n}$. Wer länger misst, bekommt ein genaueres Ergebnis. Mit Software legt man eine Exponentialregression durch die Punkte. Beispiel (erfundene Messreihe, Nullrate abgezogen): 1000, 820, 665, 550, 447 Impulse nach 0, 1, 2, 3, 4 min. In GeoGebra liefert „TrendExp“ rund $1000 \cdot e^{-0{,}20t}$, also $\lambda = 0{,}20\ \frac{1}{min}$ und $T = \frac{\ln 2}{\lambda} \approx 3{,}4\ min$. In der Animation siehst du, wie unregelmäßig wenige Kerne zerfallen und wie glatt die Kurve bei vielen wird.

<!-- lp: 13.4-2.K3 13.4-2.I3 -->
## Rechnen mit dem Zerfall

| gesucht | Formel |
|---|---|
| Restaktivität | $A = A_0 \cdot 2^{-\frac{t}{T}}$ |
| Alter | $t = -T \cdot \frac{\ln\frac{A}{A_0}}{\ln 2}$ |
| Zahl der Kerne aus der Aktivität | $N = \frac{A}{\lambda}$, $T$ in Sekunden |
| Masse | $m = N \cdot m_{Atom}$ |

**C14-Methode:** Kosmische Strahlung erzeugt in der Atmosphäre $^{14}C$. Lebewesen nehmen es ständig auf. Nach dem Tod zerfällt es mit $T = 5730\ a$. Aus dem Restanteil folgt das Alter. Grenzen: höchstens etwa 50 000 Jahre, nur organisches Material, der Anteil in der Atmosphäre schwankte im Lauf der Zeit (man eicht mit Baumringen), Verunreinigungen verfälschen.

<!-- lp: 13.4-2.K4 13.4-2.I4 -->
## Dosis und Strahlenschutz

$$D = \frac{E}{m} \text{ in Gray} \qquad H = w \cdot D \text{ in Sievert}$$

Der Faktor $w$ beträgt 20 für $\alpha$ und 1 für $\beta$ und $\gamma$.

| Quelle | Dosis |
|---|---|
| natürliche Belastung in Deutschland | rund 2,1 mSv pro Jahr |
| medizinische Anwendungen im Mittel | rund 1,5 mSv pro Jahr |
| Flug München–New York | rund 0,05 mSv |
| CT des Bauchraums | einige mSv |
| Grenzwert für beruflich Exponierte | 20 mSv pro Jahr |

Natürlich sind Radon in der Luft, Strahlung aus dem Boden, kosmische Strahlung und Stoffe in der Nahrung. Künstlich ist vor allem die Medizin.

::: merke Die fünf A
**A**bstand halten, **A**bschirmung nutzen, **A**ufenthalt kurz halten, **A**ktivität klein halten, **A**ufnahme in den Körper vermeiden.
:::

Regeln begründen: Bei einer kleinen Quelle nimmt die Dosisleistung mit $\frac{1}{r^2}$ ab. Doppelter Abstand bringt also mehr als halbe Zeit. **Wie verallgemeinerbar ist das?** Das Gesetz gilt nur für punktförmige Quellen ohne Absorption. Risiken kleiner Dosen lassen sich nicht direkt messen. Man rechnet vorsichtshalber von großen Dosen linear herunter. Gib solche Annahmen bei einer Bewertung an.

<!-- lp: 13.4-2.K5 13.4-2.I5 -->
## Kernenergietechnik

**Kernspaltung:** Ein langsames Neutron trifft auf $^{235}U$. Der Kern zerfällt in zwei mittelschwere Kerne und zwei bis drei schnelle Neutronen, rund 200 MeV werden frei.

**Kettenreaktion:** Die Neutronen können weitere Kerne spalten. Führt im Mittel genau eines zur nächsten Spaltung, bleibt die Leistung konstant (kritisch). Bei mehr als einem wächst sie, bei weniger erlischt die Reaktion.

```bild
titel Druckwasserreaktor
kasten r 0 0 Reaktorkern | Brennstäbe, Steuerstäbe
kasten d 3.2 0 Dampferzeuger
kasten t 6 0 Turbine
kasten g 6 1.6 Generator
kasten k 3.2 1.6 Kondensator
pfeil~18 r d heißes Wasser
pfeil~18 d r
pfeil d t Dampf
pfeil t g
pfeil t k
pfeil k d Wasser
```

| Bauteil | Aufgabe |
|---|---|
| Brennstäbe | enthalten Uran mit 3 bis 5 % $^{235}U$ |
| Moderator (Wasser) | bremst Neutronen, damit sie häufiger spalten |
| Steuerstäbe | absorbieren Neutronen, regeln die Leistung |
| Kühlmittel (Wasser) | transportiert Energie ab |

**Nach dem Abschalten** geben die Spaltprodukte weiter Wärme ab. In Fukushima fiel 2011 die Kühlung aus, deshalb schmolzen Reaktorkerne, obwohl die Kettenreaktion beendet war.

### Chancen und Risiken

| Chancen | Risiken |
|---|---|
| wenig CO₂ im Betrieb | schwere Unfälle möglich, wenn auch selten |
| unabhängig vom Wetter | hochradioaktiver Abfall, Endlager in Deutschland noch nicht gefunden |
| große Leistung auf kleiner Fläche | hohe Baukosten, lange Bauzeit |
| | spaltbares Material kann missbraucht werden |

**Quellen prüfen:** Betreiber, Umweltverbände, Parteien und Behörden haben unterschiedliche Interessen. Vergleiche Zahlen aus mehreren Quellen, achte auf das Datum und darauf, was weggelassen wird. Ein guter Standpunkt nennt seine Kriterien (Klima, Sicherheit, Kosten, Gerechtigkeit für spätere Generationen) und geht auf das stärkste Gegenargument ein.

::: fehler
- Nullrate nicht abziehen.
- „Nach zwei Halbwertszeiten ist alles zerfallen.“ Es ist noch ein Viertel da.
- $T$ in Jahren einsetzen, wenn die Aktivität in Bq berechnet wird.
- Bestrahlt mit radioaktiv verseucht verwechseln. $\gamma$-bestrahlte Lebensmittel strahlen nicht.
- Moderator und Steuerstab vertauschen: Der Moderator bremst, der Steuerstab absorbiert.
- Aus einem überschrittenen Grenzwert direkt auf eine Erkrankung schließen.
:::

::: abitur Darauf kommt es an
Zerfallsgesetz in Sachzusammenhängen, C14-Alter, Aktivität und Masse umrechnen, Dosis berechnen und einordnen, Reaktor erklären und einen Standpunkt sachlich begründen.
:::
