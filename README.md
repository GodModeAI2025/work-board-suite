# SprintBoard Suite — Projekt-, Aufgaben- & Sprint-Verwaltung

**SprintBoard Suite** vereint Kanban-Board, sortierbare Aufgabenliste, interaktive Gantt-Zeitachse und Sprint-Dashboard auf einem gemeinsamen, lokalen Datenmodell — vollständig in einer einzigen HTML-Datei ohne Server, ohne Account und ohne externe Bibliotheken.

## Abgedeckte Business-Anwendungskategorien (Top 100)
- Projekt- & Aufgabenmanagement (Kanban & Listen)
- Agiles Sprint- & Backlog-Tracking
- Zeitplanung & Gantt-Diagramme
- Team-Auslastung & Fortschritts-Dashboards

## Hauptfunktionen
- **Kanban-Board mit WIP-Limits:** HTML5 Drag-and-Drop über anpassbare Spalten (*Backlog*, *In Arbeit*, *Review*, *Erledigt*), konfigurierbare WIP-Obergrenzen mit visueller Warnung, Prioritäten, Verantwortliche, Story Points und Tags.
- **Listen-Ansicht:** Durchsuchbare, filterbare und nach Spalten sortierbare Tabelle mit direktem Statuswechsel.
- **Gantt-Zeitachse (SVG):** Interaktive Balken-Zeitachse mit Start-/Enddaten, Heute-Markierung und Klick-Bearbeitung.
- **Sprint-Dashboard:** KPI-Karten, SVG-Burndown-Verlauf, Statusverteilung und Team-Auslastung nach Story Points.
- **Undo/Redo, Import/Export & Druck:** Bis zu 30 Rückgängig-Schritte, JSON-Backup mit Merge, CSV-Export (Excel-kompatibel mit UTF-8 BOM) und `@media print`.
- **4-Schichten P2P-Kollaboration:** `BroadcastChannel` (Multi-Tab), natives WebRTC DataChannel (SDP Copy/Paste + STUN/TURN), komprimierter URL-Hash-Snapshot und JSON-Merge.

## In einer Minute ausprobieren
1. `index.html` direkt im Browser öffnen.
2. Ziehe Karten im Kanban-Board, wechsle auf *Liste*, *Gantt-Zeitachse* oder *Sprint-Dashboard*.
3. Teste die Live-Kollaboration in einem zweiten Browser-Tab über **Kollaboration**.

## Datenschutz & Lizenz
100 % lokal (`IndexedDB` + `localStorage`-Fallback), null externe Abhängigkeiten, **MIT-Lizenz** (siehe `LICENSE`).
