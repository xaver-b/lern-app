<!-- lp: 13.3.I1 13.3.K1 -->
## Formale Sprachen

- **Alphabet** (Zeichenvorrat): endliche Menge von Zeichen, zum Beispiel $\{0, 1\}$
- **Wort** (Zeichenkette): endliche Folge von Zeichen des Alphabets. Das **leere Wort** $\varepsilon$ hat die Länge 0.
- **Formale Sprache:** Menge von Wörtern über einem Alphabet
- **Syntax:** Regeln, wie Wörter aufgebaut sind
- **Semantik:** Bedeutung der Wörter

::: beispiel Syntax und Semantik beim Datum
`31.02.2027` ist nach der Regel „zwei Ziffern, Punkt, zwei Ziffern, Punkt, vier Ziffern“ syntaktisch richtig. Semantisch ist es Unsinn, weil es diesen Tag nicht gibt.
:::

Formale Sprachen im Alltag: Autokennzeichen, E-Mail-Adressen, Gleitkommazahlen, Bankverbindungen, Programmiersprachen.

**Vereinfachtes Autokennzeichen in Worten:** ein bis drei Großbuchstaben, Bindestrich, ein oder zwei Großbuchstaben, Leerzeichen, eine Zahl mit ein bis vier Ziffern ohne führende Null.

<!-- lp: 13.3.I2 13.3.K2 -->
## Grammatik

::: definition Grammatik
Eine Grammatik besteht aus

- **Terminalen:** Zeichen, die im fertigen Wort stehen,
- **Nichtterminalen:** Platzhaltern, die noch ersetzt werden,
- **Produktionsregeln:** Sie geben an, wodurch ein Nichtterminal ersetzt werden darf,
- einem **Startsymbol**, mit dem jede Ableitung beginnt.
:::

Beispiel: Grammatik für einfache Terme mit den Nichtterminalen T (Start), Z und den Terminalen `1 2 3 + ( )`

```text
T → Z | T + T | ( T )
Z → 1 | 2 | 3
```

<!-- lp: 13.3.I4 -->
### Ableitung und Ableitungsbaum

Eine **Ableitung** ist eine Folge von Regelanwendungen vom Startsymbol bis zum Wort:

T → T + T → Z + T → 1 + T → 1 + ( T ) → 1 + ( Z ) → 1 + ( 2 )

Der **Ableitungsbaum** zeigt dieselbe Ableitung ohne Reihenfolge. Von links nach rechts gelesen ergeben die Blätter das Wort.

```baum
T(T(Z(1)),+,T(„(“,T(Z(2)),„)“))
```

<!-- lp: 13.3.I3 -->
## EBNF und Syntaxdiagramm

In der **Erweiterten Backus-Naur-Form** schreibt man Regeln kürzer:

| Zeichen | Bedeutung |
|---|---|
| `=` | wird ersetzt durch |
| `'a'` | Terminal, steht in Anführungszeichen |
| `\|` | oder |
| `[ … ]` | keinmal oder einmal |
| `{ … }` | beliebig oft, auch keinmal |
| `( … )` | Zusammenfassen |

Gleitkommazahlen wie `-3,14`:

```ebnf
Zahl   = ['-'] Ziffer {Ziffer} ',' Ziffer {Ziffer}
Ziffer = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
```

Ein **Syntaxdiagramm** zeigt dieselbe Regel als Gleisplan. Jeder Weg vom Anfang zum Ende ergibt ein erlaubtes Wort. Ovale stehen für Terminale, Rechtecke für Nichtterminale.

```syntax
Zahl = ['-'] Ziffer {Ziffer} ',' Ziffer {Ziffer}
```

::: merke „Mindestens einmal“
In EBNF schreibt man `Ziffer {Ziffer}`. Die geschweifte Klammer allein erlaubt auch gar keine Ziffer.
:::

<!-- lp: 13.3.I5 13.3.K3 -->
## Endliche Automaten

Ein **endlicher Automat** liest ein Wort Zeichen für Zeichen und wechselt dabei den Zustand.

