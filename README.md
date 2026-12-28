# Lern-App Oberstufe Bayern (G9)

Informatik, Mathematik und Deutsch auf erhöhtem, Physik und Wirtschaft und Recht auf grundlegendem Anforderungsniveau.

Läuft als Web-App auf iPhone und Windows, nach dem ersten Laden auch ohne Internet.

## Starten

```bash
npm install
npm run dev
```

`npm run build` erzeugt `dist/`. Dieser Ordner braucht einen Webserver, ein Doppelklick auf `index.html` reicht nicht.
Auf dem iPhone lässt sich die App nur über eine https-Adresse installieren, zum Beispiel über GitHub Pages (`.github/workflows/deploy.yml` liegt bereit).

## Themen verschieben

In `content/faecher.yaml` steht, welches Thema in welchem Halbjahr liegt. Zeile verschieben, neu bauen, fertig.
Der Lehrplan trennt nur nach Jahrgangsstufen, die Halbjahre sind ein Vorschlag.

## Inhalte ändern

| Datei | Inhalt |
|---|---|
| `content/<fach>/<thema>.md` | Heft. `<!-- lp: 12.4.K1 -->` vermerkt den Lehrplanpunkt |
| `content/<fach>/<thema>.yaml` | Glossar, Karten, Quiz, Aufgaben, Programme |
| `content/<fach>/abitur/` | Abituraufgaben mit Erwartungshorizont |
| `content/informatik/java/` | Java-Dateien, die im Heft und im Editor verwendet werden, immer mit Tests |

Besondere Blöcke im Heft (je drei Backticks und der Name): `graph` (Funktionen und Diagramme, siehe `src/graph.ts`), `gedicht`
(erste Zeile `# Titel | Autor, Jahr`, Leerzeile trennt Strophen), `quelle` (Material), `entscheidung` (Ja-Nein-Baum, eingerückt mit `ja:` und `nein:`),
`java`, `sequenz`, `baum`, `syntax`, `tm`, `asm`, `prolog`, `python`. Kästen: `::: definition`, `merke`, `beispiel`, `fehler`, `abitur`, `vertiefung`.
Die Animationen liegen in `src/vis/`, je Fach eine Datei.

## Prüfen

| Befehl | Was er macht |
|---|---|
| `npm run pruefen` | prüft Aufbau und Verweise, kompiliert alle Java-Dateien mit dem JDK und führt die Tests aus, rechnet Animationen nach |
| `npm run pruefen -- --ohne-java` | dasselbe ohne Java |
| `npm run lehrplan` | erzeugt `LEHRPLAN.md` mit Haken und Fundstellen |
| `node werkzeuge/browser.cjs seiten` | öffnet jede Seite im Browser |
| `node werkzeuge/browser.cjs java 1/3` | löst die Programmieraufgaben im Browser (Teil 1 von 3) |
| `node werkzeuge/browser.cjs offline` | prüft die App ohne Netz |
| `python3 werkzeuge/rechnen_mathe.py`, `rechnen_physik.py`, `rechnen_wirtschaft.py` | rechnet die Ergebnisse unabhängig nach (braucht sympy und scipy) |

Für die Java-Prüfung braucht der PC ein JDK (geprüft mit Version 25).

## Grenzen

- Der Java-Editor braucht iOS 18.2 oder neuer, auf Windows Chrome oder Edge ab Version 119.
- Swing-Fenster, Netzwerkprogramme und Hardware laufen nicht im Browser. Diese Java-Dateien probierst du am PC aus.
- Das Teamprojekt aus Lernbereich 12.7 (K6) kann eine App nur vorbereiten, nicht ersetzen.
