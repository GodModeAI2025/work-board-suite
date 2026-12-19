# Architektur & Datenfluss — SprintBoard Suite

## Datenfluss
1. Alle vier Ansichten (`kanban`, `list`, `gantt`, `dashboard`) sind reine Projektionen des zentralen `state`-Objekts (`columns`, `tasks`).
2. Jede Mutation läuft durch `commit(fn)`, speichert einen Undo-Snapshot, persistiert in `IndexedDB`, aktualisiert die aktive Ansicht und sendet den Zustand über `BroadcastChannel` / `RTCDataChannel`.
3. **SVG-Visualisierungen:** Sowohl die Gantt-Zeitachse als auch das Burndown-Diagramm werden ohne Fremdbibliotheken direkt als skalierbare Inline-SVGs erzeugt und sind damit auch im Druck (`@media print`) gestochen scharf.
