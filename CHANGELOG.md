# Changelog

## 3.5.1 — 2026-12-30

- The integration settings also show the European texts for regional variants of Portuguese and Spanish, like the card already does. Before, they were in English. / Die Einstellungen der Integration zeigen auch bei regionalen Varianten von Portugiesisch und Spanisch die europäischen Texte, wie die Karte bisher schon. Zuvor waren sie Englisch.

## 3.5.0 — 2026-12-30

- **New: French, Spanish, Portuguese, Italian and Ukrainian** for the card, its editor and the integration settings. / **Neu: Französisch, Spanisch, Portugiesisch, Italienisch und Ukrainisch** für die Karte, ihren Editor und die Einstellungen der Integration.
- **Fix: new readings arrive every 5 minutes again.** The card asked for new data just before the server's cache expired, so every other request returned the old values. / **Fix: Neue Messwerte kommen wieder alle 5 Minuten.** Die Karte fragte knapp vor Ablauf des Zwischenspeichers, deshalb lieferte jede zweite Abfrage die alten Werte.
- **Fix: the card reports an outage of ortsnetz-auslastung.de.** The status line now shows when the data was fetched (with the date if that was on another day) and says that the update failed. Points with old readings turn transparent. Before, old values appeared with the current time. / **Fix: Die Karte meldet einen Ausfall von ortsnetz-auslastung.de.** Die Statuszeile zeigt jetzt, von wann die Daten sind (an einem anderen Tag mit Datum), und meldet die fehlgeschlagene Aktualisierung. Punkte mit alten Messungen werden transparent. Bisher erschienen alte Werte mit der aktuellen Uhrzeit.
- **Fix: the map background comes back by itself.** If the map style or the description of its tiles could not be loaded when the card was opened, the card now checks every minute whether it is reachable again. / **Fix: Der Kartenhintergrund kommt von selbst zurück.** Ließ sich beim Öffnen der Kartenstil oder die Beschreibung seiner Kacheln nicht laden, prüft die Karte jetzt jede Minute, ob er wieder lädt.
- **Fix: the legend matches the selected phase.** With L1, L2 or L3 selected, it counts the current measuring points of that phase. The 24-hour counters cover all phases and appear only with “All phases”. / **Fix: Die Legende passt zur gewählten Phase.** Bei L1, L2 oder L3 zählt sie die aktuellen Messpunkte dieser Phase. Die 24-Stunden-Zähler gelten für alle Phasen und erscheinen nur bei „Alle Phasen“.
- **Fix: English texts** for a loading error and the diagnostic line. / **Fix: Englische Texte** für einen Ladefehler und die Diagnosezeile.
- README: the browser loads the map background directly from OpenFreeMap. / README: Den Kartenhintergrund lädt der Browser direkt von OpenFreeMap.

## 3.4.0 — 2026-12-10

- **New: height as a share of the screen.** The card editor has a new “Height” option. “From the layout grid” (default) works as before. With “Share of screen height” you set the height yourself, separately for landscape (laptop, landscape tablet) and portrait (phone), from 20 to 100 % of the screen below the top bar. With 100 % the map fills the screen instead of being half a screen high and stretched wide on a laptop. The layout tab then sets only the width. The height uses the small viewport height (`svh`), so it does not jump when the phone's address bar shows or hides while scrolling. YAML: `height: screen`, `height_landscape`, `height_portrait`. / **Neu: Höhe als Anteil des Bildschirms.** Der Card-Editor hat die neue Option „Höhe“. „Nach Layout-Raster“ (Standard) bleibt wie bisher. Mit „Anteil der Bildschirmhöhe“ stellst du die Höhe selbst ein, getrennt für Querformat (Laptop, Tablet quer) und Hochformat (Handy), von 20 bis 100 % des Bildschirms unter der Kopfleiste. Bei 100 % füllt die Karte den Bildschirm, statt auf dem Laptop einen halben Bildschirm hoch und breit gezogen zu sein. Der Tab „Layout“ bestimmt dann nur die Breite. Die Höhe nutzt die kleine Viewport-Höhe (`svh`) und springt deshalb nicht, wenn auf dem Handy beim Scrollen die Adressleiste ein- oder ausfährt. YAML: `height: screen`, `height_landscape`, `height_portrait`.

