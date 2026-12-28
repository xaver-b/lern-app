<!-- lp: 12.3.K1 12.3.I1 12.3.I2 -->
## Wie eine Welle entsteht

Biegt man einen Schwingkreis auf, bis nur ein gerader Stab übrig bleibt, erhält man den **Hertz'schen Dipol**. In ihm schwingen Elektronen hin und her. **Beschleunigte Ladungen strahlen elektromagnetische Wellen ab.**

Weit weg vom Dipol (**Fernbereich**) gilt:

- $\vec{E}$, $\vec{B}$ und die Ausbreitungsrichtung stehen paarweise senkrecht.
- $\vec{E}$ und $\vec{B}$ schwingen in Phase.
- Senkrecht zum Stab ist die Abstrahlung am stärksten, in Richtung des Stabs null.
- Im Vakuum breitet sich die Welle mit $c = 3{,}00 \cdot 10^8\ \frac{m}{s}$ aus, sie braucht kein Medium.

$$c = \lambda \cdot f$$

```graph
titel E-Feld (grün) und B-Feld (orange) einer Welle, schräg gezeichnet
leer
groesse 460 230
x -0.5 13
y -2 2
strich.4 0 0 12.8 0
f 1.4*sin(x) ; 0 12.56 | E
f.2 0.45*sin(x) ; 0 12.56 | B
pfeil.4 11 -1.4 12.8 -1.4 | c
```

### Was Wellen können

| Phänomen | Beispiel mit Mikrowellen |
|---|---|
| Reflexion | Metallplatte wirft die Welle zurück, Einfallswinkel gleich Ausfallswinkel |
| Brechung | Prisma aus Paraffin lenkt sie ab, weil sie im Stoff langsamer ist |
| Beugung | Hinter einem Hindernis ist noch Empfang |
| Polarisation | Empfänger um 90° gedreht zeigt nichts an |

::: merke Polarisation
Nur **Transversalwellen** lassen sich polarisieren. Dipol- und Mikrowellenstrahlung ist schon beim Aussenden linear polarisiert, Licht einer Lampe nicht. Ein Polarisationsfilter lässt nur eine Schwingungsebene durch, zwei gekreuzte Filter lassen nichts durch. Schallwellen sind Längswellen und nicht polarisierbar.
:::

<!-- lp: 12.3.K2 12.3.I3 12.3.I4 -->
## Interferenz

Treffen sich zwei Wellen, addieren sich ihre Feldstärken (**Superposition**). Was herauskommt, hängt vom **Gangunterschied** $\Delta s$ ab:

::: merke Interferenzbedingungen (gleichphasige Quellen)
- **Konstruktiv** (Maximum): $\Delta s = k\lambda$, $k = 0, 1, 2, …$
- **Destruktiv** (Minimum): $\Delta s = (2k - 1)\frac{\lambda}{2}$, $k = 1, 2, …$

Voraussetzung ist **Kohärenz**: eine feste Phasenbeziehung.
:::

### Doppelspalt

Licht aus einer Quelle fällt auf zwei schmale Spalte. Jeder wirkt wie eine neue Quelle. Auf dem Schirm entstehen helle und dunkle Streifen. Das zeigt: **Licht ist eine Welle**, der sichtbare Teil des elektromagnetischen Spektrums.

```graph
titel Gangunterschied am Doppelspalt
leer
groesse 460 260
x -0.5 10.5
y -2.6 3
strecke.4 0 -2.5 0 -1
strecke.4 0 -0.6 0 0.6
strecke.4 0 1 0 2.5
strecke.4 10 -2.5 10 2.8
strecke 0 0.8 10 2
strecke.2 0 -0.8 10 2
strich.4 0 0 10 0
strecke.3 0 0.8 0.38 -0.72
punkt.3 10 2 P
text.4 5 -0.4 a
text.3 1 -1.2 Δs
text.4 -0.3 0 b
```

$b$: Abstand der Spaltmitten, $a$: Abstand zum Schirm, $d$: Abstand des Punkts P von der Schirmmitte, $\alpha$: Winkel zwischen der Mittelachse und der Richtung zu P. Ist $a$ viel größer als $b$, gilt:

$$\sin\alpha = \frac{\Delta s}{b} \qquad \tan\alpha = \frac{d}{a}$$

Für kleine Winkel ist $\sin\alpha \approx \tan\alpha$ und damit $d_k = \frac{k\lambda a}{b}$.

**Mit Mikrowellen** ($\lambda \approx 3\ cm$) geht derselbe Versuch im Großen: Zwei Spalte im Abstand von einigen Zentimetern in einer Metallwand oder zwei gleichphasige Dipole wirken als Quellen. Fährt man mit dem Empfänger quer dazu, wechseln Maxima ($\Delta s = k\lambda$) und Minima ($\Delta s = (2k-1)\frac{\lambda}{2}$). Bei großen Winkeln misst man beide Wege direkt, statt zu nähern.

### Stehende Welle

Trifft eine Welle senkrecht auf eine Metallwand, überlagern sich hin- und rücklaufende Welle. Es entstehen feste **Knoten** (immer Auslöschung) und **Bäuche**. Benachbarte Knoten haben den Abstand $\frac{\lambda}{2}$. So misst man die Wellenlänge von Mikrowellen mit dem Lineal.

<!-- lp: 12.3.K3 12.3.I5 -->
## Gitter und Schülerexperiment

