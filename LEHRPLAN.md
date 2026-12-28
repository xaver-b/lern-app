# Lehrplan-Abgleich

Diese Datei erzeugt `npm run lehrplan`. Ein Haken bedeutet: Der Punkt kommt an den genannten Stellen in der App vor.
Quelle: LehrplanPLUS Gymnasium Bayern, jeweils Jahrgangsstufe 12 und 13 im angegebenen Anforderungsniveau.
Der Lehrplan trennt nur nach Jahrgangsstufen. Die Aufteilung auf Halbjahre ist ein Vorschlag (`content/faecher.yaml`).
Informatik 12.7.K6 verlangt ein Teamprojekt. Die App bereitet es vor, durchführen kann man es nur im Unterricht.

# Informatik (erhöhtes Anforderungsniveau, Leistungsfach)

## 12.1 Rekursion (ca. 8 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.1.K1** analysieren rekursive Algorithmen und erläutern das Prinzip der Rekursion. Dabei vergleichen sie iterative und rekursive Algorithmen für geeignete Problemstellungen.
  - Rekursion: Heft „Was ist Rekursion?“
  - Rekursion: Animation „Aufrufe auf- und abbauen“
  - Rekursion: Aufgabe 1 „Aufrufe aufschreiben“
  - Rekursion: Aufgabe 2 „Rekursiv in iterativ umwandeln“
  - Rekursion: Aufgabe 7 „Zwei Wege zur Potenz“
  - Rekursion: Programmieren „Schnelle Potenz“
- [x] **12.1.K2** implementieren rekursive Algorithmen zur Lösung von Problemen und Aufgaben, wie z. B. Berechnung des ggT, Erzeugung selbstähnlicher Figuren, Türme von Hanoi.
  - Rekursion: Heft „Was ist Rekursion?“
  - Rekursion: Animation „Türme von Hanoi“
  - Rekursion: Aufgabe 4 „Figur aus Quadraten“
  - Rekursion: Aufgabe 5 „Hanoi-Züge zählen“
  - Rekursion: Programmieren „ggT und Quersumme“
  - Rekursion: Programmieren „Schnelle Potenz“
- [x] **12.1.K3** erläutern die Idee der Tiefensuche in Graphen, formulieren den zugehörigen Algorithmus und wenden diesen an konkreten Beispielen an.
  - Rekursion: Heft „Tiefensuche in Graphen“
  - Rekursion: Animation „Tiefensuche“
  - Rekursion: Aufgabe 3 „Tiefensuche von Hand“
- [x] **12.1.K4** implementieren die Tiefensuche in Graphen und modifizieren den Algorithmus in geeigneter, vom Anwendungskontext abhängiger Weise, z. B. bei der Auswahl oder Bearbeitung aller erreichbaren Knoten mit bestimmten Eigenschaften.
  - Rekursion: Heft „Tiefensuche in Graphen“
  - Rekursion: Aufgabe 6 „Evakuierungsplan“
  - Rekursion: Programmieren „Erreichbarkeit mit Tiefensuche“

### Inhalte zu den Kompetenzen

- [x] **12.1.I1** Rekursion: rekursiver Aufruf, Abbruchbedingung, lineare und verzweigte Rekursion
  - Rekursion: Heft „Was ist Rekursion?“
  - Rekursion: Animation „Aufrufe auf- und abbauen“
  - Rekursion: Aufgabe 1 „Aufrufe aufschreiben“
  - Rekursion: Aufgabe 4 „Figur aus Quadraten“
  - Rekursion: Aufgabe 5 „Hanoi-Züge zählen“
  - Rekursion: Aufgabe 7 „Zwei Wege zur Potenz“
- [x] **12.1.I2** Tiefensuche
  - Rekursion: Heft „Tiefensuche in Graphen“
  - Rekursion: Animation „Tiefensuche“
  - Rekursion: Aufgabe 3 „Tiefensuche von Hand“
  - Rekursion: Aufgabe 6 „Evakuierungsplan“

## 12.2 Listen (ca. 21 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.2.K1** modellieren mithilfe einfach verketteter Listen lineare Datenstrukturen aus verschiedenen Situationen ihres Lebensumfeldes, z. B. eine Playlist. Sie nutzen dabei das Konzept der Trennung von Struktur und Daten sowie das Entwurfsmuster Kompositum.
  - Listen: Heft „Warum Listen?“
  - Listen: Animation „Liste in vier Stufen“
  - Listen: Aufgabe 1 „Objektdiagramm zeichnen“
  - Listen: Aufgabe 6 „Druckerwarteschlange mit Eilaufträgen“
- [x] **12.2.K2** entwickeln basierend auf ihrem Modell der einfach verketteten Liste Algorithmen zum Einfügen bzw. Löschen von Elementen an beliebiger Stelle sowie zum Durchlaufen der Liste, um z. B. Elemente zu suchen oder zu verändern. Dabei nutzen sie das Prinzip der Rekursion.
  - Listen: Heft „Warum Listen?“
  - Listen: Animation „Liste in vier Stufen“
  - Listen: Aufgabe 4 „Sequenzdiagramm zum Entfernen erläutern“
  - Listen: Aufgabe 6 „Druckerwarteschlange mit Eilaufträgen“
  - Listen: Aufgabe 7 „Liste oder nicht?“
  - Listen: Programmieren „Sortiert einfügen und entfernen“
- [x] **12.2.K3** erläutern die Kommunikation zwischen Objekten anhand gegebener Sequenzdiagramme, insbesondere zwischen den Objekten der Listenstruktur.
  - Listen: Heft „Sequenzdiagramm lesen“
  - Listen: Animation „Liste in vier Stufen“
  - Listen: Aufgabe 3 „Sequenzdiagramm zum Suchen“
  - Listen: Aufgabe 4 „Sequenzdiagramm zum Entfernen erläutern“
- [x] **12.2.K4** implementieren einfach verkettete Listen und die zugehörigen Algorithmen mithilfe einer objektorientierten Programmiersprache.
  - Listen: Heft „Stapel und Warteschlange“
  - Listen: Aufgabe 5 „Spieldauer einer Playlist“
  - Listen: Aufgabe 6 „Druckerwarteschlange mit Eilaufträgen“
  - Listen: Programmieren „Warteschlange“
  - Listen: Programmieren „Sortiert einfügen und entfernen“
- [x] **12.2.K5** nutzen bei der Modellierung und Implementierung von alltagsnahen Anwendungssituationen die flexible Verwendbarkeit einfach verketteter Listen; dabei setzen sie insbesondere die Datenstrukturen Stapel und Warteschlange um.
  - Listen: Heft „Stapel und Warteschlange“
  - Listen: Animation „Stapel und Warteschlange“
  - Listen: Aufgabe 2 „Stapel und Warteschlange verfolgen“
  - Listen: Aufgabe 6 „Druckerwarteschlange mit Eilaufträgen“
  - Listen: Aufgabe 7 „Liste oder nicht?“
  - Listen: Programmieren „Warteschlange“
  - Listen: Programmieren „Klammern prüfen mit einem Stapel“

### Inhalte zu den Kompetenzen

- [x] **12.2.I1** einfach verkettete Liste: rekursive Struktur, ausgewählte und soweit möglich rekursiv definierte Methoden, u. a. zum Einfügen, Entfernen und Suchen von Elementen sowie zur Bestimmung der Listenlänge
  - Listen: Heft „Warum Listen?“
  - Listen: Animation „Liste in vier Stufen“
  - Listen: Aufgabe 5 „Spieldauer einer Playlist“
- [x] **12.2.I2** Trennung von Struktur und Daten bzw. Inhalt
  - Listen: Heft „Schritt 2: Struktur und Daten trennen“
  - Listen: Animation „Liste in vier Stufen“
  - Listen: Aufgabe 1 „Objektdiagramm zeichnen“
- [x] **12.2.I3** Entwurfsmuster Kompositum
  - Listen: Heft „Schritt 4: Kompositum mit Abschluss“
  - Listen: Animation „Liste in vier Stufen“
  - Listen: Aufgabe 1 „Objektdiagramm zeichnen“
- [x] **12.2.I4** Sequenzdiagramm
  - Listen: Heft „Sequenzdiagramm lesen“
  - Listen: Animation „Liste in vier Stufen“
  - Listen: Aufgabe 3 „Sequenzdiagramm zum Suchen“
  - Listen: Aufgabe 4 „Sequenzdiagramm zum Entfernen erläutern“
- [x] **12.2.I5** Grundprinzip von Stapel (LIFO) und Warteschlange (FIFO)
  - Listen: Heft „Stapel und Warteschlange“
  - Listen: Animation „Stapel und Warteschlange“
  - Listen: Aufgabe 2 „Stapel und Warteschlange verfolgen“
  - Listen: Programmieren „Klammern prüfen mit einem Stapel“

## 12.3 Bäume (ca. 16 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.3.K1** modellieren geordnete Binärbäume zu verschiedenen Problemstellungen ihres Erfahrungsbereiches (z. B. digitales Wörterbuch), in denen eine effiziente Datenhaltung wichtig ist. Sie nutzen dabei das Konzept der Trennung von Struktur und Daten sowie das Entwurfsmuster Kompositum und erkennen die Wiederverwendbarkeit eines Entwurfsmusters.
  - Bäume: Heft „Geordneter Binärbaum“
  - Bäume: Animation „Binärbaum“
  - Bäume: Aufgabe 3 „Digitales Wörterbuch“
  - Bäume: Aufgabe 6 „Museumsarchiv“
- [x] **12.3.K2** entwickeln rekursive Algorithmen zur Verwaltung der Daten, die in einem Binärbaum gespeichert sind, insbesondere zur Traversierung eines Binärbaums sowie zum Einfügen und Suchen in einem geordneten Binärbaum, und wenden diese Algorithmen an konkreten Beispielen an.
  - Bäume: Heft „Umsetzung mit Kompositum“
  - Bäume: Animation „Binärbaum“
  - Bäume: Aufgabe 1 „Baum aufbauen und durchlaufen“
  - Bäume: Programmieren „Einfügen, Suchen, sortiert ausgeben“
  - Bäume: Programmieren „Blätter und Höhe“
- [x] **12.3.K3** implementieren auf der Grundlage gegebener Modelle geordnete Binärbäume mithilfe einer objektorientierten Programmiersprache.
  - Bäume: Heft „Umsetzung mit Kompositum“
  - Bäume: Aufgabe 3 „Digitales Wörterbuch“
  - Bäume: Aufgabe 6 „Museumsarchiv“
  - Bäume: Programmieren „Einfügen, Suchen, sortiert ausgeben“
- [x] **12.3.K4** vergleichen und bewerten geordnete Binärbäume und einfach verkettete Listen hinsichtlich der Anzahl der Schlüsselvergleiche bei Suchanfragen. Dabei wird ihnen bewusst, dass die Effizienz einer Suche insbesondere von der Struktur des geordneten Binärbaums abhängig ist.
  - Bäume: Heft „Baum oder Liste: Wie viele Vergleiche?“
  - Bäume: Animation „Binärbaum“
  - Bäume: Aufgabe 2 „Suchwege zählen“
  - Bäume: Aufgabe 6 „Museumsarchiv“
- [x] **12.3.K5** nutzen bei der Bearbeitung von alltagsnahen Anwendungssituationen (z. B. Speicherung und Verarbeitung von Personendaten) eine bereits implementierte Version eines geordneten Binärbaums und passen diese an die konkrete Aufgabenstellung an.
  - Bäume: Heft „Umsetzung mit Kompositum“
  - Bäume: Aufgabe 6 „Museumsarchiv“
  - Bäume: Programmieren „Blätter und Höhe“
- [x] **12.3.K6** erläutern an konkreten Beispielen, wie Bäume, die keine geordneten Binärbaume sind, zur Lösung praxisrelevanter Aufgaben verwendet werden, z. B. Huffman-Baum zur Umsetzung einer Textkompression, Quad-Tree zur Flächenindizierung oder Hash-Baum zur Sicherstellung der Integrität von Daten.
  - Bäume: Heft „Bäume, die nicht geordnet sind“
  - Bäume: Animation „Huffman-Baum“
  - Bäume: Aufgabe 4 „Huffman von Hand“
  - Bäume: Aufgabe 5 „Quadtree einer Landkarte“
  - Bäume: Aufgabe 7 „Integrität eines Backups“
  - Bäume: Programmieren „Huffman-Code lesen“

### Inhalte zu den Kompetenzen

- [x] **12.3.I1** Baum: Wurzel, Knoten, Kante, Blatt, Pfad, Höhe, Ebene
  - Bäume: Heft „Begriffe rund um den Baum“
  - Bäume: Aufgabe 7 „Integrität eines Backups“
- [x] **12.3.I2** Binärbaum; Spezialfälle: vollständig, balanciert, entartet
  - Bäume: Heft „Begriffe rund um den Baum“
  - Bäume: Aufgabe 2 „Suchwege zählen“
- [x] **12.3.I3** geordneter Binärbaum: Definition, Einfügen und Suchen von Elementen
  - Bäume: Heft „Geordneter Binärbaum“
  - Bäume: Animation „Binärbaum“
  - Bäume: Aufgabe 1 „Baum aufbauen und durchlaufen“
- [x] **12.3.I4** Trennung von Struktur und Daten bzw. Inhalt
  - Bäume: Heft „Umsetzung mit Kompositum“
- [x] **12.3.I5** Entwurfsmuster Kompositum
  - Bäume: Heft „Umsetzung mit Kompositum“
  - Bäume: Animation „Binärbaum“
- [x] **12.3.I6** Traversierungsstrategien im Binärbaum: Preorder, Inorder, Postorder
  - Bäume: Heft „Traversierung: alle Knoten besuchen“
  - Bäume: Animation „Binärbaum“
  - Bäume: Aufgabe 1 „Baum aufbauen und durchlaufen“

## 12.4 Funktionsweise eines Rechners (ca. 26 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.4.K1** beschreiben die wesentlichen Komponenten eines Computersystems und vergleichen dieses mit der Von-Neumann-Architektur. Dabei erkennen sie, dass die Von-Neumann-Architektur die Grundlage moderner Computersysteme bildet.
  - Funktionsweise eines Rechners: Heft „Von-Neumann-Modell“
  - Funktionsweise eines Rechners: Aufgabe 6 „Rechner und Modell vergleichen“
  - Funktionsweise eines Rechners: Aufgabe 8 „Vom Transistor zum Rechner“
- [x] **12.4.K2** erläutern die Erweiterung der Darstellung von natürlichen Zahlen im Binärsystem auf die Darstellung von ganzen Zahlen unter Verwendung des Zweierkomplements; dabei betrachten sie Zahlbereichsgrenzen für Binärzahlen mit fester Stellenzahl und führen Berechnungen mit Überlauf durch.
  - Funktionsweise eines Rechners: Heft „Ganze Zahlen im Zweierkomplement“
  - Funktionsweise eines Rechners: Animation „Zweierkomplement“
  - Funktionsweise eines Rechners: Aufgabe 1 „Zweierkomplement üben“
  - Funktionsweise eines Rechners: Programmieren „Zweierkomplement“
- [x] **12.4.K3** beschreiben anhand gegebener Transistorschaltungen, wie elementare logische Funktionen (u. a. AND, OR, NOT) auf Hardwareebene in Form von Logikgattern realisiert werden können.
  - Funktionsweise eines Rechners: Heft „Vom Transistor zum Logikgatter“
  - Funktionsweise eines Rechners: Aufgabe 8 „Vom Transistor zum Rechner“
- [x] **12.4.K4** erläutern, wie n-stellige logische Funktionen durch disjunktive Normalformen dargestellt werden können; für einfache Beispiele (u. a. Halbaddierer, Volladdierer) überführen sie disjunktive Normalformen in Schaltungen auf Basis von Logikgattern und simulieren diese mit geeigneter Software. So erhalten sie einen Einblick in den Ablauf von Rechenvorgängen auf Hardwareebene.
  - Funktionsweise eines Rechners: Heft „Disjunktive Normalform“
  - Funktionsweise eines Rechners: Animation „Logikgatter und Addierer“
  - Funktionsweise eines Rechners: Aufgabe 2 „DNF aus einer Tabelle“
  - Funktionsweise eines Rechners: Aufgabe 6 „Rechner und Modell vergleichen“
  - Funktionsweise eines Rechners: Programmieren „Volladdierer nur aus NAND“
- [x] **12.4.K5** modellieren geeignete Problemstellungen (z. B. sensorgesteuerte Aktionen) mithilfe logischer Funktionen und erläutern, dass deren Beschreibung in disjunktiver Normalform in der Regel nicht zur einfachsten Realisierung einer Schaltung führt.
  - Funktionsweise eines Rechners: Heft „Die DNF ist selten die einfachste Schaltung“
  - Funktionsweise eines Rechners: Animation „Logikgatter und Addierer“
  - Funktionsweise eines Rechners: Aufgabe 3 „Alarmanlage“
- [x] **12.4.K6** erläutern, wie sich jede logische Funktion nur durch die NAND-Funktion darstellen lässt, und beschreiben die dadurch entstehenden Möglichkeiten für die technische Realisierung von Hardwarekomponenten.
  - Funktionsweise eines Rechners: Heft „Alles aus NAND“
  - Funktionsweise eines Rechners: Aufgabe 3 „Alarmanlage“
  - Funktionsweise eines Rechners: Aufgabe 8 „Vom Transistor zum Rechner“
  - Funktionsweise eines Rechners: Programmieren „Volladdierer nur aus NAND“
- [x] **12.4.K7** erläutern den Aufbau und die Funktionsweise einer Registermaschine.
  - Funktionsweise eines Rechners: Heft „Registermaschine“
  - Funktionsweise eines Rechners: Animation „Registermaschine“
  - Funktionsweise eines Rechners: Aufgabe 7 „Fremdes Assemblerprogramm untersuchen“
- [x] **12.4.K8** erläutern die Abarbeitung eines Programms durch eine Registermaschine und beschreiben den zugrunde liegenden Algorithmus, z. B. in einer höheren Programmiersprache oder einem Struktogramm.
  - Funktionsweise eines Rechners: Heft „Registermaschine“
  - Funktionsweise eines Rechners: Animation „Registermaschine“
  - Funktionsweise eines Rechners: Aufgabe 5 „Primzahltest in Assembler“
  - Funktionsweise eines Rechners: Aufgabe 7 „Fremdes Assemblerprogramm untersuchen“
  - Funktionsweise eines Rechners: Programmieren „Eigene Registermaschine“
- [x] **12.4.K9** setzen einfache Algorithmen in Assemblersprache um und testen diese Programme mithilfe einer Registermaschinensimulation.
  - Funktionsweise eines Rechners: Heft „Kontrollstrukturen in Assembler“
  - Funktionsweise eines Rechners: Animation „Registermaschine“
  - Funktionsweise eines Rechners: Aufgabe 4 „Maximum in Assembler“
  - Funktionsweise eines Rechners: Aufgabe 5 „Primzahltest in Assembler“

### Inhalte zu den Kompetenzen

- [x] **12.4.I1** Von-Neumann-Modell als grundlegendes Modell für moderne Rechner: Prozessor (Rechenwerk, Steuerwerk), Speicher, Ein- und Ausgabeeinheit, Bussystem (Datenbus, Steuerbus, Adressbus)
  - Funktionsweise eines Rechners: Heft „Von-Neumann-Modell“
  - Funktionsweise eines Rechners: Aufgabe 6 „Rechner und Modell vergleichen“
  - Funktionsweise eines Rechners: Aufgabe 8 „Vom Transistor zum Rechner“
- [x] **12.4.I2** Zweierkomplement, Zahlenbereiche elementarer Datentypen, Übertrag, Überlauf
  - Funktionsweise eines Rechners: Heft „Ganze Zahlen im Zweierkomplement“
  - Funktionsweise eines Rechners: Animation „Zweierkomplement“
  - Funktionsweise eines Rechners: Aufgabe 1 „Zweierkomplement üben“
- [x] **12.4.I3** Logikgatter: AND, OR, NOT, NAND; Halb- und Volladdierer
  - Funktionsweise eines Rechners: Heft „Vom Transistor zum Logikgatter“
  - Funktionsweise eines Rechners: Animation „Logikgatter und Addierer“
- [x] **12.4.I4** Schaltbelegungstabellen, logische Funktionen, disjunktive Normalform
  - Funktionsweise eines Rechners: Heft „Disjunktive Normalform“
  - Funktionsweise eines Rechners: Animation „Logikgatter und Addierer“
  - Funktionsweise eines Rechners: Aufgabe 2 „DNF aus einer Tabelle“
- [x] **12.4.I5** Registermaschine: Akkumulator, Befehlsregister, Befehlszähler, Statusregister, Befehlszyklus, direkte und indirekte Adressierung
  - Funktionsweise eines Rechners: Heft „Registermaschine“
  - Funktionsweise eines Rechners: Animation „Registermaschine“
  - Funktionsweise eines Rechners: Aufgabe 5 „Primzahltest in Assembler“
  - Funktionsweise eines Rechners: Aufgabe 7 „Fremdes Assemblerprogramm untersuchen“
  - Funktionsweise eines Rechners: Programmieren „Eigene Registermaschine“
- [x] **12.4.I6** Kontrollstrukturen in Assemblersprache
  - Funktionsweise eines Rechners: Heft „Kontrollstrukturen in Assembler“
  - Funktionsweise eines Rechners: Animation „Registermaschine“
  - Funktionsweise eines Rechners: Aufgabe 4 „Maximum in Assembler“
  - Funktionsweise eines Rechners: Aufgabe 5 „Primzahltest in Assembler“
  - Funktionsweise eines Rechners: Aufgabe 7 „Fremdes Assemblerprogramm untersuchen“

## 12.5 Betriebssysteme, Prozesse und Nebenläufigkeit (ca. 23 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.5.K1** erläutern den Zweck sowie die Aufgaben eines Betriebssystems und beschreiben dessen prinzipiellen Aufbau anhand eines Schalenmodells.
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Wozu ein Betriebssystem?“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 1 „Rechte und Betriebsarten“
- [x] **12.5.K2** vergleichen die Anforderungen, die an Betriebssysteme in unterschiedlichen Einsatzszenarien (z. B. Einzel- und Mehrbenutzerbetrieb) gestellt werden.
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Verschiedene Einsatzzwecke“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 6 „Bibliothekskatalog“
- [x] **12.5.K3** nutzen und beschreiben Funktionen und Mechanismen von Betriebssystemen, die dem Schutz und der Sicherheit von elektronischen Geräten dienen, und erläutern, welche Sicherheitsrisiken mit Betriebssystemen verbunden sind. Dabei betrachten sie insbesondere die Rechteverwaltung in Betriebssystemen.
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Schutz und Rechte“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 1 „Rechte und Betriebsarten“
- [x] **12.5.K4** beschreiben und bewerten unterschiedliche Scheduling-Strategien, die von Betriebssystemen bei der Prozessverwaltung eingesetzt werden, um den zeitlichen Ablauf von Prozessen zu regeln.
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Scheduling“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Scheduling“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 2 „Scheduling von Hand“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Programmieren „Round-Robin“
- [x] **12.5.K5** analysieren parallele Abläufe an Alltagsbeispielen, insbesondere im Hinblick auf die Nutzung gemeinsamer Ressourcen, und begründen die Notwendigkeit der Synchronisation.
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Warum Synchronisation?“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 3 „Waschkeller“
- [x] **12.5.K6** modellieren anhand einfacher Beispiele die Nutzung gemeinsamer Ressourcen in einem Betriebsmittelzuteilungsgraph (z. B. Verwaltung von Druckaufträgen, Verkehrssituationen, Lagerverwaltung mit mehreren Lieferanten, Steuerung von Roboteranlagen) und analysieren diesen hinsichtlich einer möglichen Verklemmungssituation; sie erläutern die Coffman-Bedingungen und entwickeln daraus mögliche Maßnahmen zur Verhinderung von Verklemmungen in Anwendungssituationen.
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Verklemmung“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Verklemmung“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Philosophen“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 5 „Baustelle mit Verklemmung“
- [x] **12.5.K7** modellieren nebenläufige Prozesse bzw. Teilprozesse (Threads) mit Sequenzdiagrammen.
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Nebenläufigkeit im Sequenzdiagramm“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 4 „Monitor für einen Aufzug“
- [x] **12.5.K8** erläutern das Monitor- und das Semaphorkonzept als mögliche Strategien zur Synchronisation nebenläufiger Prozesse.
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Semaphor“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Monitor und Semaphor“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 3 „Waschkeller“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 6 „Bibliothekskatalog“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Programmieren „Erzeuger und Verbraucher“
- [x] **12.5.K9** implementieren Beispiele mit nebenläufigen (Teil-)Prozessen und synchronisieren diese.
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Drei Standardprobleme“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Monitor und Semaphor“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 4 „Monitor für einen Aufzug“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Programmieren „Verlorene Einzahlungen“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Programmieren „Erzeuger und Verbraucher“

### Inhalte zu den Kompetenzen

- [x] **12.5.I1** zentrale Aufgaben eines Betriebssystems: Prozessverwaltung, Speicherverwaltung, Geräte- und Dateiverwaltung, Benutzerverwaltung
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Wozu ein Betriebssystem?“
- [x] **12.5.I2** Betriebssystemkern (Kernel), Kernelmodus (Kernel-Mode), Benutzermodus (User-Mode), Dienst, Schnittstelle, Systemaufruf
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Wozu ein Betriebssystem?“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 1 „Rechte und Betriebsarten“
- [x] **12.5.I3** Zugriffsrechte, Zugriffskontrolle, Authentifizierung
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Schutz und Rechte“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 1 „Rechte und Betriebsarten“
- [x] **12.5.I4** Prozess, Prozesszustände (bereit, aktiv, blockiert, beendet), aktives und passives Warten, Prozess-Scheduler, Schedulingstrategien (First Come First Served, Round-Robin, Shortest-Job-First, Prioritätsscheduling)
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Prozesse“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Scheduling“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 2 „Scheduling von Hand“
- [x] **12.5.I5** Nebenläufigkeit, Synchronisation, kritischer Abschnitt, wechselseitiger Ausschluss
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Warum Synchronisation?“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 3 „Waschkeller“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Programmieren „Verlorene Einzahlungen“
- [x] **12.5.I6** Betriebsmittel, Betriebsmittelzuteilungsgraph, Verklemmung (Deadlock), Coffman-Bedingungen, ununterbrechbare Ressource
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Verklemmung“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Verklemmung“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 5 „Baustelle mit Verklemmung“
- [x] **12.5.I7** Monitorkonzept, Semaphorkonzept; leichtgewichtiger Prozess (Thread); Sequenzdiagramm
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Semaphor“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Monitor und Semaphor“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 4 „Monitor für einen Aufzug“
- [x] **12.5.I8** Erzeuger-Verbraucher-Problem, Leser-Schreiber-Problem, Philosophenproblem
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Heft „Drei Standardprobleme“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Monitor und Semaphor“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Animation „Philosophen“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Aufgabe 6 „Bibliothekskatalog“
  - Betriebssysteme, Prozesse und Nebenläufigkeit: Programmieren „Erzeuger und Verbraucher“

## 12.6 Informationssicherheit (ca. 6 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.6.K1** analysieren exemplarisch ein Informatiksystem (z. B. Smartphone-App, Smarthome-System, Informatiksystem eines Unternehmens) hinsichtlich der Umsetzung wichtiger Schutzziele der Informationssicherheit und bewerten das Erreichen dieser Ziele.
  - Informationssicherheit: Heft „Schutzziele“
  - Informationssicherheit: Heft „Ein System untersuchen“
  - Informationssicherheit: Animation „Nachricht unter Angriff“
  - Informationssicherheit: Aufgabe 4 „Angriff auf die Schul-App“
  - Informationssicherheit: Aufgabe 5 „Smarthome-Türschloss“
- [x] **12.6.K2** beschreiben verschiedene Arten der Gefährdung eines Informatiksystems und analysieren ein mögliches Angriffsszenario.
  - Informationssicherheit: Heft „Gefährdungen“
  - Informationssicherheit: Animation „Nachricht unter Angriff“
  - Informationssicherheit: Aufgabe 4 „Angriff auf die Schul-App“
  - Informationssicherheit: Aufgabe 5 „Smarthome-Türschloss“
- [x] **12.6.K3** erläutern Maßnahmen, die die Informationssicherheit gewährleisten sollen. In diesem Kontext werden ihnen technische und wirtschaftliche Grenzen bewusst.
  - Informationssicherheit: Heft „Maßnahmen“
  - Informationssicherheit: Animation „Passwort durchprobieren“
  - Informationssicherheit: Aufgabe 2 „Passende Maßnahmen“
  - Informationssicherheit: Aufgabe 3 „Passwortlänge berechnen“
  - Informationssicherheit: Aufgabe 5 „Smarthome-Türschloss“
- [x] **12.6.K4** erörtern verschiedene Perspektiven einer Fragestellung der Informationssicherheit, z. B. Offenlegung oder Nichtoffenlegung von Schwachstellen. Dabei berücksichtigen sie individuelle und gesellschaftliche Auswirkungen.
  - Informationssicherheit: Heft „Schwachstelle gefunden: Offenlegen oder nicht?“
  - Informationssicherheit: Aufgabe 6 „Erörterung: Staatlich genutzte Schwachstellen“

### Inhalte zu den Kompetenzen

- [x] **12.6.I1** wichtige Schutzziele der Informationssicherheit: Vertraulichkeit, Integrität, Verfügbarkeit, Authentizität
  - Informationssicherheit: Heft „Schutzziele“
  - Informationssicherheit: Animation „Nachricht unter Angriff“
  - Informationssicherheit: Aufgabe 1 „Vorfälle einordnen“
- [x] **12.6.I2** Gefährdungskategorien: höhere Gewalt (z. B. Blitzeinschlag), organisatorische Mängel (z. B. unzureichende Regelungen), menschliche Fehlhandlungen (z. B. Preisgabe eines Passworts), technisches Versagen (z. B. Hardwareausfall), vorsätzliche Handlungen, z. B. Schadprogramme, DDoS
  - Informationssicherheit: Heft „Gefährdungen“
  - Informationssicherheit: Aufgabe 1 „Vorfälle einordnen“
- [x] **12.6.I3** Sicherheitsmaßnahmen: organisatorisch (z. B. Richtlinien, Passwortregel), technisch (z. B. Antivirensoftware, Firewall, Verschlüsselung, Sandbox), physisch, z. B. Zugangskontrolle
  - Informationssicherheit: Heft „Maßnahmen“
  - Informationssicherheit: Aufgabe 2 „Passende Maßnahmen“
  - Informationssicherheit: Aufgabe 5 „Smarthome-Türschloss“

## 12.7 Praktische Softwareentwicklung, Projekt (ca. 40 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.7.K1** beurteilen anhand ausgewählter Kriterien die Qualität eines Softwareprodukts.
  - Praktische Softwareentwicklung: Heft „Was ist gute Software?“
  - Praktische Softwareentwicklung: Aufgabe 7 „Projekt mit fremden Daten“
- [x] **12.7.K2** beurteilen die Gebrauchstauglichkeit eines Softwareprodukts hinsichtlich ausgewählter Prüfkriterien der Softwareergonomie.
  - Praktische Softwareentwicklung: Heft „Softwareergonomie“
  - Praktische Softwareentwicklung: Aufgabe 1 „Fahrkartenautomat“
  - Praktische Softwareentwicklung: Aufgabe 5 „Fenster für das Inventar“
