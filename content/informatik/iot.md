<!-- lp: 13.1.K1 13.1.I1 -->
## Was ist das Internet der Dinge?

::: definition Internet der Dinge (IoT)
Netz aus Alltagsgegenständen und Geräten, die mit Sensoren und Aktoren ausgestattet sind, Daten austauschen und ohne ständiges Zutun von Menschen zusammenarbeiten.
:::

| Teil | Aufgabe | Beispiele |
|---|---|---|
| **Sensor** | misst eine Größe | Temperatur, Licht, Bewegung, Feuchte |
| **Aktor** | bewirkt etwas | Lampe, Motor, Heizungsventil, Lautsprecher |
| **Mikrocontroller** | liest Sensoren, steuert Aktoren, sendet Daten | ESP32, Arduino, Calliope |
| **Server** | nimmt Daten entgegen, speichert und verteilt sie | Raspberry Pi, Rechner in der Cloud |
| **Client** | stellt Anfragen an den Server | Messstation, App, Browser |

Einsatz: Smarthome (Heizung, Licht), Landwirtschaft (Bodenfeuchte), Industrie (Wartung, bevor etwas kaputtgeht), Medizin (Blutzucker), Stadt (freie Parkplätze).

<!-- lp: 13.1.K2 -->
## Physical Computing

Ein Programm für einen Mikrocontroller läuft in einer Endlosschleife: **messen, entscheiden, handeln, warten** (Eingabe, Verarbeitung, Ausgabe). Beispiel in MicroPython für einen ESP32 mit Temperatursensor:

```python
@sensor
```

- `Pin(4)`: Anschluss, an dem der Sensor hängt
- `lampe.on()`: Der Aktor wird eingeschaltet
- `urequests.post`: Der Messwert geht als Client an den Server

Vorher muss der ESP32 mit dem WLAN verbunden sein, zum Beispiel in der Datei `boot.py`, die beim Einschalten zuerst läuft:

```text
import network
wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect("Netzname", "Passwort")
```

Das Senden steht in `try … except`, damit ein Netzausfall die Regelung der Lampe nicht stoppt.

**Digital oder analog?** Digitale Anschlüsse kennen nur 0 und 1. Analoge Werte wie eine Spannung wandelt ein Analog-Digital-Wandler in eine Zahl um, mit 10 Bit zum Beispiel in 0 bis 1023.

**Flackern vermeiden:** Gibt es nur eine Schwelle und schwankt die Temperatur um sie, schaltet die Heizung ständig ein und aus. Mit **zwei Schwellen** (ein unter 19 °C, aus über 21 °C) passiert das nicht. Das nennt man Hysterese.

<!-- lp: 13.1.K3 -->
## Client und Server im lokalen Netz

```bild
titel Aufbau einer Messstation im lokalen Netz
kasten s 0 0 Sensor
kasten a 0 1.6 Aktor
kasten m 2.2 0.8 Mikrocontroller | --- | Client
kasten.aktiv v 5 0.8 Server | --- | prüft und verteilt
kasten d 7.6 0 Datenbank
kasten h 7.6 1.6 Handy, Browser | --- | Client
pfeil s m
pfeil m a
pfeil m v HTTP
pfeil v d SQL
pfeil h v HTTP
```

Ein **Protokoll** legt fest, wie Nachrichten aussehen und in welcher Reihenfolge sie ausgetauscht werden.

| Protokoll | Prinzip | geeignet für |
|---|---|---|
| **HTTP** | Client fragt, Server antwortet | Webseiten, einzelne Messwerte |
| **HTTPS** | HTTP mit Verschlüsselung (TLS) | alles, was das eigene Netz verlässt |
| **MQTT** | Geräte veröffentlichen Nachrichten zu einem Thema, ein **Broker** leitet sie an alle Abonnenten weiter | viele kleine Geräte, wenig Datenverkehr |

HTTP-Statuscodes: 200 in Ordnung, 400 fehlerhafte Anfrage, 401 nicht angemeldet, 404 nicht gefunden.

### Ein kleiner Server in Java

Er nimmt unter `/messwert` Werte wie `raum=101;temp=21.5` an, prüft sie und speichert sie in einer Datei. Unter `/anzeige` liefert er alle gespeicherten Werte. Browser oder App rufen diese Adresse auf und **stellen die Werte dar**, auf dem PC zum Beispiel `http://localhost:8080/anzeige`. Der Code läuft auf jedem PC mit JDK.

```java
heft/messserver/Messserver.java#server
```

### Dauerhaft speichern mit einer Datenbank

Für viele Messwerte eignet sich ein Datenbankserver. Passende Tabelle und Anfragen:

```text
messwert(id, raum, zeit, temperatur)

INSERT INTO messwert (raum, zeit, temperatur)
VALUES ('101', '2027-02-10 08:15:00', 21.5);

SELECT raum, AVG(temperatur)
FROM messwert
WHERE zeit >= '2027-02-10 00:00:00'
GROUP BY raum;
```

Der Mikrocontroller spricht nie direkt mit der Datenbank. Dazwischen steht der Server, der prüft, wer was darf.

