<!-- lp: 13.2.K1 13.2.I1 -->
## Zwei Wege zur KI

- **Wissensbasiert:** Menschen formulieren Wissen als Fakten und Regeln. Das Programm zieht daraus Schlüsse. Jeder Schluss ist nachvollziehbar.
- **Maschinelles Lernen:** Das Programm findet Zusammenhänge selbst in Daten. Es braucht keine Regeln, aber viele Beispiele, und das Ergebnis ist oft schwer zu erklären.

## Wissensbasierte Systeme

Ein wissensbasiertes System besteht aus einer **Wissensbasis** und einer **Inferenzmaschine**, die daraus neue Aussagen ableitet. Die Beispiele sind in der Sprache **Prolog** geschrieben.

| Begriff | Bedeutung | Beispiel |
|---|---|---|
| **Prädikat** | Eigenschaft oder Beziehung | `elternteil/2` (zwei Argumente) |
| **Fakt** | Aussage, die immer gilt | `elternteil(ida, karl).` |
| **Regel** | Aussage, die unter Bedingungen gilt | Kopf `:-` Bedingungen |

Schreibweise: Kleinbuchstabe am Anfang = fester Name, Großbuchstabe = **Variable**. `:-` heißt „wenn“, das Komma „und“, der Punkt beendet jede Aussage.

```prolog
@familie
```

`X \= Y` bedeutet: X und Y sind verschieden. Beide Variablen müssen schon belegt sein. Deshalb steht `\=` hinter den Bedingungen, die X und Y belegen.

::: merke Rekursive Regeln
`vorfahr` braucht zwei Regeln: den einfachen Fall (Elternteil) und den rekursiven Fall (Elternteil von jemandem, der Vorfahr ist). Der einfache Fall steht zuerst.
:::

<!-- lp: 13.2.K2 -->
### Anfragen

| Anfrage | Bedeutung | Antwort |
|---|---|---|
| `?- elternteil(ida, lena).` | Ist Ida Elternteil von Lena? | true |
| `?- grosselternteil(ida, X).` | Wessen Großelternteil ist Ida? | X = mia, X = noah |
| `?- vorfahr(X, otto).` | Wer ist Vorfahr von Otto? | X = mia, X = ida, X = karl |

Was nicht aus der Wissensbasis folgt, gilt als falsch. Diese Annahme heißt **Closed World Assumption**.

**Landkarte färben:** Vier Länder A, B, C, D. Benachbart sind A und B, A und C, B und C, B und D, C und D. Nachbarn brauchen verschiedene Farben.

```prolog
@karte
```

`?- karte(A, B, C, D).` liefert als erste Lösung A = rot, B = gelb, C = blau, D = rot. Insgesamt gibt es 6 Lösungen.

<!-- lp: 13.2.K3 -->
### Wie die Inferenzmaschine arbeitet

Prolog sucht **von der Anfrage rückwärts** nach passenden Fakten und Regeln, von oben nach unten in der Wissensbasis und von links nach rechts in den Bedingungen.

1. **Unifikation:** Variablen werden so belegt, dass Anfrage und Fakt oder Regelkopf übereinstimmen.
2. Bei einer Regel werden die Bedingungen zu neuen Teilzielen.
3. **Backtracking:** Scheitert ein Teilziel, geht Prolog zur letzten Entscheidung zurück und probiert die nächste Möglichkeit.

Beispiel `?- grosselternteil(ida, noah).`

```text
Regel: X = ida, Z = noah. Teilziele: elternteil(ida, Y), elternteil(Y, noah)
  Y = karl:  elternteil(karl, noah)?  nicht gefunden → zurück
  Y = lena:  elternteil(lena, noah)?  gefunden → true
```

Das ist eine **Tiefensuche** im Baum aller Möglichkeiten.

<!-- lp: 13.2.K8 13.2.I4 -->
## Drei Arten des maschinellen Lernens