Ein **Gitter** hat viele Spalte mit gleichem Abstand $b$ (Gitterkonstante). Die Maxima liegen wie beim Doppelspalt bei $b\sin\alpha_k = k\lambda$, sind aber scharf und hell, weil viele Wellen zusammenwirken und sich schon knapp daneben auslöschen.

**Weißes Licht** ist polychromatisch. In der nullten Ordnung bleibt es weiß, in den höheren Ordnungen erscheint ein Spektrum: violett innen, rot außen.

**LED-Wellenlängen messen:** LED mit Spaltblende, Gitter im Abstand $a$, Maßstab. Abstand der beiden Maxima erster Ordnung messen, halbieren, $\tan\alpha = \frac{d}{a}$, $\lambda = b\sin\alpha$. Bei größeren Winkeln die Kleinwinkelnäherung **nicht** verwenden.

**Messunsicherheit:** Setze den ungünstigsten Wert ein und vergleiche. Kleiner wird sie durch größere Abstände, feinere Gitter und wiederholtes Messen. LEDs senden einen schmalen Bereich aus, keine einzelne Wellenlänge. Lies deshalb die Mitte des hellsten Bereichs ab.

<!-- lp: 12.3.K4 12.3.I6 -->
## Röntgenstrahlung

**Einsatz in der Medizin:** Röntgenstrahlung hat Wellenlängen von etwa 10 pm bis 10 nm. Je kürzer die Wellenlänge, desto durchdringender ist sie. Knochen schwächen sie stärker als weiches Gewebe, deshalb sieht man sie im Bild hell.

**Röntgenröhre:** Eine Glühkathode gibt im Vakuum Elektronen ab. Eine Spannung von einigen 10 kV beschleunigt sie zur Metallanode. Dort werden sie im Feld der Atomkerne abgebremst und senden **Bremsstrahlung** aus. Der größte Teil der Energie wird zu Wärme, deshalb wird die Anode gekühlt.

Das Bremsspektrum ist kontinuierlich, weil die Elektronen unterschiedlich stark gebremst werden. Es hat aber eine scharfe **untere Grenzwellenlänge**. Das versteht man nur mit **Photonen**, Energieportionen $E = hf$: Mehr als die ganze kinetische Energie $eU$ kann ein Elektron nicht an ein einziges Photon abgeben.

$$eU = h f_{max} = \frac{hc}{\lambda_{min}}$$

**In der Medizin:** Röntgenstrahlung durchdringt weiches Gewebe und wird von Knochen stärker absorbiert. Sie ist ionisierend und kann das Erbgut schädigen. Deshalb gilt: nur wenn der Nutzen das Risiko überwiegt, mit kleiner Dosis, Alternativen (Ultraschall, MRT) prüfen.

<!-- lp: 12.3.K5 12.3.I7 -->
## Das elektromagnetische Spektrum

| Bereich | Wellenlänge | Beispiel |
|---|---|---|
| Radiowellen | über 1 m | Rundfunk |
| Mikrowellen | 1 mm bis 1 m | WLAN, Mobilfunk, Radar |
| Infrarot | 750 nm bis 1 mm | Wärmestrahlung, Fernbedienung |
| sichtbares Licht | 400 nm bis 750 nm | Auge |
| Ultraviolett | 10 nm bis 400 nm | Sonnenbrand |
| Röntgenstrahlung | etwa 10 pm bis 10 nm | Medizin |
| Gammastrahlung | meist unter 10 pm | Atomkerne |

Die Grenzen sind fließend. Das Besondere: **Ein einziges Konzept** erklärt Radio, Regenbogen und Röntgenbild. Reflexion, Brechung, Beugung, Interferenz und Polarisation findet man in allen Bereichen. Man braucht nur Strukturen in der Größe der Wellenlänge.

<!-- lp: 12.3.K6 -->
## Risiken und Argumente bewerten

**Quelle prüfen:** Wer schreibt? Wer hat etwas davon, wenn ich es glaube? Gibt es überprüfbare Belege? Wird eine einzelne Studie genannt oder der Stand vieler Studien? Werden Fachwörter richtig verwendet?

**Argument prüfen:** Stimmen die Fakten? Folgt der Schluss wirklich daraus? „Nicht ausgeschlossen“ ist nicht dasselbe wie „wahrscheinlich“. Zusammenhang ist nicht dasselbe wie Ursache. Medien zeigen oft Extreme, weil sie mehr Aufmerksamkeit bringen.

**Nutzwertanalyse:**

1. Möglichkeiten sammeln.
2. Kriterien festlegen und gewichten (Summe 100 %).
3. Jede Möglichkeit pro Kriterium mit Punkten bewerten.
4. Punkte mal Gewicht addieren.
5. Prüfen, ob das Ergebnis bei anderen Gewichten kippt.

Die Rechnung macht Werturteile sichtbar, nimmt sie dir aber nicht ab.

::: fehler
- Beim Gitter $b$ in Strichen pro Millimeter einsetzen statt als Abstand.
- $\sin\alpha \approx \tan\alpha$ auch bei großen Winkeln verwenden.
- Bei stehenden Wellen den Knotenabstand für $\lambda$ halten.
- „Fünf Minima sind fünf Abstände.“ Es sind vier.
- Strahlung mit Radioaktivität gleichsetzen.
- Licht und Schall in einen Topf werfen. Schall braucht ein Medium und ist (in Luft) longitudinal.
:::

::: abitur Darauf kommt es an
Interferenzbedingung mit Skizze herleiten, Wellenlängen aus Messwerten bestimmen, Unsicherheiten abschätzen, Bremsspektrum erklären, Aussagen aus Medien fachlich beurteilen.
:::
