<!-- lp: 12.2.K1 12.2.K2 12.2.I1 -->
## Warum Listen?

Ein Feld (Array) hat eine feste Länge. Kommen ständig Elemente dazu oder fallen weg, ist eine **einfach verkettete Liste** praktischer: Jedes Element kennt nur seinen Nachfolger, die Liste kennt nur das erste Element. So wächst sie, solange Speicher da ist.

| | Feld | einfach verkettete Liste |
|---|---|---|
| Länge | fest beim Erzeugen | beliebig |
| Zugriff auf Position i | sofort | erst durchlaufen |
| vorne einfügen | alle verschieben | nur `anfang` ändern, nichts verschieben |

Die Liste ist eine **rekursive Struktur**: Eine Liste ist entweder leer oder besteht aus einem Element und einer Restliste, die wieder eine Liste ist. Deshalb passen rekursive Methoden so gut dazu.

Im Folgenden entwickeln wir die Liste in vier Schritten. Jeder Schritt behebt eine Schwäche des vorherigen.

## Schritt 1: Einfache rekursive Warteschlange

Im Wartezimmer kennt jeder Patient den nächsten. Die Klasse `Warteschlange` merkt sich nur den ersten.

```bild
titel Objektdiagramm der einfachen Warteschlange
kasten w 0 0 wartezimmer: Warteschlange
kasten a 2.6 0 p1: Patient | --- | name = "Anna"
kasten b 4.8 0 p2: Patient | --- | name = "Ben"
pfeil w a erster
pfeil a b naechster
```

```java
heft/liste1/Warteschlange.java#warteschlange
heft/liste1/Patient.java#patient
```

**Schwäche:** `Patient` kümmert sich um zwei Dinge gleichzeitig, um seine Daten und um die Verkettung. Ein Patient kann so nur in einer einzigen Liste stehen. Außerdem behält ein entfernter Patient seine Referenz `naechster`. Stellt er sich noch einmal hinten an, entsteht ein Kreis, und die Rekursion endet nie.

<!-- lp: 12.2.I2 -->
## Schritt 2: Struktur und Daten trennen

Eine neue Klasse `Knoten` übernimmt die Verkettung. Der Patient enthält nur noch seine Daten.

```bild
titel Klassendiagramm mit getrennter Struktur
kasten w 0 0 Warteschlange | --- | einfuegen(neu) | entfernen()
kasten k 2.6 0 Knoten | --- | hintenEinfuegen(neu) | restlaengeGeben() | suchen(name)
kasten p 5.2 0 Patient | --- | name | --- | nameGeben()
pfeil w k anfang 0..1
pfeil k p inhalt 1
pfeil~60 k k naechster 0..1
```

```java
heft/liste2/Knoten.java#knoten
```

::: merke Trennung von Struktur und Daten
Struktur: Wie hängen die Elemente zusammen (Knoten)? Daten: Was wird gespeichert (Patient)? Beide lassen sich danach unabhängig voneinander ändern.
:::

**Schwäche:** Der Knoten funktioniert nur mit Patienten. Für eine Playlist müsste man alles noch einmal schreiben.

## Schritt 3: Interface Datenelement

Der Knoten verlangt nur noch, dass sein Inhalt bestimmte Methoden hat. Diese stehen im Interface `Datenelement`.

```java
heft/liste3/Datenelement.java#datenelement
heft/liste3/Patient.java#patient
```

Jetzt passt jede Klasse in die Liste, die das Interface implementiert: Patient, Lied, Druckauftrag. Im Knoten steht dann nur noch `inhalt.schluesselIstGleich(schluessel)`.

**Schwäche:** Überall steht noch die Abfrage `if (naechster == null)`. Vergisst man sie einmal, stürzt das Programm ab.

<!-- lp: 12.2.I3 -->
## Schritt 4: Kompositum mit Abschluss

Statt `null` steht am Ende ein eigenes Objekt der Klasse `Abschluss`. `Knoten` und `Abschluss` haben die gemeinsame abstrakte Oberklasse `Listenelement`.

```bild
titel Klassendiagramm der Liste mit Kompositum
kasten l 0 0 Liste
kasten e 2.8 0 «abstract» Listenelement
kasten k 1.5 1.9 Knoten
kasten a 4.1 1.9 Abschluss
kasten d 1.5 3.4 «interface» Datenelement
pfeil l e anfang 1
vererbung k e
vererbung a e
pfeil~-70 k e naechster 1
pfeil k d inhalt 1
```

```bild
titel Objektdiagramm mit Abschluss
kasten l 0 0 l: Liste
kasten k1 1.8 0 k1: Knoten
kasten k2 3.6 0 k2: Knoten
kasten e 5.5 0 e: Abschluss
kasten a 1.8 1.4 p1: Patient | --- | name = "Anna"
kasten b 3.6 1.4 p2: Patient | --- | name = "Ben"
pfeil l k1 anfang
pfeil k1 k2 naechster
pfeil k2 e naechster
pfeil k1 a inhalt
pfeil k2 b inhalt
```

