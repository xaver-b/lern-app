<!-- lp: 12.7.K1 12.7.I1 -->
## Was ist gute Software?

| Äußere Merkmale (für Nutzer sichtbar) | Innere Merkmale (für Entwickler wichtig) |
|---|---|
| **Funktionalität:** Kann sie alles, was verlangt ist, und stimmt das Ergebnis? | **Änderbarkeit:** Lassen sich Fehler beheben und Funktionen ergänzen? |
| **Zuverlässigkeit:** Läuft sie stabil, auch bei falschen Eingaben? | **Übertragbarkeit:** Läuft sie auch auf anderen Systemen? |
| **Effizienz:** Braucht sie wenig Zeit und Speicher? | **Lesbarkeit:** Versteht man den Code? |
| **Benutzbarkeit:** Kommt man gut damit zurecht? | **Testbarkeit:** Kann man Teile einzeln prüfen? |

Innere Mängel spürt der Nutzer erst später: Fehler dauern länger, neue Funktionen kommen langsam.

::: merke So beurteilst du ein Produkt
Kriterium nennen, **am konkreten Beispiel** belegen, bewerten. „Die App ist zuverlässig“ allein reicht nicht. Besser: „Bei leerem Eingabefeld erscheint ein Hinweis statt eines Absturzes.“
:::

<!-- lp: 12.7.K2 12.7.I2 -->
## Softwareergonomie

Software ist **gebrauchstauglich**, wenn Nutzer ihre Ziele damit wirksam, zügig und zufrieden erreichen. Prüfkriterien (angelehnt an die Norm ISO 9241-110, Fassung 2006):

| Kriterium | Frage | Beispiel für einen Verstoß |
|---|---|---|
| **Aufgabenangemessenheit** | Hilft sie, ohne unnötige Schritte? | Fünf Klicks, um einen Termin anzulegen |
| **Selbstbeschreibungsfähigkeit** | Ist jederzeit klar, was gerade passiert und was ich tun kann? | Symbol ohne Beschriftung |
| **Erwartungskonformität** | Verhält sie sich, wie ich es gewohnt bin? | Der Papierkorb speichert |
| **Steuerbarkeit** | Kann ich Ablauf und Tempo bestimmen? | Meldung verschwindet nach einer Sekunde |
| **Fehlertoleranz** | Hilft sie bei Fehlern? | Formular ist nach einem Tippfehler leer |
| **Individualisierbarkeit** | Kann ich sie anpassen? | Schriftgröße nicht änderbar |
| **Lernförderlichkeit** | Unterstützt sie beim Lernen der Bedienung? | Keine Hilfe, keine Beispiele |

<!-- lp: 12.7.K3 12.7.I3 -->
## Oberflächen und Bibliotheken

Eine **Programmbibliothek** ist eine Sammlung fertiger Klassen. Sie spart Zeit und ist gut getestet. Wichtig ist die Dokumentation: Man muss die **Schnittstelle** kennen, nicht den Code dahinter.

| Zweck | Klassen in Java |
|---|---|
| Listen | `ArrayList`, `LinkedList` |
| Oberfläche | `JFrame`, `JButton`, `JLabel`, `JTextField` |
| Taktgeber | `javax.swing.Timer` |
| dauerhaft speichern | `java.nio.file.Files` |

**Persistent** gespeicherte Daten sind auch nach dem Beenden des Programms noch da:

```java
heft/bibliothek/Notizen.java#speichern
```

Ein **Taktgeber** ruft in festen Abständen eine Methode auf. Diese Zeile zählt jede Sekunde (1000 Millisekunden) weiter:

```java
heft/mvc/Taktgeber.java#takt
```

**Bausteine eines Fensters in Swing:**

- `JFrame` ist das Fenster. `setLayout(new FlowLayout())` legt fest, wie die Teile angeordnet werden, hier einfach nebeneinander.
- `add(…)` fügt Beschriftung, Textfeld oder Knopf ein.
- `addActionListener(…)` meldet an, was bei einem Klick geschehen soll. Das ist schon das Observer-Muster aus dem nächsten Abschnitt: Der Knopf wird beobachtet.
- `setSize(…)` gibt die Größe an. `pack()` würde sie stattdessen passend zum Inhalt wählen.
- `setVisible(true)` zeigt das Fenster an. Vorher ist nichts zu sehen.

So planst du eine Oberfläche: Skizze zeichnen, wichtigste Aufgabe nach vorne stellen, Beschriftungen in der Sprache der Nutzer, Rückmeldung nach jeder Eingabe, dann mit einer Person testen, die das Programm nicht kennt.

<!-- lp: 12.7.K5 12.7.I4 -->
## Observer

**Problem:** Ein Objekt ändert sich, und mehrere andere sollen das sofort erfahren. Es soll sie aber nicht genau kennen müssen.

**Lösung:** Interessierte melden sich als **Beobachter** an. Das beobachtete Objekt führt eine Liste und benachrichtigt bei jeder Änderung alle.