## 3.3.1 — 2026-12-05

- **Fix: The legend always shows the “Emergency power” row**, also with 0 reports. Before, it only appeared once a site reported emergency power. / **Fix: Die Legende zeigt die Zeile „Notstrom“ immer**, auch bei 0 Meldungen. Bisher erschien sie erst, wenn ein Standort Notstrom meldete.

## 3.3.0 — 2026-12-05

- **New: emergency power reports.** Sites that report `emergency_power_active: true` now appear as their own marker (crossed-out plug), always on their own and never inside a cluster. Before, these sites were missing from the map because their voltages are reported as −1. The popup shows “Emergency power active – reported by the client” with a note that this does not prove a grid outage, or “Emergency power not active” for an explicit `false`. The legend has an “Emergency power” row with the reports of the last 24 hours and a checkbox to hide the markers. In the 24-hour charts, emergency windows are left out and shaded grey. / **Neu: Notstrommeldungen.** Standorte mit `emergency_power_active: true` erscheinen als eigener Marker (durchgestrichener Stecker), immer einzeln und nie im Cluster. Bisher fehlten sie auf der Karte, weil ihre Spannungen als −1 gemeldet werden. Das Popup zeigt „Notstrom aktiv – vom Client gemeldet“ mit dem Hinweis, dass das keine Netzstörung belegt, bei ausdrücklichem `false` „Notstrom nicht aktiv“. Die Legende hat eine Zeile „Notstrom“ mit den Meldungen der letzten 24 Stunden und einem Häkchen zum Ausblenden. In den 24-Stunden-Verläufen bleiben Notstromfenster ausgespart und sind grau hinterlegt.

No changes to configuration or to the integration's data fetching. / Keine Änderungen an der Konfiguration oder am Datenabruf der Integration.

## 3.2.0 — 2026-11-23

- **New: appearance light / dark / automatic.** The card editor has a new “Appearance” option. “Automatic” (default) follows the active Home Assistant theme as before; “Light” and “Dark” fix the map, legend, status line and popup regardless of the theme. YAML: `theme: auto | light | dark`. / **Neu: Ansicht hell / dunkel / automatisch.** Im Karten-Editor gibt es die neue Option „Ansicht“. „Automatisch“ (Standard) folgt wie bisher dem aktiven Home-Assistant-Theme; „Hell“ und „Dunkel“ legen Karte, Legende, Statuszeile und Popup unabhängig vom Theme fest. YAML: `theme: auto | light | dark`.

## 3.1.2 — 2026-11-20

- Maintenance: test and build tools updated, no functional changes. / Wartung: Test- und Build-Werkzeuge aktualisiert, keine Änderungen an der Funktion.

## 3.1.1 — 2026-11-15

Fixes from a code review. / Korrekturen aus einem Code-Review.

