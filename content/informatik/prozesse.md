<!-- lp: 12.5.K1 12.5.I1 12.5.I2 -->
## Wozu ein Betriebssystem?

Ein **Betriebssystem** vermittelt zwischen Hardware und Anwendungsprogrammen. Programme müssen dadurch nicht wissen, welche Festplatte oder welcher Drucker eingebaut ist, und kommen sich nicht in die Quere.

| Aufgabe | Was passiert da? |
|---|---|
| **Prozessverwaltung** | Prozesse starten, beenden und Rechenzeit verteilen |
| **Speicherverwaltung** | jedem Prozess eigenen Arbeitsspeicher geben und ihn schützen |
| **Geräte- und Dateiverwaltung** | Zugriff auf Festplatte, Drucker, Tastatur; Ordner und Dateien |
| **Benutzerverwaltung** | Konten, Anmeldung und Rechte |

### Schalenmodell

```bild
titel Schalenmodell eines Betriebssystems
kasten a 0 0 Anwendungen: Browser, Editor, Spiele
kasten b 0 1 Dienste und Bedienoberfläche
kasten.aktiv c 0 2.2 Betriebssystemkern (Kernel)
kasten d 0 3.2 Hardware: Prozessor, Speicher, Geräte
text t1 3.6 0.5 Benutzermodus
text t2 3.6 2.2 Kernelmodus
pfeil a b
pfeil b c Systemaufruf
pfeil c d
```

Das Bild ist vereinfacht, echte Systeme halten sich nicht überall streng daran. Die Idee: Jede Schale nutzt nur die **Schnittstelle** der nächstinneren. Man kann eine Schale deshalb austauschen, ohne die anderen zu ändern.

- **Kernel:** innerster Teil des Betriebssystems. Er läuft im **Kernelmodus** und darf alle Befehle des Prozessors ausführen.
- **Benutzermodus:** Hier laufen Anwendungen. Direkte Zugriffe auf Hardware oder fremden Speicher sind gesperrt.
- **Systemaufruf:** Eine Anwendung bittet den Kernel um etwas, das sie selbst nicht darf, zum Beispiel eine Datei zu öffnen. Der Prozessor wechselt dafür kurz in den Kernelmodus.
- **Dienst:** Programm, das im Hintergrund läuft und Aufgaben für andere erledigt, zum Beispiel der Druckdienst.

<!-- lp: 12.5.K2 -->
### Verschiedene Einsatzzwecke

| Einsatz | Besonders wichtig |
|---|---|
| Privater PC, ein Benutzer | schnelle Reaktion, einfache Bedienung, viele Geräte |
| Server, viele Benutzer | strenge Trennung der Benutzer, gerechte Verteilung, langer Betrieb ohne Ausfall |
| Smartphone | Strom sparen, Apps voneinander abschotten |
| Eingebettetes System, z. B. Airbag | garantierte Antwortzeit (**Echtzeit**), kleiner Speicherbedarf |

<!-- lp: 12.5.K3 12.5.I3 -->
## Schutz und Rechte

1. **Authentifizierung:** Wer bist du? Passwort, Fingerabdruck, Gesicht, Karte.
2. **Zugriffskontrolle:** Darfst du das? Das System vergleicht bei jedem Zugriff mit den gespeicherten **Zugriffsrechten**.

In vielen Systemen gibt es für jede Datei Rechte zum **Lesen (r)**, **Schreiben (w)** und **Ausführen (x)**, getrennt für Besitzer, Gruppe und alle anderen. `rw-r-----` heißt: Der Besitzer darf lesen und schreiben, die Gruppe nur lesen, alle anderen nichts. Die Rechte legt der Besitzer der Datei oder ein Administrator fest, zum Beispiel über „Eigenschaften“ im Dateimanager oder mit einem Befehl wie `chmod`.

::: merke Prinzip der geringsten Rechte
Jeder Benutzer und jedes Programm bekommt nur die Rechte, die wirklich nötig sind. Deshalb arbeitet man im Alltag nicht mit einem Administratorkonto: Ein Schadprogramm hätte sonst dieselben Rechte.
:::

