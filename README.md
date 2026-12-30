<p align="center">
  <img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-ortsnetz-auslastung/main/brand/icon.png?v=2" alt="Ortsnetz Map" width="160">
</p>

# Ortsnetz Map

**English** | [Deutsch](https://github.com/BeGiBue/home-assistant-ortsnetz-auslastung#deutsch)

## English

Home Assistant integration with a dashboard card for the public measuring points of [ortsnetz-auslastung.de](https://www.ortsnetz-auslastung.de/) (local low-voltage grid in Germany). The integration loads the data on the server, caches it on demand and ships the matching card. The measuring data runs through Home Assistant; the browser never calls ortsnetz-auslastung.de. Only the map background comes straight from `tiles.openfreemap.org` to the browser, so OpenFreeMap sees the device's IP address and the map section shown.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-ortsnetz-auslastung/main/docs/assets/ortsnetz-normal-800-light.png" width="800" alt="Ortsnetz Map: Germany overview with measuring points, clusters and open legend, 800 px, light theme">

### Features

- Nearby sites are clustered up to zoom 11. From zoom 12 all single points appear. Each cluster is a pie chart of the status shares. Tap or press Enter to zoom in.
- Marker color by the worst value of all measured phases. Marker size by expected PV yield (kWh/kWp/day).
- Collapsible legend with the readings of the last 24 hours per status. If you select a single phase, it counts the current measuring points of that phase. Checkboxes hide single statuses.
- Popup with L1/L2/L3, grid frequency, PV forecast and two 24-hour charts (voltage and frequency). Outdated readings are shown transparent.
- Sites reporting emergency power get their own marker (crossed-out plug), never inside a cluster. The report comes from the site's client and does not prove a grid outage.
- Cooperative gestures (can be turned off), light/dark appearance (fixed or following the active theme), OpenFreeMap vector map without API key, visual editor.
- Optional height as a share of the screen below the top bar, set separately for landscape (laptop) and portrait (phone); 100 % fills the screen. YAML: `height: screen`, `height_landscape: 100`, `height_portrait: 70` (20–100).
- On-demand fetching without background polling and a shared 5-minute cache. The card loads automatically without a dashboard resource.

The integration and the card follow the language of Home Assistant: English, French, German, Italian, Portuguese, Spanish or Ukrainian. Regional variants of Portuguese and Spanish use the European texts. Any other language shows English.

### Requirements

- Home Assistant 2026.6.0 or newer.
- A current browser with WebGL 2 and JavaScript module workers. This also applies to kiosk devices and the Companion app WebView.
- Internet access from the Home Assistant server to `www.ortsnetz-auslastung.de`.
- Internet access from the browser to `tiles.openfreemap.org` for the map background. Without it, the points appear on a grey background.

### Installation

1. Open the integration in the Marketplace and install it:

   [![Open in the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-ortsnetz-auslastung&category=integration)

   Without the button: go to Settings → Marketplace and search for "Ortsnetz Map". Before Home Assistant 2026.11 the same button opens HACS.
2. Restart Home Assistant if the Marketplace asks for it under Repairs.
3. Add the integration:

   [![Add integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ortsnetz_map)
4. Edit the dashboard, select "Add card" and choose "Ortsnetz Map".

Independent community project. It is not part of ortsnetz-auslastung.de, OpenFreeMap / OpenStreetMap or Home Assistant. License: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-ortsnetz-auslastung/blob/main/LICENSE).

## Deutsch

[English](https://github.com/BeGiBue/home-assistant-ortsnetz-auslastung#english) | **Deutsch**

Home-Assistant-Integration mit Dashboard-Karte für die öffentlichen Messpunkte von [ortsnetz-auslastung.de](https://www.ortsnetz-auslastung.de/). Die Integration lädt die Daten serverseitig, speichert sie bedarfsgesteuert zwischen und liefert die passende Karte mit. Die Messdaten laufen über Home Assistant, der Browser fragt ortsnetz-auslastung.de nie direkt. Nur den Kartenhintergrund lädt er direkt von `tiles.openfreemap.org`. OpenFreeMap sieht dadurch die IP-Adresse des Geräts und den angezeigten Kartenausschnitt.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-ortsnetz-auslastung/main/docs/assets/ortsnetz-normal-800-light.png" width="800" alt="Ortsnetz Map: Deutschland-Übersicht mit Messpunkten, Clustern und geöffneter Legende, 800 px, helles Theme">

### Funktionen

- Bis Zoom 11 werden Standorte in der Nähe zu Clustern zusammengefasst. Ab Zoom 12 erscheinen alle Einzelpunkte. Jeder Cluster ist ein Tortendiagramm der Status-Anteile. Antippen oder Enter zoomt hinein.
- Die Markerfarbe richtet sich nach dem schlechtesten Wert aller gemessenen Phasen. Die Markergröße richtet sich nach dem erwarteten PV-Ertrag (kWh/kWp/Tag).
- Einklappbare Legende mit den Messungen der letzten 24 Stunden je Status. Ist eine einzelne Phase gewählt, zählt sie die aktuellen Messpunkte dieser Phase. Häkchen blenden einzelne Status aus.
- Popup mit L1/L2/L3, Netzfrequenz, PV-Forecast und zwei 24-Stunden-Verläufen (Spannung und Frequenz). Veraltete Messungen erscheinen transparent.
- Standorte mit gemeldetem Notstrom bekommen einen eigenen Marker (durchgestrichener Stecker), nie im Cluster. Die Meldung kommt vom Client des Standorts und belegt keine Netzstörung.
- Kooperative Gesten (abschaltbar), helle/dunkle Ansicht (fest oder nach dem aktiven Theme), OpenFreeMap-Vektorkarte ohne API-Key, grafischer Editor.
- Optional Höhe als Anteil des Bildschirms unter der Kopfleiste, getrennt einstellbar für Querformat (Laptop) und Hochformat (Handy). 100 % füllt den Bildschirm. YAML: `height: screen`, `height_landscape: 100`, `height_portrait: 70` (20–100).
- Bedarfsgesteuerter Abruf ohne Hintergrund-Polling mit gemeinsamem 5-Minuten-Cache. Die Karte wird automatisch geladen und braucht keine Dashboard-Ressource.

Integration und Karte richten sich nach der Sprache von Home Assistant: Deutsch, Englisch, Französisch, Italienisch, Portugiesisch, Spanisch oder Ukrainisch. Regionale Varianten von Portugiesisch und Spanisch zeigen die europäischen Texte. Bei jeder anderen Sprache erscheinen sie auf Englisch.

### Voraussetzungen

- Home Assistant 2026.6.0 oder neuer.
- Aktueller Browser mit WebGL 2 und JavaScript-Modul-Workern. Das gilt auch für Kiosk-Geräte und die WebView der Companion-App.
- Internetzugriff des Home-Assistant-Servers auf `www.ortsnetz-auslastung.de`.
- Internetzugriff des Browsers auf `tiles.openfreemap.org` für den Kartenhintergrund. Ohne ihn erscheinen die Punkte auf grauem Hintergrund.

### Installation

1. Integration im Marketplace öffnen und installieren:

   [![Im Marketplace öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-ortsnetz-auslastung&category=integration)

   Ohne Button: Einstellungen → Marketplace, nach „Ortsnetz Map“ suchen. Vor Home Assistant 2026.11 führt derselbe Button zu HACS.
2. Home Assistant neu starten, wenn der Marketplace unter Reparaturen dazu auffordert.
3. Integration hinzufügen:

   [![Integration hinzufügen](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ortsnetz_map)
4. Dashboard bearbeiten, „Karte hinzufügen“ und „Ortsnetz Map“ wählen.

Unabhängiges Community-Projekt. Es ist nicht Teil von ortsnetz-auslastung.de, OpenFreeMap / OpenStreetMap oder Home Assistant. Lizenz: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-ortsnetz-auslastung/blob/main/LICENSE).