```bild
titel Klassendiagramm Observer
kasten s 0 0 Zaehler | --- | stand | --- | anmelden(b) | abmelden(b) | erhoehen()
kasten b 3.8 0 «interface» Beobachter | --- | aktualisieren(neuerStand)
kasten f 2.8 2.2 Fenster
kasten t 4.8 2.2 Statistik
pfeil s b beobachter *
vererbung f b
vererbung t b
```

```java
heft/mvc/Beobachter.java#beobachter
heft/mvc/Zaehler.java#model
```

Eine weitere Anzeige kommt dazu, ohne dass `Zaehler` geändert wird.

## Model-View-Controller

| Teil | Zuständig für |
|---|---|
| **Model** | Daten und Regeln, kennt weder View noch Controller genauer |
| **View** | Anzeige, enthält keine Rechenregeln |
| **Controller** | nimmt Eingaben entgegen und ruft Methoden des Models auf |

```java
heft/mvc/Fenster.java#view
heft/mvc/Steuerung.java#controller
```

Ablauf bei einem Klick:

```sequenz
nutzer, s: Steuerung, z: Zaehler, f: Fenster
1 -> 2 Klick
2 -> 3 erhoehen()
3 -> 4 aktualisieren(1)
4 --> 3
3 --> 2
```

**Vorteile:** Oberfläche und Regeln lassen sich getrennt entwickeln, testen und austauschen. Ein Model kann mehrere Views haben, zum Beispiel für PC und Handy. **Nachteil:** mehr Klassen, bei sehr kleinen Programmen unnötig.

::: vertiefung Swing läuft nicht im Browser
Fenster aus Java Swing brauchen einen Computer mit JDK. Kopiere dafür jede der vier Klassen mit ihren `import`-Zeilen in eine eigene Datei, zum Beispiel in BlueJ. Die Logik (Model und Beobachter) kannst du hier unter „Programmieren“ üben.
:::

<!-- lp: 12.7.K4 12.7.I6 12.7.I7 -->
## Vorgehensmodelle

### Wasserfallmodell

```bild
titel Phasen des Wasserfallmodells
kasten a 0 0 Analyse
kasten b 1 0.8 Entwurf
kasten c 2.2 1.6 Implementierung
kasten d 3.4 2.4 Test
kasten e 4.8 3.2 Bewertung und Abnahme
kasten f 6.2 4 Betrieb und Wartung
pfeil a b
pfeil b c
pfeil c d
pfeil d e
pfeil e f
```

Jede Phase endet mit einem Dokument und wird abgeschlossen, bevor die nächste beginnt. In der **Analyse** entsteht zum Beispiel das Pflichtenheft: Was soll das Produkt können?

### Agile Entwicklung

Agil heißt: **iterativ** (in wiederholten Durchläufen verbessern) und **inkrementell** (Stück für Stück erweitern). Nach jedem kurzen Abschnitt gibt es ein lauffähiges Zwischenprodukt.

Das **agile Manifest** von 2001 setzt Schwerpunkte:

- Menschen und Zusammenarbeit vor Prozessen und Werkzeugen
- laufende Software vor umfassender Dokumentation
- Zusammenarbeit mit dem Kunden vor Vertragsverhandlung
- Reagieren auf Änderung vor dem Befolgen eines Plans

Die rechte Seite ist nicht wertlos, die linke wird nur höher geschätzt.

| Methode | Bedeutung |
|---|---|
| **User Story** | Anforderung aus Nutzersicht: „Als Trainerin möchte ich Spieler abhaken, damit ich die Anwesenheit kenne.“ |
| **Task** | kleine Teilaufgabe einer User Story |
| **Project Board** | Tafel mit Spalten „offen“, „in Arbeit“, „fertig“ |
| **Sprint** | fester Zeitabschnitt, meist 1 bis 4 Wochen |
| **Retrospektive** | Rückblick des Teams: Was lief gut, was ändern wir? |

**Scrum** ist ein verbreiteter Ablauf für agiles Arbeiten:

1. Alle Wünsche stehen als User Stories nach Wichtigkeit geordnet im **Product Backlog**.
2. Zu Beginn eines **Sprints** wählt das Team aus, was es schafft.
3. Am Ende zeigt es dem Kunden im **Review** das lauffähige Zwischenprodukt.
4. In der **Retrospektive** bespricht es, wie die Zusammenarbeit besser wird. Dann beginnt der nächste Sprint.

### Vergleich

| | Wasserfall | agil |
|---|---|---|
| Anforderungen | stehen am Anfang fest | dürfen sich ändern |
| Kunde | vor allem Anfang und Ende | ständig beteiligt |
| Fehler in der Planung | fallen spät auf und sind teuer | fallen nach wenigen Wochen auf |
| Planbarkeit von Kosten und Termin | gut, solange die Vorgaben stabil bleiben | schwieriger |
| passt zu | klaren, stabilen Vorgaben, hoher Dokumentationspflicht | neuen Produkten, unsicheren Wünschen |

Beide sichern Qualität, aber anders: das Wasserfallmodell durch gründliche Dokumente und eine eigene Testphase, agile Modelle durch ständiges Testen und frühe Rückmeldung.

