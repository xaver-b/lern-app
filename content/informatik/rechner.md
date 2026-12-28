<!-- lp: 12.4.K1 12.4.I1 -->
## Von-Neumann-Modell

Fast jeder heutige Rechner folgt dem Modell, das John von Neumann 1945 beschrieb. Entscheidende Idee: **Programm und Daten liegen im selben Speicher.** Ein neues Programm braucht deshalb keinen Umbau der Maschine.

```bild
titel Von-Neumann-Modell
kasten.aktiv p 0 0 Prozessor (CPU) | --- | Steuerwerk | Rechenwerk (ALU) | Register
kasten s 2.7 0 Speicher | --- | Programm | und Daten
kasten e 5 0 Ein- und | Ausgabeeinheit
kasten.neu b 2.5 1.7 Bussystem: Datenbus, Adressbus, Steuerbus
linie p b
linie s b
linie e b
```

| Teil | Aufgabe |
|---|---|
| **Steuerwerk** | holt Befehle, entschlüsselt sie und steuert die anderen Teile |
| **Rechenwerk** | rechnet und vergleicht (arithmetische und logische Operationen) |
| **Speicher** | hält Befehle und Daten in nummerierten Zellen |
| **Ein- und Ausgabe** | Verbindung nach außen: Tastatur, Bildschirm, Netz |
| **Datenbus** | transportiert Werte und Befehle |
| **Adressbus** | gibt an, welche Speicherzelle gemeint ist |
| **Steuerbus** | überträgt Signale wie „lesen“ oder „schreiben“ |

### Vergleich mit einem echten Computer

| Bauteil im echten Computer | Teil im Modell |
|---|---|
| CPU-Kern | Steuerwerk, Rechenwerk und Register |
| Arbeitsspeicher (RAM) | Speicher |
| SSD, Tastatur, Bildschirm, Netzwerkkarte | Ein- und Ausgabe |
| Leitungen auf der Hauptplatine | Bussystem |

Heutige Computer haben mehrere Prozessorkerne, schnelle Zwischenspeicher (Cache) und Grafikprozessoren. Das Grundprinzip bleibt aber gleich: Befehle und Daten kommen aus einem gemeinsamen Speicher über einen Bus zum Prozessor. Weil sich beide den Bus teilen, wird er zum Engpass, dem **Von-Neumann-Flaschenhals**. Der Cache mildert das.

<!-- lp: 12.4.K2 12.4.I2 -->
## Ganze Zahlen im Zweierkomplement

Natürliche Zahlen stehen im Binärsystem: $1101_2 = 8 + 4 + 1 = 13$. Mit $n$ Stellen gehen sie von $0$ bis $2^n - 1$, bei 8 Bit also bis 255. Für negative Zahlen bekommt das **vorderste Bit ein negatives Gewicht**. Bei 4 Bit sind die Gewichte $-8, 4, 2, 1$.

$1101_2 = -8 + 4 + 1 = -3$

::: definition Zweierkomplement mit $n$ Stellen
Der Zahlenbereich geht von $-2^{n-1}$ bis $2^{n-1} - 1$. Steht vorne eine 1, ist die Zahl negativ.
:::

**Umwandeln einer negativen Zahl**, zum Beispiel $-20$ mit 8 Bit:

1. Betrag binär mit allen Stellen: $20 = 0001\,0100$
2. Alle Bits umkehren: $1110\,1011$
3. 1 addieren: $1110\,1100$

Probe: $-128 + 64 + 32 + 8 + 4 = -20$.

| Java-Typ | Bit | Bereich |
|---|---|---|
| `byte` | 8 | −128 bis 127 |
| `short` | 16 | −32 768 bis 32 767 |
| `int` | 32 | −2 147 483 648 bis 2 147 483 647 |
| `long` | 64 | rund ±9,2 Trillionen |

### Rechnen, Übertrag und Überlauf

Addiert wird wie gewohnt stellenweise. Subtrahieren heißt: das Zweierkomplement addieren. Dafür braucht der Rechner kein eigenes Subtrahierwerk.

```text
  0110 0100    (100)
+ 0011 0010    ( 50)
-----------
  1001 0110    (-106)   Überlauf!
```

- **Übertrag:** entsteht, wenn die Summe einer Stelle nicht in ein Bit passt, und wandert in die nächste Stelle. Ein Übertrag über die vorderste Stelle hinaus wird weggelassen.
- **Überlauf:** Das wahre Ergebnis liegt außerhalb des Zahlenbereichs, die angezeigte Zahl ist falsch.