::: definition Bestandteile
Zustandsmenge, Eingabealphabet, Zustandsübergänge, ein **Startzustand** und eine Menge von **Endzuständen** (Doppelkreis). Ein Wort wird **akzeptiert**, wenn der Automat nach dem letzten Zeichen in einem Endzustand ist.
:::

Beispiel: alle Wörter über $\{a, b\}$, die auf `ab` enden.

```bild
titel Automat für Wörter, die auf ab enden
text s -1 0 Start
kreis q0 0 0 q0
kreis q1 1.7 0 q1
doppelkreis q2 3.4 0 q2
pfeil s q0
pfeil q0 q0 b
pfeil~30 q0 q1 a
pfeil q1 q1 a
pfeil~30 q1 q2 b
pfeil~30 q2 q1 a
pfeil~110 q2 q0 b
```

Zustände sind das **Gedächtnis** des Automaten. Überlege beim Entwerfen, was man sich merken muss: q0 = nichts Passendes, q1 = zuletzt a, q2 = zuletzt ab.

Fehlt bei einem deterministischen Automaten für ein Zeichen ein Pfeil, wird das Wort abgelehnt. Vollständig wird der Automat mit einem **Fehlerzustand** (Fangzustand): Dorthin führen alle fehlenden Übergänge, und er wird nie mehr verlassen.

::: definition Reguläre Sprache
Eine Sprache heißt **regulär**, wenn es einen endlichen Automaten gibt, der genau ihre Wörter akzeptiert.
:::

<!-- lp: 13.3.K4 -->
### Umsetzung in Java

Ein Attribut speichert den Zustand, eine Methode schaltet weiter. Zustand 3 ist der Fangzustand für fremde Zeichen.

```java
heft/automat/EndetAufAb.java#automat
```

<!-- lp: 13.3.K5 13.3.I6 -->
## Deterministisch oder nicht?

- **Deterministisch (DEA):** Zu jedem Zustand und Zeichen gibt es genau einen Folgezustand (oder den Fangzustand).
- **Nichtdeterministisch (NEA):** Es darf mehrere oder auch keinen Folgezustand geben. Fehlt ein Pfeil, endet nur dieser Weg. Andere Wege können noch zum Ziel führen. Ein Wort wird akzeptiert, wenn **mindestens ein** Weg in einen Endzustand führt.

NEA für Wörter über $\{0, 1\}$, deren **vorletztes** Zeichen 1 ist:

```bild
titel NEA, vorletztes Zeichen ist 1
text s -1 0 Start
kreis q0 0 0 q0
kreis q1 1.7 0 q1
doppelkreis q2 3.4 0 q2
pfeil s q0
pfeil q0 q0 0, 1
pfeil q0 q1 1
pfeil q1 q2 0, 1
```

In q0 kann er bei einer 1 bleiben oder nach q1 gehen. Er „rät“, ob das schon das vorletzte Zeichen ist. Zum Nachspielen merkt man sich alle Zustände, in denen er gerade sein könnte.

NEAs sind oft kleiner und leichter zu entwerfen. Mehr können sie nicht: Zu jedem NEA gibt es einen DEA für dieselbe Sprache. Dessen Zustände sind Mengen von NEA-Zuständen, deshalb kann er viel größer sein.

<!-- lp: 13.3.K6 -->
## Grenzen: nicht reguläre Sprachen

Die Sprache der Wörter $a^n b^n$ (erst $n$ a, dann genauso viele b) ist **nicht regulär**. Ebenso wenig beliebig tief geschachtelte Klammern.

::: beispiel Begründung
Angenommen, ein Automat mit $k$ Zuständen akzeptiert genau die Wörter $a^n b^n$. Nach dem Lesen von $0, 1, 2, …, k$ Zeichen a war er $k + 1$-mal in einem Zustand. Also war er für zwei verschiedene Anzahlen $i \neq j$ im selben Zustand. Ab da verhält er sich gleich. Akzeptiert er $a^i b^i$, dann auch $a^j b^i$. Das gehört aber nicht zur Sprache. Widerspruch.
:::