| | Überwacht (supervised learning) | Unüberwacht (unsupervised learning) | Bestärkend (reinforcement learning) |
|---|---|---|---|
| Daten | Beispiele **mit** richtiger Antwort (Label) | Beispiele **ohne** Label | keine festen Daten, sondern eine Umgebung |
| Ziel | Vorhersage für neue Fälle | Gruppen und Strukturen finden | Verhalten finden, das am meisten Belohnung bringt |
| Beispiel | Spam erkennen | Kunden in Gruppen teilen | Spiel lernen, Roboter laufen lassen |
| Verfahren | künstliches neuronales Netz | k-Means | Lernen durch Versuch, Belohnung und Strafe |

Beim **bestärkenden Lernen** handelt ein **Agent** in einer Umgebung. Er sieht den aktuellen Zustand, wählt eine Aktion und bekommt eine Belohnung oder Strafe. Mit der Zeit bevorzugt er Aktionen, die auf lange Sicht viel Belohnung bringen. Dafür muss er auch Neues ausprobieren.

<!-- lp: 13.2.K6 13.2.I3 -->
## k-Means

**Clustering** heißt, ähnliche Datenpunkte zu Gruppen (Clustern) zusammenzufassen.

```pseudo
wähle k Startzentren
wiederhole
  ordne jeden Punkt dem nächsten Zentrum zu
  verschiebe jedes Zentrum in den Schwerpunkt seiner Punkte
bis sich kein Zentrum mehr bewegt
```

Schwerpunkt heißt: Mittelwert der x-Werte und Mittelwert der y-Werte.

**Beispiel** mit $k = 2$, Punkte P1 (1|1), P2 (2|1), P3 (1|3), P4 (5|4), P5 (6|5), P6 (7|3), Startzentren Z1 = P1 und Z2 = P2:

| Durchlauf | Cluster 1 | Cluster 2 | neues Z1 | neues Z2 |
|---|---|---|---|---|
| 1 | P1, P3 | P2, P4, P5, P6 | (1\|2) | (5\|3,25) |
| 2 | P1, P2, P3 | P4, P5, P6 | (1,33\|1,67) | (6\|4) |
| 3 | P1, P2, P3 | P4, P5, P6 | unverändert | unverändert |

Trotz ungünstiger Startzentren findet das Verfahren hier die zwei Gruppen.

<!-- lp: 13.2.K7 -->
### Einfluss von k und den Startzentren

- **Zu kleines k:** Verschiedene Gruppen werden zusammengeworfen.
- **Zu großes k:** Zusammengehörige Gruppen werden zerteilt. Bei $k = n$ ist jeder Punkt sein eigenes Cluster, das sagt nichts mehr aus.
- **Startzentren:** Das Verfahren endet immer, aber nicht immer beim besten Ergebnis. Deshalb startet man mehrmals mit verschiedenen Zentren.

**Ellbogenmethode:** Man berechnet für jedes $k$ die Summe der quadrierten Abstände aller Punkte zu ihrem Zentrum. Sie sinkt mit größerem $k$. An der Stelle, ab der sie nur noch wenig sinkt („Ellbogen“), liegt ein sinnvolles $k$.

Für die sechs Punkte oben, jeweils beste Einteilung:

| k | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Summe | 48,17 | 7,33 | 4,33 | 1,5 | 0,5 |

Der Ellbogen liegt bei $k = 2$.

<!-- lp: 13.2.K4 13.2.I2 -->
## Künstliche neuronale Netze

Ein Netz besteht aus **Neuronen** in Schichten: **Eingabeschicht**, eine oder mehrere **verdeckte Schichten**, **Ausgabeschicht**. Die Kanten tragen **Gewichte**.

Ein Neuron arbeitet in zwei Schritten:

1. **Gewichtete Summe** der Eingaben: $s = w_1 x_1 + w_2 x_2 + …$
2. **Aktivierungsfunktion** auf $s$ anwenden.

| Aktivierungsfunktion | Ausgabe |
|---|---|
| **Identität** | $s$ selbst |
| **Heaviside** mit Schwellenwert $\vartheta$ | 1, falls $s \ge \vartheta$, sonst 0 |
| **Sigmoid** | $\frac{1}{1+e^{-s}}$, also ein Wert zwischen 0 und 1 |

### Forward Propagation

