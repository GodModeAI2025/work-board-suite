# Testplan — SprintBoard Suite

## 1. Automatisierte Vorabprüfung
- `new Function(code)` Syntax-Validierung des `<script>`-Blocks (0 Fehler).
- Prüfung auf 0 externe CDN-/Netzwerk-Links in `<script>` oder `<link>`.

## 2. Manuelle Funktions- & Akzeptanztests
| ID | Szenario | Erwartetes Ergebnis |
|---|---|---|
| F-01 | Kanban Drag-and-Drop | Karte in andere Spalte ziehen aktualisiert Status, Spaltenzähler und WIP-Anzeige. |
| F-02 | WIP-Limit überschreiten | Der Wechsel wird abgewiesen, sobald das Limit erreicht ist. |
| F-03 | Listen-Ansicht sortieren & filtern | Klick auf Spaltenkopf sortiert; Suche und Prioritätsfilter wirken sofort. |
| F-04 | Gantt-Zeitachse | Balken spannen korrekt von `startDate` bis `dueDate`; Klick öffnet Aufgaben-Dialog. |
| F-05 | Sprint-Dashboard | KPIs, Burndown-SVG und Team-Auslastung spiegeln Änderungen live wider. |
| F-06 | Undo/Redo & Export | `↶`/`↷` stellen Zustände wieder her; JSON/CSV-Downloads sind valide. |
| F-07 | Multi-Tab-Kollaboration | Verschieben einer Karte in Tab A bewegt sie sofort in Tab B. |

## WIP-Limits und echten Sprintverlauf berücksichtigen

Überfüllte Spalten und zyklische Vorgänger werden abgewiesen. Die Kurve zeigt gespeicherte Änderungen des Arbeitsumfangs in ihrer Reihenfolge. Alte Projekte beginnen ohne rekonstruierte Historie.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Navigation auf schmalen Bildschirmen aufteilen

Die vier Hauptansichten nutzen auf schmalen Geräten zwei Spalten. Die Aufgabenliste lässt sich horizontal durchgehen.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Speicherfehler in SprintBoard sichtbar machen

Die Anwendung meldet fehlgeschlagene Schreibvorgänge und weist vor dem Verlassen auf ungesicherte Änderungen hin. Ein Testdouble simuliert die gleichzeitige Verweigerung von IndexedDB und localStorage.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Gelöschte Aufgaben bei der Synchronisierung berücksichtigen

Die WebMCP-Registrierung beschreibt Eingabe und Ausgabe. Testdoubles prüfen beide API-Profile, Vorrang bei gleichzeitiger Verfügbarkeit und Betrieb ohne Schnittstelle. Löschmarken verhindern das Wiederauftauchen beim Abgleich mit einem älteren Stand. Bei parallelem Bearbeiten und Löschen bleibt eine lokale Konfliktkopie abrufbar. Die Prüfung umfasst Tabs, WebRTC und Wiederverbindung.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Sprintverlauf nach Zeit darstellen und WIP-Fehler melden

Die Spaltenlimits gelten für Liste, Dialog und Karten. Die Zeitachse zeigt Umfang und offene Punkte zu gespeicherten Zeitpunkten. Die Liste ist per Tastatur sortierbar. Der Gantt-Balken öffnet die zugehörige Aufgabe. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Rollen und Verbindungszustände im WebRTC-Dialog erklären

Die Spaltenlimits gelten für Liste, Dialog und Karten. Die Zeitachse zeigt Umfang und offene Punkte zu gespeicherten Zeitpunkten. Die Liste ist per Tastatur sortierbar. Der Gantt-Balken öffnet die zugehörige Aufgabe. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Sortierung nach Aufwandspunkten benennen

Die Liste benennt die Punkte und ihre Sortierung. Die Eingabetaste sortiert die Aufgaben und aktualisiert die Richtung.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Parallele Aufgabenänderungen abgleichen

Der Aufgabendialog erhält parallele Änderungen, prüft das Aufgabenlimit und kennzeichnet widersprüchliche Fassungen.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Konkurrierende Spaltenbelegung und unabhängige Aufgaben abgleichen

Bei parallelen Wechseln in eine volle Spalte bleiben vorhandene Aufgaben vorrangig. Bei gleichzeitigen Anfragen entscheidet die Aufgaben-ID. Die zusätzliche Karte bleibt mit Hinweis im unbegrenzten Backlog. Fehlt diese Ausweichmöglichkeit, bleibt die Limitprüfung aktiv. Gantt-Titel folgen dem Farbschema.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Aufgaben per Tastatur öffnen

Aufgaben sind als Aktionen mit Zielbezug ausgezeichnet. Eingabetaste und Leertaste öffnen die Auswahl.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Lokalen Kalendertag für die Aufgabenplanung verwenden