Weitere Schutzmechanismen sind Speicherschutz zwischen Prozessen, automatische Updates, Sandbox für Apps, Verschlüsselung der Festplatte und eine eingebaute Firewall.

**Risiken:** Ein Fehler im Kernel ist besonders gefährlich, weil dort alles erlaubt ist. Bekommt ein System keine Updates mehr, bleiben bekannte Lücken offen. Viel genutzte Systeme sind außerdem ein lohnendes Ziel.

<!-- lp: 12.5.I4 -->
## Prozesse

Ein **Prozess** ist ein Programm in Ausführung, mit eigenem Speicher, Registerinhalten und Zustand. Ein **Thread** (leichtgewichtiger Prozess) ist ein Ablauf innerhalb eines Prozesses. Threads desselben Prozesses teilen sich den Speicher.

```bild
titel Zustände eines Prozesses
kreis b 0 0 bereit
kreis.aktiv a 3 0 aktiv
kreis w 1.5 1.8 blockiert
kreis e 5.2 0 beendet
pfeil~-30 b a wird ausgewählt
pfeil~-30 a b wird verdrängt
pfeil a w muss warten
pfeil w b Ereignis tritt ein
pfeil a e fertig
```

- **bereit:** könnte rechnen, bekommt aber gerade keinen Prozessor.
- **aktiv:** rechnet.
- **blockiert:** wartet auf etwas, zum Beispiel auf Daten von der Festplatte.
- **beendet:** fertig.

Von blockiert geht es nie direkt nach aktiv, sondern immer über bereit.

**Aktives Warten:** Der Prozess fragt ständig nach („Bist du fertig?“) und verbraucht dabei Rechenzeit. **Passives Warten:** Der Prozess wird blockiert und erst geweckt, wenn das Ereignis eintritt.

<!-- lp: 12.5.K4 -->
## Scheduling

Der **Scheduler** entscheidet, welcher bereite Prozess als Nächster rechnen darf.

| Strategie | Regel | Vorteil | Nachteil |
|---|---|---|---|
| **First Come First Served** | Reihenfolge der Ankunft, jeder rechnet bis zum Ende | einfach, niemand wird vergessen | kurze Prozesse warten hinter langen |
| **Shortest-Job-First** | kürzester bereiter Prozess zuerst, rechnet bis zum Ende | geringste mittlere Wartezeit, wenn alle gleichzeitig bereit sind | lange Prozesse können verhungern, Dauer muss bekannt sein |
| **Round-Robin** | reihum, jeder höchstens eine **Zeitscheibe** | schnelle Reaktion, gerecht | viele Prozesswechsel kosten Zeit |
| **Prioritätsscheduling** | höchste Priorität zuerst | Wichtiges geht vor | niedrige Priorität kann verhungern |

**Mit oder ohne Verdrängung?** Bei Verfahren **ohne Verdrängung** behält ein Prozess den Prozessor, bis er fertig ist oder blockiert. So arbeiten FCFS und hier auch SJF. Bei Verfahren **mit Verdrängung** darf der Scheduler ihn vorher unterbrechen, bei Round-Robin nach jeder Zeitscheibe. Prioritätsscheduling gibt es in beiden Fassungen.

- **Verweilzeit** = Ende − Ankunft
- **Wartezeit** = Verweilzeit − Rechenzeit

### Beispiel

| Prozess | Ankunft | Rechenzeit |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |
| P4 | 3 | 2 |

Belegung des Prozessors, jede Spalte ist eine Zeiteinheit:

```text
Zeit         0 1 2 3 4 5 6 7 8 9 10
FCFS         1 1 1 1 1 2 2 2 3 4 4
SJF          1 1 1 1 1 3 4 4 2 2 2
Round-Robin  1 1 2 2 3 1 1 4 4 2 1     (Zeitscheibe 2)
```

| Mittelwert | FCFS | SJF | Round-Robin |
|---|---|---|---|
| Verweilzeit | 6,75 | 6 | 7,25 |
| Wartezeit | 4 | 3,25 | 4,5 |