<!-- lp: 12.7.I8 -->
## Testen

- **Manuelles Überprüfen:** Programm ausführen und Ergebnisse ansehen, oder Code gemeinsam lesen.
- **Automatisierte Tests:** Kleine Programme rufen Methoden auf und vergleichen mit dem erwarteten Ergebnis. Sie laufen nach jeder Änderung in Sekunden.
- **Integrationstest:** Prüft, ob Teile **zusammen** funktionieren, die einzeln schon getestet sind.
- **Debuggen:** Fehlerursache suchen, mit Haltepunkten und schrittweiser Ausführung.

Automatisierte Tests zu der Methode `preisBerechnen` aus dem nächsten Abschnitt. Jede Zeile enthält Beschreibung, erwarteten Wert und Aufruf:

```java
heft/refaktor/Test.java#test
```

Beispiel für einen Integrationstest: Zähler und Anzeige funktionieren einzeln. Jetzt wird geprüft, ob die Anzeige nach `erhoehen()` wirklich den neuen Stand zeigt.

Gute Testfälle decken **Normalfall**, **Grenzfall** und **Fehlerfall** ab. Beispiel für eine Altersgrenze bei 14: Teste 8, **13**, **14**, 40 und −1.

::: merke
Tests zeigen, dass Fehler da sind. Sie beweisen nie, dass keine mehr da sind.
:::

<!-- lp: 12.7.I9 -->
## Refaktorieren

**Refaktorierung** verbessert die innere Struktur, ohne das Verhalten nach außen zu ändern. Ziele: lesbar, verständlich, ohne Wiederholungen (Redundanz), leicht erweiterbar.

Vorher:

```java
heft/refaktor/Vorher.java#vorher
```

Nachher:

```java
heft/refaktor/Nachher.java#nachher
```

Was wurde besser? Sprechende Namen, Konstanten statt „magischer“ Zahlen, die doppelte Rundung steht nur noch an einer Stelle, dazu ein Dokumentationskommentar. Automatisierte Tests sichern ab, dass sich das Verhalten nicht geändert hat.

<!-- lp: 12.7.I10 -->
## Dokumentation

- **Projektdokumentation:** beim Wasserfallmodell ein Dokument pro Phase, bei agilem Vorgehen vor allem User Stories, Project Board und kurze Protokolle.
- **Quellcode:** Dokumentationskommentare `/** … */` beschreiben Zweck, Parameter und Rückgabe jeder öffentlichen Methode. Normale Kommentare erklären das **Warum**, nicht das Offensichtliche.

<!-- lp: 12.7.K6 12.7.I5 -->
## Ein Projekt im Team

1. **Ziel festlegen:** Was gehört dazu, was ausdrücklich nicht?
2. **Schnittstellen vereinbaren:** Klassen, Methodenköpfe und Datenformate. Dann können alle gleichzeitig arbeiten.
3. **Arbeit aufteilen:** Aufgaben mit Namen und Termin.
4. **Meilensteine setzen:** überprüfbare Zwischenziele, zum Beispiel „Inventar lässt sich speichern und laden“.
5. **Reflektieren:** Was nehmen wir ins nächste Projekt mit?

### Versionsverwaltung

Ein System wie Git speichert jeden Stand des Projekts.

| Begriff | Bedeutung |
|---|---|
| Repository | Projektordner mit der ganzen Geschichte |
| Commit | gespeicherter Stand mit kurzer Beschreibung |
| Branch | Nebenlinie, um etwas auszuprobieren |
| Merge | Zusammenführen von zwei Linien |
| Konflikt | zwei Personen haben dieselbe Stelle geändert, ein Mensch muss entscheiden |

### Qualität sichern

- **Produktorientiert:** das Ergebnis prüfen, zum Beispiel mit Tests und Code-Durchsicht.
- **Prozessorientiert:** den Weg verbessern, zum Beispiel mit Programmierregeln, festen Abläufen und Retrospektiven.

### Urheberrecht und Datenschutz

- Code, Bilder und Musik anderer darf man nur mit passender **Lizenz** nutzen. Auch freie Software hat Bedingungen, oft muss man die Urheber nennen.
- **Personenbezogene Daten** nur mit Rechtsgrundlage (zum Beispiel Einwilligung) und festem Zweck speichern, so wenig wie möglich und nur so lange wie nötig. Zum Testen erfundene Daten verwenden.

::: fehler
- MVC: Rechenregeln in die View schreiben.
- Observer: Der Beobachter fragt ständig nach. Genau das soll das Muster vermeiden.
- „Agil heißt ohne Planung und ohne Dokumentation.“ Das stimmt nicht, geplant wird nur in kürzeren Abschnitten.
- Beim Refaktorieren gleichzeitig neue Funktionen einbauen.
- Nur den Normalfall testen.
:::

::: abitur Darauf kommt es an
Dieser Lernbereich kommt im schriftlichen Abitur eingestreut in anderen Aufgaben vor: Klassen nach MVC zuordnen, ein Vorgehensmodell für eine **gegebene** Situation begründen, Testfälle angeben oder Code verbessern.
:::