- [x] **12.7.K3** entwerfen und implementieren einfache grafische Benutzeroberflächen. Dabei berücksichtigen sie ausgewählte Prüfkriterien der Softwareergonomie.
  - Praktische Softwareentwicklung: Heft „Oberflächen und Bibliotheken“
  - Praktische Softwareentwicklung: Aufgabe 3 „Wetterstation mit MVC“
  - Praktische Softwareentwicklung: Aufgabe 5 „Fenster für das Inventar“
- [x] **12.7.K4** beurteilen das Wasserfallmodell und ein agiles Vorgehensmodell der Softwareentwicklung hinsichtlich ihres Beitrags zur Sicherstellung der Softwarequalität.
  - Praktische Softwareentwicklung: Heft „Vorgehensmodelle“
  - Praktische Softwareentwicklung: Animation „Wasserfall oder agil“
  - Praktische Softwareentwicklung: Aufgabe 6 „Vorgehensmodell für eine Vereins-App“
- [x] **12.7.K5** verwenden Entwurfs- bzw. Architekturmuster sowie Programmbibliotheken, dokumentieren und refaktorieren den Quellcode und führen unterschiedliche Tests zur Überprüfung der Funktionalität von Softwareprodukten durch.
  - Praktische Softwareentwicklung: Heft „Observer“
  - Praktische Softwareentwicklung: Animation „Observer und MVC“
  - Praktische Softwareentwicklung: Aufgabe 3 „Wetterstation mit MVC“
  - Praktische Softwareentwicklung: Aufgabe 4 „Code verbessern“
  - Praktische Softwareentwicklung: Programmieren „Inventar mit Bibliotheksklassen“
  - Praktische Softwareentwicklung: Programmieren „Observer-Muster“
- [x] **12.7.K6** führen ein Softwareprojekt zu einer Aufgabenstellung aus der Praxis (z. B. Inventarverwaltung, einfaches Spiel, Kursverwaltung als Webanwendung) gemäß einem Vorgehensmodell der Softwareentwicklung im Team eigenverantwortlich und arbeitsteilig unter Verwendung eines Versionsverwaltungssystems durch. Dabei wenden sie produkt- und prozessorientierte Maßnahmen des Softwarequalitätsmanagements an, reflektieren ihren Arbeitsprozess und beachten Aspekte des Urheberrechts und Datenschutzes.
  - Praktische Softwareentwicklung: Heft „Ein Projekt im Team“
  - Praktische Softwareentwicklung: Aufgabe 7 „Projekt mit fremden Daten“

### Inhalte zu den Kompetenzen

- [x] **12.7.I1** Merkmale der Softwarequalität: äußere bzw. nutzerbezogene (z. B. Funktionalität, Zuverlässigkeit, Effizienz, Benutzbarkeit) und innere bzw. entwicklerbezogene, z. B. Übertragbarkeit, Änderbarkeit
  - Praktische Softwareentwicklung: Heft „Was ist gute Software?“
  - Praktische Softwareentwicklung: Aufgabe 7 „Projekt mit fremden Daten“
- [x] **12.7.I2** Prüfkriterien der Softwareergonomie: z. B. Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit, Erwartungskonformität
  - Praktische Softwareentwicklung: Heft „Softwareergonomie“
  - Praktische Softwareentwicklung: Aufgabe 1 „Fahrkartenautomat“
- [x] **12.7.I3** Bibliotheksklassen: z. B. für Listen, Elemente einer grafischen Benutzeroberfläche, Taktgeber, Methoden zur persistenten Datenspeicherung
  - Praktische Softwareentwicklung: Heft „Oberflächen und Bibliotheken“
  - Praktische Softwareentwicklung: Aufgabe 5 „Fenster für das Inventar“
  - Praktische Softwareentwicklung: Programmieren „Inventar mit Bibliotheksklassen“
- [x] **12.7.I4** Entwurfs- bzw. Architekturmuster: Observer-Pattern, Model-View-Controller (MVC)
  - Praktische Softwareentwicklung: Heft „Observer“
  - Praktische Softwareentwicklung: Animation „Observer und MVC“
  - Praktische Softwareentwicklung: Aufgabe 3 „Wetterstation mit MVC“
  - Praktische Softwareentwicklung: Programmieren „Observer-Muster“
- [x] **12.7.I5** Grundlagen der Projektplanung: Zielsetzung, Arbeitsteilung, Schnittstellen, Meilensteine
  - Praktische Softwareentwicklung: Heft „Ein Projekt im Team“
  - Praktische Softwareentwicklung: Aufgabe 6 „Vorgehensmodell für eine Vereins-App“
- [x] **12.7.I6** Wasserfallmodell: Analyse, Entwurf, Implementierung, Test, Bewertung und Abnahme, Betrieb und Wartung
  - Praktische Softwareentwicklung: Heft „Vorgehensmodelle“
  - Praktische Softwareentwicklung: Animation „Wasserfall oder agil“
  - Praktische Softwareentwicklung: Aufgabe 6 „Vorgehensmodell für eine Vereins-App“
- [x] **12.7.I7** agile Softwareentwicklung: agiles Manifest, agile Methoden (z. B. User Stories, Tasks, Project Board, Sprints, Retrospektive); iterativ inkrementelle Softwareentwicklung
  - Praktische Softwareentwicklung: Heft „Vorgehensmodelle“
  - Praktische Softwareentwicklung: Animation „Wasserfall oder agil“
  - Praktische Softwareentwicklung: Aufgabe 6 „Vorgehensmodell für eine Vereins-App“
- [x] **12.7.I8** Testen: z. B. manuelles Überprüfen, automatisiertes Testen, Debuggen, Durchführen von Integrationstests
  - Praktische Softwareentwicklung: Heft „Testen“
  - Praktische Softwareentwicklung: Aufgabe 2 „Testfälle finden“
  - Praktische Softwareentwicklung: Programmieren „Fehler mit Tests finden“
- [x] **12.7.I9** Refaktorierung: z. B. Erhöhung von Lesbarkeit und Verständlichkeit, Vermeidung von Redundanz, Erweiterbarkeit
  - Praktische Softwareentwicklung: Heft „Refaktorieren“
  - Praktische Softwareentwicklung: Aufgabe 4 „Code verbessern“
- [x] **12.7.I10** Dokumentation: Projektdokumentation gemäß dem gewählten Vorgehensmodell, Dokumentation des Quellcodes
  - Praktische Softwareentwicklung: Heft „Dokumentation“
  - Praktische Softwareentwicklung: Aufgabe 7 „Projekt mit fremden Daten“

## 13.1 Internet der Dinge (ca. 15 Std.), in der App 13/2

### Kompetenzerwartungen

- [x] **13.1.K1** erläutern den Begriff Internet der Dinge (IoT, Internet of Things) und beschreiben Einsatzmöglichkeiten von IoT-Systemen, z. B. Smarthome.
  - Internet der Dinge: Heft „Was ist das Internet der Dinge?“
  - Internet der Dinge: Animation „Smarthome Schritt für Schritt“
  - Internet der Dinge: Aufgabe 1 „Smarter Garten“
  - Internet der Dinge: Aufgabe 5 „Vernetzte Bushaltestellen“
- [x] **13.1.K2** entwickeln Anwendungen für eine Physical-Computing-Plattform, z. B. zur Erfassung von Messdaten mit Sensoren und zur Steuerung von Aktoren.
  - Internet der Dinge: Heft „Physical Computing“
  - Internet der Dinge: Animation „Heizung regeln“
  - Internet der Dinge: Aufgabe 3 „Programm für die Messstation“
  - Internet der Dinge: Programmieren „Heizung mit zwei Schwellen“
- [x] **13.1.K3** entwickeln im Team eine Client-Server-Anwendung in einem lokalen Netzwerk unter Verwendung einer Physical-Computing-Plattform, um Daten zu erfassen, zu verarbeiten, darzustellen und (persistent) zu speichern, z. B. mithilfe eines Datenbankservers. Dabei verwenden sie geeignete Protokolle.
  - Internet der Dinge: Heft „Client und Server im lokalen Netz“
  - Internet der Dinge: Animation „Smarthome Schritt für Schritt“
  - Internet der Dinge: Aufgabe 2 „Protokoll festlegen“
  - Internet der Dinge: Aufgabe 3 „Programm für die Messstation“
  - Internet der Dinge: Programmieren „Nachrichten lesen und schreiben“
- [x] **13.1.K4** analysieren IoT-Systeme, die auch außerhalb eines lokalen Netzwerks erreichbar sind, insbesondere im Hinblick auf mögliche Angriffsszenarien.
  - Internet der Dinge: Heft „Von außen erreichbar: Angriffsszenarien“
  - Internet der Dinge: Animation „Smarthome Schritt für Schritt“
  - Internet der Dinge: Aufgabe 4 „Fernzugriff planen“
  - Internet der Dinge: Aufgabe 5 „Vernetzte Bushaltestellen“
- [x] **13.1.K5** erweitern ihre entwickelte Client-Server-Anwendung zu einem einfachen IoT-System, auf das auch von außerhalb des lokalen Netzwerks zugegriffen werden kann, und ergreifen dabei Sicherheitsmaßnahmen zum Schutz vor möglichen Angriffen.
  - Internet der Dinge: Heft „Sicher von außen zugreifen“
  - Internet der Dinge: Animation „Smarthome Schritt für Schritt“
  - Internet der Dinge: Aufgabe 4 „Fernzugriff planen“
  - Internet der Dinge: Aufgabe 5 „Vernetzte Bushaltestellen“
  - Internet der Dinge: Programmieren „Zugang absichern“
- [x] **13.1.K6** erläutern Chancen und Risiken des Internets der Dinge aus individueller und gesellschaftlicher Sicht. Dabei reflektieren sie insbesondere ihren eigenen Umgang mit IoT-Systemen.
  - Internet der Dinge: Heft „Chancen und Risiken“
  - Internet der Dinge: Aufgabe 6 „Fitnessuhr und Krankenkasse“

### Inhalte zu den Kompetenzen

- [x] **13.1.I1** Internet der Dinge (IoT, Internet of Things): u. a. Sensoren, Aktoren, Client, Server
  - Internet der Dinge: Heft „Was ist das Internet der Dinge?“
  - Internet der Dinge: Aufgabe 1 „Smarter Garten“
  - Internet der Dinge: Aufgabe 5 „Vernetzte Bushaltestellen“
- [x] **13.1.I2** Sicherheitsmaßnahmen: organisatorisch (z. B. Richtlinien, Passwortregeln), technisch (z. B. Antivirensoftware, Firewall, Verschlüsselung, Sandbox), physisch, z. B. Zugangskontrolle
  - Internet der Dinge: Heft „Sicher von außen zugreifen“
  - Internet der Dinge: Aufgabe 4 „Fernzugriff planen“
  - Internet der Dinge: Aufgabe 5 „Vernetzte Bushaltestellen“
  - Internet der Dinge: Programmieren „Zugang absichern“

## 13.2 Künstliche Intelligenz (ca. 34 Std.), in der App 13/2

### Kompetenzerwartungen

- [x] **13.2.K1** erstellen eine Wissensbasis zu einem abgeschlossenen System der realen Welt (z. B. Stammbaum) durch die Angabe von Fakten und Regeln. Dabei verwenden sie auch rekursive Beschreibungen.
  - Künstliche Intelligenz: Heft „Zwei Wege zur KI“
  - Künstliche Intelligenz: Aufgabe 1 „Bahnstrecken als Wissensbasis“
- [x] **13.2.K2** entwerfen Anfragen an eine Wissensbasis mithilfe eines Softwaresystems zur Lösung von Fragestellungen, z. B. Färbung von Landkarten, logische Rätsel.
  - Künstliche Intelligenz: Heft „Anfragen“
  - Künstliche Intelligenz: Animation „Inferenzmaschine“
  - Künstliche Intelligenz: Aufgabe 1 „Bahnstrecken als Wissensbasis“
  - Künstliche Intelligenz: Aufgabe 5 „Rätsel mit Backtracking“
- [x] **13.2.K3** untersuchen und beschreiben an Beispielen die Strategie der automatisierten Ableitung von Aussagen durch eine Inferenzmaschine.
  - Künstliche Intelligenz: Heft „Wie die Inferenzmaschine arbeitet“
  - Künstliche Intelligenz: Animation „Inferenzmaschine“
  - Künstliche Intelligenz: Aufgabe 5 „Rätsel mit Backtracking“
- [x] **13.2.K4** erklären den prinzipiellen Aufbau eines künstlichen neuronalen Netzes, führen an einfachen Beispielen eine Forward Propagation zu gegebenen Eingabewerten durch und beschreiben die Zielsetzung der Fehlerrückführung.
  - Künstliche Intelligenz: Heft „Künstliche neuronale Netze“
  - Künstliche Intelligenz: Animation „Neuronales Netz“
  - Künstliche Intelligenz: Aufgabe 2 „Forward Propagation“
  - Künstliche Intelligenz: Aufgabe 6 „Obst sortieren“
  - Künstliche Intelligenz: Programmieren „Ein Neuron“
  - Künstliche Intelligenz: Programmieren „Forward Propagation“
- [x] **13.2.K5** analysieren unter Verwendung einer geeigneten Software den Einfluss von Trainingsdaten und Hyperparametern, insbesondere der Anzahl von Schichten und Neuronen, auf den Lernerfolg künstlicher neuronaler Netze.
  - Künstliche Intelligenz: Heft „Trainingsdaten und Hyperparameter“
  - Künstliche Intelligenz: Animation „Neuronales Netz“
  - Künstliche Intelligenz: Aufgabe 6 „Obst sortieren“
- [x] **13.2.K6** beschreiben die Funktionsweise des k-Means-Algorithmus als Beispiel unüberwachten Lernens und implementieren diesen für ein Beispiel.
  - Künstliche Intelligenz: Heft „k-Means“
  - Künstliche Intelligenz: Animation „k-Means“
  - Künstliche Intelligenz: Aufgabe 3 „k-Means mit schlechtem Start“
  - Künstliche Intelligenz: Aufgabe 4 „Rohdaten aufbereiten und gruppieren“
  - Künstliche Intelligenz: Programmieren „k-Means“
- [x] **13.2.K7** analysieren für verschiedene Eingabedaten die Ergebnisse, die der k-Means-Algorithmus in Abhängigkeit von k liefert.
  - Künstliche Intelligenz: Heft „Einfluss von k und den Startzentren“
  - Künstliche Intelligenz: Animation „k-Means“
  - Künstliche Intelligenz: Aufgabe 3 „k-Means mit schlechtem Start“
- [x] **13.2.K8** erläutern die Grundprinzipien überwachten Lernens (supervised learning), unüberwachten Lernens (unsupervised learning) und bestärkenden Lernens (reinforcement learning).
  - Künstliche Intelligenz: Heft „Drei Arten des maschinellen Lernens“
  - Künstliche Intelligenz: Aufgabe 4 „Rohdaten aufbereiten und gruppieren“
  - Künstliche Intelligenz: Aufgabe 6 „Obst sortieren“
- [x] **13.2.K9** wenden ein maschinelles Lernverfahren auf eine Problemstellung an. Mithilfe geeigneter Softwaresysteme bereiten sie dabei je nach Verfahren Daten vor, variieren Parameter und interpretieren und bewerten ihre Ergebnisse.
  - Künstliche Intelligenz: Heft „Ein Lernverfahren anwenden“
  - Künstliche Intelligenz: Animation „k-Means“
  - Künstliche Intelligenz: Aufgabe 4 „Rohdaten aufbereiten und gruppieren“
  - Künstliche Intelligenz: Aufgabe 6 „Obst sortieren“
- [x] **13.2.K10** nehmen zu aktuellen Einsatzmöglichkeiten des maschinellen Lernens (z. B. Gesichtserkennung, Clustering von Kundendaten zu Marketingzwecken) Stellung, indem sie Chancen und Risiken beschreiben und diese hinsichtlich individueller und gesellschaftlicher Verantwortung bewerten.
  - Künstliche Intelligenz: Heft „Chancen, Risiken und Verantwortung“
  - Künstliche Intelligenz: Aufgabe 7 „Stellungnahme: Gesichtserkennung am Schultor“

### Inhalte zu den Kompetenzen

- [x] **13.2.I1** wissensbasiertes System: Wissensbasis (Prädikat, Fakt, Regel), Inferenzmaschine
  - Künstliche Intelligenz: Heft „Zwei Wege zur KI“
  - Künstliche Intelligenz: Animation „Inferenzmaschine“
  - Künstliche Intelligenz: Aufgabe 1 „Bahnstrecken als Wissensbasis“
- [x] **13.2.I2** neuronales Netz: Ein-, Ausgabeschicht, verdeckte Schicht, Gewichte; Forward Propagation und Fehlerrückführung (Backpropagation), Kostenfunktion
  - Künstliche Intelligenz: Heft „Künstliche neuronale Netze“
  - Künstliche Intelligenz: Animation „Neuronales Netz“
  - Künstliche Intelligenz: Aufgabe 2 „Forward Propagation“
  - Künstliche Intelligenz: Aufgabe 6 „Obst sortieren“
  - Künstliche Intelligenz: Programmieren „Forward Propagation“
- [x] **13.2.I3** Clustering, k-Means-Algorithmus
  - Künstliche Intelligenz: Heft „k-Means“
  - Künstliche Intelligenz: Animation „k-Means“
  - Künstliche Intelligenz: Aufgabe 3 „k-Means mit schlechtem Start“
  - Künstliche Intelligenz: Programmieren „k-Means“
- [x] **13.2.I4** maschinelles Lernen: überwachtes Lernen (supervised learning), unüberwachtes Lernen (unsupervised learning), bestärkendes Lernen (reinforcement learning)
  - Künstliche Intelligenz: Heft „Drei Arten des maschinellen Lernens“
- [x] **13.2.I5** ethische Fragen bei Künstlicher Intelligenz
  - Künstliche Intelligenz: Heft „Chancen, Risiken und Verantwortung“
  - Künstliche Intelligenz: Aufgabe 7 „Stellungnahme: Gesichtserkennung am Schultor“

## 13.3 Formale Sprachen und Automaten (ca. 24 Std.), in der App 13/1

### Kompetenzerwartungen

- [x] **13.3.K1** untersuchen formale Sprachen aus ihrem Alltag (z. B. Autokennzeichen, E-Mail-Adressen, Gleitkommazahlen) und formulieren Regeln, nach denen die Menge der Wörter der jeweiligen Sprache gebildet wird.
  - Formale Sprachen und Automaten: Heft „Formale Sprachen“
  - Formale Sprachen und Automaten: Aufgabe 1 „Kennzeichen als EBNF“
  - Formale Sprachen und Automaten: Aufgabe 5 „Sprache einer Heizungssteuerung“
- [x] **13.3.K2** definieren Grammatiken zur Erzeugung formaler Sprachen. Für geeignete Grammatiken verwenden sie zur Notation der Produktionsregeln insbesondere die Erweiterte Backus-Naur-Form (EBNF) und Syntaxdiagramme.
  - Formale Sprachen und Automaten: Heft „Grammatik“
  - Formale Sprachen und Automaten: Animation „EBNF und Syntaxdiagramm“
  - Formale Sprachen und Automaten: Aufgabe 1 „Kennzeichen als EBNF“
  - Formale Sprachen und Automaten: Aufgabe 5 „Sprache einer Heizungssteuerung“
- [x] **13.3.K3** entwerfen zum Erkennen regulärer Sprachen endliche Automaten.
  - Formale Sprachen und Automaten: Heft „Endliche Automaten“
  - Formale Sprachen und Automaten: Animation „Automat selber bauen“
  - Formale Sprachen und Automaten: Aufgabe 2 „Gerade Anzahl“
  - Formale Sprachen und Automaten: Aufgabe 3 „Automat für Gleitkommazahlen“
  - Formale Sprachen und Automaten: Aufgabe 5 „Sprache einer Heizungssteuerung“
- [x] **13.3.K4** implementieren deterministische endliche Automaten zur automatisierten Überprüfung der Zugehörigkeit von Wörtern zu einer regulären Sprache.
  - Formale Sprachen und Automaten: Heft „Umsetzung in Java“
  - Formale Sprachen und Automaten: Aufgabe 3 „Automat für Gleitkommazahlen“
  - Formale Sprachen und Automaten: Programmieren „Automat für Gleitkommazahlen“
  - Formale Sprachen und Automaten: Programmieren „Ein Automat für alle Sprachen“
- [x] **13.3.K5** erläutern das Konzept des Nichtdeterminismus bei Automaten anhand geeigneter Beispiele.
  - Formale Sprachen und Automaten: Heft „Deterministisch oder nicht?“
  - Formale Sprachen und Automaten: Animation „Automat selber bauen“
  - Formale Sprachen und Automaten: Aufgabe 4 „Vom NEA zum DEA“
- [x] **13.3.K6** erläutern anhand von Beispielen wie beliebig tief geschachtelten Klammerausdrücken, dass es Sprachen gibt, die nicht regulär sind. Damit wird ihnen bewusst, dass für die automatisierte Verarbeitung von nicht regulären Sprachen, wie z. B. höheren Programmiersprachen, das Modell des endlichen Automaten nicht ausreicht.
  - Formale Sprachen und Automaten: Heft „Grenzen: nicht reguläre Sprachen“
  - Formale Sprachen und Automaten: Aufgabe 6 „Palindrome“
- [x] **13.3.K7** beschreiben das Modell der Turingmaschine und erläutern anhand von Beispielen ihre Funktionsweise bei der Erkennung von Sprachen.
  - Formale Sprachen und Automaten: Heft „Turingmaschine“
  - Formale Sprachen und Automaten: Animation „Turingmaschine selber bauen“
  - Formale Sprachen und Automaten: Aufgabe 6 „Palindrome“
  - Formale Sprachen und Automaten: Programmieren „Turingmaschine simulieren“
- [x] **13.3.K8** entwerfen Turingmaschinen für einfache Beispiele Turing-erkennbarer Sprachen.
  - Formale Sprachen und Automaten: Heft „Turingmaschine“
  - Formale Sprachen und Automaten: Animation „Turingmaschine selber bauen“
  - Formale Sprachen und Automaten: Aufgabe 6 „Palindrome“

### Inhalte zu den Kompetenzen

- [x] **13.3.I1** formale Sprache als Menge von Wörtern über einem Alphabet: Zeichen, Alphabet (Zeichenvorrat), Wort (Zeichenkette), Syntax, Semantik
  - Formale Sprachen und Automaten: Heft „Formale Sprachen“
- [x] **13.3.I2** Grammatik: Terminal, Nichtterminal, Produktionsregel, Startsymbol
  - Formale Sprachen und Automaten: Heft „Grammatik“
  - Formale Sprachen und Automaten: Aufgabe 5 „Sprache einer Heizungssteuerung“
- [x] **13.3.I3** Notation formaler Sprachen: u. a. Syntaxdiagramm und Erweiterte Backus-Naur-Form (EBNF)
  - Formale Sprachen und Automaten: Heft „EBNF und Syntaxdiagramm“
  - Formale Sprachen und Automaten: Animation „EBNF und Syntaxdiagramm“
  - Formale Sprachen und Automaten: Aufgabe 1 „Kennzeichen als EBNF“
- [x] **13.3.I4** Ableitung eines Wortes einer formalen Sprache als Folge von Regelanwendungen; Ableitungsbaum
  - Formale Sprachen und Automaten: Heft „Ableitung und Ableitungsbaum“
  - Formale Sprachen und Automaten: Aufgabe 5 „Sprache einer Heizungssteuerung“
- [x] **13.3.I5** endlicher Automat: Zustandsmenge, Eingabealphabet, Zustandsübergang, Startzustand, Endzustand, Fehlerzustand (Fangzustand); reguläre Sprache
  - Formale Sprachen und Automaten: Heft „Endliche Automaten“
  - Formale Sprachen und Automaten: Animation „Automat selber bauen“
  - Formale Sprachen und Automaten: Aufgabe 2 „Gerade Anzahl“
  - Formale Sprachen und Automaten: Aufgabe 3 „Automat für Gleitkommazahlen“
  - Formale Sprachen und Automaten: Programmieren „Ein Automat für alle Sprachen“
- [x] **13.3.I6** Automat: deterministisch, nichtdeterministisch
  - Formale Sprachen und Automaten: Heft „Deterministisch oder nicht?“
  - Formale Sprachen und Automaten: Animation „Automat selber bauen“
  - Formale Sprachen und Automaten: Aufgabe 4 „Vom NEA zum DEA“
- [x] **13.3.I7** Turingmaschine: Zustandsmenge, Eingabealphabet, Bandalphabet, Zustandsübergang, Konfiguration; Turing-erkennbare Sprache
  - Formale Sprachen und Automaten: Heft „Turingmaschine“
  - Formale Sprachen und Automaten: Animation „Turingmaschine selber bauen“
  - Formale Sprachen und Automaten: Aufgabe 6 „Palindrome“
  - Formale Sprachen und Automaten: Programmieren „Turingmaschine simulieren“

## 13.4 Algorithmen, Komplexität und Berechenbarkeit (ca. 32 Std.), in der App 13/1

### Kompetenzerwartungen

- [x] **13.4.K1** erläutern den Begriff Turing-Berechenbarkeit und zeigen für einfache Funktionen (z. B. Inkrement einer Binärzahl, Summe binärer Zahlen) durch Angabe einer passenden Turingmaschine, dass diese Funktionen Turing-berechenbar sind. Sie präzisieren den Algorithmusbegriff und nennen die Äquivalenz verschiedener Berechnungsmodelle (Church-Turing-These).
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Was ist ein Algorithmus?“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 5 „Turingmaschine verdoppelt“
- [x] **13.4.K2** bewerten durch Zeitmessungen und Zählverfahren (z. B. Zählen der Aufrufe bei der Ausführung rekursiver Algorithmen, Zählen der zeitkritischen Anweisungen) den Laufzeitaufwand von Algorithmen.
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Laufzeit bestimmen“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Bubblesort und Mergesort“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 1 „Sortieren von Hand“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 2 „Laufzeitklassen bestimmen“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 3 „Messreihe und Problemkomplexität“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 6 „Rekursive Aufrufe zählen“
  - Algorithmen, Komplexität und Berechenbarkeit: Programmieren „Bubblesort mit Zähler“
- [x] **13.4.K3** beschreiben das asymptotische Laufzeitverhalten von Algorithmen unter Verwendung der Landau-Notation.
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Landau-Notation“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Landau-Notation“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 2 „Laufzeitklassen bestimmen“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 6 „Rekursive Aufrufe zählen“
- [x] **13.4.K4** begründen, dass ein hoher Laufzeitaufwand sicherheitsrelevant sein kann, z. B. bei der Ermittlung eines Passworts mit dem Brute-Force-Verfahren.
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Hoher Aufwand als Schutz“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 6 „Rekursive Aufrufe zählen“
- [x] **13.4.K5** entwerfen Algorithmen zur Lösung von Problemen und implementieren ausgewählte Beispiele. Dazu wenden sie geeignete Strategien an, wählen passende Datenstrukturen und nutzen ggf. die Möglichkeit, ein Problem auf ein anderes zurückzuführen (z. B. das SAT-Problem auf das Cliquenproblem); sie betrachten dabei auch Algorithmen, die Näherungslösungen liefern, z. B. zur Lösung des Handlungsreisendenproblems.
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Lösungsstrategien“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Rucksackproblem“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Rundreise“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 4 „Greedy scheitert“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 7 „SAT, Clique und Halteproblem“
  - Algorithmen, Komplexität und Berechenbarkeit: Programmieren „Mergesort“
  - Algorithmen, Komplexität und Berechenbarkeit: Programmieren „Rucksack“
- [x] **13.4.K6** vergleichen und beurteilen Algorithmen zur Lösung eines Problems u. a. hinsichtlich des Laufzeitverhaltens und schätzen die Komplexität des betrachteten Problems ab.
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Sortieren“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Bubblesort und Mergesort“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 3 „Messreihe und Problemkomplexität“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 4 „Greedy scheitert“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 6 „Rekursive Aufrufe zählen“
- [x] **13.4.K7** beschreiben die Definition der Komplexitätsklassen P und NP sowie die Bedeutung der Fragestellung P≟NP, insbesondere für moderne Verschlüsselungsverfahren.
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „P und NP“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 7 „SAT, Clique und Halteproblem“
- [x] **13.4.K8** erläutern das Halteproblem als Beispiel für Probleme, die nicht berechenbar sind.
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Das Halteproblem“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 7 „SAT, Clique und Halteproblem“

### Inhalte zu den Kompetenzen

- [x] **13.4.I1** Berechenbarkeit: Turing-berechenbar, Algorithmus, Church-Turing-These
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Was ist ein Algorithmus?“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 5 „Turingmaschine verdoppelt“
- [x] **13.4.I2** Laufzeitaufwand von Algorithmen (linear, quadratisch als Beispiele für polynomiales Laufzeitverhalten, exponentiell, logarithmisch), Best Case, Average Case, Worst Case
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Laufzeit bestimmen“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Landau-Notation“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 3 „Messreihe und Problemkomplexität“
- [x] **13.4.I3** Algorithmen: u. a. die Sortieralgorithmen Bubblesort, Mergesort
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Sortieren“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Bubblesort und Mergesort“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 1 „Sortieren von Hand“
  - Algorithmen, Komplexität und Berechenbarkeit: Programmieren „Bubblesort mit Zähler“
  - Algorithmen, Komplexität und Berechenbarkeit: Programmieren „Mergesort“
- [x] **13.4.I4** Landausche O-Notation
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Landau-Notation“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Landau-Notation“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 2 „Laufzeitklassen bestimmen“
- [x] **13.4.I5** Lösungsstrategien: Brute-Force, Greedy, Divide and Conquer, Zurückführen auf ein bereits gelöstes Problem
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Lösungsstrategien“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Rucksackproblem“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 4 „Greedy scheitert“
  - Algorithmen, Komplexität und Berechenbarkeit: Programmieren „Rucksack“
- [x] **13.4.I6** Probleme: Sortierproblem, SAT-Problem, Handlungsreisendenproblem, Rucksackproblem, Cliquenproblem
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Lösungsstrategien“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Rucksackproblem“
  - Algorithmen, Komplexität und Berechenbarkeit: Animation „Rundreise“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 4 „Greedy scheitert“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 7 „SAT, Clique und Halteproblem“
  - Algorithmen, Komplexität und Berechenbarkeit: Programmieren „Rucksack“
- [x] **13.4.I7** Komplexität von Problemen, Komplexität von Algorithmen
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Sortieren“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 3 „Messreihe und Problemkomplexität“
- [x] **13.4.I8** Mengen P und NP
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „P und NP“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 7 „SAT, Clique und Halteproblem“
- [x] **13.4.I9** Halteproblem
  - Algorithmen, Komplexität und Berechenbarkeit: Heft „Das Halteproblem“
  - Algorithmen, Komplexität und Berechenbarkeit: Aufgabe 7 „SAT, Clique und Halteproblem“

# Mathematik (erhöhtes Anforderungsniveau)