- **Fix: cluster pie could stay at an old position.** After new data, MapLibre can reuse a cluster ID for a cluster somewhere else with the same counts; the pie now follows it. / **Fix: Cluster-Torte konnte an alter Stelle stehen bleiben.** Nach neuen Daten kann MapLibre eine Cluster-Kennung für einen Cluster an anderer Stelle mit gleichen Zahlen wiederverwenden; die Torte wird jetzt nachgeführt.
- **Fix: card could hang at “Loading readings …”.** If the MapLibre script loaded but did not provide the library (for example in an old WebView), the next attempt waited forever. The script is now removed so the next attempt loads it again. / **Fix: Karte konnte bei „Lade Messwerte …“ hängen bleiben.** Lud das MapLibre-Script, ohne die Bibliothek bereitzustellen (etwa in einem alten WebView), wartete der nächste Versuch endlos. Das Script wird jetzt entfernt, sodass der nächste Versuch neu lädt.
- **New attempt after a failed start.** If the map cannot be set up, the card cleans up and tries again after 15, 30 and 60 seconds instead of staying at “Error” until the page is reloaded. / **Neuer Versuch nach Startfehler.** Lässt sich die Karte nicht aufbauen, räumt die Karte auf und versucht es nach 15, 30 und 60 Sekunden erneut, statt bis zum Neuladen bei „Fehler“ zu bleiben.
- **Card styles are now encapsulated.** The card renders into its own shadow root. Before, its style rules (`:host`, `ha-card`, class names such as `.legend-row`) applied to the surrounding dashboard section and could change other cards without a shadow root; foreign styles could also reach the map, legend and popup. Appearance and operation are unchanged. / **Styles der Karte sind jetzt gekapselt.** Die Karte zeichnet in einen eigenen Shadow-Root. Bisher galten ihre Stilregeln (`:host`, `ha-card`, Klassennamen wie `.legend-row`) für die umgebende Dashboard-Section und konnten andere Karten ohne Shadow-Root verändern; fremde Styles konnten umgekehrt Karte, Legende und Popup erreichen. Aussehen und Bedienung bleiben gleich.
- Development: the release workflow now runs all tests (Ruff, pytest, vitest, Playwright) before it commits, tags or publishes; Ruff checks the Python code in CI. / Entwicklung: Der Release-Workflow führt jetzt alle Tests (Ruff, pytest, vitest, Playwright) aus, bevor er committet, taggt oder veröffentlicht; Ruff prüft den Python-Code in der CI.

No changes to configuration. / Keine Änderungen an der Konfiguration.

## 3.1.0 — 2026-11-07

- The card and its editor now appear in English by default and in German when Home Assistant is set to German; times and dates follow the selected language. The integration was already bilingual. / Karte und Editor erscheinen jetzt standardmäßig auf Englisch und auf Deutsch, wenn Home Assistant auf Deutsch eingestellt ist; Uhrzeiten und Datum folgen der eingestellten Sprache. Die Integration war bereits zweisprachig.
- README shortened and available in English and German. / README gekürzt und auf Englisch und Deutsch verfügbar.

## 3.0.4 — 2026-10-31

- Brand-Bilder für Home Assistant und HACS: `icon.png` jetzt 256×256 px, `icon@2x.png` (512×512 px) sowie `logo.png` und `logo@2x.png` ergänzt, damit Icon und Logo in der HACS-Liste und in Home Assistant erscheinen.
- `documentation` und `issue_tracker` in `manifest.json` zeigen auf das richtige Repository (`home-assistant-ortsnetz-auslastung`).

Keine Änderungen an Konfiguration oder Funktionsweise.

## 3.0.3 — 2026-10-30

