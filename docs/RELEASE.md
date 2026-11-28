# OBST ’n PLOPP – 28. November 2026

## Umfang

Eigenes Bubble-Puzzle, 30 deterministische Levels, drei eigens illustrierte Welten, Zielhilfe mit derselben Flugbahn wie der tatsächliche Schuss. Finger, Maus, Tasten, Fruchttausch, Pause, Großansicht, Hilfe, reduzierte Effekte und zunächst ausgeschalteter lokaler Ton. Abgeschlossene Levels, Sterne und Bestwerte werden nur nach ausdrücklichem Einschalten lokal gemerkt. Impressum, Datenschutz, Mario & Aik und Quellen sind eigenständige statische Seiten. Gemeinsamer Footer und alphabetisches Teilen auf jeder Seite.

Der Name wurde auf Marios Wunsch während der Entwicklung von „Obstplopp“ zu **OBST ’n PLOPP** geändert. Öffentlicher Pfad und Repository heißen `obst-n-plopp`. Die anderen Spiele heißen nun Obstgartenwache und Obst-Fusion; historische technische IDs bleiben erhalten.

## Beobachtete Prüfungen vor Veröffentlichung

- Zehn automatisierte Tests: Gruppenauflösung, abgetrennte Früchte, unveränderte Eingaben, gemeinsame Ziel-/Schussbahn, Bandentreffer, Rastergeometrie, gültige Levels, überlebende Fruchtfarben und abgesicherte Speicherung.
- `npm run check`: Tests und sechs statische Seiten einschließlich 404, lokale Dateiverweise, Canonicals, OpenGraph, JSON-LD/CSP-Hashes, eindeutige IDs, alphabetische Teilen-Dienste, Footer und Assetgrößen erfolgreich. Keine externe Laufzeitverbindung; `connect-src 'none'`.
- `node tools/simulate.mjs`: alle 30 Levels wurden durch den mitgelieferten heuristischen Testspieler innerhalb ihres Schussbudgets geleert. Das ist eine technische Plausibilitätsprüfung, kein Beleg für perfekte Schwierigkeit oder Barrierefreiheit.
- Integrierter ChatGPT-Browser: 1280 × 900 Desktop, 768 × 1024 Tablet, 390 × 844 und 320 × 740 Handy. Spiel und Footer ohne horizontalen Überlauf in den geprüften Handyansichten. Großansicht im Querformat 844 × 390 mit seitlicher Bedienleiste.
- Ein echtes Level über Maus-/Zeigeraktionen vollständig gespielt: sechs Schüsse, 370 Punkte, sechs Schüsse übrig, drei Sterne und angebotener Übergang zum nächsten Level. Fruchttausch tatsächlich benutzt. Die im Test verwendeten Zielwinkel wurden vorab mit den deterministischen Regeln ermittelt und anschließend über normale UI-Eingaben gespielt; kein versteckter Spielzustand wurde verändert.
- Teilen pausiert, bewusste Fortsetzung und Pausentaste benutzt. Weltwechsel bis zum Abendgarten, Großansicht geöffnet und geschlossen. Fortschritt ausdrücklich eingeschaltet, nach Neuladen die drei Sterne in der Levelauswahl wiedergefunden und über die Oberfläche wieder gelöscht.
- Keine Fehler oder Warnungen in der Browserkonsole bei diesen Prüfungen. Keine physischen Touchgeräte oder native Betriebssystem-Teilen-Dialoge getestet. Die Spielfläche bleibt ein visuelles Puzzle; Menüs und Steuertasten sind beschriftet.

[Desktopansicht](desktop.jpg) · [Handyansicht im Spiel](mobile.jpg) · [Vollständige Bildprompts](ART.md)

## Veröffentlichung

Ausschließlich Cloudflare Workers: eigener Worker `obst-n-plopp`, Repository `marioobst/obst-n-plopp`, Branch `main`, Build `npm run check`, Deployment `npx wrangler@4.169.0 deploy`. Automatische Veröffentlichung und der öffentliche Einstieg über `https://obst.party/obst-n-plopp` werden beim Einrichten bis zur erfolgreichen Bereitstellung verfolgt. `workers_dev` und `preview_urls` sind ausgeschaltet. Der obst-party-Worker ruft das Spiel ausschließlich intern über `OBST_N_PLOPP` auf.

Quellenhinweise unterscheiden die bekannte Spielidee, betrachtete GitHub-Beschreibung, eigenen Code und wiederverwendete eigene Grafiken. Es werden keine Besucher, Spielrunden oder personenbezogenen Nutzungsdaten auf GitHub dokumentiert; andere Entwickler erhalten keine automatischen Nachrichten.

### Erfolgreiche erste Veröffentlichung

Der Worker wurde aus dem eigenen Repository erstellt. Ein anschließender echter GitHub-Commit löste automatisch einen erfolgreichen Workers-Build aus (Version `735d78dc`). Vorschau-Builds wurden bei der Verbindung ausgeschaltet. Der öffentliche obst-party-Gateway wurde danach über Pull Request #2 aktualisiert; Cloudflare meldete den Produktions-Build als „Bereit“. https://obst.party/obst-n-plopp lieferte anschließend die Spieloberfläche mit richtigem Canonical aus. GitHub-About verweist ebenfalls auf diese öffentliche Adresse.