Beginn, Fälligkeit und die Tagesmarkierung in der Zeitachse folgen dem lokalen Datum. Der Test prüft den Jahreswechsel kurz nach Mitternacht.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Bereits belegte Plätze bei parallelen Aufgabenwechseln erhalten

Vor einem gleichzeitigen Wechsel zählt die auf beiden Seiten bekannte Belegung. Die übrigen Plätze werden nach Aufgaben-ID vergeben. Prüfungen mit gewechselter Ausgangskarte, umgekehrten Rollen, unabhängiger Ergänzung und erneuter Verbindung.

## Aufgabenlimit und Inhalt des Freigabelinks erläutern

Der Dialog erklärt das Aufgabenlimit einschließlich null. Vor dem Erstellen der Kopie steht, welche Daten der Link enthält. Der Test prüft den erzeugten Link und den Dialog.

## Gespeicherte Aufgaben auch bei getrennten Tabkanälen anzeigen

Der Abgleich berücksichtigt den gemeinsamen lokalen Aufgabenbestand. Die Prüfung kontrolliert die neu angelegte Karte im zweiten Fenster und im JSON-Export. Beide Browser öffnen die App direkt als Datei und an einem vollständig lokal abgefangenen gemeinsamen HTTPS-Ursprung.

## Lokaler Raum und Direktverbindung

Der lokale Raum behält seine eigene Anzeige. Zwei getrennte Browserkontexte tauschen zweimal Angebot und Antwort ohne externe ICE-Server aus. Geprüft werden beide Anzeigen bei Antwort, Übernahme, Abbruch und erneutem Aufbau. Chromium muss den echten Nachrichtenkanal öffnen. In WebKit belegt diese Probe den Signalaustausch und den manuellen Abbruch, keine erfolgreiche Datenübertragung.

### Status und kurze Gantt-Balken

Eine eigene Spalte „Zusage“ wird angelegt, belegt und erneut geöffnet. Der Test vergleicht die Sortierung der angezeigten Bezeichnungen in beiden Richtungen, auch nach Umbenennung über den Abgleich. Bei Eintagesaufgaben werden Balkenbreite und Textposition am Anfang und Ende des Zeitraums in beiden Farbschemata gemessen. Die Tastatur öffnet den kurzen Balken auch bei 320 Pixel Breite und langer Zuständigkeit. Rückgängig und Wiederholen ändern die Punkte über die beschrifteten SVG-Pfeile.

## Wiederherstellung prüfen

Mit Node.js, Playwright und Chromium in einem frischen, isolierten Browserprofil ausführen. `CHROMIUM_PATH` kann auf eine lokale Chrome-Anwendung zeigen. Der Test lädt die echte HTML-Datei über einen abgefangenen Testursprung, betätigt die Bedienelemente, beendet den Renderer über `Page.crash` und öffnet die App in demselben Profil erneut.

```sh
node tests/session-crash.cjs
node tests/session-crash.cjs --webkit
node tests/session-crash.cjs --fallback
node tests/session-crash.cjs --conflict
node tests/session-crash.cjs --conflict --webkit
```

Geprüft wird die Wiederherstellung für die neue Aufgabe. In WebKit wird der Tab geschlossen. Mit der Option `--pages` wird die veröffentlichte Seite abgerufen und mit der lokalen Datei verglichen. `--fallback` simuliert vollen Zwischenspeicher und kontrolliert den Warnhinweis sowie die normale Speicherung. Anschließend wird die Web-Locks-API im Test deaktiviert. Die Prüfung kontrolliert die Wartefrist und versetzt die Zeit ausschließlich für den Wiederanlauf um 31 Sekunden. Im Konflikttest ist der schnelle Nachrichtenaustausch über BroadcastChannel testweise abgeschaltet. Tab A bricht während der Speicherung ab. Tab B speichert einen abweichenden Stand. Beim nächsten Start prüft der Test die aktive Fassung, den separaten JSON-Download der anderen Fassung, Abbruch und Bestätigung beim Verwerfen der Zwischenkopie. Ein zweiter Lauf hält die Datenbank bis zum Absturz in einem neutralen Tab besetzt. So prüft er auch das Zeitfenster vor Abschluss der normalen Speicherung.

## Quellen und Lizenztexte prüfen

Die beiden folgenden Läufe öffnen die Offline-Ansicht mit Touch beziehungsweise Tastatur, vergleichen die aufgeklappten Texte mit den Projektdateien und prüfen Escape, Fokusrückkehr und Linkziel. Das externe Ziel wird lokal abgefangen. Mit `--pages` als letztem Argument prüft der Test die öffentliche Seite und vergleicht die HTML-Datei byteweise.

```sh
node tests/licenses.cjs chromium
node tests/licenses.cjs webkit
```
