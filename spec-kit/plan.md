# Technischer Umsetzungsplan — SprintBoard Suite

## 1. Architektur
Einzeldatei `index.html` mit:
- **State & History:** Zentrales `commit()` mit 30-stufigem Undo/Redo-Stack und Last-Write-Wins-Merge (`updatedAt`).
- **Views:** `renderKanban()`, `renderList()`, `renderGantt()` (dynamisches SVG), `renderDashboard()` (KPIs + SVG-Burndown + Auslastungsbalken).
- **Persistenz:** `IndexedDB` (`sprintboard_suite_db_v1`) + `localStorage`-Fallback.
- **Kollaboration:** `BroadcastChannel` + WebRTC DataChannel (konfigurierbare ICE-Server) + `CompressionStream` URL-Hash.

## 2. Verwendete Web-APIs
- HTML5 Drag & Drop API, SVG DOM, `IndexedDB`, `localStorage`, `BroadcastChannel`, `RTCPeerConnection`, `RTCDataChannel`, `CompressionStream`, `<dialog>`.