- **Fix, dauerhaft: Card bleibt auch nach spätem Austausch der Registry erhalten (Folge von #22).** Lädt eine andere Karte oder ein Add-on den Polyfill `@webcomponents/scoped-custom-element-registry`, ersetzt er `window.customElements` durch eine neue, leere Registry, und Home Assistant meldet „Custom element doesn't exist“. Das kann auch lange nach dem Start passieren, etwa wenn eine weitere Ressource erst später geladen wird. 3.0.2 prüfte nur die ersten 20 Sekunden. Jetzt meldet sich die Card in der jeweils aktuellen Registry an: sofort, im Start alle 500 ms, danach alle 10 s sowie bei `load`, `location-changed` und Sichtbarkeitswechsel. Ein Durchlauf prüft nur zwei Einträge (rund 0,2 µs). Fremde Einträge bleiben unberührt.
- Tests mit dem echten Polyfill: vitest (jsdom) und Playwright in Chromium, WebKit und Firefox, einschließlich eines zweiten, späten Ladens des Polyfills. Der Polyfill ist dafür eine Entwicklungsabhängigkeit und wird nicht ausgeliefert.

Keine Änderungen an Konfiguration oder Funktionsweise der Karte.

## 3.0.2 — 2026-10-30

- **Fix: „Custom element doesn't exist“ / Karte nicht verfügbar (Issue #22).** Seit Home Assistant 2026.10 ersetzt das Frontend `window.customElements` durch ein Polyfill mit eigener Registry. Lief die Card davor, blieb sie in der alten Registry und das Dashboard fand sie nicht (u. a. in Firefox). Die Card meldet sich jetzt idempotent in der jeweils aktuellen Registry an und prüft das erneut, sobald `home-assistant` definiert ist, beim `load`-Ereignis und kurz danach. Bereits registrierte Einträge bleiben unberührt.
- Regressionstests für den Austausch der Registry: `tests_js/registry.test.js` (vitest) und `tests_browser/registry.spec.js` (Playwright, zusätzlich in Firefox; CI installiert dafür Firefox).

## 3.0.1 — 2026-10-28

- Dokumentation und Workflows aufgeräumt; Release-Workflow zusammengeführt.
- Toten Code in der Card entfernt (ungenutzte Hilfsfunktion, doppelte Grenz- und Standardwerte durch vorhandene Konstanten ersetzt).
- Versionen in Manifest, `VERSION`, README und Card-Kopfzeile auf 3.0.1 angehoben.

Keine Änderungen an der Funktionsweise der Karte oder Integration.

## 3.0.0 — 2026-10-24

- Aufnahme in den offiziellen HACS-Katalog; Installation über die HACS-Suche ist der Standardweg.
- Eigene Anleitung für die Migration bestehender Custom-Repository-Installationen: nur den Eintrag unter „Benutzerdefinierte Repositories“ entfernen, die Installation und Konfiguration behalten und anschließend HACS aktualisieren und prüfen. Die ältere Zusammenführung der getrennten Backend-/Card-Repositories bleibt separat dokumentiert.
- **Security: CVE-2026-85061 / GHSA-jrc7-96c5-q579 (kritisch) behoben.** Mitgeliefertes MapLibre GL JS von 5.7.1 auf 6.4.1 aktualisiert. Manipulierte Quellenangaben aus fremden Kartenstilen konnten benachbarte gefährliche Attribute durch die alte HTML-Bereinigung schleusen. Die neue Version entfernt alle gefährlichen Attribute; ein Regressionstest prüft die tatsächlich mitgelieferte Bibliothek. Die Karte lädt ihre eigene Bibliothek und übernimmt keine fremde globale MapLibre-Version.
- Zusätzliche DOM-Regressionstests für manipulierte API-Daten und ein Browser-Test für die Quellenangaben-Lücke.
- MapLibre 6 verwendet ES-Module und Modul-Worker. Ein aktueller Browser mit WebGL 2 und Modul-Worker-Unterstützung ist erforderlich; ältere Kiosk-Browser müssen gegebenenfalls aktualisiert werden.
- Versionen in Manifest, `VERSION`, README und Card-Kopfzeile auf 3.0.0 vereinheitlicht.

Die Major-Version markiert die Aufnahme in den offiziellen HACS-Katalog und bedeutet nicht automatisch Breaking Changes. Domain, Konfiguration, WebSocket-Befehle und Karten-Typ bleiben erhalten. Vorhandene Installationen und Dashboards können erhalten bleiben; die genannte Browser-Anforderung des Sicherheitsupdates ist zu beachten.

## 2.1.1

- Neue, im Browser erstellte Vorschauen aus dem unveränderten Original-Code in der README.
- Vorschau-Bilder über absolute Raw-URLs für die Anzeige in GitHub und HACS eingebunden.
- Versionsangaben für das Patch-Release aktualisiert.

Keine Änderungen an der Funktionsweise der Karte oder Integration.

## 2.1.0

Stabile Version; entspricht 2.1.0-beta.1 (Cluster als Tortendiagramme, siehe unten), auf iPad und in der Companion-App geprüft.

## 2.1.0-beta.1 (Vorabversion)

Card:
- Cluster sind wieder Tortendiagramme: Jedes Stück zeigt den Anteil eines Status, in der Mitte steht die Anzahl der Standorte. Grundlage sind die Zähler je Status, die MapLibre seit 2.0.1 für jeden Cluster mitrechnet.
- Die Torten sind HTML-Marker über dem Cluster-Kreis. Sie werden aus den gerade gezeichneten Clustern abgeleitet (in jedem Frame), behalten über ihre `cluster_id` ihr Element und folgen der Karte bei jeder Bewegung; Zahlen und Farben werden nur bei Änderungen neu gezeichnet. Das Marker-Element selbst bekommt keine eigene CSS-Position (Ursache des Verschwindens in 2.0.0).
- Klick, Antippen oder Enter/Leertaste auf eine Torte zoomen hinein. Torten sind per Tab erreichbar und für Screenreader beschriftet (z. B. „Cluster mit 12 Messpunkten: 5 unter 207 V, 7 218 – 242 V. Antippen zum Hineinzoomen.“).
- Rückfallebene: Die Konstante `CLUSTER_PIES` in der Card (bzw. `clusterPies` an der Klasse) auf `false` schaltet zurück auf einfarbige Kreise mit Zahl.
- Die Zahl kommt jetzt aus der Torte statt aus einer Schrift der Basiskarte; der Zähler-Layer und seine eigene Quelle entfallen mit Torten.

## 2.0.2

Stabile Version; enthält alle Änderungen aus 2.0.2-beta.1 und 2.0.2-beta.2 (siehe unten) und zusätzlich:

- Fix: Die Legende lag halb auf dem (i) der Quellenangabe. Legende und Statuszeile halten jetzt Abstand zur Quellenangabe unten rechts, auch wenn sie aufgeklappt ist oder umbricht.

## 2.0.2-beta.2 (Vorabversion)

**Verhaltensänderung – kooperative Gesten (Standard: an):** Ein Finger scrollt jetzt die Dashboard-Seite, auch wenn er auf der Karte liegt. Die Karte verschiebt und zoomt man mit zwei Fingern; am Computer zoomt das Mausrad nur mit gedrückter Strg-Taste (Mac: ⌘). Ein kurzer Hinweis erklärt das, wenn man es mit einem Finger versucht. Antippen von Punkten und Clustern funktioniert wie bisher, der Inhalt eines Popups lässt sich mit einem Finger scrollen. Wer das alte Verhalten möchte, setzt `cooperative_gestures: false` oder nimmt im Karteneditor das Häkchen bei „Zwei Finger zum Verschieben“ heraus.

Card:
- Drehen und Kippen der Karte sind gesperrt (Zwei-Finger-Drehung, Rechtsklick-Ziehen, Tastatur). Ohne Kompass ließ sich eine gedrehte Karte nicht zurücksetzen.
- Schlägt der Abruf der Messwerte fehl, versucht die Card es nach 15, 30 und 60 Sekunden erneut (nur bei sichtbarem Tab), danach wieder im normalen Intervall. Nach einer Wiederverbindung zu Home Assistant wird sofort abgerufen.
- „Lade Messwerte …“ erscheint nur noch beim ersten Laden. Scheitert später eine Aktualisierung, bleibt der letzte Stand sichtbar („Aktualisierung fehlgeschlagen, zeige Stand 09:40“).
- Änderungen der Konfiguration (z. B. im Dashboard-Editor) bauen die Karte nicht mehr neu auf: Zoom und Mittelpunkt verschieben nur die Kamera, Legende/Status/Diagnose werden ein- oder ausgeblendet, eine andere Phase zeichnet neu, das Intervall startet den Timer neu, die kooperativen Gesten werden an der laufenden Karte umgeschaltet. Unveränderte Konfigurationen werden ignoriert.
- Quellenangabe kompakt (nur das (i), klappt auf) und auch im Ersatzstil ohne Kartenhintergrund sichtbar.

Karteneditor:
- Leere oder ungültige Eingaben werden nicht mehr zu 0: Zoom und Intervall fallen auf den Standard zurück, Koordinaten behalten ihren bisherigen Wert.
- Zahlen werden auf die erlaubten Bereiche geklemmt (Zoom 1–19, Intervall 60–3600 s, Breitengrad ±90, Längengrad ±180).
- Standardwerte werden nicht mehr in die YAML geschrieben; nur Abweichungen stehen in der Konfiguration, unbekannte Schlüssel bleiben erhalten.

## 2.0.2-beta.1 (Vorabversion)

Card:
- Fix: Das Popup eines Messpunkts lag teilweise außerhalb der Karte, vor allem nachdem der 24-Stunden-Verlauf nachgeladen war, und war ohne Verschieben der Karte nicht ganz zu sehen. Jetzt:
  - Breite höchstens Kartenbreite − 24 px (maximal 320 px), die Diagramme passen sich an.
  - Höhe höchstens Kartenhöhe; längerer Inhalt scrollt im Popup, das Schließen-Kreuz bleibt sichtbar.
  - Nach dem Öffnen und nach dem Nachladen des Verlaufs verschiebt die Card die Karte, bis das Popup mit 12 px Rand sichtbar ist, nur wenn nötig und nie so weit, dass der angetippte Punkt aus dem Bild läuft. Hat man die Karte nach dem Öffnen selbst bewegt, wird nicht mehr verschoben.
  - Feste Ankerseite (in der oberen Kartenhälfte unter dem Punkt, sonst darüber), damit das Popup beim Wachsen nicht springt.
  - Das Popup liegt über Legende, Statuszeile und Zoom-Schaltflächen statt darunter.
- Fix: War der Kartenhintergrund nicht erreichbar (`tiles.openfreemap.org` gesperrt, z. B. per Pi-hole, offline oder App ohne Internet), blieb die Karte leer mit „Lade Messwerte …“. Ursache: Der Datenabruf wartete auf das MapLibre-Ereignis `load`, das nur bei erfolgreich geladenem Stil und Kacheln kommt. Jetzt:
  - Die Messwerte werden direkt nach dem Kartenaufbau abgerufen und gezeichnet, sobald ein Stil da ist.
  - Lädt der Stil nicht (Fehler oder nach 10 Sekunden), zeigt die Karte Punkte und Cluster auf einem neutralen Hintergrund (hell bzw. dunkel, ohne Zahl im Cluster). Der nächste Wechsel zwischen hellem und dunklem Theme versucht wieder den echten Stil.
  - Die Statuszeile erklärt das Problem in einer zweiten Zeile („Kartenhintergrund nicht erreichbar (tiles.openfreemap.org)“), entprellt und ohne Konsolenmeldung je Kachel. Lädt wieder eine Kachel, verschwindet der Hinweis.
- Fix: Beim Wechsel zwischen hellem und dunklem Theme konnte MapLibre den neuen Stil per Diff übernehmen, ohne dass die Card fehlende Layer ergänzte (z. B. die Zahl im Cluster, wenn nur der neue Stil Schriften hat). Der Stil wird jetzt immer vollständig neu geladen.

## 2.0.1

Behebt das Verschwinden von Punkten beim Herauszoomen (Companion-App, Safari auf dem iPad, aber auch Desktop-Browser).

Card:
- Cluster berechnet jetzt MapLibre selbst (`cluster: true`, Radius 45 px, zusammengefasst bis Zoom 11, ab Zoom 12 Einzelpunkte). Cluster sind vorerst einfarbige Kreise mit Anzahl, gefärbt nach dem schlechtesten enthaltenen Status (bei gleicher Schwere Unterspannung). Die Tortendiagramme kommen in 2.1.0 zurück; die Zähler je Status liegen dafür schon in den Clustern.
- Die eigene Cluster-Berechnung mit HTML-Markern entfällt und mit ihr die drei unten beschriebenen Fehler.
- Die Anzahl im Cluster nutzt die Schrift „Noto Sans Regular“ der OpenFreeMap-Stile und hängt an einer eigenen Quelle: Ist die Schrift nicht ladbar, fehlt nur die Zahl, Cluster und Einzelpunkte bleiben sichtbar. Stile ohne Glyphen erhalten Cluster ohne Zahl.
- Rendern hängt nicht mehr an `isStyleLoaded()`: Daten werden immer gemerkt und gezeichnet, sobald die Karte einen Stil hat; Quelle und Layer werden bei `style.load` (Start und Theme-Wechsel) bei Bedarf neu angelegt. `setData` nur noch, wenn sich die Daten geändert haben.
- Theme-Wechsel übernimmt alle eigenen Quellen und Layer in ihrer Reihenfolge.
- Klick auf einen Cluster zoomt so weit hinein, dass er sich aufteilt. Punkte und Cluster reagieren mit einem Treffbereich von 10 px um den Tippunkt (Touch).
- Ungültige Koordinaten (leer, Text, außerhalb des Wertebereichs, 0/0) werden übersprungen, auch beim Kartenmittelpunkt der Konfiguration (Rückfall auf den Home-Assistant-Standort).
- Diagnosezeile (`debug: true`) zeigt zusätzlich die Summe der Punkte in sichtbaren Clustern.

Test- und Diagnosegrundlage:

- Neue Option `debug: true` (Standard aus): Diagnosezeile oben links mit Zoom, gesetzten Punkten, Clustern und sichtbaren Einzelpunkten, z. B. für Screenshots vom iPad.
- Browser-Tests mit Playwright in Chromium und WebKit (`npm run test:browser`, eigener CI-Job): Karte mit lokal gebündeltem MapLibre, Minimalstil ohne Netz und 700 erzeugten Punkten; die Card liegt wie in Home Assistant in einem Shadow-Root. Invariante: Nach jedem Zoomen und Schwenken wird jeder aktivierte Punkt im Blickfeld genau einmal dargestellt, als Einzelpunkt oder in einem sichtbar platzierten Cluster.
- Ursache des Verschwindens beim Herauszoomen reproduziert (Chromium und WebKit):
  1. Die Cluster-Marker erhielten über `.ortsnetz-cluster { position:relative }` keine absolute Positionierung mehr (die Regel der Card überschreibt `.maplibregl-marker { position:absolute }`). Die Marker lagen im normalen Fluss untereinander: nur der erste saß richtig, jeder weitere war um die Höhe der vorherigen nach unten verschoben und wurde meist vom Kartenrand abgeschnitten. Das betrifft jede Ansicht unter Zoom 12 dauerhaft.
  2. Marker wurden nur im Sichtbereich plus 15 % Rand angelegt; in kleinen Karten ist der Rand schmaler als ein Cluster, Randpunkte fehlten bis zur nächsten Bewegung.
  3. Trafen die Daten ein, während Kartenkacheln luden (`isStyleLoaded()` false), verwarf `_renderPoints` sie still; die Karte blieb bis zum nächsten Abruf leer.
  Mit dem MapLibre-Clustering bestehen die Browser-Tests in Chromium und WebKit. Einzige erlaubte Ausnahme der Invariante ist der Randeffekt jedes Schwerpunkt-Clusterings: ein Punkt knapp im Blickfeld, dessen Cluster-Kreis vollständig außerhalb liegt.

## 2.0.0

Erste stabile Version der zusammengeführten Integration; entspricht 2.0.0-beta.3 mit folgenden Ergänzungen:

- Doku: Cache-Dauer gilt auch für Zähler und Verläufe (README, Texte der Einstellungen); `refresh: true` ist für eigene Clients gedacht; `get_history` beantwortet nur Standorte aus der Punktliste.
- CI: Tests laufen zusätzlich gegen die Mindestversion Home Assistant 2026.6; Testabhängigkeiten sind fest versioniert und werden per Dependabot aktualisiert; Actions auf Commit-SHAs festgelegt, nur Leserechte für Validate und Tests; der Release-Workflow prüft, dass Tag, `manifest.json`, `VERSION` und Card-Kopfzeile übereinstimmen.

## 2.0.0-beta.3 (Vorabversion)

Behebt die Befunde aus zwei Code-Reviews.

Card:
- Sicherheit: Werte der externen API (Farben, Zähler, Schwellwerte) gelangen nur noch geprüft bzw. escaped in die Anzeige; ungültige Farben werden durch die Standardfarben ersetzt.
- MapLibre GL 5.7.1 wird mit der Integration ausgeliefert statt zur Laufzeit von unpkg.com geladen.
- Fix: Wurde die Card während des Ladens von MapLibre entfernt oder neu aufgebaut, blieben eine zweite Karte und ein dauerhaft laufender Abruf-Timer zurück.
- Fix: Beim Wechsel zwischen hellem und dunklem Theme verschwanden die Einzelpunkte bis zum nächsten Abruf.
- Fix: Der Karteneditor verlor Eingaben, weil er bei jedem Zustandswechsel in Home Assistant neu aufgebaut wurde.
- Einzelpunkte ab Zoom 12 (vorher erst ab 13); Cluster werden bei geänderten Farben neu gezeichnet.
- Ladefehler von MapLibre werden verständlich gemeldet und beim nächsten Versuch erneut geladen; überholte Antworten werden verworfen.
- Eigene Statusmeldungen für „keine Daten von der API“ und „Integration nicht eingerichtet“.
- `stale` als Text („false“) wird richtig ausgewertet; Markergröße und Popup lesen den PV-Forecast aus denselben Feldern.

Backend:
- Verläufe: Lock je Standort, sodass ein langsamer Standort andere Popups nicht mehr aufhält; Cache-Treffer ohne Wartezeit.
- `ortsnetz_map/get_history` beantwortet nur noch Standorte aus der aktuellen Punktliste (sonst Fehler `not_found`).
- Netzabrufe geben die Verbindung auch bei Timeout sauber frei.
- `entry.runtime_data` statt `hass.data`, `ConfigFlowResult`; `strings.json` ist jetzt die englische Quelle.
- Wird die Integration entfernt, lädt das Frontend die Card nicht mehr; Fehler beim Eintragen der Card führen nicht mehr zu doppelt registrierten Pfaden.

Tests:
- Neue Backend-Tests für Verläufe, unbekannte Standorte und die Card-Registrierung.
- Erste Tests für die Card (vitest/jsdom, `npm test`) und ein eigener CI-Job dafür.

## 2.0.0-beta.2 (Vorabversion)

- Fix: Beim Herauszoomen verschwanden Punkte in dichten Gebieten. Die Cluster werden jetzt von der Card selbst aus allen Messpunkten berechnet, statt aus den geladenen Kartenkacheln gelesen zu werden.

## 2.0.0-beta.1 (Vorabversion)

Zusammenführung von *Home-Assistant-Ortsnetz-Map* (Backend, zuletzt 1.1.0-beta.2) und *ortsnetz-map-card* (Card, zuletzt 1.0.3-beta.1) in einer Integration.

- Die Integration liefert die Dashboard-Card selbst aus und lädt sie automatisch im Frontend; eine Dashboard-Ressource ist nicht mehr nötig.
- Neue Darstellung nach ortsnetz-auslastung.de: Cluster mit Tortendiagrammen, Markerfarbe nach dem schlechtesten Wert aller Phasen, Markergröße nach PV-Ertrag, einklappbare Legende mit Filter.
- Legende mit den Messungen der letzten 24 Stunden je Status (`threshold_stats` in `ortsnetz_map/get_points`, Quelle `/v1/map/threshold-stats`; eigener, optionaler Cache).
- Popup mit PV-Forecast und zwei 24-Stunden-Verläufen (Spannung, Frequenz). Neuer WebSocket-Befehl `ortsnetz_map/get_history`, nur beim Öffnen eines Popups abgerufen, Cache je Standort.
- Schwellwerte und Farben kommen aus der API.
- Unverändert: Domain `ortsnetz_map`, Einrichtung, Optionen, bedarfsgesteuerter Abruf mit 5-Minuten-Cache, `ortsnetz_map/get_points` und dessen bisheriges Antwortformat.

Frühere Versionen der beiden Einzel-Repositories: siehe deren jeweilige Changelogs.