**Mit Prioritäten:** Die Prozesse bekommen die Prioritäten P1: 1, P2: 3, P3: 4, P4: 2. Eine größere Zahl geht hier vor. Das ist nicht überall so, die Angabe muss es sagen.

```text
Zeit               0 1 2 3 4 5 6 7 8 9 10
ohne Verdrängung   1 1 1 1 1 3 2 2 2 4 4
mit Verdrängung    1 2 3 2 2 4 4 1 1 1 1
```

Mit Verdrängung kommt P3 sofort dran, sobald er bereit ist. P1 muss dafür lange warten.

Bei Round-Robin gilt hier: Kommt ein Prozess genau dann an, wenn ein anderer verdrängt wird, stellt sich der neue zuerst an. Im Abitur steht so eine Regel in der Angabe. Fehlt sie, schreib deine Annahme dazu.

Round-Robin schneidet im Mittel schlechter ab. Dafür bekommt P3 schon nach 2 Zeiteinheiten seinen Prozessor. Bei FCFS wartet er 6. Für einen PC mit vielen offenen Programmen ist das wichtiger.

<!-- lp: 12.5.K5 12.5.I5 -->
## Warum Synchronisation?

Zwei Threads zahlen gleichzeitig 10 € auf ein Konto mit 100 € ein:

| Thread A | Thread B | Kontostand |
|---|---|---|
| liest 100 | | 100 |
| | liest 100 | 100 |
| schreibt 110 | | 110 |
| | schreibt 110 | **110** statt 120 |

Eine Einzahlung ist verloren. Das Ergebnis hängt vom Zufall der Umschaltung ab.

::: definition Grundbegriffe
- **Nebenläufigkeit:** Mehrere Abläufe überschneiden sich zeitlich, ohne feste Reihenfolge.
- **Kritischer Abschnitt:** Programmteil, der auf gemeinsame Daten zugreift und nicht von mehreren gleichzeitig ausgeführt werden darf.
- **Wechselseitiger Ausschluss:** Höchstens ein Prozess ist im kritischen Abschnitt.
- **Synchronisation:** Abstimmung der zeitlichen Reihenfolge nebenläufiger Abläufe.
:::

**Aus dem Alltag, eine einspurige Brücke:** Autos von beiden Seiten sind die nebenläufigen Prozesse, die Fahrbahn ist das gemeinsame Betriebsmittel, das Überfahren der kritische Abschnitt. Ohne Absprache treffen sich zwei Autos in der Mitte. Autos in **derselben** Richtung stören sich nicht. Nötig ist also kein Ausschluss für jedes einzelne Auto, sondern nur zwischen den Richtungen. Eine Ampel löst das, muss aber regelmäßig wechseln, damit keine Seite für immer wartet.

Prüfe jede Situation mit denselben Fragen: Wer handelt nebenläufig? Was wird gemeinsam benutzt? Welcher Teil ist kritisch? Was geht ohne Synchronisation schief?

<!-- lp: 12.5.K8 12.5.I7 -->
## Semaphor

Ein **Semaphor** ist ein Zähler mit einer Warteschlange und zwei unteilbaren Operationen.

```pseudo
Methode P (betreten)
  wenn zähler > 0 dann
    zähler = zähler - 1
  sonst
    Prozess blockieren und in die Warteschlange stellen
  endeWenn

Methode V (verlassen)
  wenn Warteschlange nicht leer dann
    vordersten Prozess wecken
  sonst
    zähler = zähler + 1
  endeWenn
```

Der Startwert gibt an, wie viele Prozesse gleichzeitig hinein dürfen. Mit Startwert 1 bekommt man wechselseitigen Ausschluss. Manche Darstellungen zählen bis ins Negative weiter: $-2$ heißt dann, dass zwei Prozesse warten.

::: beispiel Parkhaus
Ein Parkhaus mit 50 Plätzen: Semaphor mit Startwert 50. Jedes Auto ruft an der Einfahrt P und an der Ausfahrt V auf.
:::