## 12.1-1 Ganzrationale Funktionen (mit Parametern) (ca. 8 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.1-1.K1** analysieren ganzrationale Funktionen, insbesondere solche mit Parametern, hinsichtlich ihrer Eigenschaften durch flexible und reflektierte Nutzung der Methoden der Differentialrechnung. Bei der Untersuchung von Funktionenscharen verwenden sie auch eine dynamische Mathematiksoftware.
  - Ganzrationale Funktionen und Stammfunktionen: Heft „Eigenschaften mit der Ableitung untersuchen“
  - Ganzrationale Funktionen und Stammfunktionen: Animation „Funktionenschar“
  - Ganzrationale Funktionen und Stammfunktionen: Aufgabe 1 „Kurvendiskussion ohne Parameter“
  - Ganzrationale Funktionen und Stammfunktionen: Aufgabe 3 „Schar mit wandernden Tiefpunkten“
  - Ganzrationale Funktionen und Stammfunktionen: Aufgabe 5 „Anzahl der Nullstellen in einer Schar“
  - Ganzrationale Funktionen und Stammfunktionen: Aufgabe 6 „Eigenschaften begründen statt rechnen“
- [x] **12.1-1.K2** schließen aus dem Graphen einer Funktion auf den Graphen einer zugehörigen Stammfunktion und begründen ihre Vorgehensweise. Bei ganzrationalen Funktionen ermitteln sie zusätzlich aus dem Funktionsterm die Terme zugehöriger Stammfunktionen.
  - Ganzrationale Funktionen und Stammfunktionen: Heft „Stammfunktionen“
  - Ganzrationale Funktionen und Stammfunktionen: Animation „Von f zur Stammfunktion F“
  - Ganzrationale Funktionen und Stammfunktionen: Aufgabe 2 „Stammfunktionen angeben“
  - Ganzrationale Funktionen und Stammfunktionen: Aufgabe 4 „Vom Graphen von f zum Graphen von F“
  - Ganzrationale Funktionen und Stammfunktionen: Aufgabe 6 „Eigenschaften begründen statt rechnen“

## 12.1-2 Natürliche Exponentialfunktion (ca. 20 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.1-2.K1** verstehen die natürliche Exponentialfunktion als eine Funktion, bei der der Funktionsterm und der Term der Ableitungsfunktion übereinstimmen. Auf der Grundlage eines gefestigten Verständnisses von Termstrukturen differenzieren sie damit unter Nutzung von Produkt- und Kettenregel auch geeignete Verknüpfungen der Exponentialfunktion mit ganzrationalen Funktionen.
  - Natürliche Exponentialfunktion: Heft „Die Funktion, die ihre eigene Ableitung ist“
  - Natürliche Exponentialfunktion: Animation „Funktion und Steigung bei Exponentialfunktionen“
  - Natürliche Exponentialfunktion: Aufgabe 1 „Ableiten und Gleichungen lösen“
- [x] **12.1-2.K2** machen durch einen Vergleich des Wachstums von Exponential- und Potenzfunktion die Grenzwerte Limes von x^n/e^x für x gegen +∞ und Limes von x^n*e^x für x gegen −∞ plausibel.
  - Natürliche Exponentialfunktion: Heft „Exponentialfunktion gegen Potenz“
  - Natürliche Exponentialfunktion: Animation „Wer wächst schneller?“
  - Natürliche Exponentialfunktion: Aufgabe 3 „Kurvendiskussion mit e-Funktion“
- [x] **12.1-2.K3** untersuchen gezielt auch mit den Methoden der Differentialrechnung geeignete Verknüpfungen der natürlichen Exponentialfunktion mit ganzrationalen Funktionen hinsichtlich deren Eigenschaften. Sie lösen dabei auftretende Exponentialgleichungen unter Rückgriff auf ihre in der Jahrgangsstufe 10 erworbenen Kenntnisse und verwenden dabei den natürlichen Logarithmus. Insbesondere im Fall vorliegender Parameter nutzen sie zur Untersuchung und Veranschaulichung auch eine dynamische Mathematiksoftware.
  - Natürliche Exponentialfunktion: Heft „Verknüpfungen untersuchen“
  - Natürliche Exponentialfunktion: Animation „Schar mit e-Funktion“
  - Natürliche Exponentialfunktion: Aufgabe 1 „Ableiten und Gleichungen lösen“
  - Natürliche Exponentialfunktion: Aufgabe 3 „Kurvendiskussion mit e-Funktion“
  - Natürliche Exponentialfunktion: Aufgabe 4 „Schar mit e-Funktion“
  - Natürliche Exponentialfunktion: Aufgabe 5 „Wirkstoff in Tablettenform“
- [x] **12.1-2.K4** lösen Problemstellungen in Sachkontexten, insbesondere im Rahmen der Modellierung von Wachstums- und Abklingvorgängen, und führen dabei auch beliebige Exponentialfunktionen auf die natürliche Exponentialfunktion zurück. Sie nutzen ihre Ergebnisse für eine fundierte Bewertung von Sachverhalten.
  - Natürliche Exponentialfunktion: Heft „Wachstum und Zerfall“
  - Natürliche Exponentialfunktion: Animation „Wachstum und Zerfall“
  - Natürliche Exponentialfunktion: Aufgabe 2 „Koffein im Blut“
  - Natürliche Exponentialfunktion: Aufgabe 5 „Wirkstoff in Tablettenform“
  - Natürliche Exponentialfunktion: Aufgabe 6 „Zwei Bakterienkulturen“

## 12.1-3 Sinus- und Kosinusfunktion (ca. 5 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.1-3.K1** machen die Ableitungsfunktion der Sinusfunktion und die der Kosinusfunktion anhand graphischer Überlegungen plausibel.
  - Sinus- und Kosinusfunktion: Heft „Die Ableitung von Sinus und Kosinus“
  - Sinus- und Kosinusfunktion: Animation „Steigung der Sinuskurve“
  - Sinus- und Kosinusfunktion: Aufgabe 2 „Ableitung graphisch begründen“
  - Sinus- und Kosinusfunktion: Aufgabe 5 „Schar mit linearem Anteil“
- [x] **12.1-3.K2** untersuchen einfache Verknüpfungen der Sinus- bzw. Kosinusfunktion insbesondere mit linearen Funktionen nun auch mit den Methoden der Differentialrechnung.
  - Sinus- und Kosinusfunktion: Heft „Die allgemeine Sinusfunktion“
  - Sinus- und Kosinusfunktion: Animation „Amplitude, Periode, Verschiebung“
  - Sinus- und Kosinusfunktion: Aufgabe 1 „Ableitungen und Stammfunktionen“
  - Sinus- und Kosinusfunktion: Aufgabe 3 „Gerade plus Welle“
  - Sinus- und Kosinusfunktion: Aufgabe 4 „Ebbe und Flut“
  - Sinus- und Kosinusfunktion: Aufgabe 5 „Schar mit linearem Anteil“
  - Sinus- und Kosinusfunktion: Aufgabe 6 „Riesenrad“

## 12.2 Zufallsgrößen und Binomialverteilung (ca. 22 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.2.K1** formulieren eine axiomatische Definition von Wahrscheinlichkeit und folgern aus den Axiomen weitere Aussagen über Wahrscheinlichkeiten. Sie vergleichen diesen Wahrscheinlichkeitsbegriff mit anderen Ansätzen zur Begriffsdefinition, z. B. Laplace'scher, frequentistischer oder subjektiver Wahrscheinlichkeitsbegriff.
  - Zufallsgrößen und Binomialverteilung: Heft „Was ist Wahrscheinlichkeit?“
  - Zufallsgrößen und Binomialverteilung: Aufgabe 3 „Folgerungen aus den Axiomen“
- [x] **12.2.K2** erläutern die Begriffe Zufallsgröße, Wahrscheinlichkeitsverteilung sowie kumulative Wahrscheinlichkeitsverteilung und veranschaulichen die Wahrscheinlichkeitsverteilungen von Zufallsgrößen, z. B. durch Säulendiagramme oder Histogramme mit Rechtecksbreite 1. Sie bestimmen Erwartungswerte, Varianzen und Standardabweichungen und interpretieren diese.
  - Zufallsgrößen und Binomialverteilung: Heft „Zufallsgrößen“
  - Zufallsgrößen und Binomialverteilung: Aufgabe 1 „Verteilung und Erwartungswert“
- [x] **12.2.K3** führen Sachsituationen durch Analogiebildung auf die Urnenmodelle „Ziehen mit Zurücklegen“ bzw. „Ziehen ohne Zurücklegen“ zurück, um die Anzahl möglicher Ergebnisse auch unter Zuhilfenahme von Binomialkoeffizienten zu bestimmen. In diesen Fällen berechnen sie damit verbundene Wahrscheinlichkeiten.
  - Zufallsgrößen und Binomialverteilung: Heft „Zählen mit Urnenmodellen“
  - Zufallsgrößen und Binomialverteilung: Aufgabe 2 „Zählen mit dem Urnenmodell“
  - Zufallsgrößen und Binomialverteilung: Aufgabe 6 „Prüfung einer Lieferung“
- [x] **12.2.K4** modellieren Sachzusammenhänge mit Bernoulli-Ketten und verwenden die Binomialverteilung bei der Berechnung von Wahrscheinlichkeiten. Dabei nutzen sie auch die Summenschreibweise unter Verwendung des Symbols ∑.
  - Zufallsgrößen und Binomialverteilung: Heft „Bernoulli-Ketten“
  - Zufallsgrößen und Binomialverteilung: Animation „Binomialverteilung“
  - Zufallsgrößen und Binomialverteilung: Aufgabe 4 „Freiwürfe“
  - Zufallsgrößen und Binomialverteilung: Aufgabe 5 „Überbuchung“
  - Zufallsgrößen und Binomialverteilung: Aufgabe 6 „Prüfung einer Lieferung“
- [x] **12.2.K5** berechnen mithilfe der Parameter der Binomialverteilung den Erwartungswert und die Standardabweichung einer binomialverteilten Zufallsgröße und beschreiben – auch unter Nutzung einer dynamischen Mathematiksoftware – den Einfluss der Parameter auf die grafische Darstellung der Binomialverteilung.
  - Zufallsgrößen und Binomialverteilung: Heft „Form der Binomialverteilung“
  - Zufallsgrößen und Binomialverteilung: Animation „Binomialverteilung“
  - Zufallsgrößen und Binomialverteilung: Aufgabe 4 „Freiwürfe“
  - Zufallsgrößen und Binomialverteilung: Aufgabe 5 „Überbuchung“

## 12.3 Einseitiger Signifikanztest (bei als binomialverteilt angenommenen Merkmalen) (ca. 8 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.3.K1** beschreiben anhand eines Beispiels das grundsätzliche Vorgehen bei einem einseitigen Signifikanztest und grenzen dabei auch die Statistik von der Wahrscheinlichkeitsrechnung ab. Sie erläutern, inwiefern die Zielsetzung des Tests die Wahl der Nullhypothese beeinflusst.
  - Einseitiger Signifikanztest: Heft „Von der Stichprobe auf das Ganze schließen“
  - Einseitiger Signifikanztest: Aufgabe 1 „Hypothesen und Fehler benennen“
  - Einseitiger Signifikanztest: Aufgabe 4 „Umfrage vor der Wahl“
  - Einseitiger Signifikanztest: Aufgabe 5 „Neues Medikament“
  - Einseitiger Signifikanztest: Aufgabe 6 „Wer testet, wählt die Hypothese“
- [x] **12.3.K2** berechnen für einseitige Signifikanztests die Wahrscheinlichkeit für den Fehler erster Art sowie unter Annahme der Gültigkeit einer konkreten alternativen Hypothese die Wahrscheinlichkeit für den Fehler zweiter Art. Zur Veranschaulichung der beiden Fehlerwahrscheinlichkeiten nutzen sie eine geeignete Software.
  - Einseitiger Signifikanztest: Heft „Zwei mögliche Fehler“
  - Einseitiger Signifikanztest: Animation „Signifikanztest“
  - Einseitiger Signifikanztest: Aufgabe 1 „Hypothesen und Fehler benennen“
  - Einseitiger Signifikanztest: Aufgabe 2 „Fehler erster Art berechnen“
  - Einseitiger Signifikanztest: Aufgabe 3 „Ablehnungsbereich bestimmen“
  - Einseitiger Signifikanztest: Aufgabe 5 „Neues Medikament“
- [x] **12.3.K3** bestimmen bei gegebenem Signifikanzniveau den Ablehnungsbereich eines einseitigen Signifikanztests.
  - Einseitiger Signifikanztest: Heft „Ablehnungsbereich bestimmen“
  - Einseitiger Signifikanztest: Animation „Signifikanztest“
  - Einseitiger Signifikanztest: Aufgabe 3 „Ablehnungsbereich bestimmen“
  - Einseitiger Signifikanztest: Aufgabe 4 „Umfrage vor der Wahl“
  - Einseitiger Signifikanztest: Aufgabe 5 „Neues Medikament“
  - Einseitiger Signifikanztest: Aufgabe 6 „Wer testet, wählt die Hypothese“
- [x] **12.3.K4** interpretieren Ergebnisse einseitiger Signifikanztests im Sachzusammenhang (u. a. Umfragen vor Wahlen) und widerlegen Fehlinterpretationen. Sie erläutern insbesondere, dass ein Signifikanztest keine Aussage über die Wahrscheinlichkeit der Gültigkeit der Nullhypothese zulässt und was unter einem „signifikanten Ergebnis“ verstanden wird.
  - Einseitiger Signifikanztest: Heft „Ergebnisse richtig deuten“
  - Einseitiger Signifikanztest: Aufgabe 4 „Umfrage vor der Wahl“
  - Einseitiger Signifikanztest: Aufgabe 5 „Neues Medikament“
  - Einseitiger Signifikanztest: Aufgabe 6 „Wer testet, wählt die Hypothese“

## 12.4-1 Gebrochen-rationale Funktionen (ca. 12 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.4-1.K1** leiten einfache gebrochen-rationale Funktionen (d. h. Funktionen, bei denen sowohl Zähler- als auch Nennerpolynom höchstens den Grad 2 aufweisen und deren Funktionsterm in vollständig gekürzter Form vorliegt) ab; hierfür nutzen sie insbesondere die Quotientenregel.
  - Gebrochen-rationale Funktionen: Heft „Ableiten mit der Quotientenregel“
  - Gebrochen-rationale Funktionen: Aufgabe 1 „Quotientenregel üben“
  - Gebrochen-rationale Funktionen: Aufgabe 3 „Vollständige Untersuchung“
  - Gebrochen-rationale Funktionen: Aufgabe 5 „Durchschnittskosten“
  - Gebrochen-rationale Funktionen: Aufgabe 6 „Schar gebrochen-rationaler Funktionen“
- [x] **12.4-1.K2** wenden bei der Untersuchung einfacher gebrochen-rationaler Funktionen nun auch die Methoden der Differentialrechnung reflektiert an und nutzen dabei insbesondere in Fällen, in denen die Nullstellen der Ableitungsfunktionen nicht unmittelbar bestimmt werden können, eine dynamische Mathematiksoftware.
  - Gebrochen-rationale Funktionen: Heft „Untersuchen“
  - Gebrochen-rationale Funktionen: Animation „Asymptoten entdecken“
  - Gebrochen-rationale Funktionen: Aufgabe 2 „Asymptoten erkennen“
  - Gebrochen-rationale Funktionen: Aufgabe 3 „Vollständige Untersuchung“
  - Gebrochen-rationale Funktionen: Aufgabe 5 „Durchschnittskosten“
  - Gebrochen-rationale Funktionen: Aufgabe 6 „Schar gebrochen-rationaler Funktionen“
- [x] **12.4-1.K3** untersuchen u. a. mithilfe der Quotientenregel einfache Verknüpfungen von Funktionen bisher bekannter Funktionstypen.
  - Gebrochen-rationale Funktionen: Heft „Andere Verknüpfungen“
  - Gebrochen-rationale Funktionen: Aufgabe 4 „Mit e-Funktion im Quotienten“

## 12.4-2 Wurzelfunktion (ca. 9 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.4-2.K1** schließen mithilfe der strengen Monotonie auf die Umkehrbarkeit einer Funktion und erläutern insbesondere bei Quadrat- und Wurzelfunktion, wie die Graphen von Funktion und zugehöriger Umkehrfunktion auseinander hervorgehen. In einfachen Fällen bestimmen sie rechnerisch den Term der Umkehrfunktion.
  - Umkehrfunktion und Wurzelfunktion: Heft „Umkehrfunktion“
  - Umkehrfunktion und Wurzelfunktion: Animation „Funktion und Umkehrfunktion“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 2 „Umkehrfunktion bestimmen“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 5 „Sichtweite“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 6 „Umkehrbarkeit begründen“
- [x] **12.4-2.K2** leiten Potenzfunktionen mit rationalen Exponenten sowie Verknüpfungen dieser Potenzfunktionen mit Funktionen bisher bekannter Funktionstypen ab; hierfür nutzen sie flexibel die Produkt-, die Quotienten- und die Kettenregel.
  - Umkehrfunktion und Wurzelfunktion: Heft „Potenzen mit rationalen Exponenten ableiten“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 1 „Ableiten mit rationalen Exponenten“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 3 „Wurzelfunktion untersuchen“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 5 „Sichtweite“
- [x] **12.4-2.K3** untersuchen einfache Verknüpfungen der Wurzelfunktion mit Funktionen bisher bekannter Funktionstypen auch mit den Methoden der Differentialrechnung.
  - Umkehrfunktion und Wurzelfunktion: Heft „Verknüpfungen mit der Wurzelfunktion untersuchen“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 3 „Wurzelfunktion untersuchen“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 4 „Punkt mit kleinstem Abstand“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 5 „Sichtweite“
  - Umkehrfunktion und Wurzelfunktion: Aufgabe 6 „Umkehrbarkeit begründen“

## 12.4-3 Natürliche Logarithmusfunktion (ca. 8 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.4-3.K1** verstehen die natürliche Logarithmusfunktion als Umkehrfunktion der natürlichen Exponentialfunktion und nutzen diesen Zusammenhang, um den Funktionsterm der Ableitungsfunktion der natürlichen Logarithmusfunktion herzuleiten.
  - Natürliche Logarithmusfunktion: Heft „Umkehrfunktion der e-Funktion“
  - Natürliche Logarithmusfunktion: Animation „Steigung der ln-Kurve“
  - Natürliche Logarithmusfunktion: Aufgabe 1 „Ableiten“
  - Natürliche Logarithmusfunktion: Aufgabe 4 „Umkehrfunktion mit ln“
  - Natürliche Logarithmusfunktion: Aufgabe 6 „Lautstärke“
- [x] **12.4-3.K2** untersuchen in einfachen Fällen Verknüpfungen der natürlichen Logarithmusfunktion mit Funktionen bisher bekannter Funktionstypen auch mit den Methoden der Differentialrechnung und nutzen dabei auch die Rechenregeln für Logarithmen sowie die Grenzwerte Limes von ln(x)/x^n für x gegen +∞ und Limes von x^n*ln(x) für x gegen 0.
  - Natürliche Logarithmusfunktion: Heft „Rechenregeln und Gleichungen“
  - Natürliche Logarithmusfunktion: Aufgabe 1 „Ableiten“
  - Natürliche Logarithmusfunktion: Aufgabe 2 „Gleichungen und Definitionsmengen“
  - Natürliche Logarithmusfunktion: Aufgabe 3 „Kurvendiskussion“
  - Natürliche Logarithmusfunktion: Aufgabe 5 „Schar mit Logarithmus“
  - Natürliche Logarithmusfunktion: Aufgabe 6 „Lautstärke“

## 12.5 Grundlagen der Koordinatengeometrie im Raum (ca. 20 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.5.K1** stellen im dreidimensionalen kartesischen Koordinatensystem Punkte, Figuren sowie Körper dar. Sie begründen anhand der Koordinaten von Punkten die besondere Lage von Figuren im Koordinatensystem und beschreiben den Zusammenhang der Koordinaten von Punkten, die bezüglich der Koordinatenebenen, der Koordinatenachsen bzw. des Koordinatenursprungs symmetrisch liegen. Zur Weiterentwicklung ihrer räumlichen Vorstellung verwenden sie auch eine 3D-Geometriesoftware.
  - Koordinatengeometrie im Raum: Heft „Das Koordinatensystem im Raum“
  - Koordinatengeometrie im Raum: Animation „Vektoren im Raum“
  - Koordinatengeometrie im Raum: Aufgabe 1 „Punkte im Koordinatensystem“
  - Koordinatengeometrie im Raum: Aufgabe 6 „Würfel und Diagonalen“
- [x] **12.5.K2** bestimmen rechnerisch und grafisch Summen, Differenzen sowie skalare Vielfache von Vektoren im dreidimensionalen Raum. Dabei nutzen sie auch die Rechengesetze für Vektoren.
  - Koordinatengeometrie im Raum: Heft „Rechnen mit Vektoren“
  - Koordinatengeometrie im Raum: Animation „Vektoren im Raum“
  - Koordinatengeometrie im Raum: Aufgabe 2 „Rechnen mit Vektoren“
- [x] **12.5.K3** bestimmen mithilfe des Skalarprodukts Längen von Vektoren sowie Größen von Winkeln zwischen Vektoren und nutzen dies für Argumentationen an Figuren.
  - Koordinatengeometrie im Raum: Heft „Skalarprodukt: Längen und Winkel“
  - Koordinatengeometrie im Raum: Aufgabe 2 „Rechnen mit Vektoren“
  - Koordinatengeometrie im Raum: Aufgabe 3 „Dreieck untersuchen“
  - Koordinatengeometrie im Raum: Aufgabe 5 „Sonnensegel“
  - Koordinatengeometrie im Raum: Aufgabe 6 „Würfel und Diagonalen“
- [x] **12.5.K4** nutzen das Vektorprodukt, um einen zu zwei Vektoren orthogonalen Vektor zu bestimmen sowie um Flächeninhalte von Parallelogrammen und Dreiecken und – in Verbindung mit dem Skalarprodukt – Volumina geeigneter Körper zu berechnen.
  - Koordinatengeometrie im Raum: Heft „Vektorprodukt: Flächen und Volumina“
  - Koordinatengeometrie im Raum: Animation „Vektoren im Raum“
  - Koordinatengeometrie im Raum: Aufgabe 3 „Dreieck untersuchen“
  - Koordinatengeometrie im Raum: Aufgabe 4 „Pyramide“
  - Koordinatengeometrie im Raum: Aufgabe 5 „Sonnensegel“
- [x] **12.5.K5** wenden bei Berechnungen an geometrischen Körpern und Figuren – auch in Sachzusammenhängen – sowohl die grundlegenden Konzepte und Strategien aus der Unter- und Mittelstufe als auch die Vektorrechnung flexibel an und reflektieren unterschiedliche Lösungswege.
  - Koordinatengeometrie im Raum: Heft „Den passenden Weg wählen“
  - Koordinatengeometrie im Raum: Aufgabe 3 „Dreieck untersuchen“
  - Koordinatengeometrie im Raum: Aufgabe 4 „Pyramide“
  - Koordinatengeometrie im Raum: Aufgabe 5 „Sonnensegel“
  - Koordinatengeometrie im Raum: Aufgabe 6 „Würfel und Diagonalen“

## 13.1 Flächeninhalt und bestimmtes Integral (ca. 26 Std.), in der App 13/1

### Kompetenzerwartungen

- [x] **13.1.K1** deuten das bestimmte Integral als Flächenbilanz und nutzen dies für Argumentationen.
  - Integralrechnung: Heft „Das bestimmte Integral als Flächenbilanz“
  - Integralrechnung: Animation „Ober- und Untersumme“
  - Integralrechnung: Aufgabe 2 „Vom Graphen zur Integralfunktion“
- [x] **13.1.K2** definieren den Begriff Integralfunktion und beschreiben seine Bedeutung; sie verwenden eine dynamische Mathematiksoftware, um den Zusammenhang zwischen den Graphen von Integranden- und Integralfunktion anhand von Flächenbetrachtungen zu erläutern.
  - Integralrechnung: Heft „Integralfunktion“
  - Integralrechnung: Animation „Integralfunktion“
  - Integralrechnung: Aufgabe 2 „Vom Graphen zur Integralfunktion“
  - Integralrechnung: Aufgabe 3 „Rückwärts: vom Graphen von I zu f“
  - Integralrechnung: Aufgabe 6 „Wasserbecken“
- [x] **13.1.K3** begründen den Hauptsatz der Differential- und Integralrechnung mithilfe anschaulicher Überlegungen und berechnen Werte bestimmter Integrale mithilfe von Stammfunktionen. Sie grenzen die Begriffe Integralfunktion und Stammfunktion voneinander ab.
  - Integralrechnung: Heft „Hauptsatz“
  - Integralrechnung: Aufgabe 1 „Integrale berechnen“
  - Integralrechnung: Aufgabe 7 „Vase und Stammfunktion“
- [x] **13.1.K4** schließen vom Graphen einer Funktion auf den Verlauf des Graphen einer zugehörigen Integralfunktion und vom Graphen einer Integralfunktion auf den Graphen der zugehörigen Integrandenfunktion.
  - Integralrechnung: Heft „Zwischen den Graphen wechseln“
  - Integralrechnung: Animation „Integralfunktion“
  - Integralrechnung: Aufgabe 2 „Vom Graphen zur Integralfunktion“
  - Integralrechnung: Aufgabe 3 „Rückwärts: vom Graphen von I zu f“
- [x] **13.1.K5** ermitteln Terme von Stammfunktionen, auch unter Verwendung der Integrationsregeln für x ↦ f′(x)/f(x), x ↦ f′(x)*e^f(x) und x ↦ f(ax+b).
  - Integralrechnung: Heft „Stammfunktionen finden“
  - Integralrechnung: Aufgabe 1 „Integrale berechnen“
  - Integralrechnung: Aufgabe 5 „Fläche bis ins Unendliche“
  - Integralrechnung: Aufgabe 7 „Vase und Stammfunktion“
- [x] **13.1.K6** berechnen mithilfe der Integralrechnung Inhalte von Flächen, die durch Funktionsgraphen begrenzt sind, und erläutern ihr Vorgehen. Dabei interpretieren sie auch uneigentliche Integrale und ermitteln deren Werte.
  - Integralrechnung: Heft „Flächeninhalte“
  - Integralrechnung: Aufgabe 4 „Fläche zwischen zwei Graphen“
  - Integralrechnung: Aufgabe 5 „Fläche bis ins Unendliche“
- [x] **13.1.K7** interpretieren das bestimmte Integral als Gesamtänderung einer Größe, wenn die Integrandenfunktion die lokale bzw. momentane Änderungsrate dieser Größe beschreibt, und wenden dies in Sachzusammenhängen an (u. a. Zusammenhang zwischen Geschwindigkeit und zurückgelegter Strecke).
  - Integralrechnung: Heft „Integral als Gesamtänderung“
  - Integralrechnung: Aufgabe 6 „Wasserbecken“
- [x] **13.1.K8** bestimmen mithilfe der Integralrechnung das Volumen eines Körpers, der durch Rotation eines Funktionsgraphen um die x‑Achse entsteht.
  - Integralrechnung: Heft „Rotationskörper“
  - Integralrechnung: Animation „Rotationskörper“
  - Integralrechnung: Aufgabe 7 „Vase und Stammfunktion“

## 13.2 Normalverteilung (ca. 14 Std.), in der App 13/1

### Kompetenzerwartungen

- [x] **13.2.K1** unterscheiden diskrete und stetige Zufallsgrößen anhand von Beispielen und nutzen zur Darstellung von Wahrscheinlichkeitsverteilungen Histogramme sowie die Graphen von Dichtefunktionen und kumulativen Verteilungsfunktionen.
  - Normalverteilung: Heft „Diskret und stetig“
  - Normalverteilung: Aufgabe 2 „Diskret oder stetig“
  - Normalverteilung: Aufgabe 6 „Von der Fläche zum Parameter“
- [x] **13.2.K2** machen die Bedeutung der Normalverteilung damit plausibel, dass die Erhebung von Messwerten (z. B. Körpergröße, Länge von Werkstücken) häufig zu glockenförmigen Histogrammen führt.
  - Normalverteilung: Heft „Warum gerade die Glockenkurve?“
  - Normalverteilung: Aufgabe 2 „Diskret oder stetig“
- [x] **13.2.K3** erläutern die grundlegenden Eigenschaften der Dichtefunktion und der kumulativen Verteilungsfunktion einer normalverteilten Zufallsgröße sowie den Verlauf der zugehörigen Graphen, z. B. mithilfe einer dynamischen Mathematiksoftware. Sie entnehmen dem Term der Dichtefunktion den Erwartungswert und die Standardabweichung.
  - Normalverteilung: Heft „Eigenschaften der Normalverteilung“
  - Normalverteilung: Animation „Glockenkurve“
  - Normalverteilung: Aufgabe 3 „Schrauben“
  - Normalverteilung: Aufgabe 4 „Dichtefunktion untersuchen“
  - Normalverteilung: Aufgabe 5 „Kaffeeautomat“
  - Normalverteilung: Aufgabe 6 „Von der Fläche zum Parameter“
- [x] **13.2.K4** bestimmen die Wahrscheinlichkeit dafür, dass die Werte einer normalverteilten Zufallsgröße in einem bestimmten Intervall liegen. Sie ermitteln außerdem zu vorgegebenen Wahrscheinlichkeiten passende, insbesondere um den Erwartungswert symmetrische Intervalle, wo möglich auch unter Verwendung der Sigma-Regeln.
  - Normalverteilung: Heft „Wahrscheinlichkeiten und Intervalle“
  - Normalverteilung: Animation „Glockenkurve“
  - Normalverteilung: Aufgabe 1 „Sigma-Regeln“
  - Normalverteilung: Aufgabe 3 „Schrauben“
  - Normalverteilung: Aufgabe 5 „Kaffeeautomat“
  - Normalverteilung: Aufgabe 6 „Von der Fläche zum Parameter“

## 13.3 Geraden und Ebenen im Raum (ca. 24 Std.), in der App 13/2

### Kompetenzerwartungen

- [x] **13.3.K1** stellen die Gleichungen von Geraden und Ebenen in Parameterform auf und deuten die lineare Abhängigkeit bzw. lineare Unabhängigkeit von Vektoren anschaulich. Sie stellen, falls möglich, einen Vektor als Linearkombination anderer Vektoren dar.
  - Geraden, Ebenen und Kugeln: Heft „Geraden und Ebenen in Parameterform“
  - Geraden, Ebenen und Kugeln: Aufgabe 1 „Gleichungen aufstellen“
  - Geraden, Ebenen und Kugeln: Aufgabe 2 „Lineare Abhängigkeit“
- [x] **13.3.K2** stellen die Gleichungen von Ebenen in Normalen- und Koordinatenform auf und ziehen ggf. aus der Ebenengleichung Rückschlüsse auf die besondere Lage der Ebene im Koordinatensystem.
  - Geraden, Ebenen und Kugeln: Heft „Normalen- und Koordinatenform“
  - Geraden, Ebenen und Kugeln: Aufgabe 1 „Gleichungen aufstellen“
  - Geraden, Ebenen und Kugeln: Aufgabe 5 „Solarpanel und Baum“