::: definition Entwurfsmuster Kompositum
Einzelne und zusammengesetzte Objekte haben eine gemeinsame Oberklasse und werden gleich angesprochen. In der Liste ist `Knoten` das zusammengesetzte Element (es enthält wieder ein Listenelement), `Abschluss` das einfache.
:::

Der Knoten fragt nicht mehr, ob es einen Nachfolger gibt. Er schickt den Aufruf einfach weiter. Der Abschluss beendet die Rekursion, weil seine Methoden selbst nichts weiterreichen.

```java
heft/liste4/Listenelement.java#listenelement
heft/liste4/Knoten.java#knoten
heft/liste4/Abschluss.java#abschluss
heft/liste4/Liste.java#liste
```

::: merke So liest du naechster = naechster.hintenEinfuegen(neu)
Jedes Element antwortet auf die Frage: „Wer soll ab jetzt an deiner Stelle stehen?“ Ein Knoten antwortet mit sich selbst (`this`). Der Abschluss antwortet mit einem neuen Knoten, hinter dem er selbst steht.
:::

### Einfügen und Entfernen an beliebiger Stelle

Dasselbe Prinzip trägt auch hier. Beim **sortierten Einfügen** antwortet der erste größere Knoten mit einem neuen Knoten, der auf ihn zeigt. Beim **Entfernen** antwortet der gesuchte Knoten mit seinem Nachfolger und fällt so aus der Kette.

Beim Einfügen **an Position i** zählt jeder Knoten herunter: Bei 0 antwortet er mit `new Knoten(neu, this)`, sonst gilt `naechster = naechster.einfuegenAn(i - 1, neu); return this;`. Der Abschluss hängt den neuen Knoten immer ans Ende.

Beim **Verändern** eines Elements bleibt die Kette gleich. Die Methode sucht den passenden Knoten und ruft an seinem Inhalt eine Methode auf, die den neuen Wert setzt.

<!-- lp: 12.2.K3 12.2.I4 -->
## Sequenzdiagramm lesen

Ein Sequenzdiagramm zeigt, welche Objekte sich in welcher Reihenfolge Nachrichten schicken. Die Zeit läuft von oben nach unten. Durchgezogene Pfeile sind Aufrufe, gestrichelte sind Rückgaben, die Balken zeigen, wie lange eine Methode aktiv ist.

`laengeGeben()` bei zwei Knoten:

```sequenz
Aufrufer, l: Liste, k1: Knoten, k2: Knoten, e: Abschluss
1 -> 2 laengeGeben()
2 -> 3 restlaengeGeben()
3 -> 4 restlaengeGeben()
4 -> 5 restlaengeGeben()
5 --> 4 0
4 --> 3 1
3 --> 2 2
2 --> 1 2
```

Der Aufruf wandert bis zum Abschluss, danach wird auf dem Rückweg gezählt: 0, 1, 2.

<!-- lp: 12.2.K4 12.2.K5 12.2.I5 -->
## Stapel und Warteschlange

Beide sind Listen, bei denen nur bestimmte Zugriffe erlaubt sind.

| | Warteschlange (Queue) | Stapel (Stack) |
|---|---|---|
| Prinzip | **FIFO**: first in, first out | **LIFO**: last in, first out |
| Einfügen | hinten | oben (vorne) |
| Entfernen | vorne | oben (vorne) |
| Beispiele | Druckaufträge, Wartezimmer | Rückgängig-Funktion, Aufrufstapel |

```java
heft/liste4/Stapel.java#stapel
heft/liste4/Warteschlange.java#warteschlange
```

Beide Klassen benutzen die fertige Liste. Nach außen bieten sie nur die erlaubten Methoden an.

::: fehler
- Beim Entfernen zuerst `anfang` weitersetzen und dann den Inhalt holen: Der alte Inhalt ist verloren. Erst merken, dann umhängen.
- `naechster.hintenEinfuegen(neu)` ohne Zuweisung: Der neue Knoten wird erzeugt, aber nirgends eingehängt.
- Im Abschluss rekursiv weiterrufen: Der Abschluss hat keinen Nachfolger.
- Strings mit `==` statt mit `equals` vergleichen.
- Beim Klassendiagramm die Kardinalität oder den Bezeichner der Beziehung vergessen.
:::

::: abitur Darauf kommt es an
Typisch ist eine rekursive Methode durch die ganze Struktur: ein Aufruf in `Liste`, eine Fassung in `Knoten`, eine in `Abschluss`, dazu die abstrakte Methode in `Listenelement`. In Prüfungen stehen Klassennamen oft in Großbuchstaben, zum Beispiel KNOTEN.
:::