## Monitor

Ein **Monitor** kapselt gemeinsame Daten zusammen mit den Methoden, die darauf zugreifen. Es ist automatisch immer nur ein Thread im Monitor aktiv. In Java gibt es das mit `synchronized`: Jedes Objekt hat eine **Sperre**. Wer eine Methode mit `synchronized` betritt, bekommt die Sperre des Objekts und gibt sie beim Verlassen zurück. Mit `synchronized (objekt) { … }` lässt sich auch nur ein Block schützen. `wait()` und `notifyAll()` darf nur aufrufen, wer die Sperre gerade hat.

- `wait()`: Der Thread gibt den Monitor frei und wartet passiv.
- `notifyAll()`: weckt alle Threads, die am selben Objekt warten.

| Semaphor | Monitor |
|---|---|
| P und V stehen im Code jedes Prozesses | Schutz steckt in der Klasse selbst |
| ein vergessenes V blockiert alles | Freigabe passiert automatisch |
| kann mehrere hineinlassen | immer nur einer |

<!-- lp: 12.5.K9 12.5.I8 -->
## Drei Standardprobleme

### Erzeuger und Verbraucher

Der Erzeuger legt Waren in einen Puffer mit begrenztem Platz, der Verbraucher holt sie. Bei vollem Puffer muss der Erzeuger warten, bei leerem der Verbraucher.

```java
heft/puffer/Puffer.java#monitor
heft/puffer/Erzeuger.java#thread
```

Zur Vereinfachung wird hier die zuletzt abgelegte Ware zuerst geholt.

`new Erzeuger(puffer).start()` startet den Thread. Wer versehentlich `run()` aufruft, bekommt einen ganz normalen Methodenaufruf ohne Nebenläufigkeit.

::: merke while statt if
Nach dem Aufwachen muss die Bedingung noch einmal geprüft werden. Ein anderer Thread könnte schneller gewesen sein. Deshalb steht um `wait()` immer eine Schleife.
:::

Mit Semaphoren braucht man drei: `frei` (Startwert: Zahl der Plätze), `belegt` (Startwert 0) und `mutex` (Startwert 1) für den Zugriff auf den Puffer.

```pseudo
Erzeuger            Verbraucher
  P(frei)             P(belegt)
  P(mutex)            P(mutex)
  Ware ablegen        Ware holen
  V(mutex)            V(mutex)
  V(belegt)           V(frei)
```

### Leser und Schreiber

Beliebig viele dürfen gleichzeitig **lesen**. Wer **schreibt**, braucht die Daten für sich allein. Kommen ständig neue Leser, kann ein Schreiber verhungern. Dagegen hilft: Sobald ein Schreiber wartet, kommen keine neuen Leser mehr hinein.

### Fünf Philosophen

Fünf Philosophen sitzen um einen Tisch, zwischen je zwei Tellern liegt eine Gabel. Zum Essen braucht man beide Nachbargabeln. Greifen alle gleichzeitig zuerst links, wartet jeder für immer auf die rechte.

```java
heft/philosophen/Philosoph.java#philosoph
```

Hier greift ein Philosoph anders herum. Dadurch kann kein geschlossener Kreis von Wartenden entstehen.

<!-- lp: 12.5.K7 -->
## Nebenläufigkeit im Sequenzdiagramm

Jeder Thread bekommt eine eigene Lebenslinie mit eigenem Balken. `start()` kehrt **sofort** zurück, ab dann laufen beide gleichzeitig:

```sequenz
main, e: Erzeuger, p: Puffer
1 -> 2 start()
2 --> 1
2 -> 3 ablegen(1)
1 -> 3 holen()
3 --> 2
3 --> 1 1
```

Jetzt genauer. Der Verbraucher kommt zuerst und muss warten, bis der Erzeuger etwas ablegt:

```sequenz
e: Erzeuger, p: Puffer, v: Verbraucher
3 -> 2 holen()
2 -> 2 wait()
1 -> 2 ablegen(7)
2 -> 2 notifyAll()
2 --> 1
2 --> 3 7
```