- [x] **13.3.K3** ermitteln systematisch und begründet die gegenseitige Lage von Geraden, von Ebenen sowie von Geraden und Ebenen zueinander und berechnen ggf. Koordinaten von Schnittpunkten bzw. Gleichungen von Schnittgeraden sowie die Größe von Schnittwinkeln. Zur Veranschaulichung und zur Kontrolle von Ergebnissen verwenden sie eine dynamische Geometriesoftware.
  - Geraden, Ebenen und Kugeln: Heft „Gegenseitige Lage“
  - Geraden, Ebenen und Kugeln: Animation „Gerade und Ebene“
  - Geraden, Ebenen und Kugeln: Aufgabe 3 „Lage zweier Geraden“
  - Geraden, Ebenen und Kugeln: Aufgabe 4 „Spiegelpunkt und Schnittwinkel“
  - Geraden, Ebenen und Kugeln: Aufgabe 5 „Solarpanel und Baum“
  - Geraden, Ebenen und Kugeln: Aufgabe 6 „Kugel im Raum“
- [x] **13.3.K4** bestimmen den Abstand zweier Punkte, eines Punkts von einer Geraden oder einer Ebene, zweier windschiefer oder paralleler Geraden, zweier Ebenen sowie einer Geraden von einer Ebene, ggf. auch unter Verwendung der Hesse’schen Normalform.
  - Geraden, Ebenen und Kugeln: Heft „Abstände“
  - Geraden, Ebenen und Kugeln: Aufgabe 3 „Lage zweier Geraden“
  - Geraden, Ebenen und Kugeln: Aufgabe 4 „Spiegelpunkt und Schnittwinkel“
  - Geraden, Ebenen und Kugeln: Aufgabe 5 „Solarpanel und Baum“
- [x] **13.3.K5** stellen Gleichungen von Kugeln in Koordinatenform auf und interpretieren diese. Auf der Grundlage von Abstandsberechnungen bestimmen sie die gegenseitige Lage von Kugeln und Geraden sowie von Kugeln und Ebenen.
  - Geraden, Ebenen und Kugeln: Heft „Kugeln“
  - Geraden, Ebenen und Kugeln: Animation „Kugel und Ebene“
  - Geraden, Ebenen und Kugeln: Aufgabe 6 „Kugel im Raum“
- [x] **13.3.K6** wenden bei Berechnungen an geometrischen Objekten – in Sachzusammenhängen auf der Grundlage einer geeigneten Modellierung – Methoden aus der analytischen Geometrie sowie grundlegende Konzepte und Strategien aus der Unter- und Mittelstufe flexibel und situationsgerecht an. Sie dokumentieren ihre Lösungswege klar strukturiert, präsentieren sie fachsprachlich korrekt in ansprechender und überzeugender Form und beurteilen unterschiedliche Vorgehensweisen vergleichend.
  - Geraden, Ebenen und Kugeln: Heft „Sachaufgaben sauber lösen“
  - Geraden, Ebenen und Kugeln: Aufgabe 5 „Solarpanel und Baum“
  - Geraden, Ebenen und Kugeln: Aufgabe 6 „Kugel im Raum“

## 13.4 Anwendungen der Differential- und Integralrechnung (ca. 20 Std.), in der App 13/2

### Kompetenzerwartungen

- [x] **13.4.K1** wenden ihre bisherigen Kenntnisse der Differential- und Integralrechnung bei der Untersuchung verknüpfter Funktionen, auch mit Parametern, an; dabei nutzen sie auch eine dynamische Mathematiksoftware.
  - Anwendungen der Differential- und Integralrechnung: Heft „Verknüpfte Funktionen untersuchen“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 4 „Rampe ohne Knick“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 5 „Rechteck unter der Kurve“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 6 „Besucher im Freibad“
- [x] **13.4.K2** bestimmen aus gegebenen Bedingungen die Werte von Parametern eines Funktionsterms.
  - Anwendungen der Differential- und Integralrechnung: Heft „Parameter aus Bedingungen bestimmen“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 1 „Funktion aus Bedingungen“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 4 „Rampe ohne Knick“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 6 „Besucher im Freibad“
- [x] **13.4.K3** lösen Extremwertprobleme zu inner- und außermathematischen Fragestellungen.
  - Anwendungen der Differential- und Integralrechnung: Heft „Extremwertprobleme“
  - Anwendungen der Differential- und Integralrechnung: Animation „Schachtel mit größtem Volumen“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 2 „Größtes Gehege“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 3 „Dose mit wenig Blech“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 5 „Rechteck unter der Kurve“
- [x] **13.4.K4** wenden die Methoden der Differential- und Integralrechnung in Sachzusammenhängen flexibel und reflektiert an; sie interpretieren und validieren ihre Ergebnisse. Es wird ihnen bewusst, dass die Differential- und Integralrechnung in unterschiedlichsten Bereichen Verwendung findet (z. B. Wirtschaftsmathematik, Statistik, Klimaforschung, Ingenieurwesen), was ihnen erneut verdeutlicht, dass mathematische Kenntnisse für viele Berufsfelder eine wesentliche Grundlage darstellen.
  - Anwendungen der Differential- und Integralrechnung: Heft „Sachzusammenhang: modellieren, rechnen, prüfen“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 3 „Dose mit wenig Blech“
  - Anwendungen der Differential- und Integralrechnung: Aufgabe 6 „Besucher im Freibad“

# Physik (grundlegendes Anforderungsniveau)

## 12.1 Statische elektrische und magnetische Felder (ca. 42 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.1.K1** beschreiben und erklären Beobachtungen und experimentelle Ergebnisse mithilfe des Konzepts von elektrischem und magnetischem Feld, auch unter Einsatz von Simulationen. Sie beschreiben die Aussage- und Vorhersagemöglichkeiten der Modellierung von alltagsrelevanten Sachverhalten und beachten die Grenzen der verwendeten Modelle. Sie beziehen Überlegungen im Rahmen des Feldkonzepts zurück auf Alltagssituationen und reflektieren Fragen der Generalisierbarkeit.
  - Elektrisches Feld und Potential: Heft „Wozu ein Feld?“
  - Elektrisches Feld und Potential: Animation „Feldlinien zweier Ladungen“
  - Elektrisches Feld und Potential: Aufgabe 5 „Elektrofilter“
- [x] **12.1.K2** nutzen bei quantitativen Betrachtungen Größengleichungen für die elektrische Feldstärke, die magnetische Flussdichte sowie die zugehörigen Kräfte.
  - Elektrisches Feld und Potential: Heft „Felder überlagern sich“
  - Elektrisches Feld und Potential: Aufgabe 1 „Probeladung im Feld“
  - Elektrisches Feld und Potential: Aufgabe 5 „Elektrofilter“
  - Magnetfeld und geladene Teilchen: Heft „Magnetische Flussdichte“
  - Magnetfeld und geladene Teilchen: Aufgabe 2 „Kraft auf Leiter und Feld einer Spule“
- [x] **12.1.K3** nutzen unter Zuhilfenahme von Pfeildarstellungen das Superpositionsprinzip zur Beschreibung der Überlagerung von Feldern.
  - Elektrisches Feld und Potential: Heft „Felder überlagern sich“
  - Elektrisches Feld und Potential: Animation „Feldlinien zweier Ladungen“
  - Elektrisches Feld und Potential: Aufgabe 3 „Wo heben sich die Felder auf?“
- [x] **12.1.K4** formulieren Hypothesen zur Abhängigkeit der vom Kondensator gespeicherten Ladung und Energie. Sie diskutieren die Eignung vorgegebener Experimente zur Überprüfung dieser Hypothesen und planen ihre Auswertung. Dabei reflektieren sie die Bedeutung von Experimenten für die physikalische Erkenntnisgewinnung.
  - Kondensator: Heft „Kapazität“
  - Kondensator: Animation „Plattenkondensator verändern“
  - Kondensator: Aufgabe 1 „Ladung und Energie“
  - Kondensator: Aufgabe 2 „Plattenkondensator bauen“
  - Kondensator: Aufgabe 4 „Hypothesen prüfen“
  - Kondensator: Aufgabe 5 „Defibrillator“
- [x] **12.1.K5** planen ein Experiment zur Aufnahme des Zeit-Stromstärke-Diagramms bei der Auf- und Entladung eines Kondensators und untersuchen qualitativ Auswirkungen von Veränderungen der Versuchsparameter. Den zeitlichen Verlauf der Stromstärke beim Entladevorgang beschreiben sie quantitativ durch eine Exponentialfunktion. Sie ermitteln unter Zuhilfenahme geeigneter Software die im Kondensator gespeicherte Ladung aus dem Diagramm und benennen Ursachen der Abweichungen vom theoretisch zu erwartenden Wert.
  - Kondensator: Heft „Laden und Entladen“
  - Kondensator: Animation „Laden und Entladen“
  - Kondensator: Aufgabe 3 „Entladung berechnen“
  - Kondensator: Aufgabe 5 „Defibrillator“
  - Kondensator: Aufgabe 6 „Ladung aus dem Diagramm“
- [x] **12.1.K6** beschreiben Analogien zwischen elektrischen, magnetischen und Gravitationsfeldern und nutzen die Analogie zwischen potentieller Energie im elektrischen Feld und Höhenenergie, um das elektrische Potential zu erläutern.
  - Elektrisches Feld und Potential: Heft „Energie, Potential, Spannung“
  - Elektrisches Feld und Potential: Animation „Potential im Plattenkondensator“
  - Elektrisches Feld und Potential: Aufgabe 2 „Plattenkondensator und Potential“
  - Elektrisches Feld und Potential: Aufgabe 6 „Äquipotentiallinien im Wassertrog“
- [x] **12.1.K7** entwickeln ein Messverfahren zur Bestimmung des Potentials bei einer vorgegebenen Ladungsverteilung. Den selbständig bestimmten Potentialverlauf vergleichen sie mit dem durch reflektierten Einsatz einer Simulation erhaltenen Verlauf der Äquipotentiallinien. Sie nutzen Software zur Auswertung der experimentellen Daten mittels Regression.
  - Elektrisches Feld und Potential: Heft „Äquipotentiallinien messen“
  - Elektrisches Feld und Potential: Aufgabe 4 „Messreihe auswerten“
  - Elektrisches Feld und Potential: Aufgabe 6 „Äquipotentiallinien im Wassertrog“
- [x] **12.1.K8** beschreiben, insbesondere auch in alltagsrelevanten Kontexten, die Bewegung geladener Teilchen in homogenen elektrischen Längsfeldern sowie auf Kreisbahnen in homogenen Magnetfeldern quantitativ, in elektrischen Querfeldern qualitativ. Hierzu wählen sie selbstständig geeignete Modellierungen und physikalische Konzepte. Im Zusammenhang mit hohen Geschwindigkeiten erläutern sie den beschränkten Gültigkeitsbereich der Newton’schen Mechanik und verwenden den relativistischen Impuls sowie die relativistische Energie. Sie erschließen sich zielgerichtet Informationen aus digitalen Lernumgebungen sowie für ihre Zwecke passenden selbst gewählten Quellen. Ihre Arbeitsergebnisse dokumentieren sie unter Verwendung geeigneter Darstellungsformen und schlüssiger physikalischer Argumentationsketten.
  - Magnetfeld und geladene Teilchen: Heft „Lorentzkraft und Kreisbahn“
  - Magnetfeld und geladene Teilchen: Animation „Teilchen im Magnetfeld“
  - Magnetfeld und geladene Teilchen: Animation „Teilchen im elektrischen Feld“
  - Magnetfeld und geladene Teilchen: Aufgabe 1 „Elektronen beschleunigen“
  - Magnetfeld und geladene Teilchen: Aufgabe 3 „Elektronen auf der Kreisbahn“
  - Magnetfeld und geladene Teilchen: Aufgabe 5 „Schnelle Elektronen“
- [x] **12.1.K9** erschließen sich physikalische Grundlagen sowie technische Umsetzungen von Hall-Effekt und Hall-Sonde, eines Massenspektrometers sowie eines einfachen Teilchenbeschleunigers. Sie präsentieren ihre Ergebnisse mit ziel- und sachgerechter Schwerpunktsetzung in passender Struktur und unter Verwendung korrekter Fachsprache mithilfe selbst gewählter, auch digitaler Medien unter Berücksichtigung formaler und ästhetischer Gestaltungskriterien. Dabei beachten sie die Urheberschaft, belegen verwendete Quellen und kennzeichnen Zitate.
  - Magnetfeld und geladene Teilchen: Heft „Technische Anwendungen“
  - Magnetfeld und geladene Teilchen: Aufgabe 4 „Neon-Isotope trennen“
  - Magnetfeld und geladene Teilchen: Aufgabe 6 „Hall-Sonde“

### Inhalte zu den Kompetenzen

- [x] **12.1.I1** elektrische Feldlinien, Feldlinienbilder (u. a. homogenes Feld, Radialfeld einer Punktladung, Dipolfeld), Definition der elektrischen Feldstärke über die Kraft auf eine Probeladung
  - Elektrisches Feld und Potential: Heft „Wozu ein Feld?“
  - Elektrisches Feld und Potential: Animation „Feldlinien zweier Ladungen“
  - Elektrisches Feld und Potential: Aufgabe 1 „Probeladung im Feld“
- [x] **12.1.I2** Superposition von Feldern
  - Elektrisches Feld und Potential: Heft „Felder überlagern sich“
  - Elektrisches Feld und Potential: Animation „Feldlinien zweier Ladungen“
  - Elektrisches Feld und Potential: Aufgabe 3 „Wo heben sich die Felder auf?“
- [x] **12.1.I3** Kapazität, Abhängigkeit der Kapazität eines Plattenkondensators von seinen geometrischen Daten, Dielektrizitätszahl, Energieinhalt des elektrischen Feldes eines Plattenkondensators, technische Anwendungen als Energiespeicher
  - Kondensator: Heft „Kapazität“
  - Kondensator: Animation „Plattenkondensator verändern“
  - Kondensator: Aufgabe 1 „Ladung und Energie“
  - Kondensator: Aufgabe 2 „Plattenkondensator bauen“
  - Kondensator: Aufgabe 5 „Defibrillator“
- [x] **12.1.I4** Schülerexperiment: Auf- und Entladevorgang bei einem RC-Glied, Prinzip der Ladungsmessung durch graphische Integration
  - Kondensator: Heft „Laden und Entladen“
  - Kondensator: Animation „Laden und Entladen“
  - Kondensator: Aufgabe 3 „Entladung berechnen“
  - Kondensator: Aufgabe 6 „Ladung aus dem Diagramm“
- [x] **12.1.I5** potentielle Energie einer Probeladung im Plattenkondensator, Potential, Spannung als Potentialdifferenz, Zusammenhang zwischen Spannung und elektrischer Feldstärke
  - Elektrisches Feld und Potential: Heft „Energie, Potential, Spannung“
  - Elektrisches Feld und Potential: Animation „Potential im Plattenkondensator“
  - Elektrisches Feld und Potential: Aufgabe 2 „Plattenkondensator und Potential“
  - Elektrisches Feld und Potential: Aufgabe 5 „Elektrofilter“
- [x] **12.1.I6** Spannung als Potentialdifferenz, Schülerexperiment: Eigenschaften von Äquipotentiallinien und Potentialmessungen im elektrischen Feld
  - Elektrisches Feld und Potential: Heft „Äquipotentiallinien messen“
  - Elektrisches Feld und Potential: Aufgabe 4 „Messreihe auswerten“
  - Elektrisches Feld und Potential: Aufgabe 6 „Äquipotentiallinien im Wassertrog“
- [x] **12.1.I7** EVA – eigenverantwortliches Arbeiten: geladene Teilchen in homogenen elektrischen Längs- und Querfeldern, relativistischer Impuls, relativistische Energie, Energie-Impuls-Beziehung
  - Magnetfeld und geladene Teilchen: Heft „Teilchen im elektrischen Feld“
  - Magnetfeld und geladene Teilchen: Animation „Teilchen im elektrischen Feld“
  - Magnetfeld und geladene Teilchen: Aufgabe 1 „Elektronen beschleunigen“
  - Magnetfeld und geladene Teilchen: Aufgabe 5 „Schnelle Elektronen“
- [x] **12.1.I8** Definition der magnetischen Flussdichte; magnetische Flussdichte und Einfluss von Materie auf das Magnetfeld im Innern einer langgestreckten Spule
  - Magnetfeld und geladene Teilchen: Heft „Magnetische Flussdichte“
  - Magnetfeld und geladene Teilchen: Aufgabe 2 „Kraft auf Leiter und Feld einer Spule“
- [x] **12.1.I9** EVA – eigenverantwortliches Arbeiten: Lorentzkraft, Beschreibung der Kreisbahnen geladener Teilchen in homogenen Magnetfeldern
  - Magnetfeld und geladene Teilchen: Heft „Lorentzkraft und Kreisbahn“
  - Magnetfeld und geladene Teilchen: Animation „Teilchen im Magnetfeld“
  - Magnetfeld und geladene Teilchen: Aufgabe 3 „Elektronen auf der Kreisbahn“
- [x] **12.1.I10** EVA – eigenverantwortliches Arbeiten: technische Anwendungen: Geschwindigkeitsfilter, Massenspektrometer, Hall-Effekt und Funktionsprinzip der Hall-Sonde, Teilchenbeschleuniger
  - Magnetfeld und geladene Teilchen: Heft „Technische Anwendungen“
  - Magnetfeld und geladene Teilchen: Aufgabe 4 „Neon-Isotope trennen“
  - Magnetfeld und geladene Teilchen: Aufgabe 6 „Hall-Sonde“

## 12.2 Elektromagnetische Induktion und Schwingungen (ca. 20 Std.), in der App 12/1 und 12/2

### Kompetenzerwartungen

- [x] **12.2.K1** identifizieren und entwickeln Fragestellungen zu Induktionsphänomenen sowie Induktionsvorgängen in einer Spule, zu deren Bearbeitung sie das Induktionsgesetz und das Energiekonzept nutzen. Um Abhängigkeiten zwischen Größen darzustellen bzw. Beziehungen herzuleiten und Strukturen in experimentellen Daten zu erklären, kombinieren sie geeignete Größengleichungen und verwenden sachgerechte graphische Darstellungen sowie graphische Integrationen und Ableitungen.
  - Elektromagnetische Induktion: Heft „Fluss und Induktionsgesetz“
  - Elektromagnetische Induktion: Animation „Spule fährt durch ein Magnetfeld“
  - Elektromagnetische Induktion: Aufgabe 1 „Spule im wachsenden Feld“
  - Elektromagnetische Induktion: Aufgabe 3 „Vom B-Diagramm zum U-Diagramm“
  - Elektromagnetische Induktion: Aufgabe 4 „Wechselspannung erzeugen“
  - Elektromagnetische Induktion: Aufgabe 6 „Leiterschleife und Energieerhaltung“
  - Elektromagnetische Schwingungen: Aufgabe 4 „Schwingung als Funktion“
- [x] **12.2.K2** erklären die Selbstinduktion in einer Spule beim Ein- und Ausschalten des Stroms mit Fokus auf einer kausal korrekten Argumentationsstruktur. Sie beurteilen Nutzen und Risiken hoher Selbstinduktionsspannungen, auch im Zusammenhang mit technischen Anwendungen. Sie tauschen sich mit anderen konstruktiv über ihre Betrachtungen aus, wobei sie ihre Ergebnisse vertreten, reflektieren und gegebenenfalls korrigieren.
  - Elektromagnetische Induktion: Heft „Selbstinduktion“
  - Elektromagnetische Induktion: Animation „Ein- und Ausschalten einer Spule“
  - Elektromagnetische Induktion: Aufgabe 2 „Induktivität und Energie“
  - Elektromagnetische Induktion: Aufgabe 5 „Abschalten einer großen Spule“
- [x] **12.2.K3** erklären die auf Induktion beruhenden Funktionsprinzipien technischer Anwendungen unter Beachtung kausal korrekter Beschreibungen. Dazu nutzen sie digitale Lernumgebungen und selbst recherchierte Quellen, die sie anhand von Suchstrategien begründet auswählen. Letztere prüfen sie auch hinsichtlich ihrer Relevanz für die untersuchten Fragestellungen. Sie veranschaulichen ihre Arbeitsergebnisse unter Verwendung von sach-, ziel- und adressatengerechten Darstellungsformen und reflektieren bei ihren Erklärungen auch die große Bedeutung physikalischer Erkenntnisse für den durch Technik geprägten Alltag.
  - Elektromagnetische Induktion: Heft „Technische Anwendungen“
  - Elektromagnetische Induktion: Animation „Drehende Spule“
  - Elektromagnetische Induktion: Aufgabe 4 „Wechselspannung erzeugen“
  - Elektromagnetische Induktion: Aufgabe 6 „Leiterschleife und Energieerhaltung“
  - Elektromagnetische Schwingungen: Aufgabe 6 „Funketikett“
- [x] **12.2.K4** erklären für den Idealfall der freien ungedämpften elektromagnetischen Schwingung das Zusammenwirken von Kondensator und Spule im Schwingkreis in Analogie zum Federpendel. Sie führen mithilfe des Energieerhaltungssatzes auch quantitative Betrachtungen durch und verwenden Diagramme sowie mathematische Funktionen zur Beschreibung der Schwingungen.
  - Elektromagnetische Schwingungen: Heft „Der Schwingkreis“
  - Elektromagnetische Schwingungen: Animation „Schwingkreis und Federpendel“
  - Elektromagnetische Schwingungen: Aufgabe 1 „Schwingungsdauer berechnen“
  - Elektromagnetische Schwingungen: Aufgabe 2 „Analogie zum Federpendel“
  - Elektromagnetische Schwingungen: Aufgabe 3 „Energie im Schwingkreis“
  - Elektromagnetische Schwingungen: Aufgabe 4 „Schwingung als Funktion“
  - Elektromagnetische Schwingungen: Aufgabe 6 „Funketikett“
- [x] **12.2.K5** stellen Hypothesen über Auswirkungen von Veränderungen der Versuchsparameter beim elektromagnetischen Schwingkreis auf. Sie planen experimentelle Vorgehensweisen zur Überprüfung dieser Hypothesen und führen diese Experimente mithilfe eines computergestützten Messwerterfassungssystems angeleitet durch.
  - Elektromagnetische Schwingungen: Heft „Experiment: Was bestimmt die Schwingungsdauer?“
  - Elektromagnetische Schwingungen: Animation „Schwingkreis und Federpendel“
  - Elektromagnetische Schwingungen: Aufgabe 5 „Schwingungsdauer untersuchen“

### Inhalte zu den Kompetenzen

- [x] **12.2.I1** Induktion: magnetischer Fluss und Induktionsgesetz, Erzeugung sinusförmiger Wechselspannung
  - Elektromagnetische Induktion: Heft „Fluss und Induktionsgesetz“
  - Elektromagnetische Induktion: Animation „Spule fährt durch ein Magnetfeld“
  - Elektromagnetische Induktion: Animation „Drehende Spule“
  - Elektromagnetische Induktion: Aufgabe 1 „Spule im wachsenden Feld“
  - Elektromagnetische Induktion: Aufgabe 3 „Vom B-Diagramm zum U-Diagramm“
  - Elektromagnetische Induktion: Aufgabe 4 „Wechselspannung erzeugen“
- [x] **12.2.I2** EVA – eigenverantwortliches Arbeiten: Selbstinduktion: Ein- und Ausschaltvorgang bei der Spule, Induktivität, Energieinhalt des magnetischen Feldes einer Spule
  - Elektromagnetische Induktion: Heft „Selbstinduktion“
  - Elektromagnetische Induktion: Animation „Ein- und Ausschalten einer Spule“
  - Elektromagnetische Induktion: Aufgabe 2 „Induktivität und Energie“
  - Elektromagnetische Induktion: Aufgabe 5 „Abschalten einer großen Spule“
- [x] **12.2.I3** EVA – eigenverantwortliches Arbeiten: Beispiele technischer Anwendungen der Induktion
  - Elektromagnetische Induktion: Heft „Technische Anwendungen“
  - Elektromagnetische Induktion: Aufgabe 6 „Leiterschleife und Energieerhaltung“
- [x] **12.2.I4** elektromagnetische Schwingungen: periodischer Energieaustausch zwischen Spule und Kondensator beim Schwingkreis, Analogie zwischen mechanischer und elektromagnetischer Schwingung
  - Elektromagnetische Schwingungen: Heft „Der Schwingkreis“
  - Elektromagnetische Schwingungen: Animation „Schwingkreis und Federpendel“
  - Elektromagnetische Schwingungen: Aufgabe 2 „Analogie zum Federpendel“
  - Elektromagnetische Schwingungen: Aufgabe 3 „Energie im Schwingkreis“
- [x] **12.2.I5** Schülerexperiment: Untersuchung elektromagnetischer Schwingungen mithilfe eines computergestützten Messwerterfassungssystems, Thomson-Gleichung
  - Elektromagnetische Schwingungen: Heft „Experiment: Was bestimmt die Schwingungsdauer?“
  - Elektromagnetische Schwingungen: Animation „Schwingkreis und Federpendel“
  - Elektromagnetische Schwingungen: Aufgabe 1 „Schwingungsdauer berechnen“
  - Elektromagnetische Schwingungen: Aufgabe 5 „Schwingungsdauer untersuchen“
  - Elektromagnetische Schwingungen: Aufgabe 6 „Funketikett“

## 12.3 Elektromagnetische Wellen (ca. 22 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.3.K1** beschreiben auf Grundlage von Beobachtungen in Simulationen oder Experimenten die Struktur des elektromagnetischen Feldes im Fernbereich eines Dipols sowie Phänomene bei der Ausbreitung elektromagnetischer Wellen. Sie erkennen die Polarisierbarkeit als Merkmal transversaler Wellen.
  - Elektromagnetische Wellen: Heft „Wie eine Welle entsteht“
  - Elektromagnetische Wellen: Aufgabe 4 „Stehende Mikrowelle“
- [x] **12.3.K2** beziehen bei der Untersuchung der Interferenz von Dipol- und Mikrowellenstrahlung sowie Licht am Doppelspalt theoretische Überlegungen und experimentelle Erkenntnisse aufeinander. Dabei identifizieren sie Licht als sichtbaren Teil des elektromagnetischen Spektrums. Sie erläutern die experimentelle Bestimmung der Wellenlänge am Doppelspalt sowie mithilfe der Erzeugung einer stehenden Welle durch Reflexion.
  - Elektromagnetische Wellen: Heft „Interferenz“
  - Elektromagnetische Wellen: Animation „Interferenz am Doppelspalt“
  - Elektromagnetische Wellen: Aufgabe 3 „Laser am Doppelspalt“
  - Elektromagnetische Wellen: Aufgabe 4 „Stehende Mikrowelle“
- [x] **12.3.K3** bestimmen selbständig die Wellenlängen verschiedenfarbigen, von Leuchtdioden emittierten Lichts mithilfe eines Gitters. Dabei erläutern sie die Funktion der einzelnen Komponenten des Aufbaus, diskutieren Möglichkeiten der Minimierung von Messunsicherheiten und ermitteln den quantitativen Einfluss der Unsicherheiten auf das Ergebnis.
  - Elektromagnetische Wellen: Heft „Gitter und Schülerexperiment“
  - Elektromagnetische Wellen: Animation „Licht am Gitter“
  - Elektromagnetische Wellen: Aufgabe 2 „Gitter“
  - Elektromagnetische Wellen: Aufgabe 5 „LED-Messung mit Unsicherheit“
- [x] **12.3.K4** erklären die Entstehung von Röntgenbremsstrahlung durch die Beschleunigung von Elektronen sowie das Bremsspektrum durch Rückgriff auf das Photonenmodell. Sie reflektieren die Folgen einer Entscheidung für den Einsatz von Röntgenstrahlung in der Medizin unter Berücksichtigung des Spektralbereichs von Röntgenstrahlung.
  - Elektromagnetische Wellen: Heft „Röntgenstrahlung“
  - Elektromagnetische Wellen: Animation „Röntgenbremsspektrum“
  - Elektromagnetische Wellen: Aufgabe 6 „Röntgenröhre“
- [x] **12.3.K5** reflektieren die Universalität des Konzepts der elektromagnetischen Wellen zur Deutung von Phänomenen im gesamten elektromagnetischen Spektrum.
  - Elektromagnetische Wellen: Heft „Das elektromagnetische Spektrum“
  - Elektromagnetische Wellen: Aufgabe 1 „Wellenlänge und Frequenz“
  - Elektromagnetische Wellen: Aufgabe 7 „Handy am Ohr: Argumente prüfen“
- [x] **12.3.K6** beurteilen am Beispiel elektromagnetischer Wellen im Alltag vorgegebene Argumentationen, z. B. zum Umgang mit Mobiltelefonen, hinsichtlich ihrer Vertrauenswürdigkeit und Relevanz, wobei sie auch die interessengeleitete Setzung und Verbreitung medialer Inhalte erkennen und den Einfluss der Medien auf gesellschaftliche Diskurse zu technischen Anwendungen hinterfragen. Sie reflektieren auf der Grundlage fachlicher Kriterien sowie ihrer Kenntnisse über schlüssige und überzeugende Argumentationen vorgegebene Risikoeinschätzungen hinsichtlich der Güte des durchgeführten Bewertungsprozesses und entwickeln daraus Handlungsoptionen für den Umgang mit den betrachteten Technologien, die sie durch eine Nutzwertanalyse vergleichen.
  - Elektromagnetische Wellen: Heft „Risiken und Argumente bewerten“
  - Elektromagnetische Wellen: Aufgabe 7 „Handy am Ohr: Argumente prüfen“

### Inhalte zu den Kompetenzen

- [x] **12.3.I1** Struktur des elektromagnetischen Wechselfeldes im Fernbereich eines Dipols, Hinweis auf Abstrahlung elektromagnetischer Wellen durch beschleunigte Ladungen
  - Elektromagnetische Wellen: Heft „Wie eine Welle entsteht“
- [x] **12.3.I2** Eigenschaften der Dipol- oder Mikrowellenstrahlung: Ausbreitungsgeschwindigkeit, Polarisation, Schwingungsebene, Brechung, Beugung, Reflexion
  - Elektromagnetische Wellen: Heft „Wie eine Welle entsteht“
  - Elektromagnetische Wellen: Aufgabe 4 „Stehende Mikrowelle“
- [x] **12.3.I3** Superposition von Wellen, Interferenz am Doppelspalt, Bedingungen für konstruktive und destruktive Interferenz, stehende Wellen
  - Elektromagnetische Wellen: Heft „Interferenz“
  - Elektromagnetische Wellen: Animation „Interferenz am Doppelspalt“
  - Elektromagnetische Wellen: Aufgabe 3 „Laser am Doppelspalt“
  - Elektromagnetische Wellen: Aufgabe 4 „Stehende Mikrowelle“
- [x] **12.3.I4** Untersuchung von polychromatischem und insbesondere weißem Licht, Wellenlängenbestimmung von monochromatischem Licht an Doppelspalt und Gitter
  - Elektromagnetische Wellen: Heft „Interferenz“
  - Elektromagnetische Wellen: Animation „Licht am Gitter“
  - Elektromagnetische Wellen: Aufgabe 2 „Gitter“
