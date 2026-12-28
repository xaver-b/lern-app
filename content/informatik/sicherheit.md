<!-- lp: 12.6.K1 12.6.I1 -->
## Schutzziele

Informationssicherheit fragt: Welche Eigenschaften soll ein System für seine Daten garantieren?

| Schutzziel | Frage | Verletzt zum Beispiel, wenn … |
|---|---|---|
| **Vertraulichkeit** | Können nur Berechtigte die Daten lesen? | jemand im WLAN Nachrichten mitliest |
| **Integrität** | Sind die Daten unverändert und vollständig? | ein Betrag auf dem Weg zur Bank geändert wird |
| **Verfügbarkeit** | Kann man das System nutzen, wenn man es braucht? | ein Server durch Überlastung ausfällt |
| **Authentizität** | Sind Daten und Personen echt, stimmt also der angegebene Urheber? | eine Mail nur so tut, als käme sie von der Schule |

::: merke Eselsbrücke
Die vier Anfangsbuchstaben: **V I V A**.
:::

Schutzziele können sich in die Quere kommen. Wird ein Konto nach drei falschen Passwörtern gesperrt, schützt das die Vertraulichkeit. Ein Angreifer kann damit aber absichtlich fremde Konten sperren, und die Verfügbarkeit leidet.

<!-- lp: 12.6.K2 12.6.I2 -->
## Gefährdungen

| Kategorie | Beispiele |
|---|---|
| **Höhere Gewalt** | Blitzeinschlag, Hochwasser, Ausfall vieler Personen durch Krankheit |
| **Organisatorische Mängel** | keine Regel für Backups, unklare Zuständigkeit, alte Konten bleiben aktiv |
| **Menschliche Fehlhandlungen** | Passwort weitergegeben, Datei aus Versehen gelöscht |
| **Technisches Versagen** | Festplatte defekt, Fehler in der Software |
| **Vorsätzliche Handlungen** | Schadprogramme, DDoS, Diebstahl, Phishing |

Menschliche Fehlhandlungen und vorsätzliche Handlungen unterscheiden sich durch die **Absicht**. Wer auf eine Phishing-Mail hereinfällt, macht einen Fehler. Wer sie verschickt, handelt vorsätzlich.

### Typische Angriffe

- **Phishing:** Eine gefälschte Nachricht verleitet dazu, Zugangsdaten auf einer nachgemachten Seite einzugeben.
- **Schadprogramme:** Viren hängen sich an Dateien, Würmer verbreiten sich selbst über Netze, Trojaner tarnen sich als nützliches Programm, Ransomware verschlüsselt Daten und verlangt Lösegeld.
- **DDoS** (Distributed Denial of Service): Sehr viele, oft gekaperte Geräte schicken gleichzeitig Anfragen, bis ein Dienst zusammenbricht.
- **Man in the Middle:** Ein Angreifer schaltet sich unbemerkt zwischen zwei Partner, liest mit oder verändert Nachrichten.
- **Brute-Force:** Alle möglichen Passwörter werden durchprobiert.

### Ein Angriffsszenario beschreiben

Geh in vier Schritten vor: **Wer** greift an und warum? Welche **Schwachstelle** wird genutzt? Wie läuft der Angriff **Schritt für Schritt** ab? Welche **Schutzziele** sind danach verletzt?

::: beispiel Schulnetz
Eine Person außerhalb der Schule möchte Prüfungsaufgaben lesen. Schwachstelle: Eine Lehrkraft verwendet überall dasselbe Passwort. Ablauf: Die Person findet das Passwort in einer veröffentlichten Liste gestohlener Zugangsdaten, meldet sich damit im Schulportal an und lädt die Aufgaben herunter. Verletzt ist die Vertraulichkeit. Weil sie sich als Lehrkraft ausgibt, ist auch die Authentizität verletzt. Ändert sie Noten, ist auch die Integrität verletzt.
:::

<!-- lp: 12.6.K3 12.6.I3 -->
## Maßnahmen

| Art | Beispiele |
|---|---|
| **Organisatorisch** | Richtlinien, Passwortregeln, Schulungen, Backup-Plan, Rechte nur nach Bedarf |
| **Technisch** | Virenschutz, Firewall, Verschlüsselung, Sandbox, Updates, Zwei-Faktor-Anmeldung |
| **Physisch** | abgeschlossener Serverraum, Zugangskontrolle, Brandschutz, Notstrom |

- **Firewall:** prüft den Netzwerkverkehr nach festen Regeln und blockiert unerwünschte Verbindungen.
- **Verschlüsselung:** macht Daten ohne Schlüssel unlesbar und schützt die Vertraulichkeit.
- **Sandbox:** abgeschotteter Bereich, in dem ein Programm läuft, ohne auf den Rest des Systems zugreifen zu können.
- **Virenschutz:** erkennt bekannte Schadprogramme an Mustern und auffälligem Verhalten, neue oft nicht.
- **Hashwert:** macht zufällige Veränderungen erkennbar. Gegen Angreifer reicht er allein nicht, weil sie ihn neu berechnen können.
- **Prüfcode mit geheimem Schlüssel** und **digitale Signatur:** machen auch absichtliche Veränderungen erkennbar und belegen den Absender.
- **Schulung:** hilft gegen Phishing und andere Fehlhandlungen.
- **Zugangskontrolle:** verhindert Diebstahl und Manipulation direkt am Gerät.
- **Backup:** stellt Daten nach Verlust oder Verschlüsselung wieder her.