Die Aufrufe `holen()` und `ablegen(7)` überlappen sich zeitlich. Trotzdem ist immer nur ein Thread im Monitor aktiv, denn beide Methoden sind `synchronized`. Der Erzeuger kommt nur hinein, weil der Verbraucher den Monitor mit `wait()` freigegeben hat.

<!-- lp: 12.5.K6 12.5.I6 -->
## Verklemmung

Eine **Verklemmung** (Deadlock) liegt vor, wenn mehrere Prozesse gegenseitig auf Betriebsmittel warten, die ein anderer aus der Gruppe hält. Keiner kommt weiter.

**Betriebsmittel** sind alles, was ein Prozess braucht: Drucker, Datei, Speicher, Gabel. **Ununterbrechbar** heißt ein Betriebsmittel, wenn man es dem Prozess nicht ohne Schaden wegnehmen kann, etwa einen Drucker mitten im Auftrag.

### Betriebsmittelzuteilungsgraph

- Pfeil vom Betriebsmittel zum Prozess: Der Prozess **hält** es.
- Pfeil vom Prozess zum Betriebsmittel: Der Prozess **fordert** es an.

```bild
titel Betriebsmittelzuteilungsgraph mit Verklemmung
kreis p1 0 0 P1
kasten d 2.2 0 Drucker
kreis p2 2.2 1.6 P2
kasten s 0 1.6 Scanner
pfeil d p1 hält
pfeil p1 s fordert
pfeil s p2 hält
pfeil p2 d fordert
```

P1 → Scanner → P2 → Drucker → P1 ist ein geschlossener Kreis. Gibt es von jedem Betriebsmittel nur **ein** Exemplar, bedeutet ein Kreis sicher eine Verklemmung. Gibt es mehrere Exemplare, zum Beispiel zwei Drucker, ist ein Kreis nur ein Hinweis: Vielleicht gibt ein Prozess außerhalb des Kreises ein Exemplar zurück.

### Coffman-Bedingungen

Eine Verklemmung kann nur auftreten, wenn **alle vier** erfüllt sind:

1. **Wechselseitiger Ausschluss:** Ein Betriebsmittel gehört höchstens einem Prozess.
2. **Halten und Warten:** Prozesse behalten, was sie haben, während sie auf Weiteres warten.
3. **Ununterbrechbarkeit:** Betriebsmittel können nicht entzogen werden.
4. **Zyklisches Warten:** Die Wartenden bilden einen Kreis.

Um Verklemmungen zu verhindern, reicht es, **eine** Bedingung auszuschalten:

| Bedingung | Gegenmaßnahme | Beispiel |
|---|---|---|
| Wechselseitiger Ausschluss | Zugriff über einen Dienst bündeln | Druckdienst mit Warteschlange |
| Halten und Warten | alles auf einmal anfordern oder nichts | Philosoph nimmt beide Gabeln oder keine |
| Ununterbrechbarkeit | Entzug erlauben | nach Ablauf einer Frist alles zurückgeben |
| Zyklisches Warten | feste Reihenfolge der Anforderung | Gabeln nach Nummern greifen |

::: fehler
- Von „blockiert“ direkt nach „aktiv“ zeichnen.
- Wartezeit und Verweilzeit verwechseln.
- Bei Round-Robin die Zeitscheibe voll abwarten, obwohl der Prozess schon fertig ist.
- Beim Erzeuger zuerst `P(mutex)` und dann `P(frei)`: Bei vollem Puffer hält er den mutex, der Verbraucher kommt nicht hinein, Verklemmung.
- `if` statt `while` um `wait()`.
- Im Betriebsmittelzuteilungsgraphen die Pfeilrichtung vertauschen.
:::

::: abitur Darauf kommt es an
Häufig: Scheduling-Tabelle ausfüllen und Mittelwerte vergleichen, Semaphore an die richtige Stelle setzen, eine Alltagssituation auf die Coffman-Bedingungen prüfen und eine **zur Situation passende** Maßnahme nennen.
:::