- [x] **12.3.I5** Schülerexperiment: Bestimmung der Wellenlängen von LEDs mit Licht unterschiedlicher Farbe mithilfe eines Gitters
  - Elektromagnetische Wellen: Heft „Gitter und Schülerexperiment“
  - Elektromagnetische Wellen: Aufgabe 5 „LED-Messung mit Unsicherheit“
- [x] **12.3.I6** Aufbau der Röntgenröhre, Röntgenbremsspektrum
  - Elektromagnetische Wellen: Heft „Röntgenstrahlung“
  - Elektromagnetische Wellen: Animation „Röntgenbremsspektrum“
  - Elektromagnetische Wellen: Aufgabe 6 „Röntgenröhre“
- [x] **12.3.I7** elektromagnetisches Spektrum
  - Elektromagnetische Wellen: Heft „Das elektromagnetische Spektrum“
  - Elektromagnetische Wellen: Aufgabe 1 „Wellenlänge und Frequenz“
  - Elektromagnetische Wellen: Aufgabe 7 „Handy am Ohr: Argumente prüfen“

## 13.1-1 Eigenschaften von Quantenobjekten (ca. 9 Std.), in der App 13/1

### Kompetenzerwartungen

- [x] **13.1-1.K1** beschreiben den Aufbau der Elektronenbeugungsröhre und formulieren basierend auf qualitativen Untersuchungen Hypothesen zur Interpretation des Schirmbilds. Zur Überprüfung der Hypothese, dass Elektronen Welleneigenschaften besitzen, planen sie ein weiteres Experiment.
  - Quantenobjekte und ihr Weltbild: Heft „Elektronen machen Ringe“
  - Quantenobjekte und ihr Weltbild: Aufgabe 5 „Elektronenbeugungsröhre“
- [x] **13.1-1.K2** erschließen sich mithilfe einer digitalen Simulation die wesentlichen Eigenschaften des Quantenobjekts Elektron. Dabei folgern sie die Unzulänglichkeit der klassischen Beschreibung sowie die Notwendigkeit der Einführung des Begriffs Quantenobjekt.
  - Quantenobjekte und ihr Weltbild: Heft „Das Doppelspaltexperiment“
  - Quantenobjekte und ihr Weltbild: Animation „Einzelne Quantenobjekte am Doppelspalt“
  - Quantenobjekte und ihr Weltbild: Aufgabe 6 „Doppelspalt mit einzelnen Elektronen“
- [x] **13.1-1.K3** schließen anhand experimenteller Daten auf den quantitativen Zusammenhang zwischen Impuls und Wellenlänge des Quantenobjekts Elektron. Sie bestimmen die Proportionalitätskonstante h unter Berücksichtigung von Messunsicherheiten.
  - Quantenobjekte und ihr Weltbild: Heft „De-Broglie-Beziehung“
  - Quantenobjekte und ihr Weltbild: Aufgabe 1 „Wellenlänge von Elektron und Fußball“
  - Quantenobjekte und ihr Weltbild: Aufgabe 3 „h aus Elektronendaten“
  - Quantenobjekte und ihr Weltbild: Aufgabe 5 „Elektronenbeugungsröhre“
- [x] **13.1-1.K4** identifizieren mithilfe einer digitalen Simulation des Doppelspaltexperiments das Photon durch Vergleich mit den Eigenschaften des Elektrons als Quantenobjekt.
  - Quantenobjekte und ihr Weltbild: Heft „Das Photon“
  - Quantenobjekte und ihr Weltbild: Animation „Einzelne Quantenobjekte am Doppelspalt“
- [x] **13.1-1.K5** ermitteln aus der Grenzfrequenz des Röntgenbremsspektrums das Planck’sche Wirkungsquantum als Proportionalitätskonstante zwischen Frequenz und Photonenenergie und folgern die universelle Bedeutung dieser Konstante. Den Impuls des Photons leiten sie aus einer relativistischen Betrachtung ab.
  - Quantenobjekte und ihr Weltbild: Heft „Das Photon“
  - Quantenobjekte und ihr Weltbild: Aufgabe 2 „Photonen eines Laserpointers“
  - Quantenobjekte und ihr Weltbild: Aufgabe 4 „h aus dem Röntgenspektrum“

### Inhalte zu den Kompetenzen

- [x] **13.1-1.I1** Qualitative Experimente mit der Elektronenbeugungsröhre
  - Quantenobjekte und ihr Weltbild: Heft „Elektronen machen Ringe“
  - Quantenobjekte und ihr Weltbild: Aufgabe 5 „Elektronenbeugungsröhre“
- [x] **13.1-1.I2** Simulation des Doppelspaltexperiments: wellenartiges, teilchenartiges und stochastisches Verhalten des Quantenobjekts Elektron, Interpretation mithilfe einer Wellenfunktion
  - Quantenobjekte und ihr Weltbild: Heft „Das Doppelspaltexperiment“
  - Quantenobjekte und ihr Weltbild: Aufgabe 6 „Doppelspalt mit einzelnen Elektronen“
- [x] **13.1-1.I3** de Broglie‑Beziehung für das Elektron
  - Quantenobjekte und ihr Weltbild: Heft „De-Broglie-Beziehung“
  - Quantenobjekte und ihr Weltbild: Aufgabe 1 „Wellenlänge von Elektron und Fußball“
  - Quantenobjekte und ihr Weltbild: Aufgabe 3 „h aus Elektronendaten“
- [x] **13.1-1.I4** wellenartiges, teilchenartiges und stochastisches Verhalten des Quantenobjekts Photon
  - Quantenobjekte und ihr Weltbild: Heft „Das Photon“
- [x] **13.1-1.I5** Energie und Impuls des Photons
  - Quantenobjekte und ihr Weltbild: Heft „Das Photon“
  - Quantenobjekte und ihr Weltbild: Aufgabe 2 „Photonen eines Laserpointers“
  - Quantenobjekte und ihr Weltbild: Aufgabe 4 „h aus dem Röntgenspektrum“

## 13.1-2 Einblick in das Weltbild der Quantenphysik (ca. 6 Std.)

### Kompetenzerwartungen

- [x] **13.1-2.K1** interpretieren das Betragsquadrat der Wellenfunktion als Nachweiswahrscheinlichkeit. Sie erläutern das Prinzip der Superposition quantenphysikalischer Zustände und die Determiniertheit der zeitlichen Entwicklung der Wellenfunktion.
  - Quantenobjekte und ihr Weltbild: Heft „Wellenfunktion und Wahrscheinlichkeit“
  - Quantenobjekte und ihr Weltbild: Animation „Einzelne Quantenobjekte am Doppelspalt“
  - Quantenobjekte und ihr Weltbild: Aufgabe 6 „Doppelspalt mit einzelnen Elektronen“
- [x] **13.1-2.K2** erläutern das grundlegende Prinzip der Komplementarität am Beispiel der Beschreibung eines Quantenobjekts als Welle und Teilchen.
  - Quantenobjekte und ihr Weltbild: Heft „Komplementarität“
  - Quantenobjekte und ihr Weltbild: Aufgabe 6 „Doppelspalt mit einzelnen Elektronen“
  - Quantenobjekte und ihr Weltbild: Aufgabe 7 „Weltbild“
- [x] **13.1-2.K3** beschreiben exemplarisch am Doppelspaltexperiment den quantenphysikalischen Messprozess als zufällige Auswahl eines Realität werdenden Zustands. An einem ausgewählten Beispiel erläutern sie die Nicht-Lokalität eines quantenphysikalischen Zustands. Sie vergleichen den quantenphysikalischen mit dem klassischen Messprozess und reflektieren die Problematik der Übertragung von Begriffen aus der Anschauungswelt in die Quantenphysik.
  - Quantenobjekte und ihr Weltbild: Heft „Messprozess und Weltbild“
  - Quantenobjekte und ihr Weltbild: Animation „Einzelne Quantenobjekte am Doppelspalt“
  - Quantenobjekte und ihr Weltbild: Aufgabe 6 „Doppelspalt mit einzelnen Elektronen“
  - Quantenobjekte und ihr Weltbild: Aufgabe 7 „Weltbild“

### Inhalte zu den Kompetenzen

- [x] **13.1-2.I1** Wellenfunktion: Zusammenhang von Wellenfunktion und Nachweiswahrscheinlichkeit, Superposition, Determiniertheit
  - Quantenobjekte und ihr Weltbild: Heft „Wellenfunktion und Wahrscheinlichkeit“
  - Quantenobjekte und ihr Weltbild: Aufgabe 6 „Doppelspalt mit einzelnen Elektronen“
- [x] **13.1-2.I2** Komplementarität
  - Quantenobjekte und ihr Weltbild: Heft „Komplementarität“
  - Quantenobjekte und ihr Weltbild: Aufgabe 6 „Doppelspalt mit einzelnen Elektronen“
  - Quantenobjekte und ihr Weltbild: Aufgabe 7 „Weltbild“
- [x] **13.1-2.I3** quantenphysikalischer Messprozess, Kausalität, Realität, Nicht‑Lokalität, Komplementarität von Weginformation und Interferenzfähigkeit
  - Quantenobjekte und ihr Weltbild: Heft „Messprozess und Weltbild“
  - Quantenobjekte und ihr Weltbild: Aufgabe 6 „Doppelspalt mit einzelnen Elektronen“
  - Quantenobjekte und ihr Weltbild: Aufgabe 7 „Weltbild“

## 13.2 Ein Atommodell der Quantenphysik (ca. 16 Std.), in der App 13/1

### Kompetenzerwartungen

- [x] **13.2.K1** verwenden das Modell des eindimensionalen Potentialtopfs mit unendlich hohen Wänden, um grundlegende Eigenschaften eines Systems mit einem räumlich eingeschränkten Elektron zu beschreiben. Sie skizzieren die Wellenfunktionen sowie die zugehörigen Dichten der Aufenthaltswahrscheinlichkeit und schließen auf diskrete Energieniveaus. Zur Lage dieser Energieniveaus stellen sie quantitative Betrachtungen an.
  - Atommodell der Quantenphysik: Heft „Eingesperrt: der unendlich hohe Potentialtopf“
  - Atommodell der Quantenphysik: Animation „Elektron im Potentialtopf“
  - Atommodell der Quantenphysik: Aufgabe 1 „Niveaus im Topf“
  - Atommodell der Quantenphysik: Aufgabe 2 „Wellenfunktionen zeichnen“
  - Atommodell der Quantenphysik: Aufgabe 9 „Farbstoff als Potentialtopf“
- [x] **13.2.K2** erkunden mithilfe digitaler Simulationen für weitere einfache Potentialverläufe die Form der Wellenfunktionen sowie die Lage der Energieniveaus. Hierbei machen sie auch das Zustandekommen der Atombindung plausibel.
  - Atommodell der Quantenphysik: Heft „Andere Potentialverläufe“
  - Atommodell der Quantenphysik: Animation „Topf mit endlichen Wänden“
  - Atommodell der Quantenphysik: Animation „Andere Potentiale: Coulomb, Doppeltopf, Parabel“
  - Atommodell der Quantenphysik: Aufgabe 4 „Töpfe, Orbitale und Bindung“
  - Atommodell der Quantenphysik: Aufgabe 9 „Farbstoff als Potentialtopf“
- [x] **13.2.K3** erweitern die Betrachtungen von eindimensionalen Orbitalen auf drei Dimensionen, auch mithilfe von mechanischen Analogien und digitalen Simulationen. Sie beschreiben den Zusammenhang zwischen Quantenzahlen und Struktur der Orbitale am Beispiel des Wasserstoffatoms und entnehmen der Simulation die Energiewerte des Wasserstoffatoms.
  - Atommodell der Quantenphysik: Heft „Orbitale des Wasserstoffatoms“
  - Atommodell der Quantenphysik: Aufgabe 3 „Linien des Wasserstoffs“
  - Atommodell der Quantenphysik: Aufgabe 4 „Töpfe, Orbitale und Bindung“
- [x] **13.2.K4** verifizieren anhand des Wasserstoffspektrums das dem Modell entnommene Energieniveauschema.
  - Atommodell der Quantenphysik: Heft „Emission und Absorption“
  - Atommodell der Quantenphysik: Animation „Übergänge im Wasserstoffatom“
  - Atommodell der Quantenphysik: Aufgabe 3 „Linien des Wasserstoffs“
  - Atommodell der Quantenphysik: Aufgabe 5 „Natriumdampf leuchtet“
- [x] **13.2.K5** erläutern für beliebige Atome Beobachtungen zu Emission und Absorption von Strahlung mithilfe des vorgegebenen Energieniveauschemas der Atomhülle als Ganzes.
  - Atommodell der Quantenphysik: Heft „Emission und Absorption“
  - Atommodell der Quantenphysik: Animation „Übergänge im Wasserstoffatom“
  - Atommodell der Quantenphysik: Aufgabe 5 „Natriumdampf leuchtet“
  - Atommodell der Quantenphysik: Aufgabe 6 „Charakteristisches Röntgenspektrum“
  - Atommodell der Quantenphysik: Aufgabe 7 „Photonen oder Elektronen?“
- [x] **13.2.K6** erläutern die Funktion der Komponenten des Aufbaus sowie die Durchführung und die Auswertung des Franck‑Hertz-Versuchs. Dabei formulieren sie unter Verwendung der Fachsprache kausal und chronologisch korrekt strukturiert. Sie erläutern die grundlegenden Unterschiede zwischen einer Anregung durch Photonenabsorption und durch Elektronenstöße.
  - Atommodell der Quantenphysik: Heft „Franck-Hertz-Versuch“
  - Atommodell der Quantenphysik: Animation „Franck-Hertz-Versuch“
  - Atommodell der Quantenphysik: Aufgabe 7 „Photonen oder Elektronen?“
  - Atommodell der Quantenphysik: Aufgabe 8 „Franck-Hertz-Versuch“

### Inhalte zu den Kompetenzen

- [x] **13.2.I1** Eindimensionaler Potentialtopf mit unendlich hohen Wänden: eindimensionale stehende Wellen, diskrete Energiewerte, Wellenfunktionen und Nachweiswahrscheinlichkeiten für das Elektron
  - Atommodell der Quantenphysik: Heft „Eingesperrt: der unendlich hohe Potentialtopf“
  - Atommodell der Quantenphysik: Animation „Elektron im Potentialtopf“
  - Atommodell der Quantenphysik: Aufgabe 1 „Niveaus im Topf“
  - Atommodell der Quantenphysik: Aufgabe 2 „Wellenfunktionen zeichnen“
  - Atommodell der Quantenphysik: Aufgabe 9 „Farbstoff als Potentialtopf“
- [x] **13.2.I2** Wellenfunktionen für weitere eindimensionale Potentiale, u. a. Potentialtopf mit endlich hohen Wänden, Coulomb‑Potential, Hinweis auf den Tunneleffekt
  - Atommodell der Quantenphysik: Heft „Andere Potentialverläufe“
  - Atommodell der Quantenphysik: Animation „Topf mit endlichen Wänden“
  - Atommodell der Quantenphysik: Animation „Andere Potentiale: Coulomb, Doppeltopf, Parabel“
  - Atommodell der Quantenphysik: Aufgabe 4 „Töpfe, Orbitale und Bindung“
  - Atommodell der Quantenphysik: Aufgabe 9 „Farbstoff als Potentialtopf“
- [x] **13.2.I3** Darstellung von Aufenthaltswahrscheinlichkeiten durch Orbitale, Struktur der Orbitale des Wasserstoffatoms, Quantenzahlen, Energiewerte für Wasserstoff
  - Atommodell der Quantenphysik: Heft „Orbitale des Wasserstoffatoms“
  - Atommodell der Quantenphysik: Animation „Übergänge im Wasserstoffatom“
  - Atommodell der Quantenphysik: Aufgabe 3 „Linien des Wasserstoffs“
  - Atommodell der Quantenphysik: Aufgabe 4 „Töpfe, Orbitale und Bindung“
- [x] **13.2.I4** Emission und Absorption von Licht atomarer Gase, Energieniveauschema der Atomhülle, charakteristisches Röntgenspektrum
  - Atommodell der Quantenphysik: Heft „Emission und Absorption“
  - Atommodell der Quantenphysik: Animation „Übergänge im Wasserstoffatom“
  - Atommodell der Quantenphysik: Aufgabe 3 „Linien des Wasserstoffs“
  - Atommodell der Quantenphysik: Aufgabe 5 „Natriumdampf leuchtet“
  - Atommodell der Quantenphysik: Aufgabe 6 „Charakteristisches Röntgenspektrum“
- [x] **13.2.I5** Energieübertrag durch Stoßanregung, Franck‑Hertz-Versuch
  - Atommodell der Quantenphysik: Heft „Franck-Hertz-Versuch“
  - Atommodell der Quantenphysik: Animation „Franck-Hertz-Versuch“
  - Atommodell der Quantenphysik: Aufgabe 7 „Photonen oder Elektronen?“
  - Atommodell der Quantenphysik: Aufgabe 8 „Franck-Hertz-Versuch“

## 13.3 Strukturuntersuchungen zum Aufbau der Materie (ca. 7 Std.), in der App 13/2

### Kompetenzerwartungen

- [x] **13.3.K1** erläutern Methoden der Strukturuntersuchung zum Aufbau der Materie und Grundaussagen des Standardmodells. Sie recherchieren selbständig in verschiedenen, auch digitalen Quellen unterschiedlicher Niveaus und wählen für ihre Zwecke passende Quellen aus. Dabei analysieren sie die Darstellungen der Quellen hinsichtlich Argumentationsstruktur, Fachsprache und Relevanz. Sie ordnen die gewonnenen Ergebnisse und bereiten sie unter Verwendung geeigneter digitaler Werkzeuge zu einer Präsentation auf, für die sie geeignete Schwerpunkte setzen und aussagekräftige schematische Darstellungen entwerfen. Dabei belegen sie verwendete Quellen und kennzeichnen Zitate.
  - Aufbau der Materie und Standardmodell: Heft „Wie untersucht man, was man nicht sehen kann?“
  - Aufbau der Materie und Standardmodell: Animation „Hadronen aus Quarks bauen“
  - Aufbau der Materie und Standardmodell: Aufgabe 1 „Quarks zählen“
  - Aufbau der Materie und Standardmodell: Aufgabe 2 „Erhaltungssätze anwenden“
  - Aufbau der Materie und Standardmodell: Aufgabe 3 „Wie klein kann man sehen?“
  - Aufbau der Materie und Standardmodell: Aufgabe 4 „Rutherford deutet Streuung“
  - Aufbau der Materie und Standardmodell: Aufgabe 5 „Betazerfall im Standardmodell“
  - Aufbau der Materie und Standardmodell: Aufgabe 6 „Milliarden für Teilchen?“
- [x] **13.3.K2** diskutieren am Beispiel der Teilchenphysik den Wert physikalischer Grundlagenforschung für die Gesellschaft und beziehen begründet einen Standpunkt zur Sinnhaftigkeit von Großforschungseinrichtungen.
  - Aufbau der Materie und Standardmodell: Heft „Lohnt sich Großforschung?“
  - Aufbau der Materie und Standardmodell: Aufgabe 6 „Milliarden für Teilchen?“

### Inhalte zu den Kompetenzen

- [x] **13.3.I1** EVA – eigenverantwortliches Arbeiten: Überblick über Methoden zur Strukturuntersuchung: Interferenz, Aufnahme und Abgabe von Energie, Streuexperimente, Kollisionsexperimente
  - Aufbau der Materie und Standardmodell: Heft „Wie untersucht man, was man nicht sehen kann?“
  - Aufbau der Materie und Standardmodell: Aufgabe 3 „Wie klein kann man sehen?“
  - Aufbau der Materie und Standardmodell: Aufgabe 4 „Rutherford deutet Streuung“
- [x] **13.3.I2** EVA – eigenverantwortliches Arbeiten: Grundaussagen des Standardmodells: Zusammensetzung der Hadronen aus Quarks, Teilchenfamilien, fundamentale Wechselwirkungen und ihre Austauschteilchen, Erhaltung der Leptonen- und Baryonenzahl
  - Aufbau der Materie und Standardmodell: Heft „Das Standardmodell“
  - Aufbau der Materie und Standardmodell: Animation „Hadronen aus Quarks bauen“
  - Aufbau der Materie und Standardmodell: Aufgabe 1 „Quarks zählen“
  - Aufbau der Materie und Standardmodell: Aufgabe 2 „Erhaltungssätze anwenden“
  - Aufbau der Materie und Standardmodell: Aufgabe 5 „Betazerfall im Standardmodell“

## 13.4-1 Ein einfaches Kernmodell der Quantenphysik (ca. 12 Std.), in der App 13/2

### Kompetenzerwartungen

- [x] **13.4-1.K1** führen quantitative Betrachtungen zur mittleren Bindungsenergie pro Nukleon und zu Energiebilanzen bei Zerfällen und ausgewählten Beispielen von Kernreaktionen durch.
  - Kernmodell der Quantenphysik: Heft „Massendefekt und Bindungsenergie“
  - Kernmodell der Quantenphysik: Animation „Bindungsenergie je Nukleon“
  - Kernmodell der Quantenphysik: Aufgabe 1 „Bindungsenergie von Helium“
  - Kernmodell der Quantenphysik: Aufgabe 3 „Energie beim Alphazerfall“
  - Kernmodell der Quantenphysik: Aufgabe 4 „Eisen und Uran“
  - Kernmodell der Quantenphysik: Aufgabe 6 „Spaltung und Fusion im Vergleich“
- [x] **13.4-1.K2** beurteilen die Eignung des Modells des eindimensionalen unendlich hohen Potentialtopfs zur Beschreibung des Atomkerns. Sie erweitern das Modell unter Berücksichtigung der Eigenschaften der starken und der elektromagnetischen Wechselwirkung sowie den Eigenschaften der Nukleonen als Quantenobjekte. Sie reflektieren Möglichkeiten und Grenzen des Erkenntnisgewinnungsprozesses aus Analogieüberlegungen.
  - Kernmodell der Quantenphysik: Heft „Der Kern als Potentialtopf“
  - Kernmodell der Quantenphysik: Aufgabe 7 „Ein Modell für den Kern“
- [x] **13.4-1.K3** nutzen das eingeführte Kernmodell zur Erklärung der Entstehung von α‑, β‑ und γ‑Strahlung. Im Rahmen der Interpretation vorgegebener Energiespektren dieser Strahlungsarten erläutern sie auch die Bedeutung dieser Spektren für die experimentelle Bestätigung des eingeführten Kernmodells. Dabei ergänzen sie exemplarisch die Energiebetrachtungen durch qualitative Impulsbetrachtungen.
  - Kernmodell der Quantenphysik: Heft „Zerfälle im Modell“
  - Kernmodell der Quantenphysik: Aufgabe 2 „Zerfallsgleichungen“
  - Kernmodell der Quantenphysik: Aufgabe 3 „Energie beim Alphazerfall“
  - Kernmodell der Quantenphysik: Aufgabe 5 „Linien von Alpha und Gamma“
  - Kernmodell der Quantenphysik: Aufgabe 7 „Ein Modell für den Kern“

### Inhalte zu den Kompetenzen

- [x] **13.4-1.I1** Massendefekt und mittlere Bindungsenergie je Nukleon in Abhängigkeit von der Nukleonenzahl
  - Kernmodell der Quantenphysik: Heft „Massendefekt und Bindungsenergie“
  - Kernmodell der Quantenphysik: Animation „Bindungsenergie je Nukleon“
  - Kernmodell der Quantenphysik: Aufgabe 1 „Bindungsenergie von Helium“
  - Kernmodell der Quantenphysik: Aufgabe 4 „Eisen und Uran“
- [x] **13.4-1.I2** Potentialtopfmodell des Kerns, Hinweis auf das Pauli‑Prinzip
  - Kernmodell der Quantenphysik: Heft „Der Kern als Potentialtopf“
  - Kernmodell der Quantenphysik: Aufgabe 7 „Ein Modell für den Kern“
- [x] **13.4-1.I3** Entstehung von α‑, β-‑, β+‑ und γ‑Strahlung, Tunneleffekt beim α‑Zerfall, β‑Zerfälle im Standardmodell, Stabilität von Atomkernen
  - Kernmodell der Quantenphysik: Heft „Zerfälle im Modell“
  - Kernmodell der Quantenphysik: Aufgabe 2 „Zerfallsgleichungen“
  - Kernmodell der Quantenphysik: Aufgabe 7 „Ein Modell für den Kern“
- [x] **13.4-1.I4** Energiebilanzen bei Zerfällen und Kernreaktionen, Energiespektren der Strahlungsarten
  - Kernmodell der Quantenphysik: Heft „Massendefekt und Bindungsenergie“
  - Kernmodell der Quantenphysik: Aufgabe 3 „Energie beim Alphazerfall“
  - Kernmodell der Quantenphysik: Aufgabe 5 „Linien von Alpha und Gamma“
  - Kernmodell der Quantenphysik: Aufgabe 6 „Spaltung und Fusion im Vergleich“
  - Kernmodell der Quantenphysik: Aufgabe 7 „Ein Modell für den Kern“

## 13.4-2 Radioaktivität und Kernenergietechnik (ca. 13 Std.), in der App 13/2

### Kompetenzerwartungen

- [x] **13.4-2.K1** erläutern ausgehend von der ionisierenden Wirkung der α‑, β‑ und γ‑Strahlung die grundsätzliche Funktionsweise eines Geiger‑Müller-Zählers.
  - Radioaktivität und Kernenergie: Heft „Strahlung ionisiert“
  - Radioaktivität und Kernenergie: Aufgabe 3 „Messreihe auswerten“
- [x] **13.4-2.K2** erläutern unter Zuhilfenahme geeigneter Software anhand vorgegebener experimenteller Daten zum radioaktiven Zerfall das Zerfallsgesetz und deuten die Streuung der Messwerte als Folge der stochastischen Natur des radioaktiven Zerfalls.
  - Radioaktivität und Kernenergie: Heft „Zerfallsgesetz“
  - Radioaktivität und Kernenergie: Animation „Radioaktiver Zerfall als Zufall“
  - Radioaktivität und Kernenergie: Aufgabe 3 „Messreihe auswerten“
- [x] **13.4-2.K3** wählen im Rahmen von Anwendungen zum radioaktiven Zerfall problembezogen geeignete Größengleichungen zur quantitativen Beschreibung aus und interpretieren ihre Ergebnisse im jeweiligen Sachkontext.
  - Radioaktivität und Kernenergie: Heft „Rechnen mit dem Zerfall“
  - Radioaktivität und Kernenergie: Aufgabe 1 „Iod in der Medizin“
  - Radioaktivität und Kernenergie: Aufgabe 4 „Alter einer Holzprobe“
  - Radioaktivität und Kernenergie: Aufgabe 6 „Pilze mit Cäsium“
- [x] **13.4-2.K4** reflektieren vorgegebene Regeln zum Strahlenschutz und formulieren, gestützt auf eigene Modellierungen und Berechnungen, Risikoabschätzungen und Bewertungen. Dabei diskutieren sie auch die Generalisierbarkeit der verwendeten theoretischen Überlegungen und Modellierungen.
  - Radioaktivität und Kernenergie: Heft „Dosis und Strahlenschutz“
  - Radioaktivität und Kernenergie: Aufgabe 2 „Dosis berechnen“
  - Radioaktivität und Kernenergie: Aufgabe 5 „Regeln des Strahlenschutzes“
  - Radioaktivität und Kernenergie: Aufgabe 6 „Pilze mit Cäsium“
- [x] **13.4-2.K5** erläutern ausgehend vom prinzipiellen Aufbau eines Kernreaktors seine grundlegende Funktionsweise. Vor dem Hintergrund unterschiedlicher Meinungen in der Gesellschaft über Chancen und Risiken der Kernenergienutzung nehmen sie einen eigenen begründeten Standpunkt zu diesem Thema ein, tauschen sich untereinander konstruktiv über die zugrunde liegenden Sachverhalte aus, vertreten und korrigieren gegebenenfalls den eigenen Standpunkt und entwickeln Handlungsoptionen im Hinblick auf die künftige Energieversorgung Deutschlands. Hierfür entnehmen sie Informationen aus verschiedenen, auch selbständig recherchierten digitalen Quellen und beurteilen die Informationen sowie deren Darstellung hinsichtlich Vertrauenswürdigkeit und Relevanz.
  - Radioaktivität und Kernenergie: Heft „Kernenergietechnik“
  - Radioaktivität und Kernenergie: Animation „Kettenreaktion“
  - Radioaktivität und Kernenergie: Aufgabe 7 „Kernreaktor und Energieversorgung“

### Inhalte zu den Kompetenzen

- [x] **13.4-2.I1** Ionisierende Wirkung und Nachweis von α‑, β‑ und γ‑Strahlung
  - Radioaktivität und Kernenergie: Heft „Strahlung ionisiert“
  - Radioaktivität und Kernenergie: Aufgabe 3 „Messreihe auswerten“
- [x] **13.4-2.I2** Aktivität, Zerfallsgesetz, Halbwertszeit
  - Radioaktivität und Kernenergie: Heft „Zerfallsgesetz“
  - Radioaktivität und Kernenergie: Animation „Radioaktiver Zerfall als Zufall“
  - Radioaktivität und Kernenergie: Aufgabe 1 „Iod in der Medizin“
  - Radioaktivität und Kernenergie: Aufgabe 3 „Messreihe auswerten“
  - Radioaktivität und Kernenergie: Aufgabe 6 „Pilze mit Cäsium“
- [x] **13.4-2.I3** Anwendung des radioaktiven Zerfalls zur Altersbestimmung am Beispiel der C14‑Methode
  - Radioaktivität und Kernenergie: Heft „Rechnen mit dem Zerfall“
  - Radioaktivität und Kernenergie: Aufgabe 4 „Alter einer Holzprobe“
- [x] **13.4-2.I4** Strahlenbelastung des Menschen durch natürliche und künstliche Strahlung, Energiedosis und Äquivalentdosis, Maßnahmen zum Strahlenschutz
  - Radioaktivität und Kernenergie: Heft „Dosis und Strahlenschutz“
  - Radioaktivität und Kernenergie: Aufgabe 2 „Dosis berechnen“
  - Radioaktivität und Kernenergie: Aufgabe 5 „Regeln des Strahlenschutzes“
  - Radioaktivität und Kernenergie: Aufgabe 6 „Pilze mit Cäsium“
- [x] **13.4-2.I5** Kernenergietechnik: Kernspaltung, Kettenreaktion und prinzipieller Aufbau eines Kernreaktors, Chancen und Risiken der Kernenergienutzung
  - Radioaktivität und Kernenergie: Heft „Kernenergietechnik“
  - Radioaktivität und Kernenergie: Animation „Kettenreaktion“
  - Radioaktivität und Kernenergie: Aufgabe 7 „Kernreaktor und Energieversorgung“

# Wirtschaft und Recht (grundlegendes Anforderungsniveau)

## 12.1 BWL (ca. 16 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.1.K1** stellen die Wechselwirkungen unternehmerischer Zielsetzungen vor dem Hintergrund der Interessen verschiedener Gruppen dar. Dabei sind sie sich der Bedeutung einer langfristigen Zielorientierung bewusst.
  - Unternehmen entscheiden: Heft „Was will ein Unternehmen?“
  - Unternehmen entscheiden: Aufgabe 2 „Wer will was?“
  - Unternehmen entscheiden: Aufgabe 6 „Kaffee aus fairem Handel“