### Wie viele Passwörter gibt es?

Bei $z$ möglichen Zeichen und Länge $n$ gibt es $z^n$ Passwörter. Mit 62 Zeichen (Buchstaben und Ziffern) und Länge 8 sind das $62^8 \approx 2{,}18 \cdot 10^{14}$. Schafft ein Angreifer 10 Milliarden Versuche pro Sekunde, braucht er höchstens etwa 6 Stunden. Bei Länge 12 sind es rund 10 000 Jahre. So schnell geht es aber nur, wenn er eine Datei mit einfach gehashten Passwörtern gestohlen hat. Bei einer Anmeldung im Netz sind viel weniger Versuche möglich.

Ein längeres Passwort hilft mehr als ein Sonderzeichen: Mit 32 Sonderzeichen gibt es bei Länge 8 rund 28-mal so viele Passwörter, mit nur einem Zeichen mehr schon 62-mal so viele.

### Grenzen

- **Technisch:** Es gibt keine absolute Sicherheit. Software enthält unbekannte Fehler, und jede Maßnahme kann umgangen oder falsch bedient werden.
- **Wirtschaftlich:** Schutz kostet Geld, Zeit und Bequemlichkeit. Der Aufwand sollte zum möglichen Schaden und zur Wahrscheinlichkeit passen. Beispiel: Ein Ausfall kostet 20 000 € und tritt etwa alle 20 Jahre ein, im Mittel also 1000 € pro Jahr. Eine Maßnahme für 3000 € pro Jahr lohnt sich rein rechnerisch nicht. Anders ist es, wenn Menschen gefährdet sind oder ein Gesetz den Schutz verlangt.
- **Menschlich:** Zu strenge Regeln werden umgangen, etwa mit dem Passwort auf einem Zettel am Bildschirm.

<!-- lp: 12.6.K1 -->
## Ein System untersuchen

So analysierst du ein Informatiksystem, zum Beispiel ein Smarthome mit App:

1. Welche Daten gibt es und wo liegen sie (Kamera, App, Cloud)?
2. Prüfe jedes Schutzziel einzeln.
3. Nenne zu jeder Schwäche eine Gefährdung und eine passende Maßnahme.
4. Ziehe ein begründetes Fazit.

::: beispiel Kamera mit App
Die Übertragung ist verschlüsselt, aber alle in der Familie nutzen dasselbe Passwort. **Vertraulichkeit:** nur teilweise erreicht, denn ein weitergegebenes Passwort öffnet alle Bilder. **Authentizität:** schlecht, weil man nicht erkennt, wer sich angemeldet hat. **Integrität:** gut, Aufnahmen lassen sich in der App nicht ändern. **Verfügbarkeit:** hängt am Server des Herstellers. Abhilfe: eigene Konten, Zwei-Faktor-Anmeldung und ein zweiter Speicher zu Hause. Fazit: Das System ist erst mit eigenen Konten vertretbar.
:::

<!-- lp: 12.6.K4 -->
## Schwachstelle gefunden: Offenlegen oder nicht?

Eine Forscherin entdeckt eine Lücke in einem Messenger. Was soll sie tun?

| Weg | Dafür | Dagegen |
|---|---|---|
| **Sofort veröffentlichen** | Nutzer sind gewarnt, der Hersteller steht unter Druck | Angreifer können die Lücke vor dem Update nutzen |
| **Nur dem Hersteller melden** | Lücke bleibt Angreifern verborgen | Hersteller könnte nichts tun, Nutzer erfahren nichts |
| **Abgestimmt veröffentlichen** (Responsible Disclosure) | Hersteller bekommt eine Frist, danach wird informiert | Während der Frist sind Nutzer ahnungslos |
| **Geheim halten und nutzen**, etwa durch Behörden | Ermittlungen gegen schwere Straftaten | Alle anderen bleiben angreifbar, auch Krankenhäuser und Behörden |

In einer Erörterung brauchst du mehrere **Perspektiven** (Nutzer, Hersteller, Staat, Forschung), Folgen für **Einzelne** und für die **Gesellschaft** und am Ende ein eigenes begründetes Urteil.

::: fehler
- Datenschutz und Datensicherheit verwechseln. Datenschutz schützt Personen vor Missbrauch ihrer Daten, Datensicherheit schützt die Daten selbst.
- Integrität und Authentizität verwechseln. Eine Nachricht kann unverändert sein und trotzdem vom falschen Absender stammen.
- „Verschlüsselung schützt vor allem“: Sie hilft nicht gegen Datenverlust oder DDoS.
- Nur Maßnahmen aufzählen, ohne zu sagen, gegen welche Gefährdung sie wirken.
:::