::: merke Überlauf erkennen
Ein Überlauf liegt genau dann vor, wenn beide Summanden dasselbe Vorzeichen haben und das Ergebnis das andere. Bei verschiedenen Vorzeichen gibt es nie einen Überlauf.
:::

Ein Übertrag aus der vordersten Stelle ist **kein** Zeichen für einen Überlauf: $1111 + 0001 = (1)\,0000$ bedeutet $-1 + 1 = 0$ und ist richtig.

<!-- lp: 12.4.K3 12.4.I3 -->
## Vom Transistor zum Logikgatter

Ein **Transistor** ist ein elektronischer Schalter. Liegt am Steueranschluss Spannung an (1), leitet er (hier vereinfacht der n-Typ).

- **NOT:** Ein Transistor liegt zwischen Ausgang und Masse, ein Widerstand verbindet den Ausgang mit der Spannung. Bei Eingang 1 leitet er und zieht den Ausgang auf 0. Bei Eingang 0 sperrt er, der Ausgang ist 1.
- **NAND:** Zwei Transistoren liegen **in Reihe** zwischen Ausgang und Masse, ein Widerstand verbindet den Ausgang mit der Spannung. Nur wenn beide leiten, wird der Ausgang auf 0 gezogen.
- **NOR:** Zwei Transistoren liegen **parallel**. Sobald einer leitet, ist der Ausgang 0.

```bild
titel NOT, NAND und NOR aus Transistoren
text n0 0 -0.9 NOT
text n1 0 -0.3 Spannung (1)
kasten n2 0 0.5 Widerstand
kasten.neu n3 0 1.3 Ausgang
kasten n4 0 2.2 Transistor a
text n5 0 3.8 Masse (0)
linie n1 n2
linie n2 n3
linie n3 n4
linie n4 n5
text d0 2.2 -0.9 NAND
text d1 2.2 -0.3 Spannung (1)
kasten d2 2.2 0.5 Widerstand
kasten.neu d3 2.2 1.3 Ausgang
kasten d4 2.2 2.2 Transistor a
kasten d6 2.2 3 Transistor b
text d5 2.2 3.8 Masse (0)
linie d1 d2
linie d2 d3
linie d3 d4
linie d4 d6
linie d6 d5
text o0 5.1 -0.9 NOR
text o1 5.1 -0.3 Spannung (1)
kasten o2 5.1 0.5 Widerstand
kasten.neu o3 5.1 1.3 Ausgang
kasten o4 4.3 2.4 Transistor a
kasten o6 5.9 2.4 Transistor b
text o5 5.1 3.8 Masse (0)
linie o1 o2
linie o2 o3
linie o3 o4
linie o3 o6
linie o4 o5
linie o6 o5
```

AND und OR entstehen, indem man hinter NAND oder NOR noch ein NOT setzt.

| a | b | a AND b | a OR b | a NAND b | NOT a |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

Schreibweise: $a \land b$ für AND, $a \lor b$ für OR, $\lnot a$ oder $\overline{a}$ für NOT. In Schaltbildern steht `&` für AND, `≥1` für OR, `1` mit einem Kreis am Ausgang für NOT und `&` mit einem Kreis am Ausgang für NAND.

<!-- lp: 12.4.K4 12.4.I4 -->
## Disjunktive Normalform

Jede logische Funktion lässt sich aus ihrer **Schaltbelegungstabelle** ablesen:

1. Suche alle Zeilen mit Ergebnis 1.
2. Verknüpfe in jeder dieser Zeilen alle Eingänge mit AND. Ein Eingang mit Wert 0 wird negiert.
3. Verbinde die Terme mit OR.

### Halbaddierer

Er addiert zwei Bits $a$ und $b$ zu Summe $s$ und Übertrag $ü$.

| a | b | s | ü |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

$s = (\lnot a \land b) \lor (a \land \lnot b)$ und $ü = a \land b$

Die Funktion $s$ heißt **XOR** (Zeichen `=1`): Sie ist 1, wenn genau ein Eingang 1 ist.

**Von der DNF zur Schaltung:** Jeder negierte Eingang bekommt ein NOT, jeder Term ein AND, und alle AND-Ausgänge führen in ein OR. Für $s$ sind das zwei NOT, zwei AND und ein OR:

```bild
titel XOR aus der DNF
kreis a 0 0 a
kreis b 0 2 b
kasten n1 1.4 0.4 1 (NOT)
kasten n2 1.4 1.6 1 (NOT)
kasten.neu u1 3 0.4 &
kasten.neu u2 3 1.6 &
kasten.neu o 4.4 1 ≥1
kreis s 5.6 1 s
pfeil a n1
pfeil b n2
pfeil n1 u1
pfeil b u1
pfeil a u2
pfeil n2 u2
pfeil u1 o
pfeil u2 o
pfeil o s
```

In der Animation „Logikgatter und Addierer“ kannst du unter **Eigener Term** jede Schaltung selbst bauen und durchschalten.

### Volladdierer

Er addiert zusätzlich den Übertrag $c$ aus der vorigen Stelle.

| a | b | c | s | ü |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

$s = (\lnot a \land \lnot b \land c) \lor (\lnot a \land b \land \lnot c) \lor (a \land \lnot b \land \lnot c) \lor (a \land b \land c)$

$ü = (\lnot a \land b \land c) \lor (a \land \lnot b \land c) \lor (a \land b \land \lnot c) \lor (a \land b \land c)$

Ein Volladdierer lässt sich aus zwei Halbaddierern und einem OR bauen. Schaltet man acht davon hintereinander, addiert man 8-Bit-Zahlen.

<!-- lp: 12.4.K5 -->
## Die DNF ist selten die einfachste Schaltung

Die DNF für den Übertrag braucht vier AND-Terme mit je drei Eingängen. Es geht viel kürzer:

$ü = (a \land b) \lor (a \land c) \lor (b \land c)$

Beide Terme haben dieselbe Tabelle, denn der Übertrag ist genau dann 1, wenn **mindestens zwei** Eingänge 1 sind. Weniger Gatter bedeuten weniger Platz, weniger Strom und kürzere Laufzeit.

::: beispiel Sensorgesteuertes Dachfenster
Das Fenster soll schließen ($f = 1$), wenn es regnet ($r = 1$) oder wenn es Nacht ($n = 1$) und kalt ($k = 1$) ist. Die DNF hat fünf Terme, weil fünf Zeilen den Wert 1 haben. Direkt aus dem Satz folgt aber $f = r \lor (n \land k)$, also zwei Gatter.
:::

<!-- lp: 12.4.K6 -->
## Alles aus NAND

NAND reicht aus, um jede logische Funktion zu bauen:

- $\lnot a = a \text{ NAND } a$
- $a \land b = (a \text{ NAND } b) \text{ NAND } (a \text{ NAND } b)$
- $a \lor b = (a \text{ NAND } a) \text{ NAND } (b \text{ NAND } b)$

Da sich jede Funktion als DNF mit AND, OR und NOT schreiben lässt, folgt: NAND allein genügt. Für die Herstellung heißt das, man kann Chips aus vielen gleichen, einfachen Bausteinen fertigen. Das ist billiger und leichter zu testen.

<!-- lp: 12.4.K7 12.4.K8 12.4.I5 -->
## Registermaschine

Die Registermaschine ist ein einfaches Modell eines Von-Neumann-Rechners.

| Register | Inhalt |
|---|---|
| **Akkumulator** | aktueller Rechenwert, Ergebnis jeder Rechnung |
| **Befehlszähler** | Adresse des nächsten Befehls |
| **Befehlsregister** | Befehl, der gerade ausgeführt wird |
| **Statusregister** | Eigenschaften des letzten Ergebnisses: null, negativ, Überlauf |

Bedingte Sprünge wie `jeq` werten das Statusregister aus. Es hält fest, ob das letzte Ergebnis im Akkumulator null oder negativ war.

### Befehlszyklus

1. **Holen:** Der Befehl an der Adresse im Befehlszähler wird ins Befehlsregister geladen.
2. **Befehlszähler erhöhen**, damit er auf den nächsten Befehl zeigt.
3. **Decodieren:** Das Steuerwerk erkennt Befehl und Operand.
4. **Ausführen:** Laden, rechnen, speichern oder springen.

Als Algorithmus:

```pseudo
wiederhole solange Maschine läuft
  befehlsregister = speicher[befehlszähler]
  befehlszähler = befehlszähler + 1
  decodiere befehlsregister in befehl und x
  wenn befehl ist load  dann akku = speicher[x]
  wenn befehl ist store dann speicher[x] = akku
  wenn befehl ist add   dann akku = akku + speicher[x]
  wenn befehl ist jmp   dann befehlszähler = x
  wenn befehl ist jeq und akku = 0 dann befehlszähler = x
  wenn befehl ist halt  dann Maschine anhalten
  … weitere Befehle
endeWiederhole
```