- [x] **12.1.K2** vollziehen unternehmerische Entscheidungen in den Bereichen Beschaffung und Absatz mit Blick auf Kundeninteressen nach. Dabei haben sie auch die Bedeutung ökologischer, sozialer und ethischer Aspekte im Blick.
  - Unternehmen entscheiden: Heft „Beschaffung und Absatz“
  - Unternehmen entscheiden: Aufgabe 6 „Kaffee aus fairem Handel“
- [x] **12.1.K3** analysieren mithilfe einer Break-even-Analyse Auswirkungen von Veränderungen der Erlös- und Kostenstruktur auf die Gewinnsituation eines Unternehmens.
  - Unternehmen entscheiden: Heft „Break-even-Analyse“
  - Unternehmen entscheiden: Animation „Gewinnschwelle und Gewinn“
  - Unternehmen entscheiden: Aufgabe 1 „Gewinnschwelle eines Fahrradladens“
  - Unternehmen entscheiden: Aufgabe 3 „Kosten und Preis ändern sich“
- [x] **12.1.K4** beurteilen Investitionsalternativen mithilfe eines statischen Verfahrens und wägen grundlegende Arten der Finanzierung ab. Dabei ist ihnen die Bedeutung weiterer Einflussfaktoren auf eine Investitionsentscheidung bewusst.
  - Unternehmen entscheiden: Heft „Investitionen vergleichen“
  - Unternehmen entscheiden: Animation „Zwei Investitionen vergleichen“
  - Unternehmen entscheiden: Aufgabe 4 „Maschine A oder B“
- [x] **12.1.K5** analysieren Unternehmen mithilfe ausgewählter Erfolgskennzahlen.
  - Unternehmen entscheiden: Heft „Erfolg messen“
  - Unternehmen entscheiden: Animation „Rentabilität und Fremdkapital“
  - Unternehmen entscheiden: Aufgabe 5 „Kennzahlen vergleichen“

### Inhalte zu den Kompetenzen

- [x] **12.1.I1** grundlegende unternehmerische Zielsetzungen im ökonomischen, ökologischen, sozialen, ethischen Bereich
  - Unternehmen entscheiden: Heft „Was will ein Unternehmen?“
  - Unternehmen entscheiden: Aufgabe 2 „Wer will was?“
- [x] **12.1.I2** Wechselwirkungen unternehmerischer Zielsetzungen, kurz- und langfristige Perspektive
  - Unternehmen entscheiden: Heft „Was will ein Unternehmen?“
  - Unternehmen entscheiden: Aufgabe 6 „Kaffee aus fairem Handel“
- [x] **12.1.I3** Interessengruppen (Stakeholder) eines Unternehmens
  - Unternehmen entscheiden: Heft „Was will ein Unternehmen?“
  - Unternehmen entscheiden: Aufgabe 2 „Wer will was?“
- [x] **12.1.I4** ausgewählte unternehmerische Entscheidungen in den Bereichen Beschaffung und Absatz, z. B. Bezug nachhaltig gewonnener Rohstoffe, Erschließung neuer Kundengruppen
  - Unternehmen entscheiden: Heft „Beschaffung und Absatz“
  - Unternehmen entscheiden: Aufgabe 6 „Kaffee aus fairem Handel“
- [x] **12.1.I5** Break-even-Analyse: Gewinnschwelle und maximaler Gewinn bei linearem Gesamtkosten- und Erlösverlauf, fixe und variable Kosten und deren Veränderungen
  - Unternehmen entscheiden: Heft „Break-even-Analyse“
  - Unternehmen entscheiden: Animation „Gewinnschwelle und Gewinn“
  - Unternehmen entscheiden: Aufgabe 1 „Gewinnschwelle eines Fahrradladens“
  - Unternehmen entscheiden: Aufgabe 3 „Kosten und Preis ändern sich“
- [x] **12.1.I6** statisches Verfahren, z. B. Gewinnvergleichsrechnung, Amortisationsrechnung
  - Unternehmen entscheiden: Heft „Investitionen vergleichen“
  - Unternehmen entscheiden: Animation „Zwei Investitionen vergleichen“
  - Unternehmen entscheiden: Aufgabe 4 „Maschine A oder B“
- [x] **12.1.I7** grundlegende Arten der Finanzierung: Eigen- versus Fremdfinanzierung
  - Unternehmen entscheiden: Heft „Finanzierung“
  - Unternehmen entscheiden: Animation „Rentabilität und Fremdkapital“
  - Unternehmen entscheiden: Aufgabe 4 „Maschine A oder B“
  - Unternehmen entscheiden: Aufgabe 5 „Kennzahlen vergleichen“
- [x] **12.1.I8** Eigenkapital- und Umsatzrentabilität, Aussagekraft dieser Kennzahlen
  - Unternehmen entscheiden: Heft „Erfolg messen“
  - Unternehmen entscheiden: Animation „Rentabilität und Fremdkapital“
  - Unternehmen entscheiden: Aufgabe 5 „Kennzahlen vergleichen“

## 12.2-1 Gesamtwirtschaftliche Lage und volkswirtschaftliche Ziele (ca. 6 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.2-1.K1** analysieren die gesamtwirtschaftliche Lage vor dem Hintergrund der Ziele des magischen Vierecks.
  - Magisches Viereck und Konjunktur: Heft „Das magische Viereck“
  - Magisches Viereck und Konjunktur: Animation „Konjunkturzyklus“
  - Magisches Viereck und Konjunktur: Aufgabe 1 „Ziele zuordnen“
  - Magisches Viereck und Konjunktur: Aufgabe 4 „Zielbeziehungen erklären“
  - Magisches Viereck und Konjunktur: Aufgabe 5 „Gesamtwirtschaftliche Lage analysieren“
  - Magisches Viereck und Konjunktur: Aufgabe 6 „Ist das Viereck noch zeitgemäß?“

### Inhalte zu den Kompetenzen

- [x] **12.2-1.I1** Ziele des magischen Vierecks: stetiges und angemessenes Wirtschaftswachstum, hoher Beschäftigungsstand, Preisniveaustabilität, außenwirtschaftliches Gleichgewicht
  - Magisches Viereck und Konjunktur: Heft „Das magische Viereck“
  - Magisches Viereck und Konjunktur: Aufgabe 1 „Ziele zuordnen“
  - Magisches Viereck und Konjunktur: Aufgabe 5 „Gesamtwirtschaftliche Lage analysieren“
  - Magisches Viereck und Konjunktur: Aufgabe 6 „Ist das Viereck noch zeitgemäß?“
- [x] **12.2-1.I2** Modell des mittelfristigen Konjunkturzyklus
  - Magisches Viereck und Konjunktur: Heft „Der Konjunkturzyklus“
  - Magisches Viereck und Konjunktur: Animation „Konjunkturzyklus“
  - Magisches Viereck und Konjunktur: Aufgabe 3 „Zyklus zeichnen“
  - Magisches Viereck und Konjunktur: Aufgabe 5 „Gesamtwirtschaftliche Lage analysieren“
- [x] **12.2-1.I3** Konjunkturindikatoren
  - Magisches Viereck und Konjunktur: Heft „Konjunkturindikatoren“
  - Magisches Viereck und Konjunktur: Animation „Konjunkturzyklus“
  - Magisches Viereck und Konjunktur: Aufgabe 2 „Reales Wachstum“
  - Magisches Viereck und Konjunktur: Aufgabe 3 „Zyklus zeichnen“
  - Magisches Viereck und Konjunktur: Aufgabe 5 „Gesamtwirtschaftliche Lage analysieren“
- [x] **12.2-1.I4** Zielbeziehungen
  - Magisches Viereck und Konjunktur: Heft „Zielbeziehungen“
  - Magisches Viereck und Konjunktur: Aufgabe 4 „Zielbeziehungen erklären“
  - Magisches Viereck und Konjunktur: Aufgabe 6 „Ist das Viereck noch zeitgemäß?“

## 12.2-2 Wachstum und Beschäftigung (ca. 12 Std.), in der App 12/1

### Kompetenzerwartungen

- [x] **12.2-2.K1** stellen die intendierte Wirkungsweise konkreter wirtschaftspolitischer Maßnahmen auf Wachstum und Beschäftigung dar. Dabei setzen sie ihre Kompetenzen zu volkswirtschaftlichen Modellen ein.
  - Wachstum und Beschäftigung: Heft „Maßnahmen und ihre Wirkung“
  - Wachstum und Beschäftigung: Animation „Verwendungsrechnung des BIP“
  - Wachstum und Beschäftigung: Animation „Staatsausgaben wirken weiter“
  - Wachstum und Beschäftigung: Aufgabe 3 „Kausalketten“
  - Wachstum und Beschäftigung: Aufgabe 5 „Wirtschaftspolitik beurteilen“
- [x] **12.2-2.K2** bewerten wirtschaftspolitische Maßnahmen aus unterschiedlichen Perspektiven. Dabei ordnen sie diese der nachfrage- bzw. angebotsorientierten Wirtschaftspolitik zu und berücksichtigen mögliche Auswirkungen auf den Staatshaushalt und eine lebenswerte Umwelt.
  - Wachstum und Beschäftigung: Heft „Zwei Konzepte“
  - Wachstum und Beschäftigung: Aufgabe 4 „Schulden: Fluch oder Chance“
  - Wachstum und Beschäftigung: Aufgabe 5 „Wirtschaftspolitik beurteilen“
  - Wachstum und Beschäftigung: Aufgabe 6 „Klimaschutz durch CO₂-Preis“

### Inhalte zu den Kompetenzen

- [x] **12.2-2.I1** Begründung der Ziele: stetiges und angemessenes Wirtschaftswachstum, hoher Beschäftigungsstand
  - Wachstum und Beschäftigung: Heft „Warum Wachstum und Beschäftigung?“
  - Wachstum und Beschäftigung: Aufgabe 6 „Klimaschutz durch CO₂-Preis“
- [x] **12.2-2.I2** konkrete wirtschaftspolitische Maßnahmen, z. B. aus den Bereichen Konjunktur-, Wachstums-, Beschäftigungspolitik
  - Wachstum und Beschäftigung: Heft „Maßnahmen und ihre Wirkung“
  - Wachstum und Beschäftigung: Aufgabe 3 „Kausalketten“
  - Wachstum und Beschäftigung: Aufgabe 5 „Wirtschaftspolitik beurteilen“
- [x] **12.2-2.I3** Kennziffern zur Analyse des Arbeitsmarktes, z. B. Arbeitslosenquote, Anteil an atypischen Beschäftigungsverhältnissen
  - Wachstum und Beschäftigung: Heft „Den Arbeitsmarkt lesen“
  - Wachstum und Beschäftigung: Aufgabe 2 „Arbeitslosigkeit unterscheiden“
- [x] **12.2-2.I4** konjunkturelle und strukturelle Arbeitslosigkeit
  - Wachstum und Beschäftigung: Heft „Den Arbeitsmarkt lesen“
  - Wachstum und Beschäftigung: Aufgabe 2 „Arbeitslosigkeit unterscheiden“
- [x] **12.2-2.I5** Verwendungsrechnung des Bruttoinlandsprodukts
  - Wachstum und Beschäftigung: Heft „Wofür wird das BIP verwendet?“
  - Wachstum und Beschäftigung: Animation „Verwendungsrechnung des BIP“
  - Wachstum und Beschäftigung: Aufgabe 1 „BIP berechnen“
- [x] **12.2-2.I6** expansive und kontraktive Effekte
  - Wachstum und Beschäftigung: Heft „Maßnahmen und ihre Wirkung“
  - Wachstum und Beschäftigung: Animation „Verwendungsrechnung des BIP“
  - Wachstum und Beschäftigung: Animation „Staatsausgaben wirken weiter“
  - Wachstum und Beschäftigung: Aufgabe 3 „Kausalketten“
- [x] **12.2-2.I7** grundlegende Konzepte der Wirtschaftspolitik: Nachfragetheorie, Angebotstheorie
  - Wachstum und Beschäftigung: Heft „Zwei Konzepte“
  - Wachstum und Beschäftigung: Animation „Staatsausgaben wirken weiter“
  - Wachstum und Beschäftigung: Aufgabe 3 „Kausalketten“
  - Wachstum und Beschäftigung: Aufgabe 5 „Wirtschaftspolitik beurteilen“
- [x] **12.2-2.I8** Auswirkungen und Beschränkungen von Staatsverschuldung
  - Wachstum und Beschäftigung: Heft „Staatsverschuldung“
  - Wachstum und Beschäftigung: Aufgabe 4 „Schulden: Fluch oder Chance“
  - Wachstum und Beschäftigung: Aufgabe 5 „Wirtschaftspolitik beurteilen“
- [x] **12.2-2.I9** lebenswerte Umwelt, u. a. Klimaschutz
  - Wachstum und Beschäftigung: Heft „Lebenswerte Umwelt“
  - Wachstum und Beschäftigung: Aufgabe 5 „Wirtschaftspolitik beurteilen“
  - Wachstum und Beschäftigung: Aufgabe 6 „Klimaschutz durch CO₂-Preis“

## 12.2-3 Einkommen und soziale Sicherung (ca. 8 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.2-3.K1** beurteilen Forderungen der Tarifpartner bei aktuellen Tarifverhandlungen im Hinblick auf ihre möglichen Auswirkungen auf Wachstum und Beschäftigung.
  - Einkommen und soziale Sicherung: Heft „Wirkung auf Wachstum und Beschäftigung“
  - Einkommen und soziale Sicherung: Animation „Lohnerhöhung: Kosten und Kaufkraft“
  - Einkommen und soziale Sicherung: Aufgabe 2 „Positionen im Tarifstreit“
  - Einkommen und soziale Sicherung: Aufgabe 3 „Zwei Wirkungsketten“
  - Einkommen und soziale Sicherung: Aufgabe 5 „Tarifforderung beurteilen“
- [x] **12.2-3.K2** bewerten ausgewählte Zweige der gesetzlichen Sozialversicherung hinsichtlich der Fähigkeit, aktuellen und zukünftigen Herausforderungen begegnen zu können. Dabei berücksichtigen sie insbesondere den Aspekt der Finanzierbarkeit.
  - Einkommen und soziale Sicherung: Heft „Vor welchen Problemen steht das System?“
  - Einkommen und soziale Sicherung: Animation „Rente im Umlageverfahren“
  - Einkommen und soziale Sicherung: Aufgabe 4 „Rentenformel im Kopf“
  - Einkommen und soziale Sicherung: Aufgabe 6 „Rente mit Zukunft?“

### Inhalte zu den Kompetenzen

- [x] **12.2-3.I1** Positionen der Tarifpartner
  - Einkommen und soziale Sicherung: Heft „Tarifverhandlungen“
  - Einkommen und soziale Sicherung: Aufgabe 2 „Positionen im Tarifstreit“
  - Einkommen und soziale Sicherung: Aufgabe 5 „Tarifforderung beurteilen“
- [x] **12.2-3.I2** Auswirkungen von Tarifabschlüssen auf Wachstum und Beschäftigung
  - Einkommen und soziale Sicherung: Heft „Wirkung auf Wachstum und Beschäftigung“
  - Einkommen und soziale Sicherung: Animation „Lohnerhöhung: Kosten und Kaufkraft“
  - Einkommen und soziale Sicherung: Aufgabe 3 „Zwei Wirkungsketten“
  - Einkommen und soziale Sicherung: Aufgabe 5 „Tarifforderung beurteilen“
- [x] **12.2-3.I3** aktuelle und zukünftige Herausforderungen, u. a. demographischer Wandel, Wandel in der Arbeitswelt durch Digitalisierung und Automatisierung
  - Einkommen und soziale Sicherung: Heft „Vor welchen Problemen steht das System?“
  - Einkommen und soziale Sicherung: Animation „Rente im Umlageverfahren“
  - Einkommen und soziale Sicherung: Aufgabe 6 „Rente mit Zukunft?“
- [x] **12.2-3.I4** Überblick über die Zweige der gesetzlichen Sozialversicherung
  - Einkommen und soziale Sicherung: Heft „Die Sozialversicherung im Überblick“
  - Einkommen und soziale Sicherung: Aufgabe 1 „Vom Brutto zum Beitrag“
- [x] **12.2-3.I5** ausgewählte Zweige der gesetzlichen Sozialversicherung: Kranken- und Rentenversicherung
  - Einkommen und soziale Sicherung: Heft „Vor welchen Problemen steht das System?“
  - Einkommen und soziale Sicherung: Animation „Rente im Umlageverfahren“
  - Einkommen und soziale Sicherung: Aufgabe 4 „Rentenformel im Kopf“
  - Einkommen und soziale Sicherung: Aufgabe 6 „Rente mit Zukunft?“
- [x] **12.2-3.I6** Finanzierung: Steuern und Beiträge, Umlage- und Kapitaldeckungsverfahren
  - Einkommen und soziale Sicherung: Heft „Die Sozialversicherung im Überblick“
  - Einkommen und soziale Sicherung: Animation „Rente im Umlageverfahren“
  - Einkommen und soziale Sicherung: Aufgabe 1 „Vom Brutto zum Beitrag“
  - Einkommen und soziale Sicherung: Aufgabe 4 „Rentenformel im Kopf“
  - Einkommen und soziale Sicherung: Aufgabe 6 „Rente mit Zukunft?“
- [x] **12.2-3.I7** Ursachen für Probleme der Finanzierung auf Einnahmen- und Ausgabenseite
  - Einkommen und soziale Sicherung: Heft „Vor welchen Problemen steht das System?“
  - Einkommen und soziale Sicherung: Animation „Rente im Umlageverfahren“
  - Einkommen und soziale Sicherung: Aufgabe 4 „Rentenformel im Kopf“
  - Einkommen und soziale Sicherung: Aufgabe 6 „Rente mit Zukunft?“

## 12.3-1 Rechtstechnische Grundlagen (ca. 6 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.3-1.K1** wenden bei der Klärung rechtlicher Fragestellungen, insbesondere im Bereich der Kaufhandlung, grundlegende juristische Arbeitstechniken an. Dabei bringen sie auch ihre Kenntnisse über die Systematik des Bürgerlichen Gesetzbuches mit ein.
  - Juristisch arbeiten und Kaufhandlung: Heft „So löst du einen Fall“
  - Juristisch arbeiten und Kaufhandlung: Animation „Gutachten Satz für Satz“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 3 „Gutachten: Kommt ein Vertrag zustande?“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 4 „Zweimal verkauft“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 5 „Schaufensterpreis“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 6 „Normen verknüpfen“

### Inhalte zu den Kompetenzen

- [x] **12.3-1.I1** Systematik des Bürgerlichen Gesetzbuches
  - Juristisch arbeiten und Kaufhandlung: Heft „Wie ist das BGB aufgebaut?“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 1 „Norm zerlegen“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 6 „Normen verknüpfen“
- [x] **12.3-1.I2** Kaufhandlung
  - Juristisch arbeiten und Kaufhandlung: Heft „Die Kaufhandlung“
  - Juristisch arbeiten und Kaufhandlung: Animation „Kaufhandlung Schritt für Schritt“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 2 „Drei Geschäfte“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 3 „Gutachten: Kommt ein Vertrag zustande?“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 5 „Schaufensterpreis“
- [x] **12.3-1.I3** Trennungsprinzip
  - Juristisch arbeiten und Kaufhandlung: Heft „Die Kaufhandlung“
  - Juristisch arbeiten und Kaufhandlung: Animation „Kaufhandlung Schritt für Schritt“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 2 „Drei Geschäfte“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 4 „Zweimal verkauft“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 6 „Normen verknüpfen“
- [x] **12.3-1.I4** grundlegende juristische Arbeitstechniken: Zitierweise, Normenanalyse, Normenverknüpfung, Subsumtionstechnik, Gutachtenstil
  - Juristisch arbeiten und Kaufhandlung: Heft „So löst du einen Fall“
  - Juristisch arbeiten und Kaufhandlung: Animation „Gutachten Satz für Satz“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 1 „Norm zerlegen“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 3 „Gutachten: Kommt ein Vertrag zustande?“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 5 „Schaufensterpreis“
  - Juristisch arbeiten und Kaufhandlung: Aufgabe 6 „Normen verknüpfen“

## 12.3-2 Zivilrecht – Interessenausgleich bei gesetzlichen Schuldverhältnissen (ca. 8 Std.), in der App 12/2

### Kompetenzerwartungen

- [x] **12.3-2.K1** begründen gesetzliche Ansprüche in konkreten Fallbeispielen. Dabei greifen sie auf ihre rechtstechnischen Kompetenzen zurück und formulieren Texte juristisch fundiert zur Durchsetzung der Ansprüche.
  - Eigentum und Schadensersatz: Heft „Ansprüche ohne Vertrag“
  - Eigentum und Schadensersatz: Animation „Wem gehört die Sache?“
  - Eigentum und Schadensersatz: Animation „Schadensersatz prüfen“
  - Eigentum und Schadensersatz: Aufgabe 1 „Eigentümer oder Besitzer?“
  - Eigentum und Schadensersatz: Aufgabe 3 „Der verkaufte Beamer“
  - Eigentum und Schadensersatz: Aufgabe 4 „Kaffee über dem Laptop“
  - Eigentum und Schadensersatz: Aufgabe 5 „Fahrradunfall“
  - Eigentum und Schadensersatz: Aufgabe 6 „Gestohlen, verkauft, verschenkt“
- [x] **12.3-2.K2** diskutieren die Möglichkeiten eines gerechten Interessenausgleichs anhand praxisnaher Fallbeispiele vor dem Hintergrund der einschlägigen gesetzlichen Regelungen.
  - Eigentum und Schadensersatz: Heft „Ist das gerecht?“
  - Eigentum und Schadensersatz: Animation „Wem gehört die Sache?“
  - Eigentum und Schadensersatz: Aufgabe 5 „Fahrradunfall“
  - Eigentum und Schadensersatz: Aufgabe 6 „Gestohlen, verkauft, verschenkt“

### Inhalte zu den Kompetenzen

- [x] **12.3-2.I1** Herausgabeanspruch des Eigentümers
  - Eigentum und Schadensersatz: Heft „Herausgabeanspruch des Eigentümers (§ 985 BGB)“
  - Eigentum und Schadensersatz: Animation „Wem gehört die Sache?“
  - Eigentum und Schadensersatz: Aufgabe 1 „Eigentümer oder Besitzer?“
  - Eigentum und Schadensersatz: Aufgabe 3 „Der verkaufte Beamer“
  - Eigentum und Schadensersatz: Aufgabe 6 „Gestohlen, verkauft, verschenkt“
- [x] **12.3-2.I2** Ansprüche bei Verfügung Nichtberechtigter im Rahmen des gutgläubigen Eigentumserwerbs
  - Eigentum und Schadensersatz: Heft „Gutgläubiger Erwerb“
  - Eigentum und Schadensersatz: Animation „Wem gehört die Sache?“
  - Eigentum und Schadensersatz: Aufgabe 2 „Gutgläubig oder nicht?“
  - Eigentum und Schadensersatz: Aufgabe 3 „Der verkaufte Beamer“
  - Eigentum und Schadensersatz: Aufgabe 6 „Gestohlen, verkauft, verschenkt“
- [x] **12.3-2.I3** Schadensersatzanspruch aus § 823 I BGB
  - Eigentum und Schadensersatz: Heft „Schadensersatz aus § 823 I BGB“
  - Eigentum und Schadensersatz: Animation „Schadensersatz prüfen“
  - Eigentum und Schadensersatz: Aufgabe 4 „Kaffee über dem Laptop“
  - Eigentum und Schadensersatz: Aufgabe 5 „Fahrradunfall“

## 13.1-1 Zivilrecht – Interessenausgleich beim Kauf (ca. 18 Std.), in der App 13/1

### Kompetenzerwartungen

- [x] **13.1-1.K1** vollziehen anhand konkreter Fälle die grundlegende Systematik des Rechts der Leistungsstörungen nach. Dabei ist ihnen die Intention des Gesetzgebers, einen gerechten Interessenausgleich herbeizuführen, bewusst.
  - Wenn beim Kauf etwas schiefgeht: Heft „Überblick: Leistungsstörungen“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 1 „Störung erkennen“
- [x] **13.1-1.K2** begründen in konkreten Fällen den Anspruch auf Schadensersatz neben der Leistung bei einer Nebenpflichtverletzung beim Kauf. Dabei greifen sie auf ihre rechtstechnischen Kompetenzen zurück und formulieren Texte juristisch fundiert zur Durchsetzung der Ansprüche.
  - Wenn beim Kauf etwas schiefgeht: Heft „Nebenpflichtverletzung“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 3 „Kratzer im Parkett“
- [x] **13.1-1.K3** begründen in konkreten Fällen Ansprüche bzw. Rechte zur verspäteten Leistung beim Kauf. Dabei greifen sie auf ihre rechtstechnischen Kompetenzen zurück und formulieren Texte juristisch fundiert zur Durchsetzung der Ansprüche bzw. Rechte.
  - Wenn beim Kauf etwas schiefgeht: Heft „Verspätete Leistung“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 4 „Die verspätete Küche“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 5 „Ersatzkauf und Lern-App“
- [x] **13.1-1.K4** identifizieren in konkreten Fällen mangelhafte Leistungen beim Kauf. Dabei greifen sie auf die Systematik der Definition von Mangelfreiheit zurück.
  - Wenn beim Kauf etwas schiefgeht: Heft „Wann ist eine Sache mangelhaft?“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 2 „Mangel oder nicht?“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 6 „Der E-Scooter“
- [x] **13.1-1.K5** wählen bei Vorliegen eines Mangels beim Verbrauchsgüterkauf situationsgerecht Ansprüche bzw. Rechte aus. Dabei berücksichtigen sie die besondere Systematik des Gewährleistungsrechts beim Kauf.
  - Wenn beim Kauf etwas schiefgeht: Heft „Rechte des Käufers bei einem Mangel (§ 437)“
  - Wenn beim Kauf etwas schiefgeht: Animation „Welches Recht habe ich?“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 6 „Der E-Scooter“
- [x] **13.1-1.K6** wenden ausgewählte Regelungen des Verbraucherschutzes auf konkrete Fallbeispiele an. Dabei sind sie sich der Intentionen des Gesetzgebers bewusst.
  - Wenn beim Kauf etwas schiefgeht: Heft „Verbraucherschutz“
  - Wenn beim Kauf etwas schiefgeht: Animation „Widerrufsfrist im Fernabsatz“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 7 „Kopfhörer aus dem Netz“

### Inhalte zu den Kompetenzen

- [x] **13.1-1.I1** Übersicht über mögliche Leistungsstörungen
  - Wenn beim Kauf etwas schiefgeht: Heft „Überblick: Leistungsstörungen“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 1 „Störung erkennen“
- [x] **13.1-1.I2** Systematik des Rechts der Leistungsstörungen: grundlegende Tatbestandsvoraussetzungen (Schuldverhältnis, Pflichtverletzung, Fristsetzung, Vertretenmüssen) und grundlegende Rechtsfolgen (Rücktritt, Schadensersatz neben und statt der Leistung)
  - Wenn beim Kauf etwas schiefgeht: Heft „Überblick: Leistungsstörungen“
  - Wenn beim Kauf etwas schiefgeht: Animation „Welches Recht habe ich?“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 1 „Störung erkennen“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 4 „Die verspätete Küche“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 5 „Ersatzkauf und Lern-App“
- [x] **13.1-1.I3** Nebenpflichtverletzung: Tatbestandsvoraussetzungen für Schadensersatz neben der Leistung
  - Wenn beim Kauf etwas schiefgeht: Heft „Nebenpflichtverletzung“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 3 „Kratzer im Parkett“
- [x] **13.1-1.I4** verspätete Leistung: Tatbestandsvoraussetzungen und Rechtsfolgen
  - Wenn beim Kauf etwas schiefgeht: Heft „Verspätete Leistung“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 4 „Die verspätete Küche“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 5 „Ersatzkauf und Lern-App“
- [x] **13.1-1.I5** Systematik der Definition von Mangelfreiheit: subjektive und objektive Anforderungen, Montage-, Installations- und Integrationsanforderungen, Aktualisierungspflicht, Aliud-Lieferung
  - Wenn beim Kauf etwas schiefgeht: Heft „Wann ist eine Sache mangelhaft?“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 2 „Mangel oder nicht?“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 5 „Ersatzkauf und Lern-App“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 6 „Der E-Scooter“
- [x] **13.1-1.I6** besondere Systematik des Gewährleistungsrechts beim Verbrauchsgüterkauf: grundlegende Tatbestandsvoraussetzungen und Rechtsfolgen (Nacherfüllung, Rücktritt bzw. Vertragsbeendigung, Minderung, Schadensersatz neben und statt der Leistung) im Überblick]
  - Wenn beim Kauf etwas schiefgeht: Heft „Rechte des Käufers bei einem Mangel (§ 437)“
  - Wenn beim Kauf etwas schiefgeht: Animation „Welches Recht habe ich?“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 5 „Ersatzkauf und Lern-App“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 6 „Der E-Scooter“
- [x] **13.1-1.I7** ausgewählte Regelungen zum Verbraucherschutz: Verbrauchsgüterkauf (Beweislastumkehr, Gefahrübergang beim Versendungskauf, Sonderregelungen bei der Fristsetzung), Widerrufsrecht bei Fernabsatzverträgen
  - Wenn beim Kauf etwas schiefgeht: Heft „Verbraucherschutz“
  - Wenn beim Kauf etwas schiefgeht: Animation „Welches Recht habe ich?“
  - Wenn beim Kauf etwas schiefgeht: Animation „Widerrufsfrist im Fernabsatz“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 6 „Der E-Scooter“
  - Wenn beim Kauf etwas schiefgeht: Aufgabe 7 „Kopfhörer aus dem Netz“

## 13.1-2 Strafrecht (ca. 6 Std.), in der App 13/1

### Kompetenzerwartungen

- [x] **13.1-2.K1** begründen anhand des Aufbaus einer Straftat die Strafbarkeit einer Handlung. Dabei prüfen sie das Vorliegen der objektiven und subjektiven Tatbestandsmerkmale.
  - Strafrecht: Heft „Aufbau einer Straftat“
  - Strafrecht: Animation „Ist das strafbar?“
  - Strafrecht: Aufgabe 1 „Stufe finden“
  - Strafrecht: Aufgabe 3 „Der eingesteckte Kopfhörer“
  - Strafrecht: Aufgabe 5 „Schlag auf dem Volksfest“
- [x] **13.1-2.K2** beurteilen Rechtsfolgen von Straftaten im Hinblick auf verschiedene Strafzwecktheorien und Grundsätze der Strafzumessung.
  - Strafrecht: Heft „Wie hoch ist die Strafe?“
  - Strafrecht: Animation „Geldstrafe in Tagessätzen“
  - Strafrecht: Aufgabe 4 „Tagessätze“
  - Strafrecht: Aufgabe 6 „Welche Strafe ist richtig?“

### Inhalte zu den Kompetenzen

