# SprintBoard Suite

Überfüllte Spalten und zyklische Vorgänger werden abgewiesen. Alte Projekte beginnen ohne rekonstruierte Historie.

## Bedienung

Die Spaltenlimits gelten für Liste, Dialog und Karten. Die Zeitachse zeigt Umfang und offene Punkte zu gespeicherten Zeitpunkten. Die Liste ist per Tastatur sortierbar. Der Gantt-Balken öffnet die zugehörige Aufgabe. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Die Liste benennt die Punkte und ihre Sortierung. Die Eingabetaste sortiert die Aufgaben und aktualisiert die Richtung.

Der Aufgabendialog erhält parallele Änderungen, prüft das Aufgabenlimit und kennzeichnet widersprüchliche Fassungen.

Bei parallelen Wechseln in eine volle Spalte bleiben vorhandene Aufgaben vorrangig. Bei gleichzeitigen Anfragen entscheidet die Aufgaben-ID. Die zusätzliche Karte bleibt mit Hinweis im unbegrenzten Backlog. Fehlt diese Ausweichmöglichkeit, bleibt die Limitprüfung aktiv. Gantt-Titel folgen dem Farbschema.

Aufgaben sind als Aktionen mit Zielbezug ausgezeichnet. Eingabetaste und Leertaste öffnen die Auswahl.

Beginn, Fälligkeit und die Tagesmarkierung in der Zeitachse folgen dem lokalen Datum. Der Test prüft den Jahreswechsel kurz nach Mitternacht.

## Browser testen

Wähle oben **Browser testen**. Der Test prüft die Speicherung, die Grafikfunktion für Gantt- und Sprintdiagramme sowie die Komprimierung für geteilte Boards.

Der WebRTC-Test verbindet zwei Endpunkte im selben Browser. Prüfe die Verbindung mit anderen Geräten und Netzwerken vor der gemeinsamen Sitzung separat.

**Bestanden** bedeutet, dass ein kurzer Funktionstest gelungen ist. Bei Einschränkungen findest du neben dem Ergebnis einen Hinweis. Nach einer Änderung der Einstellungen kannst du **Erneut testen** wählen. Die Speicherprobe nutzt eine eigene temporäre Datenbank.

Mit Node.js und Playwright lässt sich der Dialog in Chromium und WebKit über `node tests/browser-check.cjs` prüfen.

## Lokal öffnen

Die Datei `index.html` herunterladen und direkt in einem aktuellen Browser öffnen. Für den Start wird kein Server benötigt. Die Browserdaten hängen vom Profil und vom Speicherort ab. Dateistart und Website können getrennte Bestände haben. Vor einem Browserwechsel wichtige Daten separat sichern.

## Zusammenarbeit

Lokale Tabs und WebRTC sind getrennte Übertragungswege. Für WebRTC werden Verbindungsdaten manuell mit der Gegenstelle ausgetauscht. Je nach Netz sind ICE-Dienste erforderlich. Inhalte von Freigabelinks und Verbindungsdaten nur an die vorgesehenen Personen weitergeben. Das gemeinsame Website-Hosting bietet keine Isolation nach Unterverzeichnis.

WebMCP wird abhängig von der Browserunterstützung registriert. Die Offline-Funktionen arbeiten auch ohne diese Schnittstelle.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).