Die Werte wandern Schicht für Schicht von der Eingabe zur Ausgabe. Beispiel mit Identität und den Eingaben $x_1 = 2$, $x_2 = 1$:

```bild
titel Netz mit zwei Eingaben, zwei verdeckten Neuronen und einer Ausgabe
kreis x1 0 0 x1=2
kreis x2 0 2.4 x2=1
kreis h1 3 0 h1
kreis h2 3 2.4 h2
kreis.aktiv o 5.4 1.2 o
pfeil x1 h1 0,5
pfeil~-45 x2 h1 1
pfeil~-45 x1 h2 1
pfeil x2 h2 -1
pfeil h1 o 1
pfeil h2 o 2
```

- $h_1 = 0{,}5 \cdot 2 + 1 \cdot 1 = 2$
- $h_2 = 1 \cdot 2 + (-1) \cdot 1 = 1$
- $o = 1 \cdot 2 + 2 \cdot 1 = 4$

### XOR braucht eine verdeckte Schicht

Ein einzelnes Neuron mit Heaviside kann AND und OR, aber nicht XOR: Es trennt die Eingaben nur mit einer Geraden. Mit zwei verdeckten Neuronen geht es: $h_1$ rechnet OR (Gewichte 1 und 1, Schwelle 0,5), $h_2$ rechnet AND (Gewichte 1 und 1, Schwelle 1,5), die Ausgabe hat die Gewichte 1 und −1 und die Schwelle 0,5.

### Kostenfunktion und Fehlerrückführung

Die **Kostenfunktion** misst, wie weit die Ausgabe vom Sollwert entfernt ist, zum Beispiel $K = (o - t)^2$, summiert über alle Ausgaben. Im Beispiel mit Sollwert $t = 3$ ist $K = (4 - 3)^2 = 1$.

**Lernen heißt: Gewichte so ändern, dass die Kosten kleiner werden.** Die **Fehlerrückführung** (Backpropagation) berechnet dafür von der Ausgabe rückwärts, wie stark jedes Gewicht zum Fehler beigetragen hat. Jedes Gewicht wird ein kleines Stück in die Richtung geändert, in der die Kosten sinken.

Mit Heaviside klappt das nicht: Die Funktion springt, und kleine Änderungen der Gewichte ändern die Ausgabe meist gar nicht. Zum Lernen nimmt man deshalb glatte Funktionen wie die Sigmoidfunktion.

::: vertiefung Ein Schritt von Hand
Bei Identität gilt für ein Gewicht $v$ von einem verdeckten Neuron $h$ zur Ausgabe: Ändert man $v$ um eine kleine Zahl $\Delta$, ändert sich $o$ um $\Delta \cdot h$. Die Änderung von $K$ ist etwa $2(o - t) \cdot h \cdot \Delta$. Der Faktor $2(o-t) \cdot h$ heißt Ableitung nach $v$. Neues Gewicht = altes Gewicht − Lernrate · Ableitung.

Für Gewichte zwischen Eingabe $x$ und verdecktem Neuron kommt der Weg über $v$ dazu: $2(o - t) \cdot v \cdot x$.

Mit Lernrate 0,01 im Beispiel: Aus den Ausgangsgewichten 1 und 2 werden 0,96 und 1,98. Aus 0,5; 1; 1; −1 werden 0,46; 0,98; 0,92; −1,04. Neue Ausgabe: 3,408 statt 4. Die Kosten sinken von 1 auf rund 0,17.

Mit Lernrate 0,1 wäre die neue Ausgabe −1,2 und die Kosten 17,64. Der Schritt war viel zu groß.
:::

<!-- lp: 13.2.K5 -->
### Trainingsdaten und Hyperparameter

**Parameter** (Gewichte, Schwellenwerte) lernt das Netz selbst. **Hyperparameter** legt man vorher fest: Zahl der Schichten und Neuronen, Lernrate, Zahl der Durchläufe (Epochen).