### Befehlssatz in dieser App

| Befehl | Wirkung |
|---|---|
| `load x`, `loadi n` | Speicherzelle x oder die Zahl n in den Akkumulator |
| `store x` | Akkumulator in Speicherzelle x |
| `add x`, `sub x`, `mul x`, `div x`, `mod x` | rechnen mit Speicherzelle x |
| `addi n`, `subi n`, `muli n`, `divi n`, `modi n` | rechnen mit der Zahl n |
| `jmp x` | springe immer |
| `jeq x`, `jne x`, `jgt x`, `jge x`, `jlt x`, `jle x` | springe, wenn der Akkumulator = 0, ≠ 0, > 0, ≥ 0, < 0, ≤ 0 ist |
| `halt` | Ende |

**Schreibweise:** `a: word 5` legt eine Speicherzelle mit dem Namen `a` und dem Startwert 5 an. `zeiger: word feld` speichert die **Adresse** von `feld`. Ein Name mit Doppelpunkt vor einem Befehl ist eine Sprungmarke. Hinter `;` steht ein Kommentar.

Im Abitur steht der Befehlssatz in der Angabe. Die Namen können anders sein, zum Beispiel `jmpz` statt `jeq` und `hold` statt `halt`. Statt Nummern darfst du Namen für Speicherzellen und Sprungmarken verwenden.

### Direkte und indirekte Adressierung

- **Direkt:** `load x` lädt den Wert aus Zelle x.
- **Indirekt:** `load (p)`, ebenso `store (p)` und `add (p)`: Der Rechner schaut in Zelle p nach. Dort steht eine Adresse, und mit der Zelle an dieser Adresse arbeitet der Befehl.

Mit indirekter Adressierung kann man ein Feld durchlaufen: Man erhöht einfach den Wert in `p`.

<!-- lp: 12.4.K9 12.4.I6 -->
## Kontrollstrukturen in Assembler

Es gibt nur Sprünge. Daraus baut man Verzweigungen und Wiederholungen.

**Zweiseitige bedingte Anweisung:** `wenn a = b dann m = 1 sonst m = 0`

```asm
        load a
        sub b
        jeq gleich
        loadi 0      ; sonst-Teil
        store m
        jmp fertig   ; dann-Teil überspringen
gleich: loadi 1      ; dann-Teil
        store m
fertig: halt
a: word 5
b: word 5
m: word 0
```

Bei der **einseitigen** bedingten Anweisung springt man bei nicht erfüllter Bedingung direkt hinter den Dann-Teil.

**Wiederholung mit Anfangsbedingung:** `s = 0; solange n > 0: s = s + n; n = n - 1`

```asm
        loadi 0
        store s
start:  load n
        jle ende     ; Bedingung n > 0 nicht erfüllt
        load s
        add n
        store s
        load n
        subi 1
        store n
        jmp start
ende:   halt
n: word 4
s: word 0
```

Am Ende steht in `s` der Wert 10. Eine **Wiederholung mit fester Anzahl** funktioniert genauso: Man legt einen Zähler an, zählt ihn herunter und springt hinaus, sobald er 0 ist.

**Feld summieren mit indirekter Adressierung:**

```asm
start:  load anzahl
        jeq ende
        load summe
        add (zeiger)
        store summe
        load zeiger
        addi 1
        store zeiger
        load anzahl
        subi 1
        store anzahl
        jmp start
ende:   halt
summe:  word 0
anzahl: word 3
zeiger: word feld
feld:   word 7
        word 11
        word 2
```

::: fehler
- Vergessen, nach dem Sonst-Teil über den Dann-Teil zu springen.
- Die Bedingung nicht umdrehen: Bei `solange n > 0` springt man bei $n \le 0$ hinaus.
- Glauben, dass der Akkumulator nach `store` leer ist. Der Wert bleibt stehen.
- Übertrag und Überlauf gleichsetzen.
- Beim Zweierkomplement zu wenige Stellen aufschreiben und dann umkehren. Erst mit Nullen auffüllen.
:::

::: abitur Darauf kommt es an
Typisch: Struktogramm in Assembler übersetzen, Tabelle mit Zwischenwerten, Schaltung aus einem Text entwickeln, Überlauf an einem Beispiel erklären. Schreib an jeden Assemblerblock einen kurzen Kommentar, dann findest du Fehler schneller.
:::