- [x] **13.1-2.I1** grundsätzlicher Aufbau einer Straftat: objektive und subjektive Tatbestandsmäßigkeit, Rechtswidrigkeit, Schuld
  - Strafrecht: Heft „Aufbau einer Straftat“
  - Strafrecht: Animation „Ist das strafbar?“
  - Strafrecht: Aufgabe 1 „Stufe finden“
  - Strafrecht: Aufgabe 3 „Der eingesteckte Kopfhörer“
  - Strafrecht: Aufgabe 5 „Schlag auf dem Volksfest“
- [x] **13.1-2.I2** Überblick über Strafzwecktheorien
  - Strafrecht: Heft „Warum strafen wir?“
  - Strafrecht: Aufgabe 2 „Strafzwecke zuordnen“
  - Strafrecht: Aufgabe 6 „Welche Strafe ist richtig?“
- [x] **13.1-2.I3** Grundsätze der Strafzumessung
  - Strafrecht: Heft „Wie hoch ist die Strafe?“
  - Strafrecht: Animation „Geldstrafe in Tagessätzen“
  - Strafrecht: Aufgabe 4 „Tagessätze“
  - Strafrecht: Aufgabe 6 „Welche Strafe ist richtig?“

## 13.2-1 Geld und Preisniveau (ca. 10 Std.), in der App 13/2

### Kompetenzerwartungen

- [x] **13.2-1.K1** stellen Auswirkungen von Entwicklungen des Preis- und Zinsniveaus auf private Haushalte, Unternehmen und den Staat dar. Dabei setzen sie auch ihre Kompetenzen zu volkswirtschaftlichen Modellen ein.
  - Geld und Preisniveau: Heft „Wen treffen Preise und Zinsen?“
  - Geld und Preisniveau: Animation „Kaufkraft und Realzins“
  - Geld und Preisniveau: Aufgabe 2 „Gewinner und Verlierer“
  - Geld und Preisniveau: Aufgabe 3 „Leitzins und Marktmodell“
  - Geld und Preisniveau: Aufgabe 5 „Geldpolitik in Modellland“
- [x] **13.2-1.K2** beschreiben die intendierte Wirkungsweise konkreter expansiver oder kontraktiver geldpolitischer Maßnahmen. Dabei sind sie sich der Grenzen der Geldpolitik bewusst.
  - Geld und Preisniveau: Heft „Wie wirkt Geldpolitik?“
  - Geld und Preisniveau: Animation „Leitzins und seine Wirkung“
  - Geld und Preisniveau: Aufgabe 3 „Leitzins und Marktmodell“
  - Geld und Preisniveau: Aufgabe 5 „Geldpolitik in Modellland“
  - Geld und Preisniveau: Aufgabe 6 „Zinserhöhung in unsicherer Zeit“
- [x] **13.2-1.K3** vollziehen auf Grundlage monetärer und realwirtschaftlicher Größen geldpolitische Entscheidungen der Europäischen Zentralbank (EZB) nach, insbesondere mit Blick auf ihr Mandat.
  - Geld und Preisniveau: Heft „Die Europäische Zentralbank“
  - Geld und Preisniveau: Animation „Leitzins und seine Wirkung“
  - Geld und Preisniveau: Aufgabe 4 „Leitzinsentscheidung nachvollziehen“
  - Geld und Preisniveau: Aufgabe 5 „Geldpolitik in Modellland“
  - Geld und Preisniveau: Aufgabe 6 „Zinserhöhung in unsicherer Zeit“

### Inhalte zu den Kompetenzen

- [x] **13.2-1.I1** Messung und Begründung des Ziels Preisniveaustabilität
  - Geld und Preisniveau: Heft „Preisniveau messen“
  - Geld und Preisniveau: Animation „Kaufkraft und Realzins“
  - Geld und Preisniveau: Aufgabe 1 „Inflationsrate berechnen“
- [x] **13.2-1.I2** Funktionsweise aktueller geldpolitischer Maßnahmen: Zins- und Geldmengensteuerung, Transmissionsmechanismus
  - Geld und Preisniveau: Heft „Wie wirkt Geldpolitik?“
  - Geld und Preisniveau: Animation „Leitzins und seine Wirkung“
  - Geld und Preisniveau: Aufgabe 3 „Leitzins und Marktmodell“
  - Geld und Preisniveau: Aufgabe 5 „Geldpolitik in Modellland“
- [x] **13.2-1.I3** Wirkungsgrenzen geldpolitischer Maßnahmen
  - Geld und Preisniveau: Heft „Grenzen der Geldpolitik“
  - Geld und Preisniveau: Animation „Leitzins und seine Wirkung“
  - Geld und Preisniveau: Aufgabe 5 „Geldpolitik in Modellland“
  - Geld und Preisniveau: Aufgabe 6 „Zinserhöhung in unsicherer Zeit“
- [x] **13.2-1.I4** monetäre und realwirtschaftliche Größen zur Beurteilung der Preisentwicklung
  - Geld und Preisniveau: Heft „Woher kommt Inflation?“
  - Geld und Preisniveau: Animation „Leitzins und seine Wirkung“
  - Geld und Preisniveau: Aufgabe 4 „Leitzinsentscheidung nachvollziehen“
- [x] **13.2-1.I5** EZB: Mandat, Unabhängigkeit
  - Geld und Preisniveau: Heft „Die Europäische Zentralbank“
  - Geld und Preisniveau: Animation „Leitzins und seine Wirkung“
  - Geld und Preisniveau: Aufgabe 4 „Leitzinsentscheidung nachvollziehen“
  - Geld und Preisniveau: Aufgabe 5 „Geldpolitik in Modellland“
  - Geld und Preisniveau: Aufgabe 6 „Zinserhöhung in unsicherer Zeit“

## 13.2-2 Außenhandel und Währung (ca. 8 Std.), in der App 13/2

### Kompetenzerwartungen

- [x] **13.2-2.K1** interpretieren die Leistungsbilanz vor dem Hintergrund des Ziels eines außenwirtschaftlichen Gleichgewichts. Dabei leiten sie ggf. mögliche volkswirtschaftliche Probleme ab.
  - Außenhandel und Währung: Heft „Die Leistungsbilanz“
  - Außenhandel und Währung: Aufgabe 1 „Leistungsbilanz aufstellen“
  - Außenhandel und Währung: Aufgabe 4 „Überschuss und Defizit“
- [x] **13.2-2.K2** stellen anhand konkreter Beispiele die gegenseitigen Wechselwirkungen zwischen Außenhandel und Wechselkursen dar. Dabei setzen sie auch ihre Kompetenzen zum Marktmodell ein.
  - Außenhandel und Währung: Heft „Ursachen und Folgen von Schwankungen“
  - Außenhandel und Währung: Animation „Devisenmarkt“
  - Außenhandel und Währung: Aufgabe 2 „Umrechnen“
  - Außenhandel und Währung: Aufgabe 3 „Kurs im Marktmodell“
  - Außenhandel und Währung: Aufgabe 5 „Zölle auf Autos“
- [x] **13.2-2.K3** diskutieren aus unterschiedlichen Perspektiven außenhandels- und währungspolitische Maßnahmen.
  - Außenhandel und Währung: Heft „Maßnahmen und Beispiele“
  - Außenhandel und Währung: Animation „Wirkung eines Zolls“
  - Außenhandel und Währung: Aufgabe 5 „Zölle auf Autos“
  - Außenhandel und Währung: Aufgabe 6 „Klimazoll und Ausgleichszoll“

### Inhalte zu den Kompetenzen

- [x] **13.2-2.I1** Leistungsbilanz
  - Außenhandel und Währung: Heft „Die Leistungsbilanz“
  - Außenhandel und Währung: Aufgabe 1 „Leistungsbilanz aufstellen“
- [x] **13.2-2.I2** Begründung des Ziels eines außenwirtschaftlichen Gleichgewichts
  - Außenhandel und Währung: Heft „Warum Gleichgewicht?“
  - Außenhandel und Währung: Aufgabe 4 „Überschuss und Defizit“
- [x] **13.2-2.I3** mögliche Probleme außenwirtschaftlicher Ungleichgewichte, u. a. Unterbeschäftigung, Verschuldung, importierte Inflation
  - Außenhandel und Währung: Heft „Warum Gleichgewicht?“
  - Außenhandel und Währung: Aufgabe 4 „Überschuss und Defizit“
- [x] **13.2-2.I4** Wechselkursbildung im Marktmodell
  - Außenhandel und Währung: Heft „Wechselkurs im Marktmodell“
  - Außenhandel und Währung: Animation „Devisenmarkt“
  - Außenhandel und Währung: Aufgabe 3 „Kurs im Marktmodell“
- [x] **13.2-2.I5** Ursachen und Folgen von Wechselkursschwankungen
  - Außenhandel und Währung: Heft „Ursachen und Folgen von Schwankungen“
  - Außenhandel und Währung: Animation „Devisenmarkt“
  - Außenhandel und Währung: Aufgabe 2 „Umrechnen“
  - Außenhandel und Währung: Aufgabe 3 „Kurs im Marktmodell“
- [x] **13.2-2.I6** aktuelle Beispiele außenhandels- und währungspolitischer Maßnahmen
  - Außenhandel und Währung: Heft „Maßnahmen und Beispiele“
  - Außenhandel und Währung: Animation „Wirkung eines Zolls“
  - Außenhandel und Währung: Aufgabe 5 „Zölle auf Autos“
  - Außenhandel und Währung: Aufgabe 6 „Klimazoll und Ausgleichszoll“

# Deutsch (erhöhtes Anforderungsniveau)

## D.1-1 Verstehend zuhören

### Kompetenzerwartungen

- [x] **D.1-1.K1** verfolgen monologische und dialogische Gesprächsformen zu komplexen fachspezifischen Themen aufmerksam und aufgeschlossen und erfassen deren Aussage, Intention und ggf. Argumentation. Sie fertigen eigenständig geeignete Aufzeichnungen an, geben differenziert Rückmeldung und bewerten eigenes und fremdes Gesprächsverhalten unter Berücksichtigung der Anforderungen eines demokratischen Diskurses.
  - Sprechen, Zuhören, Medien: Heft „Zuhören“
  - Sprechen, Zuhören, Medien: Aufgabe 2 „Rückmeldung verbessern“
  - Sprechen, Zuhören, Medien: Aufgabe 3 „Diskussion auswerten“
  - Sprechen, Zuhören, Medien: Aufgabe 5 „Mitschrift anlegen“
- [x] **D.1-1.K2** erfassen thematische Zusammenhänge, sprachliche Gestaltung und Aussageabsicht gesprochener literarischer und pragmatischer Texte sicher. Sie erläutern wesentliche, das Textverständnis vertiefende Aspekte bzw. erörtern Strittiges.
  - Sachtexte und Reden analysieren: Aufgabe 5 „Eine Rede analysieren“
  - Sprechen, Zuhören, Medien: Heft „Zuhören“
  - Sprechen, Zuhören, Medien: Aufgabe 1 „Ein Gedicht vortragen“
  - Sprechen, Zuhören, Medien: Aufgabe 5 „Mitschrift anlegen“

## D.1-2 Zu und vor anderen sprechen

### Kompetenzerwartungen

- [x] **D.1-2.K1** tragen bzw. lesen literarische und pragmatische Texte sinn- und formgerecht vor, verdeutlichen Inhalt und Aussageabsicht und reflektieren so im mündlichen Gestalten die ästhetische Dimension von Sprache. Sie nutzen Möglichkeiten des interpretierenden Vortrags für das Erschließen von literarischen Texten.
  - Literarische Texte interpretieren: Heft „Lyrik“
  - Sprechen, Zuhören, Medien: Heft „Sprechen und präsentieren“
  - Sprechen, Zuhören, Medien: Animation „Rede: Stimme und Pausen“
  - Sprechen, Zuhören, Medien: Aufgabe 1 „Ein Gedicht vortragen“
- [x] **D.1-2.K2** sprechen, referieren und präsentieren situations-, adressaten- und themengerecht, ggf. auch in Form einer Rede, indem sie z. B. ihre Beiträge eigenständig und schlüssig strukturieren, wichtige Informationen prägnant darstellen, einen differenzierten (Fach-)Wortschatz sowie Visualisierungen zielgerichtet und effektiv nutzen.
  - Sprechen, Zuhören, Medien: Heft „Sprechen und präsentieren“
  - Sprechen, Zuhören, Medien: Aufgabe 4 „Eine kurze Rede schreiben“
  - Sprechen, Zuhören, Medien: Aufgabe 7 „Kolloquium vorbereiten“
- [x] **D.1-2.K3** setzen zur Unterstützung ihrer Beiträge kontextangemessen, funktional, kreativ und reflektiert analoge und digitale Medien und Präsentationstechniken ein.
  - Sprechen, Zuhören, Medien: Heft „Sprechen und präsentieren“
  - Sprechen, Zuhören, Medien: Aufgabe 4 „Eine kurze Rede schreiben“
- [x] **D.1-2.K4** verwenden rhetorische, non- und paraverbale Mittel reflektiert, um Zuhörende von ihrer Position zu überzeugen bzw. dem Inhalt des Gesagten Gewicht zu verleihen.
  - Sprechen, Zuhören, Medien: Heft „Sprechen und präsentieren“
  - Sprechen, Zuhören, Medien: Animation „Rede: Stimme und Pausen“
  - Sprechen, Zuhören, Medien: Aufgabe 4 „Eine kurze Rede schreiben“

## D.1-3 Mit anderen sprechen, in der App 13/2

### Kompetenzerwartungen

- [x] **D.1-3.K1** analysieren, auch auf der Basis von kommunikationstheoretischen Erkenntnissen, eigenes und fremdes Gesprächsverhalten, auch im digitalen Raum, im Hinblick auf gelingende bzw. misslingende Kommunikation. Hierzu werten sie z. B. authentische und fiktive Gesprächssituationen mit Blick auf kommunikative Fairness und Strategien unfairer Kommunikation aus.
  - Sachtexte und Reden analysieren: Aufgabe 4 „Scheinargumente entlarven“
  - Sprache, Denken, Kommunikation: Animation „Vier Seiten einer Nachricht“
  - Sprache, Denken, Kommunikation: Aufgabe 1 „Missverständnis erklären“
  - Sprechen, Zuhören, Medien: Heft „Diskutieren und debattieren“
  - Sprechen, Zuhören, Medien: Aufgabe 3 „Diskussion auswerten“
- [x] **D.1-3.K2** handeln in unterschiedlichen Gesprächssituationen (para-)verbal und nonverbal überlegt und gewandt. Sie führen Gespräche konzentriert und zuhörerbezogen. Sie erfassen Gesprächsbeiträge kriterienorientiert, identifizieren relevante Problemstellungen und stellen dazu eigene Überlegungen, Meinungen und Standpunkte aspektreich, differenziert und schlüssig dar. Die Schülerinnen und Schüler berücksichtigen dabei auch Gegenargumente und kommunizieren situativ angemessen und flexibel. Sie bereiten sich auf Prüfungsgespräche vor, planen und moderieren Diskussionen und ggf. Debatten selbstständig und agieren dabei situations-, partner- und sachgerecht auf der Basis demokratischer Diskursregeln.
  - Sprechen, Zuhören, Medien: Heft „Diskutieren und debattieren“
  - Sprechen, Zuhören, Medien: Aufgabe 2 „Rückmeldung verbessern“
  - Sprechen, Zuhören, Medien: Aufgabe 3 „Diskussion auswerten“
  - Sprechen, Zuhören, Medien: Aufgabe 7 „Kolloquium vorbereiten“
- [x] **D.1-3.K3** reflektieren Mechanismen der Meinungsbildung unter den Bedingungen einer sich dynamisch verändernden Öffentlichkeit im digitalen Zeitalter.
  - Sprechen, Zuhören, Medien: Heft „Informieren in der Mediengesellschaft“
  - Sprechen, Zuhören, Medien: Animation „Quellencheck“
  - Sprechen, Zuhören, Medien: Aufgabe 6 „Meinungsbildung im Netz“

## D.1-4 Szenisch spielen

### Kompetenzerwartungen

- [x] **D.1-4.K1** nutzen Möglichkeiten der Handlungs- oder Produktionsorientierung zur szenischen Interpretation für das vertiefte Verständnis eines literarischen Werkes. Sie setzen dabei ggf. Medien ein.
  - Kleist: Der zerbrochne Krug: Heft „Szenisch erschließen“
  - Kleist: Der zerbrochne Krug: Aufgabe 4 „Vertrauen“

## D.2-1 Lesetechniken und -strategien anwenden

### Kompetenzerwartungen

- [x] **D.2-1.K1** erweitern stetig ihr Repertoire an Texten und Themen und erkennen dabei diachrone und synchrone Zusammenhänge.
  - Literarische Texte interpretieren: Heft „Vom Lesen zur Deutung“
  - Klassik und Romantik: Heft „Zwei Antworten auf eine Zeit im Umbruch“
  - Klassik und Romantik: Animation „Epochen auf dem Zeitstrahl“
  - Literatur von 1945 bis 1989: Animation „Ost und West auf einen Blick“
- [x] **D.2-1.K2** entwickeln und überprüfen im Leseprozess Verstehensentwürfe bzw. Deutungshypothesen zu anspruchsvollen pragmatischen bzw. literarischen Texten unterschiedlicher medialer Erscheinungsformen, reflektieren Mehrdeutigkeit und überwinden Verständnisprobleme u. a. durch das Heranziehen von Kontextwissen (z. B. zu Form, Gattung, Motiven, Themen oder Textsorten, zu geschichtlichen, gesellschaftlichen, biografischen, poetologischen, philosophischen, geistes- und kulturgeschichtlichen Hintergründen bzw. epochentypischen Zusammenhängen).
  - Literarische Texte interpretieren: Heft „Vom Lesen zur Deutung“
  - Literarische Texte interpretieren: Animation „Ein Gedicht in Schichten lesen“
  - Literarische Texte interpretieren: Aufgabe 1 „Erste Eindrücke ordnen“
  - Literarische Texte interpretieren: Aufgabe 5 „Gedichtinterpretation: Städter“
  - Literatur der Moderne: Aufgabe 4 „Kafka: Bäume“
- [x] **D.2-1.K3** setzen die dem jeweiligen Text, der Leseabsicht und der, auch digitalen, Präsentationsform angemessenen Lesetechniken und -strategien gezielt ein. Sie prüfen den Informationsgehalt und die Relevanz eines Textes kritisch, erfassen ggf. dessen ästhetische Dimension und dokumentieren ihr Textverständnis mit geeigneten Methoden, auch digital.
  - Literarische Texte interpretieren: Heft „Vom Lesen zur Deutung“
  - Literarische Texte interpretieren: Animation „Ein Gedicht in Schichten lesen“
  - Literarische Texte interpretieren: Aufgabe 1 „Erste Eindrücke ordnen“

## D.2-2 Literarische Texte verstehen und nutzen, in der App 12/1 und 12/2 und 13/1 und 13/1 und 13/2 und 13/2

### Kompetenzerwartungen

- [x] **D.2-2.K1** rezipieren exemplarische literarische Texte gegenwärtiger und vergangener Epochen und Strömungen der deutschsprachigen Literatur (insbesondere des 19., 20. und 21. Jahrhunderts), ggf. auch aus dem Bereich der Weltliteratur.
  - Klassik und Romantik: Aufgabe 5 „Iphigenie sagt die Wahrheit“
  - Kleist: Der zerbrochne Krug: Heft „Das Werk auf einen Blick“
  - Vom Vormärz zum Naturalismus: Aufgabe 5 „Sekundenstil: Papa Hamlet“
  - Literatur seit 1989, Kanon und Wertung: Heft „Über den Tellerrand“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 4 „Wer kommt in den Kanon?“
- [x] **D.2-2.K2** erfahren Literatur als ästhetisch gestalteten Simulationsraum bzw. modellhaften Entwurf von Welt und damit als Möglichkeit der individuellen sowie kulturellen Identitätsfindung und beschäftigen sich mit den unterschiedlichen Antworten auf die Grundfragen menschlicher Existenz. Im Zuge dessen reflektieren sie eigene Einstellungen, Verhaltensweisen und Wertvorstellungen.
  - Klassik und Romantik: Aufgabe 3 „Grenzen des Menschen“
  - Klassik und Romantik: Aufgabe 5 „Iphigenie sagt die Wahrheit“
  - Kleist: Der zerbrochne Krug: Heft „Themen und Motive“
  - Kleist: Der zerbrochne Krug: Animation „Wer weiß wann was?“
  - Kleist: Der zerbrochne Krug: Aufgabe 4 „Vertrauen“
  - Kleist: Der zerbrochne Krug: Aufgabe 6 „Recht und Gerechtigkeit“
  - Vom Vormärz zum Naturalismus: Aufgabe 4 „Der freie Wille“
  - Literatur der Moderne: Aufgabe 4 „Kafka: Bäume“
  - Literatur der Moderne: Aufgabe 5 „Schönheit oder Schweigen“
  - Literatur der Moderne: Aufgabe 7 „Vor dem Gesetz“
  - Literatur von 1945 bis 1989: Heft „Vergleichslinien“
  - Literatur von 1945 bis 1989: Aufgabe 3 „Kann man nach Auschwitz dichten?“
  - Literatur von 1945 bis 1989: Aufgabe 5 „Privat und doch politisch?“
  - Literatur von 1945 bis 1989: Aufgabe 7 „Literatur und Verantwortung“
  - Erpenbeck: Heimsuchung: Heft „Themen“
  - Erpenbeck: Heimsuchung: Aufgabe 4 „Schuld und Selbstrechtfertigung“
  - Erpenbeck: Heimsuchung: Aufgabe 6 „Heimat als Besitz?“
  - Literatur seit 1989, Kanon und Wertung: Heft „Gestaltend arbeiten“
- [x] **D.2-2.K3** erschließen und interpretieren auf der Basis der aus den Vorjahren bekannten Kategorien und Gestaltungsmittel anspruchsvolle epische, dramatische sowie lyrische Texte. Sie beziehen in ihre Untersuchungen das für die jeweilige Gattung charakteristische Zusammenwirken von Inhalt, Aufbau und Gestaltung sowie relevante geschichtliche, gesellschaftliche, biografische, poetologische, philosophische, geistes- und kulturgeschichtliche Kontexte mit ein. Dabei erfassen sie epochentypische Zusammenhänge von der Klassik bis zur Gegenwart. Sie nutzen ihre Erkenntnisse für eine schlüssige Interpretation vor dem Hintergrund der Mehrdeutigkeit literarischer Texte.
  - Literarische Texte interpretieren: Heft „Lyrik“
  - Literarische Texte interpretieren: Animation „Ein Gedicht in Schichten lesen“
  - Literarische Texte interpretieren: Animation „Eine Szene, fünf Erzählweisen“
  - Literarische Texte interpretieren: Aufgabe 1 „Erste Eindrücke ordnen“
  - Literarische Texte interpretieren: Aufgabe 3 „Erzählweise untersuchen“
  - Literarische Texte interpretieren: Aufgabe 5 „Gedichtinterpretation: Städter“
  - Literarische Texte interpretieren: Aufgabe 6 „Zwei Gedichte vergleichen“
  - Klassik und Romantik: Aufgabe 2 „Sehnsucht entdecken“
  - Klassik und Romantik: Aufgabe 3 „Grenzen des Menschen“
  - Klassik und Romantik: Aufgabe 4 „Heine und die Romantik“
  - Klassik und Romantik: Aufgabe 5 „Iphigenie sagt die Wahrheit“
  - Klassik und Romantik: Aufgabe 7 „Mondnacht im Kontext“
  - Kleist: Der zerbrochne Krug: Heft „Bauform: analytisches Lustspiel“
  - Kleist: Der zerbrochne Krug: Animation „Wer weiß wann was?“
  - Kleist: Der zerbrochne Krug: Animation „Ausweichen in Zeitlupe“
  - Kleist: Der zerbrochne Krug: Aufgabe 1 „Der Einstieg“
  - Kleist: Der zerbrochne Krug: Aufgabe 2 „Figuren ordnen“
  - Kleist: Der zerbrochne Krug: Aufgabe 3 „Recht in Huisum“
  - Kleist: Der zerbrochne Krug: Aufgabe 4 „Vertrauen“
  - Kleist: Der zerbrochne Krug: Aufgabe 5 „Frau Marthe beschreibt den Krug“
  - Vom Vormärz zum Naturalismus: Animation „Fontane genau gelesen“
  - Vom Vormärz zum Naturalismus: Animation „Raffen, decken, dehnen“
  - Vom Vormärz zum Naturalismus: Aufgabe 2 „Drei Flüche“
  - Vom Vormärz zum Naturalismus: Aufgabe 3 „Ein Romananfang“
  - Vom Vormärz zum Naturalismus: Aufgabe 5 „Sekundenstil: Papa Hamlet“
  - Vom Vormärz zum Naturalismus: Aufgabe 6 „Weberlied und Mondnacht“
  - Vom Vormärz zum Naturalismus: Aufgabe 7 „Glück und Ordnung bei Fontane“
  - Literatur der Moderne: Animation „Der Panther, Strophe für Strophe“
  - Literatur der Moderne: Aufgabe 1 „Der Panther“
  - Literatur der Moderne: Aufgabe 3 „Krieg in sechs Zeilen“
  - Literatur der Moderne: Aufgabe 6 „Heimat in der Sprache“
  - Literatur der Moderne: Aufgabe 7 „Vor dem Gesetz“
  - Literatur der Moderne: Aufgabe 8 „Der Gott der Stadt“
  - Literatur von 1945 bis 1989: Aufgabe 1 „Kurzgeschichte erkennen“
  - Literatur von 1945 bis 1989: Aufgabe 5 „Privat und doch politisch?“
  - Literatur von 1945 bis 1989: Aufgabe 6 „Kurzprosa interpretieren“
  - Sprache, Denken, Kommunikation: Aufgabe 4 „Macht im Gespräch“
  - Erpenbeck: Heimsuchung: Heft „Erzählweise“
  - Erpenbeck: Heimsuchung: Animation „Das Haus durch die Zeit“
  - Erpenbeck: Heimsuchung: Animation „Motive verfolgen“
  - Erpenbeck: Heimsuchung: Aufgabe 1 „Zeit und Figuren ordnen“
  - Erpenbeck: Heimsuchung: Aufgabe 2 „Den Titel deuten“
  - Erpenbeck: Heimsuchung: Aufgabe 3 „Bauform deuten“
  - Erpenbeck: Heimsuchung: Aufgabe 4 „Schuld und Selbstrechtfertigung“
  - Erpenbeck: Heimsuchung: Aufgabe 5 „Vergleich mit einem Gedicht“
  - Literatur seit 1989, Kanon und Wertung: Animation „Gedicht umschreiben“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 5 „Gegenwartsprosa interpretieren“
- [x] **D.2-2.K4** erschließen und reflektieren in der Auseinandersetzung mit Literatur
  - Klassik und Romantik: Heft „Zwei Antworten auf eine Zeit im Umbruch“
  - Klassik und Romantik: Animation „Epochen auf dem Zeitstrahl“
  - Klassik und Romantik: Aufgabe 1 „Merkmale zuordnen“
  - Klassik und Romantik: Aufgabe 8 „Klassik und Romantik: zwei Antworten“
  - Vom Vormärz zum Naturalismus: Heft „Ein Jahrhundert schaut genauer hin“
  - Literatur der Moderne: Heft „Warum „Moderne“?“
  - Literatur von 1945 bis 1989: Heft „Neubeginn? 1945 bis etwa 1950“
  - Literatur seit 1989, Kanon und Wertung: Heft „Literatur seit 1989“
- [x] **D.2-2.K5** die Grundideen von Klassik und Romantik (v. a. Humanitäts- und Harmonieideal, Bildungsidee, Formstrenge, Absolutsetzung des Subjekts und daraus resultierende Gefährdung, Universalpoesie),
  - Klassik und Romantik: Heft „Weimarer Klassik (etwa 1786 bis 1805)“
  - Klassik und Romantik: Animation „Epochen auf dem Zeitstrahl“
  - Klassik und Romantik: Animation „Klassisch oder romantisch?“
  - Klassik und Romantik: Aufgabe 1 „Merkmale zuordnen“
  - Klassik und Romantik: Aufgabe 2 „Sehnsucht entdecken“
  - Klassik und Romantik: Aufgabe 3 „Grenzen des Menschen“
  - Klassik und Romantik: Aufgabe 5 „Iphigenie sagt die Wahrheit“
  - Klassik und Romantik: Aufgabe 6 „Ein Bild und ein Gedicht“
  - Klassik und Romantik: Aufgabe 7 „Mondnacht im Kontext“
  - Klassik und Romantik: Aufgabe 8 „Klassik und Romantik: zwei Antworten“
  - Kleist: Der zerbrochne Krug: Heft „Einordnung“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 5 „Materialgestützt informieren“
- [x] **D.2-2.K6** die zentralen Strömungen realistischer Literatur im 19. Jh. (v. a. Idealismus-Kritik, Auseinandersetzung mit naturwissenschaftlichen Erkenntnissen und politischen Ideen, Poetisierung der Wirklichkeit, Abbildung der sozialen Wirklichkeit im Naturalismus),
  - Vom Vormärz zum Naturalismus: Heft „Ein Jahrhundert schaut genauer hin“
  - Vom Vormärz zum Naturalismus: Animation „Fontane genau gelesen“
  - Vom Vormärz zum Naturalismus: Animation „Raffen, decken, dehnen“
  - Vom Vormärz zum Naturalismus: Aufgabe 1 „Realistisch oder naturalistisch?“
  - Vom Vormärz zum Naturalismus: Aufgabe 2 „Drei Flüche“
  - Vom Vormärz zum Naturalismus: Aufgabe 3 „Ein Romananfang“
  - Vom Vormärz zum Naturalismus: Aufgabe 4 „Der freie Wille“
  - Vom Vormärz zum Naturalismus: Aufgabe 5 „Sekundenstil: Papa Hamlet“
  - Vom Vormärz zum Naturalismus: Aufgabe 7 „Glück und Ordnung bei Fontane“
- [x] **D.2-2.K7** die zunehmende Vielfalt literarischer Zugangsweisen und Strömungen der Moderne von der Jahrhundertwende bis zur Mitte des 20. Jahrhunderts vor dem Hintergrund gesellschaftlicher und kulturgeschichtlicher Entwicklungen wie Nihilismus, Sprachskepsis, Ich-Dissoziation, Krisen- und Kriegserfahrungen (u. a. ästhetizistische Tendenzen, Expressionismus, didaktische und parabolische Formen, Exilliteratur),
  - Literatur der Moderne: Heft „Warum „Moderne“?“
  - Literatur der Moderne: Heft „Kafka und die Parabel“
  - Literatur der Moderne: Animation „Der Panther, Strophe für Strophe“
  - Literatur der Moderne: Animation „Reihungsstil zum Umbauen“
  - Literatur der Moderne: Aufgabe 1 „Der Panther“
  - Literatur der Moderne: Aufgabe 2 „Reihungsstil“
  - Literatur der Moderne: Aufgabe 3 „Krieg in sechs Zeilen“
  - Literatur der Moderne: Aufgabe 4 „Kafka: Bäume“
  - Literatur der Moderne: Aufgabe 5 „Schönheit oder Schweigen“
  - Literatur der Moderne: Aufgabe 6 „Heimat in der Sprache“
  - Literatur der Moderne: Aufgabe 7 „Vor dem Gesetz“
  - Literatur der Moderne: Aufgabe 8 „Der Gott der Stadt“
