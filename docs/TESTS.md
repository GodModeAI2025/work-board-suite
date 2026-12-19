# Testplan — SprintBoard Suite

## 1. Automatisierte Vorabprüfung
- `new Function(code)` Syntax-Validierung des `<script>`-Blocks (0 Fehler).
- Prüfung auf 0 externe CDN-/Netzwerk-Links in `<script>` oder `<link>`.

## 2. Manuelle Funktions- & Akzeptanztests
| ID | Szenario | Erwartetes Ergebnis |
|---|---|---|
| F-01 | Kanban Drag-and-Drop | Karte in andere Spalte ziehen aktualisiert Status, Spaltenzähler und WIP-Anzeige. |
| F-02 | WIP-Limit überschreiten | Spaltenkopf hebt Warnung hervor, wenn Anzahl Aufgaben > `wipLimit`. |
| F-03 | Listen-Ansicht sortieren & filtern | Klick auf Spaltenkopf sortiert; Suche und Prioritätsfilter wirken sofort. |
| F-04 | Gantt-Zeitachse | Balken spannen korrekt von `startDate` bis `dueDate`; Klick öffnet Aufgaben-Dialog. |
| F-05 | Sprint-Dashboard | KPIs, Burndown-SVG und Team-Auslastung spiegeln Änderungen live wider. |
| F-06 | Undo/Redo & Export | `↶`/`↷` stellen Zustände wieder her; JSON/CSV-Downloads sind valide. |
| F-07 | Multi-Tab-Kollaboration | Verschieben einer Karte in Tab A bewegt sie sofort in Tab B. |