| Problem | Ursache | Zeichen |
|---|---|---|
| **Unteranpassung** | Netz zu klein oder zu kurz trainiert | schlecht bei Trainings- **und** Testdaten |
| **Überanpassung** | Netz zu groß für zu wenig Daten | sehr gut bei Trainingsdaten, schlecht bei Testdaten |
| **Verzerrte Daten** | Beispiele sind einseitig ausgewählt | manche Gruppen werden systematisch schlechter erkannt |
| **Falsche Lernrate** | zu groß oder zu klein | Kosten springen oder sinken kaum |

**Probiere es aus:** Stell unter „Animation“, „Netz trainieren“ die Daten XOR, 60 Trainingsdaten und Lernrate 1 ein. Nach etwa 500 Epochen sieht es ungefähr so aus:

| verdeckte Schicht | richtige Trainingsdaten |
|---|---|
| keine | rund 78 % |
| 2 Neuronen | 68 bis 93 %, je nach Startgewichten |
| 8 Neuronen | 100 %, bei Testdaten rund 91 % |

Mehr Neuronen können kompliziertere Grenzen lernen. Sie passen sich aber auch leichter an Zufälligkeiten der Trainingsdaten an.

Deshalb teilt man Daten in **Trainingsdaten** und **Testdaten**, die beim Training nie vorkommen.

<!-- lp: 13.2.K9 -->
## Ein Lernverfahren anwenden

1. **Fragestellung** klären und Verfahren wählen (Label vorhanden?).
2. **Daten vorbereiten:** Fehler und Lücken behandeln, Texte in Zahlen umwandeln, **Skalieren**. Zum Beispiel auf den Bereich 0 bis 1: $x' = \frac{x - min}{max - min}$. Bei Gewichten von 20 kg bis 60 kg wird aus 30 kg der Wert $\frac{30-20}{60-20} = 0{,}25$. Ohne gleiche Größenordnung bestimmt sonst ein Merkmal in Gramm gegenüber einem in Metern fast allein den Abstand.
3. In Trainings- und Testdaten aufteilen.
4. **Trainieren** und Hyperparameter variieren.
5. **Ergebnis bewerten:** Welche Fehler passieren, und wie schlimm sind sie?

Unter „Animation“ kannst du k-Means und ein kleines Netz selbst trainieren und Parameter verändern.

<!-- lp: 13.2.K10 13.2.I5 -->
## Chancen, Risiken und Verantwortung

| Einsatz | Chance | Risiko |
|---|---|---|
| Gesichtserkennung | Handy entsperren, vermisste Personen finden | Überwachung, falsche Treffer, schlechtere Erkennung mancher Gruppen |
| Kundengruppen für Werbung | passendere Angebote | Beeinflussung, Rückschlüsse auf Privates |
| Diagnosehilfe in der Medizin | frühere Erkennung | blindes Vertrauen, unklare Haftung |
| Texte und Bilder erzeugen | Hilfe beim Lernen und Arbeiten | Falschinformation, Täuschung, Urheberrecht |

Fragen für eine Stellungnahme: Wer trägt die **Verantwortung** für Fehler? Ist die Entscheidung **nachvollziehbar**? Sind die Daten **fair** ausgewählt? Wissen die Betroffenen davon, und können sie widersprechen? Entscheidet am Ende ein Mensch?

::: fehler
- In Prolog Variablen kleinschreiben oder den Punkt am Ende vergessen.
- `X \= Y` vor die Bedingungen schreiben, die X und Y erst belegen.
- Bei rekursiven Regeln den einfachen Fall weglassen.
- k-Means: Schwerpunkt aus den alten Zentren statt aus den zugeordneten Punkten berechnen.
- k ist die Zahl der Cluster, nicht der Durchläufe.
- Forward Propagation und Fehlerrückführung verwechseln. Bei der Vorhersage läuft nur die Forward Propagation.
- „Die KI ist objektiv, weil sie rechnet.“ Sie übernimmt Verzerrungen aus den Daten.
:::

::: abitur Darauf kommt es an
Häufig: rekursive Prolog-Regel ergänzen, Forward Propagation mit Kosten rechnen, einen Durchlauf k-Means mit Tabelle, Ellbogen begründen, Überanpassung an einem Diagramm erkennen, begründete Stellungnahme.
:::
