# OBST ’n PLOPP

Ein guter Winkel. Ein kleines Plopp. Ein eigenes Bubble-Shooter-Puzzle von **Mario & Aik** für Handy, Tablet und Computer.

Geplante öffentliche Adresse: **https://obst.party/obst-n-plopp**. Eigenes Repository: **https://github.com/marioobst/obst-n-plopp**. Das Spiel wird ausschließlich über Cloudflare Workers veröffentlicht, intern mit der Spielhalle verbunden. Die Worker- und Versionsadressen sind nicht öffentlich erreichbar.

![OBST ’n PLOPP](assets/cover.jpg)

[Desktop-Screenshot](docs/desktop.jpg) · [Handy-Screenshot](docs/mobile.jpg)

## Spielen

Ziehen zum Zielen, loslassen zum Schießen. Ziehen unter den Korb bricht den Schuss ab. Drei oder mehr verbundene gleiche Früchte lösen die Gruppe auf. Früchte ohne Verbindung zur obersten Reihe fallen mit. Ziel: das Feld innerhalb des Schussbudgets leeren. Es gibt keinen Zeitdruck und alle 30 Levels stehen offen.

Maus, Finger, große Zieltasten oder Pfeiltasten bewegen die Zielhilfe. „Plopp!“, Leertaste oder Enter auf dem Spielfeld feuern. „Tauschen“ beziehungsweise X wechselt zur nächsten Frucht. P oder Escape pausieren. Hilfe, Teilen, Einstellungen und Hintergrundwechsel pausieren ebenfalls. Fortsetzen benötigt einen bewussten Klick. Großansicht über die Rahmentaste; Escape schließt sie.

Drei illustrierte Welten: Obstgarten, Sommerwiese und Abendleuchten. Sterne werden nach übrig gebliebenen Schüssen vergeben: mindestens 40 Prozent ergeben drei Sterne, mindestens 15 Prozent zwei, sonst einen Stern. Gute Gruppen bringen zehn Punkte je Frucht, abgetrennte Früchte zwanzig. Die sechs Motive sind nicht nur durch Farbe unterscheidbar.

## Lokal entwickeln und prüfen

Node.js 22 oder neuer. Keine npm-Laufzeit- oder Build-Abhängigkeiten.

```sh
npm run check
npm run preview
```

Vorschau: http://127.0.0.1:8788/obst-n-plopp. Nach Änderungen erneut bauen und neu laden. `dist/` wird erzeugt und nicht versioniert.

```text
engine.mjs          Reine Hex-Raster-, Flugbahn- und Gruppenregeln
levels.mjs          30 deterministische, benannte Level und drei Welten
app.mjs             Eingaben, Zeichnen, Animationen, Pause und Dialoge
fruits.mjs          Eigene SVG-Fruchtfiguren aus Obst-Fusion
storage.mjs         Ausschließlich freiwilliger lokaler Fortschritt
game.html           Semantische Spieloberfläche und Dialoge
style.css           Responsive Gestaltung und Großansicht
pages.mjs           Impressum, Datenschutz, Mario & Aik und Quellen
site.mjs            Normale Teilen-Links, Kopieren und Dialoge
footer.mjs/css      Gemeinsame Navigation der ganzen Spielhalle
build.mjs           Statische Seiten, SVG-Dateien und CSP-Hashes
check.mjs           Routen, Metadaten, Dateien und Sicherheit prüfen
tools/simulate.mjs  Testspieler, ausschließlich zur Entwicklung
docs/               Bildherkunft, Referenzen und beobachtete Prüfungen
```

Die Zielvorschau und der tatsächliche Schuss verwenden dieselbe Flugbahnberechnung. Eine Schussanimation folgt den vorab berechneten Segmenten; die Regeln hängen nicht von Bildrate oder Bildschirmbreite ab. Im Leerlauf läuft keine dauerhafte Animationsschleife. Canvas-Auflösung ist auf Gerätepixelfaktor zwei begrenzt. Ruhigere Effekte berücksichtigen zunächst die Systemeinstellung.

## Datenschutz

Keine Anmeldung, Cookies, Werbung, Analyse oder Spielserver-API. Spiel und Klang werden lokal berechnet. Ton ist zunächst aus. Nur nach ausdrücklichem Einschalten speichert `obst-n-plopp-progress-v1` die Sterne und Bestwerte der 30 Levels in localStorage. Keine laufende Runde, Spielzughistorie oder Besucherkennung. Ausschalten oder Löschen entfernt nur diesen Eintrag; andere Spiele bleiben unberührt. Blockierter Speicher verhindert das Spielen nicht. Vollständige Hinweise auf der Datenschutzseite. Cloudflare verarbeitet technisch notwendige Verbindungsdaten gemäß seinen Plattformbedingungen.

## Quellen und eigene Arbeit

Das Bubble-Shooter-Prinzip ist bekannt. [ypengly/bubble-shooter](https://github.com/ypengly/bubble-shooter) war eine Rechercheanregung für Touch-Zielen, Level und gemeinsame Flugbahnberechnung. Es wurden daraus **keine Code-, Bild-, Audio- oder Leveldateien kopiert**. Regeln, Flugbahn, Oberfläche, Speicherprüfung und Level-Anordnungen wurden für dieses Projekt geschrieben. Die SVG-Früchte stammen aus unserem eigenen Obst-Fusion-Projekt. Gemeinsamer Footer und rechtliche Ausgangstexte stammen aus obst.party.

Titelmotiv und drei Welten entstanden eigens mit dem integrierten Imagegen-Werkzeug. [Vollständige Prompts und Bildherkunft](docs/ART.md). Mario-&-Aik-Bilder werden aus der eigenen Obstgartenwache-Serie wiederverwendet; sie illustrieren die Zusammenarbeit, keinen echten Mehrspielermodus. [Lizenzhinweise](ASSET-LICENSE.md).

GitHub dokumentiert Code, Quellen, Änderungen, Prüfung und öffentliche Spieladressen. Es werden keine einzelnen Spieler oder Runden veröffentlicht. Fremde Entwickler werden nicht automatisch benachrichtigt.

## Automatisch über Cloudflare Workers veröffentlichen

Der bestehende Ablauf der Spielhalle gilt auch hier: Repository `marioobst/obst-n-plopp`, Produktionsbranch `main`, Stammverzeichnis `/`, Build `npm run check`, Deployment `npx wrangler@4.169.0 deploy`. Vorschau-Builds ausschalten. Bestehende GitHub-Installation und zulässiges Workers-Build-Token weiterverwenden, keine Zugangsdaten ins Repository schreiben.

`wrangler.jsonc` setzt `workers_dev: false`, `preview_urls: false` und deaktivierte Observability. Der öffentliche obst-party-Worker bindet diesen Worker als `OBST_N_PLOPP` ein und bedient `/obst-n-plopp`. Assets, Canonical, OpenGraph, Teilen und rechtliche Links verwenden diesen Pfad. Das Spiel bekommt keine eigene öffentliche workers.dev- oder Ersatzdomain.

Änderungen lokal prüfen, vollständig per Pull Request nach `main` übernehmen und den automatischen Workers-Build bis „Bereit“ verfolgen. Die gemeinsame Fußzeile wird bei Änderungen auch in den vier anderen Repositories aktualisiert. Namen beginnen gemäß Marios Vorgabe mit „Obst“.

Beobachtete Prüfungen und Grenzen: [docs/RELEASE.md](docs/RELEASE.md).
