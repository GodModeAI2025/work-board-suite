# Architektur & Datenfluss — SprintBoard Suite

## Datenfluss
1. Alle vier Ansichten (`kanban`, `list`, `gantt`, `dashboard`) sind reine Projektionen des zentralen `state`-Objekts (`columns`, `tasks`).
2. Jede Mutation läuft durch `commit(fn)`, speichert einen Undo-Snapshot, persistiert in `IndexedDB`, aktualisiert die aktive Ansicht und sendet den Zustand über `BroadcastChannel` / `RTCDataChannel`.
3. **SVG-Visualisierungen:** Sowohl die Gantt-Zeitachse als auch das Burndown-Diagramm werden ohne Fremdbibliotheken direkt als skalierbare Inline-SVGs erzeugt und sind damit auch im Druck (`@media print`) gestochen scharf.

## Unterbrechung während des Speicherns

Noch vor der asynchronen Übergabe speichert `pendingEdit` die letzte angenommene Änderung samt Ausgangsstand in einem eigenen Eintrag von `localStorage`. Jeder Tab verwendet eine zufällige Kennung unter `work-board-suite:pending:v1:`. Eine neuere Änderung ersetzt in demselben Tab die vorherige. Nach erfolgreicher Übergabe wird nur die zugehörige Zwischenkopie entfernt. Eine gesperrte oder volle Ablage führt zu einem sichtbaren Hinweis. Die Kopie ist wie die regulären Anwendungsdaten im vertrauenswürdigen Browserprofil lesbar.

Beim Start berücksichtigt die App nur verwaiste Einträge. Sie prüft den Besitz per Web Lock oder verwendet ohne diese API einen Zeitabstand von 30 Sekunden. Bereits vorhandene identische Daten brauchen keine erneute Übernahme. Für die automatische Wiederherstellung müssen geladener Stand, Ausgangsstand und aktuelle Daten innerhalb der IndexedDB-Schreibtransaktion übereinstimmen. Sonst bleibt der gespeicherte Stand bestehen und die Zwischenkopie kann als JSON gesichert werden. Die App verspricht keine Wiederherstellung vor dem Auslösen der Speicherlogik, bei Speichermangel oder nach Löschen der Website-Daten.