- [x] **D.2-2.K8** Themen und Formen der Literatur der Nachkriegszeit bis zum Mauerfall, v. a. in unterschiedlichen politischen und sozialen Kontexten (z. B. Aufarbeitung der Vergangenheit, System- und Gesellschaftskritik in beiden deutschen Staaten, Hinwendung zur Subjektivität) sowie
  - Literatur von 1945 bis 1989: Heft „Neubeginn? 1945 bis etwa 1950“
  - Literatur von 1945 bis 1989: Animation „Ost und West auf einen Blick“
  - Literatur von 1945 bis 1989: Aufgabe 1 „Kurzgeschichte erkennen“
  - Literatur von 1945 bis 1989: Aufgabe 2 „Ost oder West?“
  - Literatur von 1945 bis 1989: Aufgabe 3 „Kann man nach Auschwitz dichten?“
  - Literatur von 1945 bis 1989: Aufgabe 4 „Schreiben unter Aufsicht“
  - Literatur von 1945 bis 1989: Aufgabe 5 „Privat und doch politisch?“
  - Literatur von 1945 bis 1989: Aufgabe 6 „Kurzprosa interpretieren“
  - Literatur von 1945 bis 1989: Aufgabe 7 „Literatur und Verantwortung“
- [x] **D.2-2.K9** die Entwicklungen der Literatur seit 1989 (z. B. Rückschau und Standortbestimmung, Auseinandersetzung mit Identität, Pluralität, Globalisierung, Migration sowie aktuellen Diskursen).
  - Erpenbeck: Heimsuchung: Heft „Das Werk auf einen Blick“
  - Erpenbeck: Heimsuchung: Heft „Themen“
  - Erpenbeck: Heimsuchung: Animation „Das Haus durch die Zeit“
  - Erpenbeck: Heimsuchung: Aufgabe 3 „Bauform deuten“
  - Erpenbeck: Heimsuchung: Aufgabe 4 „Schuld und Selbstrechtfertigung“
  - Erpenbeck: Heimsuchung: Aufgabe 6 „Heimat als Besitz?“
  - Literatur seit 1989, Kanon und Wertung: Heft „Literatur seit 1989“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 1 „Themen zuordnen“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 5 „Gegenwartsprosa interpretieren“
- [x] **D.2-2.K10** untersuchen und vergleichen die Gestaltung ausgewählter Themen, Motive und Strukturen in Texten der aktuellen Literatur und anderer literarischer Epochen und Strömungen.
  - Literarische Texte interpretieren: Aufgabe 6 „Zwei Gedichte vergleichen“
  - Klassik und Romantik: Heft „Im Vergleich“
  - Klassik und Romantik: Animation „Klassisch oder romantisch?“
  - Klassik und Romantik: Aufgabe 4 „Heine und die Romantik“
  - Klassik und Romantik: Aufgabe 6 „Ein Bild und ein Gedicht“
  - Kleist: Der zerbrochne Krug: Aufgabe 6 „Recht und Gerechtigkeit“
  - Vom Vormärz zum Naturalismus: Heft „Vergleichen: Wie wird Armut dargestellt?“
  - Vom Vormärz zum Naturalismus: Aufgabe 6 „Weberlied und Mondnacht“
  - Literatur der Moderne: Aufgabe 6 „Heimat in der Sprache“
  - Literatur der Moderne: Aufgabe 8 „Der Gott der Stadt“
  - Literatur von 1945 bis 1989: Heft „Vergleichslinien“
  - Erpenbeck: Heimsuchung: Heft „Themen“
  - Erpenbeck: Heimsuchung: Animation „Motive verfolgen“
  - Erpenbeck: Heimsuchung: Aufgabe 5 „Vergleich mit einem Gedicht“
  - Erpenbeck: Heimsuchung: Aufgabe 6 „Heimat als Besitz?“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 3 „Parallelgedicht“
  - Sprechen, Zuhören, Medien: Aufgabe 7 „Kolloquium vorbereiten“
- [x] **D.2-2.K11** erweitern ihr literatur- und kulturhistorisches Orientierungswissen, indem sie die rezipierten Texte mit Werken anderer Künste, Kulturräume oder Fachgebiete in Beziehung setzen.
  - Klassik und Romantik: Heft „Im Vergleich“
  - Klassik und Romantik: Aufgabe 6 „Ein Bild und ein Gedicht“
  - Klassik und Romantik: Aufgabe 7 „Mondnacht im Kontext“
  - Kleist: Der zerbrochne Krug: Heft „Einordnung“
  - Kleist: Der zerbrochne Krug: Aufgabe 5 „Frau Marthe beschreibt den Krug“
  - Literatur der Moderne: Heft „Expressionismus (etwa 1910 bis 1925)“
  - Literatur seit 1989, Kanon und Wertung: Heft „Über den Tellerrand“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 6 „Was bleibt?“
- [x] **D.2-2.K12** setzen sich kritisch mit der literaturgeschichtlichen Epocheneinteilung sowie der Kanonisierung von Literatur auseinander.
  - Klassik und Romantik: Heft „Vorsicht mit Epochen“
  - Klassik und Romantik: Animation „Epochen auf dem Zeitstrahl“
  - Klassik und Romantik: Aufgabe 4 „Heine und die Romantik“
  - Klassik und Romantik: Aufgabe 8 „Klassik und Romantik: zwei Antworten“
  - Literatur der Moderne: Aufgabe 5 „Schönheit oder Schweigen“
  - Literatur seit 1989, Kanon und Wertung: Heft „Schreiben und Lesen ändern sich“
  - Literatur seit 1989, Kanon und Wertung: Heft „Kanon und Epochen kritisch sehen“
  - Literatur seit 1989, Kanon und Wertung: Animation „Was macht einen Text gut?“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 4 „Wer kommt in den Kanon?“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 6 „Was bleibt?“
- [x] **D.2-2.K13** bewerten die ästhetische Qualität von Texten auf der Grundlage inhaltlicher, formaler, sprachlicher oder poetologischer Kriterien und überprüfen damit eigene Präferenzen und Qualitätsurteile. Sie berücksichtigen dabei die sich wandelnden Produktions- und Rezeptionsbedingungen.
  - Literatur seit 1989, Kanon und Wertung: Heft „Wie bewertet man Literatur?“
  - Literatur seit 1989, Kanon und Wertung: Animation „Was macht einen Text gut?“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 2 „Vom Geschmack zum Urteil“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 4 „Wer kommt in den Kanon?“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 6 „Was bleibt?“
- [x] **D.2-2.K14** arbeiten gestaltend und gehen produktiv mit Sprache und Literatur um und vertiefen so ihr Textverständnis. Sie setzen dabei ggf. Medien ein.
  - Literatur der Moderne: Animation „Reihungsstil zum Umbauen“
  - Literatur der Moderne: Aufgabe 2 „Reihungsstil“
  - Literatur von 1945 bis 1989: Aufgabe 4 „Schreiben unter Aufsicht“
  - Literatur seit 1989, Kanon und Wertung: Heft „Gestaltend arbeiten“
  - Literatur seit 1989, Kanon und Wertung: Animation „Gedicht umschreiben“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 3 „Parallelgedicht“
- [x] **D.2-2.K15** lesen mindestens fünf Ganzschriften unterschiedlicher Gattungen, die repräsentativ über die Epochen verteilt sind und die aktuelle Literaturproduktion berücksichtigen. Die Lektüre einer der Ganzschriften kann durch die Rezeption einer Graphic Novel erfolgen oder durch die Analyse eines Films ersetzt werden.
  - Kleist: Der zerbrochne Krug: Heft „Das Werk auf einen Blick“
  - Kleist: Der zerbrochne Krug: Animation „Wer weiß wann was?“
  - Kleist: Der zerbrochne Krug: Aufgabe 2 „Figuren ordnen“
  - Kleist: Der zerbrochne Krug: Aufgabe 6 „Recht und Gerechtigkeit“
  - Erpenbeck: Heimsuchung: Heft „Das Werk auf einen Blick“
  - Erpenbeck: Heimsuchung: Animation „Das Haus durch die Zeit“
  - Erpenbeck: Heimsuchung: Aufgabe 1 „Zeit und Figuren ordnen“

## D.2-3 Pragmatische Texte verstehen und nutzen, in der App 12/2

### Kompetenzerwartungen

- [x] **D.2-3.K1** werten pragmatische Texte (z. B. literatur-, kunst-, medien-, sprachtheoretische oder philosophische Texte) zielgerichtet und differenziert aus, auch zum tieferen Verständnis literarischer Texte, und machen ihre Ergebnisse für den eigenen Erkenntnisprozess und das Verfassen eigener Texte nutzbar; sie erweitern so ihre Diskursfähigkeit.
  - Vom Vormärz zum Naturalismus: Aufgabe 4 „Der freie Wille“
  - Sachtexte und Reden analysieren: Heft „Die Analyse schreiben“
  - Sachtexte und Reden analysieren: Aufgabe 6 „Einen Text erörtern“
  - Literatur von 1945 bis 1989: Aufgabe 3 „Kann man nach Auschwitz dichten?“
  - Sprache, Denken, Kommunikation: Aufgabe 3 „Bestimmt Sprache das Denken?“
- [x] **D.2-3.K2** analysieren anspruchsvolle pragmatische Texte unterschiedlicher medialer Form, indem sie ihre Kenntnisse über Textsorten nutzen und den Zusammenhang von Inhalt, Intention, Adressat, Argumentationsweise und sprachlich-stilistischer Gestaltung verdeutlichen.
  - Sachtexte und Reden analysieren: Heft „Was für ein Text ist das?“
  - Sachtexte und Reden analysieren: Animation „Ein Argument zerlegen“
  - Sachtexte und Reden analysieren: Aufgabe 1 „Meldung, Kommentar, Glosse“
  - Sachtexte und Reden analysieren: Aufgabe 2 „Argumente vervollständigen“
  - Sachtexte und Reden analysieren: Aufgabe 5 „Eine Rede analysieren“
- [x] **D.2-3.K3** beurteilen die Qualität von Texten mit Blick auf Intention und Wirkung, ggf. auch hinsichtlich der gewählten Präsentationsform, und reflektieren deren Geltungsansprüche, kontextuelle Einbettungen und Deutungsmuster (z. B. Narrative, Framing, Agenda-Setting). Sie vergleichen kriteriengeleitet themengleiche Texte, diskutieren im Anschluss daran zentrale Aspekte kritisch, entwickeln so einen eigenen Standpunkt auf der Grundlage reflektierter Werthaltungen und setzen sich mit unterschiedlichen Welt- und Wertvorstellungen, auch in einer interkulturellen Perspektive, auseinander.
  - Sachtexte und Reden analysieren: Heft „Wie Sprache lenkt“
  - Sachtexte und Reden analysieren: Animation „Gleiche Nachricht, anderer Rahmen“
  - Sachtexte und Reden analysieren: Aufgabe 3 „Framing vergleichen“
  - Sachtexte und Reden analysieren: Aufgabe 6 „Einen Text erörtern“

## D.2-4 Weitere Medien verstehen und nutzen

### Kompetenzerwartungen

- [x] **D.2-4.K1** nutzen unterschiedliche Medien für Informationsgewinnung und Meinungsbildung effizient, kritisch und verantwortungsbewusst und greifen zielgerichtet auf Angebote von Hochschulen und anderen Institutionen (z. B. Bibliotheken) zurück. Sie bewerten kriteriengeleitet und problembewusst die Qualität von auch digital vermittelten Informationen und deren Quellen.
  - Sprechen, Zuhören, Medien: Heft „Informieren in der Mediengesellschaft“
  - Sprechen, Zuhören, Medien: Animation „Quellencheck“
  - Sprechen, Zuhören, Medien: Aufgabe 6 „Meinungsbildung im Netz“
- [x] **D.2-4.K2** diskutieren Vorzüge und Probleme der Mediengesellschaft sowie Konsequenzen der eigenen Mediennutzung, um als Produzierende und Konsumierende von Informationen mündig und reflektiert in der aktuellen Medienwelt handeln zu können.
  - Materialgestützt schreiben und überarbeiten: Aufgabe 6 „Materialgestützt argumentieren“
  - Sprechen, Zuhören, Medien: Heft „Informieren in der Mediengesellschaft“
  - Sprechen, Zuhören, Medien: Aufgabe 6 „Meinungsbildung im Netz“
- [x] **D.2-4.K3** analysieren und interpretieren Texte in auditiver, (audio-)visueller, szenischer, grafischer und multimedialer Erscheinungsform, auch hinsichtlich ihrer Intention und Wirkung und ggf. in ihrer kontextuellen Einbettung; sie entwickeln und überprüfen dazu Verstehensentwürfe bzw. Deutungshypothesen und beurteilen die inhaltliche, gestalterische und ggf. ästhetische Qualität.
  - Sprechen, Zuhören, Medien: Heft „Filme, Hörtexte, Comics analysieren“
  - Sprechen, Zuhören, Medien: Aufgabe 7 „Kolloquium vorbereiten“

## D.3-1 Über Schreibfertigkeiten bzw. -fähigkeiten verfügen

### Kompetenzerwartungen

- [x] **D.3-1.K1** wenden die Grundformen schriftlicher Darstellung entsprechend der Schreibsituation bzw. dem Schreibziel sicher, selbstständig und kombiniert an und bewältigen damit auch komplexe Aufgabenstellungen.
  - Materialgestützt schreiben und überarbeiten: Heft „Vier Aufgabenarten“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 5 „Materialgestützt informieren“
- [x] **D.3-1.K2** verfassen kohärente Texte, indem sie klare inhaltlich-semantische sowie gedanklich-logische Zusammenhänge herstellen und dabei auch verschiedene sprachliche Mittel der Textkohäsion einsetzen; die Schülerinnen und Schüler stellen komplexe Sachverhalte und Positionen adäquat dar. Sie verwenden reichhaltigen Wortschatz, differenzierte Fachsprache, variable Syntax, geeignete sprachliche Ausdrucksformen und vielfältige unterschiedliche sprachlich-stilistische Mittel adressatengerecht bzw. dem Schreibziel entsprechend.
  - Materialgestützt schreiben und überarbeiten: Heft „Zusammenhang und Stil“
  - Materialgestützt schreiben und überarbeiten: Animation „Roter Faden: Verknüpfungen wählen“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 3 „Einen Absatz überarbeiten“
- [x] **D.3-1.K3** verfassen eigenständig strukturierte Mitschriften auch in formalisierter Form, z. B. von längeren gesprochenen bzw. (audio-)visuellen Beiträgen oder Diskussionen.
  - Materialgestützt schreiben und überarbeiten: Heft „Materialien auswerten“
  - Sprechen, Zuhören, Medien: Aufgabe 5 „Mitschrift anlegen“
- [x] **D.3-1.K4** arbeiten mit Belegen und Zitaten aus ausgewerteten Texten und Materialien inhaltlich zielführend und reflektiert, sprachlich sicher und abwechslungsreich sowie methodisch korrekt. Sie geben Quellen dem Zieltext und den wissenschaftlichen Standards gemäß an.
  - Materialgestützt schreiben und überarbeiten: Heft „Richtig zitieren“
  - Materialgestützt schreiben und überarbeiten: Animation „Zitat oder Fehler?“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 1 „Zitieren üben“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 5 „Materialgestützt informieren“
- [x] **D.3-1.K5** setzen Textverarbeitungs- und Präsentationsprogramme gewandt ein (z. B. beim Verfassen und Überarbeiten von Texten sowie beim Darstellen von Arbeitsergebnissen).
  - Materialgestützt schreiben und überarbeiten: Heft „Überarbeiten in drei Durchgängen“

## D.3-2 Texte planen und schreiben, in der App 12/2

### Kompetenzerwartungen

- [x] **D.3-2.K1** konzipieren adressatengerechte und durchdacht strukturierte Texte mit einer geeigneten thematischen Entfaltung, indem sie adäquate Schreibstrategien eigenständig oder im Team nutzen. Sie bilden die Struktur ihrer Texte ab, indem sie unterschiedliche formale Gliederungssysteme verwenden (z. B. numerische oder alphanumerische Gliederung), die sie sprachlich-stilistisch sicher gestalten.
  - Literarische Texte interpretieren: Aufgabe 4 „Einleitung und Gliederung“
  - Materialgestützt schreiben und überarbeiten: Heft „Vier Aufgabenarten“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 4 „Gliederung bauen“
- [x] **D.3-2.K2** wählen für das Schreibziel geeignete thematische Entfaltungen und setzen sie entsprechend der jeweiligen Schreibsituation reflektiert und textsortengerecht ein (z. B. das Verknüpfen von Informieren, Argumentieren und Erzählen beim kommentierenden und essayistischen Schreiben oder das Verknüpfen von Informieren und Argumentieren beim Interpretieren).
  - Materialgestützt schreiben und überarbeiten: Heft „Argumentieren“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 4 „Gliederung bauen“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 6 „Materialgestützt argumentieren“
- [x] **D.3-2.K3** verfassen auf der Basis eigener Kenntnisse und unterschiedlicher, auch selbst recherchierter Materialien informierende Texte über domänenspezifische Themen. Sie definieren dabei Begriffe, erklären Sachverhalte, formulieren ihren Text dem Schreibziel, dem Adressatenbezug, der Textsorte und ggf. dem Schreibanlass entsprechend und gelangen so zu einer eigenständigen und kohärenten Darstellung.
  - Materialgestützt schreiben und überarbeiten: Heft „Materialien auswerten“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 5 „Materialgestützt informieren“
- [x] **D.3-2.K4** analysieren anspruchsvolle pragmatische Texte, indem sie über Inhalt, Struktur, argumentative Gestaltung und Besonderheiten von Sprache und Stil informieren, wobei sie Überlegungen zu einzelnen Aspekten sowie zu deren Zusammenwirken, zum Adressatenbezug, ggf. zur kontextuellen Einbettung, sowie zur Intention argumentativ erläutern, auch im Vergleich zu anderen Texten, und so ihr Verständnis des Textes darlegen.
  - Sachtexte und Reden analysieren: Heft „Die Analyse schreiben“
  - Sachtexte und Reden analysieren: Animation „Ein Argument zerlegen“
  - Sachtexte und Reden analysieren: Aufgabe 5 „Eine Rede analysieren“
- [x] **D.3-2.K5** interpretieren anspruchsvolle literarische Texte, indem sie über Inhalt, Aufbau und Besonderheiten von Sprache und Stil sowie gattungsspezifische Gestaltungsmittel differenziert informieren, eine Deutungshypothese formulieren und diese begründen, wobei sie Überlegungen zu einzelnen Aspekten sowie zu deren Zusammenwirken argumentativ erläutern. Sie beziehen geeignetes Kontextwissen ein und vergleichen mithilfe von passenden Untersuchungskriterien gegebene oder selbst gewählte literarische Texte (z. B. auch Film, Graphic Novel) differenziert miteinander, auch unter Heranziehung zusätzlicher Materialien.
  - Literarische Texte interpretieren: Heft „Der Interpretationsaufsatz“
  - Literarische Texte interpretieren: Aufgabe 2 „Beobachtung und Wirkung verbinden“
  - Literarische Texte interpretieren: Aufgabe 4 „Einleitung und Gliederung“
  - Literarische Texte interpretieren: Aufgabe 5 „Gedichtinterpretation: Städter“
  - Literarische Texte interpretieren: Aufgabe 6 „Zwei Gedichte vergleichen“
  - Klassik und Romantik: Aufgabe 7 „Mondnacht im Kontext“
  - Kleist: Der zerbrochne Krug: Aufgabe 5 „Frau Marthe beschreibt den Krug“
  - Vom Vormärz zum Naturalismus: Aufgabe 6 „Weberlied und Mondnacht“
  - Vom Vormärz zum Naturalismus: Aufgabe 7 „Glück und Ordnung bei Fontane“
  - Literatur der Moderne: Aufgabe 7 „Vor dem Gesetz“
  - Literatur der Moderne: Aufgabe 8 „Der Gott der Stadt“
  - Literatur von 1945 bis 1989: Aufgabe 6 „Kurzprosa interpretieren“
  - Erpenbeck: Heimsuchung: Aufgabe 5 „Vergleich mit einem Gedicht“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 5 „Gegenwartsprosa interpretieren“
- [x] **D.3-2.K6** verfassen argumentierende Texte, indem sie sich textbezogen oder materialgestützt mit komplexen, domänenspezifischen Themen in erörternden, kommentierenden oder essayistischen Formen differenziert auseinandersetzen, ggf. adressatenbezogen. Sie strukturieren ihre Texte dem Schreibauftrag gemäß linear, antithetisch, aspektorientiert oder assoziativ, achten bei der Argumentation auf einen logischen Zusammenhang und Textkohärenz, variieren sinnvoll die Verwendung verschiedener Argumentationstypen und berücksichtigen dabei Stichhaltigkeit und Plausibilität der Argumente. Sie vermeiden Verallgemeinerungen, Fehlschlüsse und Pauschalurteile, gehen auf Gegenargumente ein, nehmen Einräumungen vor und formulieren, je nach Schreibauftrag abwägend, Schlussfolgerungen, in denen der eigene Standpunkt ersichtlich wird.
  - Klassik und Romantik: Aufgabe 8 „Klassik und Romantik: zwei Antworten“
  - Kleist: Der zerbrochne Krug: Aufgabe 6 „Recht und Gerechtigkeit“
  - Sachtexte und Reden analysieren: Aufgabe 2 „Argumente vervollständigen“
  - Sachtexte und Reden analysieren: Aufgabe 4 „Scheinargumente entlarven“
  - Sachtexte und Reden analysieren: Aufgabe 6 „Einen Text erörtern“
  - Materialgestützt schreiben und überarbeiten: Heft „Argumentieren“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 4 „Gliederung bauen“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 6 „Materialgestützt argumentieren“
  - Literatur von 1945 bis 1989: Aufgabe 7 „Literatur und Verantwortung“
  - Sprache, Denken, Kommunikation: Aufgabe 5 „Dialekt und Identität“
  - Sprache, Denken, Kommunikation: Aufgabe 6 „Verdirbt das Netz die Sprache?“
  - Erpenbeck: Heimsuchung: Aufgabe 6 „Heimat als Besitz?“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 6 „Was bleibt?“
  - Sprechen, Zuhören, Medien: Aufgabe 6 „Meinungsbildung im Netz“

## D.3-3 Texte überarbeiten

### Kompetenzerwartungen

- [x] **D.3-3.K1** beurteilen, überarbeiten und gestalten eigene und fremde Texte kriteriengeleitet selbstständig, auch mit Blick auf das Schreibziel – ggf. auch kollaborativ, z. B. in digitalen Kontexten –, achten besonders auf den inhaltlich-semantischen und gedanklich-logischen Zusammenhang sowie die sprachliche Korrektheit, stilistische Gewandtheit und Präzision der Darstellung.
  - Materialgestützt schreiben und überarbeiten: Heft „Überarbeiten in drei Durchgängen“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 3 „Einen Absatz überarbeiten“
- [x] **D.3-3.K2** nutzen beim Überarbeiten von Texten geeignete (auch digitale) Methoden; sie überarbeiten Texte, auch im Team, und reflektieren Überarbeitungsprozesse mit Blick auf die Verbesserung der Schreibprodukte.
  - Materialgestützt schreiben und überarbeiten: Heft „Überarbeiten in drei Durchgängen“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 2 „Rechtschreibung und Kommas“

## D.4-1 Sprachliche Verständigung untersuchen und reflektieren, in der App 13/1

### Kompetenzerwartungen

- [x] **D.4-1.K1** untersuchen und reflektieren Aspekte des gegenwärtigen Sprachgebrauchs, indem sie sich z. B. mit Sprachvarietäten, Mehrsprachigkeit und Sprachenvielfalt sowie Spracherwerb auseinandersetzen, und vertiefen so ihr Sprachbewusstsein.
  - Materialgestützt schreiben und überarbeiten: Aufgabe 6 „Materialgestützt argumentieren“
  - Sprache, Denken, Kommunikation: Heft „Es gibt nicht das eine Deutsch“
  - Sprache, Denken, Kommunikation: Animation „Eine Aussage, viele Varietäten“
  - Sprache, Denken, Kommunikation: Aufgabe 5 „Dialekt und Identität“
  - Sprache, Denken, Kommunikation: Aufgabe 6 „Verdirbt das Netz die Sprache?“
- [x] **D.4-1.K2** ziehen sprachphilosophische Erkenntnisse und Positionen zur Analyse von Sprache und Kommunikation heran und reflektieren Zusammenhänge von Sprache, Wirklichkeit und Denken sowie die Bedeutung der Sprache für die individuelle und gemeinschaftliche Identitätsbildung.
  - Literatur der Moderne: Aufgabe 6 „Heimat in der Sprache“
  - Sprache, Denken, Kommunikation: Heft „Sprache, Denken, Wirklichkeit“
  - Sprache, Denken, Kommunikation: Aufgabe 3 „Bestimmt Sprache das Denken?“
  - Sprache, Denken, Kommunikation: Aufgabe 5 „Dialekt und Identität“
- [x] **D.4-1.K3** untersuchen und reflektieren auf der Basis kommunikationstheoretischer Grundlagen das Gelingen bzw. Misslingen von Kommunikation. Die Schülerinnen und Schüler analysieren und bewerten verbale, paraverbale und nonverbale Gestaltungsmittel in ihrem Zusammenspiel, identifizieren Signale für Macht- und Dominanzverhältnisse und bewerten sprachliche Handlungen kriterienorientiert in authentischen und fiktiven Kommunikationssituationen.
  - Kleist: Der zerbrochne Krug: Heft „Gespräche analysieren“
  - Kleist: Der zerbrochne Krug: Animation „Ausweichen in Zeitlupe“
  - Kleist: Der zerbrochne Krug: Aufgabe 3 „Recht in Huisum“
  - Sprache, Denken, Kommunikation: Heft „Modelle der Kommunikation“
  - Sprache, Denken, Kommunikation: Animation „Vier Seiten einer Nachricht“
  - Sprache, Denken, Kommunikation: Aufgabe 1 „Missverständnis erklären“
  - Sprache, Denken, Kommunikation: Aufgabe 4 „Macht im Gespräch“
- [x] **D.4-1.K4** analysieren persuasive und manipulative Strategien und Mechanismen in öffentlichen, auch digitalen Bereichen und bewerten diese kritisch.
  - Sachtexte und Reden analysieren: Heft „Wie Sprache lenkt“
  - Sachtexte und Reden analysieren: Animation „Gleiche Nachricht, anderer Rahmen“
  - Sachtexte und Reden analysieren: Aufgabe 3 „Framing vergleichen“
  - Sachtexte und Reden analysieren: Aufgabe 4 „Scheinargumente entlarven“
  - Sachtexte und Reden analysieren: Aufgabe 5 „Eine Rede analysieren“
- [x] **D.4-1.K5** untersuchen und reflektieren die Beschaffenheit und Strukturierung von Texten, insbesondere deren sprachlich-stilistische Gestaltung in unterschiedlichen Medien, und wenden ihre Erkenntnisse für die eigene Textproduktion an.
  - Materialgestützt schreiben und überarbeiten: Heft „Zusammenhang und Stil“
  - Materialgestützt schreiben und überarbeiten: Animation „Roter Faden: Verknüpfungen wählen“

## D.4-2 Sprachliche Strukturen untersuchen und reflektieren

### Kompetenzerwartungen

- [x] **D.4-2.K1** beschreiben und reflektieren Sprache als dynamisches System, als Mittel der Darstellung und Verständigung und vertiefen so ihr Sprachwissen und Sprachbewusstsein.
  - Sprache, Denken, Kommunikation: Heft „Es gibt nicht das eine Deutsch“
  - Sprache, Denken, Kommunikation: Animation „Eine Aussage, viele Varietäten“
  - Sprache, Denken, Kommunikation: Aufgabe 6 „Verdirbt das Netz die Sprache?“
- [x] **D.4-2.K2** erläutern komplexe sprachliche Strukturen und Bedeutungen auf der Basis ihrer Kenntnisse im Bereich der Grammatik und der Semantik (u. a. Konnotation und Denotation, Bedeutungsnuancen), um ihr Sprachwissen zu vertiefen und um Texte zu analysieren bzw. zu erschließen und eigene Texte zu produzieren.
  - Literarische Texte interpretieren: Heft „Der Interpretationsaufsatz“
  - Literarische Texte interpretieren: Animation „Eine Szene, fünf Erzählweisen“
  - Literarische Texte interpretieren: Aufgabe 2 „Beobachtung und Wirkung verbinden“
  - Literarische Texte interpretieren: Aufgabe 3 „Erzählweise untersuchen“
  - Sachtexte und Reden analysieren: Aufgabe 3 „Framing vergleichen“
  - Sprache, Denken, Kommunikation: Heft „Sprache, Denken, Wirklichkeit“
  - Sprache, Denken, Kommunikation: Aufgabe 2 „Konnotationen“
  - Erpenbeck: Heimsuchung: Aufgabe 2 „Den Titel deuten“
- [x] **D.4-2.K3** verwenden und reflektieren unterschiedliche Formen der Verdichtung und Abstrahierung sowie deren Funktion.
  - Materialgestützt schreiben und überarbeiten: Heft „Zusammenhang und Stil“
  - Literatur der Moderne: Aufgabe 3 „Krieg in sechs Zeilen“
  - Sprache, Denken, Kommunikation: Aufgabe 6 „Verdirbt das Netz die Sprache?“
- [x] **D.4-2.K4** erweitern ihren aktiven und passiven Wortschatz und ihr Ausdrucksvermögen, indem sie sich mit anspruchsvollen literarischen und pragmatischen, auch wissenschaftlichen Texten auseinandersetzen und auf Nachschlagewerke zurückgreifen.
  - Materialgestützt schreiben und überarbeiten: Aufgabe 3 „Einen Absatz überarbeiten“
  - Sprache, Denken, Kommunikation: Aufgabe 2 „Konnotationen“
  - Literatur seit 1989, Kanon und Wertung: Aufgabe 3 „Parallelgedicht“

## D.4-3 Richtig schreiben

### Kompetenzerwartungen

- [x] **D.4-3.K1** wenden ihr grammatikalisches und orthografisches Regelwissen, Rechtschreibstrategien bzw. Methoden der Fehleranalyse sicher und systematisch für die korrekte Gestaltung von Texten an und beheben individuelle orthografische Schwierigkeiten, auch unter Zuhilfenahme digitaler Werkzeuge.
  - Materialgestützt schreiben und überarbeiten: Heft „Überarbeiten in drei Durchgängen“
  - Materialgestützt schreiben und überarbeiten: Animation „Zitat oder Fehler?“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 1 „Zitieren üben“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 2 „Rechtschreibung und Kommas“
- [x] **D.4-3.K2** reflektieren die Bedeutung sprachlicher Normen in unterschiedlichen Kontexten, z. B. die der orthografischen und formalsprachlichen Kompetenz für die Studierfähigkeit.
  - Materialgestützt schreiben und überarbeiten: Heft „Überarbeiten in drei Durchgängen“
  - Materialgestützt schreiben und überarbeiten: Aufgabe 2 „Rechtschreibung und Kommas“
