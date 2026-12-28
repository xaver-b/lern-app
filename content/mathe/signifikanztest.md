<!-- lp: 12.3.K1 -->
## Von der Stichprobe auf das Ganze schließen

- **Wahrscheinlichkeitsrechnung:** $p$ ist bekannt. Man berechnet, wie wahrscheinlich bestimmte Ergebnisse sind.
- **Beurteilende Statistik:** $p$ ist unbekannt. Man beobachtet ein Ergebnis und beurteilt damit eine Vermutung über $p$.

::: beispiel Der Grundgedanke
Jemand behauptet, am Geschmack zu erkennen, ob Cola aus der Dose oder der Flasche kommt. Du glaubst, dass nur geraten wird ($p = 0{,}5$). In 20 Versuchen gibt es 17 Treffer. Beim reinen Raten hätte ein Ergebnis von mindestens 17 nur eine Wahrscheinlichkeit von rund 0,13 %. Das spricht deutlich gegen „nur geraten“.
:::

::: definition Signifikanztest
Man geht von einer **Nullhypothese** $H_0$ aus, legt ein **Signifikanzniveau** $\alpha$ (oft 5 %) fest und bestimmt einen **Ablehnungsbereich** $\overline{A}$. Liegt das Ergebnis der Stichprobe in $\overline{A}$, wird $H_0$ abgelehnt.
:::

**Welche Nullhypothese?** Belegen kann ein Test nur durch Ablehnen. Deshalb:

- Was man nachweisen will, kommt in die **Gegenhypothese**, $H_0$ ist das Gegenteil.
- Oder man wählt $H_0$ so, dass der schlimmere Irrtum der Fehler erster Art ist, denn nur dessen Wahrscheinlichkeit wird durch $\alpha$ begrenzt.

| Nullhypothese | Test | gegen $H_0$ sprechen | Ablehnungsbereich |
|---|---|---|---|
| $p \le p_0$ | rechtsseitig | viele Treffer | $\{k; …; n\}$ |
| $p \ge p_0$ | linksseitig | wenige Treffer | $\{0; …; k\}$ |

<!-- lp: 12.3.K2 -->
## Zwei mögliche Fehler

| | $H_0$ ist wahr | $H_0$ ist falsch |
|---|---|---|
| **$H_0$ abgelehnt** | Fehler erster Art | richtig |
| **$H_0$ nicht abgelehnt** | richtig | Fehler zweiter Art |

- **Fehler erster Art:** Wahrscheinlichkeit, unter $p = p_0$ im Ablehnungsbereich zu landen. Bei $H_0: p \le p_0$ ist das der ungünstigste Fall: Für kleinere $p$ ist die Wahrscheinlichkeit noch geringer.
- **Fehler zweiter Art:** Dafür braucht man einen konkreten anderen Wert $p_1$. Man berechnet unter $p = p_1$ die Wahrscheinlichkeit, **nicht** im Ablehnungsbereich zu landen.

```graph
titel Zwei Verteilungen mit n = 20, p = 0,5 und p = 0,8
x -0.5 20.8 2
y 0 0.24 0.05
achse k ; P
f sqrt(1/(2pi*5))*e^(-(x-10)^2/10) ; 0 20 
f.2 sqrt(1/(2pi*3.2))*e^(-(x-16)^2/6.4) ; 0 20
flaeche sqrt(1/(2pi*5))*e^(-(x-10)^2/10) ; 14.5 20
flaeche.2 sqrt(1/(2pi*3.2))*e^(-(x-16)^2/6.4) ; 8 14.5
strich.4 14.5 0 14.5 0.235
text 7.4 0.17 p₀ = 0,5
text.2 18.7 0.21 p₁ = 0,8
text.4 17.3 0.232 ablehnen →
```

Schematisch als Glockenkurven: rechts der gestrichelten Linie die Fläche für den Fehler erster Art, links davon die für den Fehler zweiter Art.