**Im Team arbeiten:** Legt zuerst das Protokoll und die Tabelle fest. Dann können Gruppen für Messstation, Server und Anzeige gleichzeitig arbeiten und mit erfundenen Werten testen.

<!-- lp: 13.1.K4 -->
## Von außen erreichbar: Angriffsszenarien

Sobald ein System aus dem Internet erreichbar ist, kann es jeder ansprechen, auch automatische Suchprogramme.

| Angriff | Ablauf | Verletztes Schutzziel |
|---|---|---|
| Standardpasswort | Angreifer probieren „admin/admin“ bei Tausenden Geräten | Vertraulichkeit, Integrität |
| Mitlesen | unverschlüsselte Messwerte verraten, wann niemand zu Hause ist | Vertraulichkeit |
| Gefälschte Messwerte | Angreifer sendet eigene Daten an den Server | Authentizität, Integrität |
| Befehl wiederholen (Replay) | mitgeschnittenes „Tür öffnen“ wird später erneut gesendet | Authentizität |
| Botnetz | gekaperte Kameras überlasten gemeinsam einen fremden Dienst (DDoS) | Verfügbarkeit bei Dritten |
| Eingeschleuste Befehle (SQL-Injection) | Eingabe enthält Datenbankbefehle, der Server führt sie aus | Integrität, Vertraulichkeit |

IoT-Geräte sind besonders gefährdet: Sie laufen jahrelang, bekommen selten Updates und haben wenig Rechenleistung.

<!-- lp: 13.1.K5 13.1.I2 -->
## Sicher von außen zugreifen

So wird aus der lokalen Anwendung ein einfaches IoT-System:

| Weg | Idee | Bewertung |
|---|---|---|
| **VPN** | Handy verbindet sich verschlüsselt mit dem Heimnetz und ist dann „innen“ | meist die sicherste Lösung für wenige Personen |
| **Server im Internet** | Messstation und Handy bauen beide Verbindungen nach außen auf | kein offener Zugang zum Heimnetz, dafür liegen Daten bei einem Anbieter |
| **Portweiterleitung** | Router leitet Anfragen von außen an den Server weiter | einfach, aber der Server ist für alle sichtbar |

Maßnahmen:

- **Technisch:** HTTPS, Anmeldung mit eigenem Schlüssel je Gerät, begrenzte Fehlversuche, Eingaben prüfen, Firewall, Updates, Virenschutz auf Server und PC, Sandbox für Apps, eigenes Netz für IoT-Geräte (der Server muss dann im selben Netz stehen oder über eine gezielte Firewall-Regel erreichbar sein)
- **Organisatorisch:** Richtlinien für Passwörter, Standardpasswörter ändern, Zuständigkeit für Updates, nur nötige Daten speichern
- **Physisch:** Zugangskontrolle, also Server und Router in einem abgeschlossenen Raum, Geräte im Freien gegen Öffnen sichern

Mehr zu diesen Maßnahmen steht im Thema [Informationssicherheit](#/thema/sicherheit).

::: merke Eingaben von außen nie vertrauen
Der Server oben nimmt nur Nachrichten an, die genau zum erlaubten Muster passen. Alles andere lehnt er mit Status 400 ab.
:::

### Der Server mit Anmeldung

Der Server von oben ist nur für das lokale Netz gedacht. Diese Unterklasse erweitert ihn: Jedes Gerät schickt in der Kopfzeile seinen Namen und seinen eigenen Schlüssel mit. Fehlt etwas oder passt es nicht, kommt Status 401.

```java
heft/messserver/SichererServer.java#sicher
```

Der Schlüssel darf nicht mitgelesen werden. Von außen ist der Server deshalb nur über HTTPS oder ein VPN zu benutzen.

<!-- lp: 13.1.K6 -->
## Chancen und Risiken

| | Chancen | Risiken |
|---|---|---|
| **Einzelne** | Komfort, Energie sparen, Hilfe für ältere Menschen | Einblick ins Privatleben, Abhängigkeit vom Hersteller, Kosten bei Abschaltung |
| **Gesellschaft** | weniger Ressourcen, bessere Planung von Verkehr und Energie | Überwachung, Angriffe auf Stromnetz und Krankenhäuser, Elektroschrott |

**Eigener Umgang:** Welche vernetzten Geräte habe ich? Welche Daten senden sie wohin? Brauche ich die Vernetzung wirklich? Wie lange gibt es Updates? Wissen Gäste und Mitbewohner davon?

::: fehler
- Sensor und Aktor verwechseln: Sensoren messen, Aktoren handeln.
- „Server“ mit „großer Computer“ gleichsetzen. Es geht um die **Rolle**: Er bietet einen Dienst an.
- HTTPS mit Anmeldung verwechseln. Verschlüsselung allein prüft nicht, wer da anfragt.
- Annehmen, ein Gerät sei sicher, weil niemand die Adresse kennt.
- Bei Chancen und Risiken nur die eigene Sicht nennen und die Gesellschaft vergessen.
:::

::: abitur Darauf kommt es an
Meist wird ein System beschrieben. Du sollst Sensoren, Aktoren, Client und Server zuordnen, Angriffsszenarien entwickeln, passende Maßnahmen nennen und Chancen gegen Risiken abwägen.
:::