Bei **geschachtelten Klammern** ist es genauso: Nach $i$ und nach $j$ öffnenden Klammern ($i \neq j$) wäre der Automat irgendwann im selben Zustand. Akzeptiert er dann $i$ öffnende und $i$ schließende Klammern, akzeptiert er auch $j$ öffnende und $i$ schließende. Das ist kein richtiger Klammerausdruck.

Ein endlicher Automat hat eben nur endlich viele Zustände und kann nicht beliebig weit zählen. Programmiersprachen enthalten geschachtelte Klammern und Blöcke. Ein Übersetzer braucht deshalb ein stärkeres Modell mit zusätzlichem Speicher, zum Beispiel einem Stapel.

<!-- lp: 13.3.I7 13.3.K7 13.3.K8 -->
## Turingmaschine

Eine **Turingmaschine** hat zusätzlich ein unbegrenztes **Band** mit Feldern und einen Kopf, der liest, schreibt und sich bewegt.

::: definition Bestandteile
Zustandsmenge, Eingabealphabet, **Bandalphabet** (Eingabealphabet, leeres Feld □ und weitere Hilfszeichen), Startzustand, Endzustände und Zustandsübergänge der Form: *im Zustand z, gelesen x → schreibe y, bewege L, R oder N (nicht), neuer Zustand z′*.
:::

- Am Anfang steht das Wort auf dem Band, der Kopf auf dem ersten Zeichen.
- **Akzeptiert** wird, wenn ein Endzustand erreicht wird. Gibt es keine passende Regel, hält die Maschine und lehnt ab. Sie kann auch endlos laufen. Dann ist das Wort ebenfalls nicht akzeptiert.
- **Konfiguration:** Zustand, Bandinhalt und Kopfposition zusammen. Man schreibt den Zustand oft links vom gelesenen Feld: `Xa q1 bb`.
- Eine Sprache heißt **Turing-erkennbar**, wenn es eine Turingmaschine gibt, die genau ihre Wörter akzeptiert.

### Beispiel $a^n b^n$ mit $n \ge 1$

Idee: Streiche immer ein a (wird X) und ein b (wird Y), bis nichts übrig ist.

```tm
start q0
ende qe
q0 a -> q1 X R
q1 a -> q1 a R
q1 Y -> q1 Y R
q1 b -> q2 Y L
q2 a -> q2 a L
q2 Y -> q2 Y L
q2 X -> q0 X R
q0 Y -> q3 Y R
q3 Y -> q3 Y R
q3 □ -> qe □ N
```

Konfigurationen für `aabb`:

```text
q0 aabb      X q1 abb     Xa q1 bb     X q2 aYb     q2 XaYb
X q0 aYb     XX q1 Yb     XXY q1 b     XX q2 YY     X q2 XYY
XX q0 YY     XXY q3 Y     XXYY q3 □    XXYY qe □
```

::: merke So entwirfst du eine Turingmaschine
Beschreibe zuerst die Idee in Worten. Gib jedem Zustand eine Aufgabe („nach rechts zum ersten b laufen“). Erst dann schreibst du Regeln.
:::

| Modell | Gedächtnis | erkennt zum Beispiel |
|---|---|---|
| endlicher Automat | nur die Zustände | Wörter, die auf ab enden |
| Turingmaschine | unbegrenztes Band | $a^n b^n$, Palindrome |

::: fehler
- Beim DEA vergessen, dass auch das leere Wort geprüft werden muss. Es wird genau dann akzeptiert, wenn der Startzustand ein Endzustand ist.
- `{Ziffer}` schreiben, obwohl mindestens eine Ziffer nötig ist.
- Im Automaten Übergänge zurück vergessen: Nach `aba` geht es bei „endet auf ab“ in q1 weiter, nicht in q0.
- Nichtdeterministisch mit „zufällig“ übersetzen. Es zählt, ob es einen passenden Weg **gibt**.
- Bei der Turingmaschine die Regel für das leere Feld vergessen.
:::

::: abitur Darauf kommt es an
Üblich: Sprache in Worten beschreiben, Grammatik in EBNF angeben, Automaten zeichnen oder ergänzen, in Java umsetzen, begründen, dass eine Sprache nicht regulär ist, Turingmaschine erläutern und Konfigurationen angeben.
:::
