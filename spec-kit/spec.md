# Produktspezifikation — SprintBoard Suite

## 1. Zielsetzung
Konsolidierte Projekt- und Sprint-Steuerung als eigenständige HTML-Only-Webanwendung für Produkt-, IT- und Business-Teams.

## 2. User Stories
- **US-01:** Als Projektleiter möchte ich Aufgaben im Kanban-Board per Drag-and-Drop verschieben und WIP-Limits pro Spalte überwachen.
- **US-02:** Als Teammitglied möchte ich in einer sortierbaren Liste nach Verantwortlichen, Priorität oder Suchbegriff filtern.
- **US-03:** Als Planer möchte ich alle Aufgaben mit Start- und Fälligkeitsdatum auf einer Gantt-Zeitachse visuell prüfen.
- **US-04:** Als Scrum-Master möchte ich im Sprint-Dashboard Story Points, Fortschritt, Burndown und Auslastung pro Person überblicken.
- **US-05:** Als Team möchten wir das Board live per BroadcastChannel, WebRTC oder URL-Snapshot teilen und als JSON/CSV sichern.

## 3. Datenmodell (`schemaVersion: 1`)
- `columns[]`: `{ id, title, wipLimit }`
- `tasks[]`: `{ id, title, description, status, priority, assignee, points, startDate, dueDate, tags[], updatedAt }`
