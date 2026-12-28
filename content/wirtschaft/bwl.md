<!-- lp: 12.1.K1 12.1.I1 12.1.I2 12.1.I3 -->
## Was will ein Unternehmen?

| Bereich | Beispiele |
|---|---|
| ökonomisch | Gewinn, Umsatz, Marktanteil, Zahlungsfähigkeit |
| ökologisch | weniger Emissionen und Abfall, sparsamer Umgang mit Rohstoffen |
| sozial | sichere Arbeitsplätze, faire Löhne, Gesundheitsschutz |
| ethisch | keine Kinderarbeit in der Lieferkette, ehrliche Werbung |

Hinter den Zielen stehen **Interessengruppen (Stakeholder)**: Eigentümer wollen Rendite, Beschäftigte sichere Arbeit, Kunden gute Produkte, Lieferanten verlässliche Abnahme, Banken ihr Geld zurück, der Staat Steuern und die Einhaltung der Gesetze, die Öffentlichkeit eine saubere Umwelt.

::: definition Zielbeziehungen
- **Harmonie:** Ein Ziel fördert das andere. Energie sparen senkt Kosten und Emissionen.
- **Konflikt:** Ein Ziel behindert das andere. Höhere Löhne senken zunächst den Gewinn.
- **Neutralität:** Die Ziele beeinflussen sich nicht.
:::

**Kurz- und langfristig denken:** Wer Wartung, Ausbildung und Umweltschutz streicht, steigert den Gewinn dieses Jahres und gefährdet den der nächsten. Aus einem kurzfristigen Konflikt kann langfristig Harmonie werden.

<!-- lp: 12.1.K2 12.1.I4 -->
## Beschaffung und Absatz

**Beschaffung:** Was, wie viel, bei wem, zu welchen Bedingungen? Beispiele: nachhaltig gewonnene Rohstoffe, regionale Lieferanten, mehrere Lieferanten gegen Ausfallrisiken.

**Absatz:** Welches Produkt zu welchem Preis, auf welchem Weg, mit welcher Werbung? Beispiele: neue Kundengruppe erschließen, Onlinehandel, Reparaturservice.

::: beispiel Nachhaltige Baumwolle
Ein Modehersteller steigt auf Biobaumwolle um. Kundeninteresse: gutes Gewissen, Qualität, aber auch bezahlbarer Preis. Ökologisch: weniger Pestizide. Sozial: Gesundheit der Arbeitskräfte. Risiko: höhere Kosten, knappes Angebot. Chance: zahlungsbereite Zielgruppe. Unglaubwürdig wird es, wenn nur ein kleiner Teil umgestellt, aber groß geworben wird (**Greenwashing**).
:::

<!-- lp: 12.1.K3 12.1.I5 -->
## Break-even-Analyse

::: merke Lineares Modell
$$E(x) = p \cdot x \qquad K(x) = K_f + k_v \cdot x \qquad G(x) = E(x) - K(x)$$
**Gewinnschwelle:** $x_{BE} = \frac{K_f}{p - k_v}$. Die Differenz $p - k_v$ heißt **Deckungsbeitrag**.
:::

```graph
x 0 110 20
y 0 550 100
achse Menge x ; €
f 5x ; 0 100 | Erlös
f.2 150+2x ; 0 100 | Kosten
punkt.3 50 250 Gewinnschwelle
strich.4 100 0 100 500
flaeche 5x ; 150+2x ; 50 100
flaeche.2 150+2x ; 5x ; 0 50
```

Links der Gewinnschwelle entsteht Verlust, rechts Gewinn. Der **maximale Gewinn** liegt an der **Kapazitätsgrenze**.

| Änderung | Diagramm | Gewinnschwelle |
|---|---|---|
| Fixkosten steigen | Kostengerade parallel nach oben | größer |
| variable Stückkosten steigen | Kostengerade steiler | größer |
| Preis steigt | Erlösgerade steiler | kleiner |

**Grenzen:** In Wirklichkeit hängt die Absatzmenge vom Preis ab, Mengenrabatte senken Stückkosten, und bei der Kapazitätsgrenze springen Fixkosten (neue Halle).

<!-- lp: 12.1.K4 12.1.I6 -->
## Investitionen vergleichen

**Gewinnvergleich:** Wähle die Alternative mit dem höheren durchschnittlichen Jahresgewinn. Zu den Kosten gehört die **Abschreibung** (Wertverlust pro Jahr): $\frac{\text{Anschaffung} - \text{Restwert}}{\text{Nutzungsdauer}}$.

**Amortisation:** Wie schnell ist das Geld zurück?

$$\frac{\text{Anschaffung} - \text{Restwert}}{\text{Gewinn} + \text{Abschreibung}}$$

Je kürzer, desto geringer das Risiko. Was danach passiert, sieht das Verfahren aber nicht.

::: merke Weitere Faktoren
Qualität, Umwelt, Arbeitsbedingungen, Liefertreue, Fördermittel, erwartete Entwicklung des Markts, Unsicherheit der Schätzungen. **Statische** Verfahren rechnen mit Durchschnittswerten und beachten nicht, wann das Geld fließt.
:::

<!-- lp: 12.1.I7 -->
## Finanzierung

| | Eigenfinanzierung | Fremdfinanzierung |
|---|---|---|
| Quelle | Einlagen, neue Gesellschafter, Aktien, einbehaltene Gewinne | Kredit, Anleihe, Lieferantenkredit |
| Rückzahlung | keine | Zins und Tilgung zu festen Terminen |
| Mitsprache | ja, für neue Eigentümer | grundsätzlich keine |
| Risiko | Geldgeber haften mit ihrer Einlage, je nach Rechtsform auch privat | Zahlungsunfähigkeit bei schlechtem Geschäft |

<!-- lp: 12.1.K5 12.1.I8 -->
## Erfolg messen

$$\text{Eigenkapitalrentabilität} = \frac{\text{Gewinn}}{\text{Eigenkapital}} \cdot 100\ \%$$
$$\text{Umsatzrentabilität} = \frac{\text{Gewinn}}{\text{Umsatz}} \cdot 100\ \%$$

- Die **Eigenkapitalrentabilität** zeigt, wie gut sich das Geld der Eigentümer verzinst. Vergleiche mit anderen Geldanlagen.
- Die **Umsatzrentabilität** zeigt, wie viel Cent Gewinn von jedem Euro Umsatz bleiben. Vergleiche nur innerhalb der Branche: Supermärkte haben wenig, Softwarefirmen viel.

::: vertiefung Hebelwirkung
Liegt die Rendite einer Investition über dem Kreditzins, steigt mit mehr Fremdkapital die Eigenkapitalrentabilität. Liegt sie darunter, sinkt sie. In der Animation kannst du beides ausprobieren.
:::

::: fehler
- Fixkosten durch den Preis statt durch den Deckungsbeitrag teilen.
- „Fixe Kosten ändern sich nie.“ Sie hängen nur nicht von der Menge ab.
- Umsatz und Gewinn verwechseln.
- Bei der Amortisation die Abschreibung nicht zum Gewinn addieren.
- Hohe Eigenkapitalrentabilität ohne Blick auf die Schulden loben.
- Stakeholder nur aufzählen, statt ihre Interessen gegeneinander abzuwägen.
:::

::: abitur Darauf kommt es an
Break-even berechnen und zeichnen, Änderungen erklären, zwei Investitionen vergleichen, Kennzahlen deuten, Entscheidungen aus Sicht mehrerer Stakeholder beurteilen. Immer Bezug zum Material nehmen.
:::