Verschiebt man die Grenze nach rechts, wird der Fehler erster Art seltener und der zweiter Art häufiger. Nur mit einem größeren $n$ werden beide kleiner.

<!-- lp: 12.3.K3 -->
## Ablehnungsbereich bestimmen

**Rechtsseitig**, $H_0: p \le p_0$: Gesucht ist das **kleinste** $k$ mit
$$P_{p_0}(X \ge k) \le \alpha \quad\Leftrightarrow\quad P_{p_0}(X \le k - 1) \ge 1 - \alpha$$

**Linksseitig**, $H_0: p \ge p_0$: Gesucht ist das **größte** $k$ mit $P_{p_0}(X \le k) \le \alpha$.

::: beispiel Rechtsseitig
$H_0: p \le 0{,}5$, $n = 20$, $\alpha = 5\ \%$. $P(X \le 13) \approx 0{,}942$ reicht nicht, $P(X \le 14) \approx 0{,}979 \ge 0{,}95$. Also $k - 1 = 14$ und $\overline{A} = \{15; …; 20\}$. Der tatsächliche Fehler erster Art ist $1 - 0{,}979 \approx 2{,}1\ \%$, kleiner als $\alpha$, weil es nur ganze Zahlen gibt.
:::

::: beispiel Linksseitig
$H_0: p \ge 0{,}4$, $n = 50$, $\alpha = 5\ \%$. $P(X \le 13) \approx 0{,}028$, $P(X \le 14) \approx 0{,}054$. Also $\overline{A} = \{0; …; 13\}$.
:::

<!-- lp: 12.3.K4 -->
## Ergebnisse richtig deuten

**Signifikant** heißt: Wäre $H_0$ wahr, käme ein Ergebnis im Ablehnungsbereich höchstens mit Wahrscheinlichkeit $\alpha$ vor. Das ist **nicht** dasselbe wie „wichtig“ oder „bewiesen“.

| Fehldeutung | Richtig |
|---|---|
| „$H_0$ ist mit 95 % Wahrscheinlichkeit falsch.“ | $H_0$ ist wahr oder falsch. Der Test gibt dafür keine Wahrscheinlichkeit an. |
| „Nicht abgelehnt, also ist $H_0$ wahr.“ | Die Daten reichen nur nicht zum Ablehnen. |
| „Der Effekt ist signifikant, also groß.“ | Bei sehr großem $n$ werden auch winzige Unterschiede signifikant. |
| „In 5 % der Fälle ist die Entscheidung falsch.“ | Das gilt höchstens für die Fälle, in denen $H_0$ wahr ist. |

**Umfragen vor Wahlen:** Eine Partei hatte 5 %. In einer Umfrage mit 1000 Personen nennen sie 58. Für $H_0: p \le 0{,}05$ und $\alpha = 5\ \%$ ist $\overline{A} = \{63; …; 1000\}$. 5,8 % in der Umfrage sind also noch kein signifikanter Beleg dafür, dass die Partei zugelegt hat.

Wer viele Tests macht und nur den einen auffälligen zeigt, führt andere in die Irre: Bei 20 Tests mit wahren Nullhypothesen und $\alpha = 5\ \%$ ist im Mittel bis zu ein Ergebnis zufällig signifikant.

::: fehler
- $k$ und $k - 1$ verwechseln: Bei $P(X \le k-1) \ge 0{,}95$ ist die gefundene Zahl $k - 1$, nicht $k$.
- Den Ablehnungsbereich erst nach der Stichprobe festlegen.
- Fehler zweiter Art als $1 - \alpha$ berechnen. Er gehört zu einem anderen $p$.
- Die Vermutung, die man belegen will, als $H_0$ nehmen.
- „$H_0$ wird angenommen“ mit „$H_0$ ist bewiesen“ gleichsetzen.
:::

::: abitur Darauf kommt es an
Hypothese aus der Sicht der Beteiligten wählen und begründen, Ablehnungsbereich angeben, beide Fehler im Sachzusammenhang beschreiben, falsche Aussagen richtigstellen.
:::
