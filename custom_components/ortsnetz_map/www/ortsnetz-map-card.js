// Ortsnetz Map Card v3.5.0
// MapLibre GL wird von der Integration selbst ausgeliefert (kein externes CDN).
const MAPLIBRE_VERSION = "6.4.1";
const MAPLIBRE_BASE = "/ortsnetz_map/maplibre";
const MAPLIBRE_JS = `${MAPLIBRE_BASE}/maplibre-gl.js?v=${MAPLIBRE_VERSION}`;
const MAPLIBRE_CSS = `${MAPLIBRE_BASE}/maplibre-gl.css?v=${MAPLIBRE_VERSION}`;
const OPENFREEMAP_LIGHT_STYLE = "https://tiles.openfreemap.org/styles/liberty";
const OPENFREEMAP_DARK_STYLE = "https://tiles.openfreemap.org/styles/dark";
// Lädt der Stil nicht (Pi-hole, offline, App ohne Internet), zeigt die Karte die
// Punkte auf einem neutralen Hintergrund.
const STYLE_TIMEOUT_MS = 10000;
// Fehlt der Stil oder die Beschreibung seiner Kacheln, so oft prüfen, ob sie wieder erreichbar sind.
const STYLE_RETRY_MS = 60000;
// Sprache von Home Assistant; fehlt sie hier, erscheint Englisch.
const I18N = {
  "en": {
    "basemap": "Map background unreachable (tiles.openfreemap.org)",
    "g_low": "Undervoltage",
    "g_normal": "Normal",
    "g_high": "Overvoltage",
    "below": "below 207 V",
    "above": "above 253 V",
    "coop_win": "Ctrl + scroll wheel to zoom the map",
    "coop_mac": "⌘ + scroll wheel to zoom the map",
    "coop_mobile": "Use two fingers to move the map",
    "no_data": "No data from ortsnetz-auslastung.de – try again later",
    "not_loaded": "Ortsnetz Map integration not set up",
    "backend": "Backend unreachable – check the integration",
    "loading": "Loading readings …",
    "error": "Error",
    "maplibre": "MapLibre could not be loaded",
    "debug": "Zoom {zoom} · {set} points set · {clusters} clusters ({clusterPoints} points) · {singles} single visible",
    "point_title": "Ortsnetz measuring point",
    "not_measured": "not measured",
    "frequency": "Frequency",
    "pv_forecast": "PV forecast",
    "pv_unit": "kWh/kWp/day",
    "readings": "Readings",
    "stale": "⚠️ Reading may be outdated",
    "last_reading": "Last reading",
    "history_loading": "Loading history …",
    "history_na": "History not available",
    "no_history": "No history data",
    "voltage24": "Voltage (24 h)",
    "no_voltage": "No voltage values",
    "freq24": "Grid frequency (24 h)",
    "no_freq": "No frequency values",
    "sites": "{n} sites, measured every 5 minutes",
    "last24": "Readings of the last 24 hours:",
    "current": "Current measuring points:",
    "marker_size": "Marker size:",
    "pv_yield": "expected PV yield in kWh/kWp/day",
    "legend": "Legend",
    "points": "{n} measuring points",
    "refresh_failed": "Update failed, showing data from {t}",
    "cluster": "Cluster with {n} measuring points: {parts}. Tap to zoom in.",
    "unknown": "unknown",
    "e_display": "Display",
    "e_theme": "Appearance",
    "e_theme_auto": "Automatic (follow theme)",
    "e_theme_light": "Light",
    "e_theme_dark": "Dark",
    "e_zoom": "Zoom",
    "e_phase": "Phase for marker color",
    "e_all_phases": "All phases (worst value)",
    "e_refresh": "Update interval",
    "e_show_status": "Show status at bottom left",
    "e_show_legend": "Show legend at bottom right",
    "e_coop": "Two fingers to pan (the page scrolls over the map)",
    "e_coop_hint": "When checked, one finger scrolls the page instead of the map; pan and zoom the map with two fingers, on a computer zoom with Ctrl (Mac: ⌘) + scroll wheel.",
    "e_size_hint": "Width and height are set in Home Assistant's “Layout” tab. The map fills the assigned area completely.",
    "e_height": "Height",
    "e_height_grid": "From the layout grid",
    "e_height_screen": "Share of screen height",
    "e_height_landscape": "Landscape (laptop)",
    "e_height_portrait": "Portrait (phone)",
    "e_height_hint": "Share of the screen height below the top bar, separately for landscape and portrait; 100 % fills the screen. The layout tab then sets only the width.",
    "e_center": "Map center",
    "e_use_ha": "Use Home Assistant location",
    "e_lat": "Latitude",
    "e_lon": "Longitude",
    "e_ha_hint": "When enabled, the map follows the Home Assistant location set in Home Assistant under Settings → System.",
    "description": "Shows measuring points from ortsnetz-auslastung.de around the Home Assistant location.",
    "g_emergency": "Emergency power",
    "emergency_legend": "active (client report)",
    "emergency_active": "Emergency power active – reported by the client",
    "emergency_note": "Not proof of a grid outage: a test or manual disconnection can also trigger it.",
    "emergency_inactive": "Emergency power not active",
    "emergency_marker": "Measuring point with emergency power active. Press to open.",
    "emergency_history": "Grey: emergency power active"
  },
  "de": {
    "basemap": "Kartenhintergrund nicht erreichbar (tiles.openfreemap.org)",
    "g_low": "Unterspannung",
    "g_normal": "Normalzustand",
    "g_high": "Überspannung",
    "below": "unter 207 V",
    "above": "über 253 V",
    "coop_win": "Strg + Mausrad zum Zoomen der Karte",
    "coop_mac": "⌘ + Mausrad zum Zoomen der Karte",
    "coop_mobile": "Karte mit zwei Fingern bewegen",
    "no_data": "Keine Daten von ortsnetz-auslastung.de – später erneut versuchen",
    "not_loaded": "Integration Ortsnetz Map nicht eingerichtet",
    "backend": "Backend nicht erreichbar – Integration prüfen",
    "loading": "Lade Messwerte …",
    "error": "Fehler",
    "maplibre": "MapLibre konnte nicht geladen werden",
    "debug": "Zoom {zoom} · {set} Punkte gesetzt · {clusters} Cluster ({clusterPoints} Punkte) · {singles} Einzel sichtbar",
    "point_title": "Ortsnetz-Messpunkt",
    "not_measured": "nicht gemessen",
    "frequency": "Frequenz",
    "pv_forecast": "PV-Forecast",
    "pv_unit": "kWh/kWp/Tag",
    "readings": "Messungen",
    "stale": "⚠️ Messwert möglicherweise veraltet",
    "last_reading": "Letzte Messung",
    "history_loading": "Verlauf wird geladen …",
    "history_na": "Verlauf nicht verfügbar",
    "no_history": "Keine Verlaufsdaten",
    "voltage24": "Spannung (24 h)",
    "no_voltage": "Keine Spannungswerte",
    "freq24": "Netzfrequenz (24 h)",
    "no_freq": "Keine Frequenzwerte",
    "sites": "{n} Standorte, Messung alle 5 Minuten",
    "last24": "Messungen der letzten 24 Stunden:",
    "current": "Aktuelle Messpunkte:",
    "marker_size": "Markergröße:",
    "pv_yield": "erwarteter PV-Ertrag in kWh/kWp/Tag",
    "legend": "Legende",
    "points": "{n} Messpunkte",
    "refresh_failed": "Aktualisierung fehlgeschlagen, zeige Stand {t}",
    "cluster": "Cluster mit {n} Messpunkten: {parts}. Antippen zum Hineinzoomen.",
    "unknown": "unbekannt",
    "e_display": "Darstellung",
    "e_theme": "Ansicht",
    "e_theme_auto": "Automatisch (nach Theme)",
    "e_theme_light": "Hell",
    "e_theme_dark": "Dunkel",
    "e_zoom": "Zoom",
    "e_phase": "Phase für Markerfarbe",
    "e_all_phases": "Alle Phasen (schlechtester Wert)",
    "e_refresh": "Aktualisierung",
    "e_show_status": "Status unten links anzeigen",
    "e_show_legend": "Legende unten rechts anzeigen",
    "e_coop": "Zwei Finger zum Verschieben (Seite lässt sich über die Karte scrollen)",
    "e_coop_hint": "Angehakt bewegt ein Finger die Seite statt der Karte; die Karte verschiebt und zoomt man mit zwei Fingern, am Computer zoomt man mit Strg (Mac: ⌘) + Mausrad.",
    "e_size_hint": "Breite und Höhe werden über Home Assistants Tab „Layout“ eingestellt. Die Karte füllt den dort zugewiesenen Bereich vollständig aus.",
    "e_height": "Höhe",
    "e_height_grid": "Nach Layout-Raster",
    "e_height_screen": "Anteil der Bildschirmhöhe",
    "e_height_landscape": "Querformat (Laptop)",
    "e_height_portrait": "Hochformat (Handy)",
    "e_height_hint": "Anteil der Bildschirmhöhe unter der Kopfleiste, getrennt für Quer- und Hochformat. 100 % füllt den Bildschirm. Der Tab „Layout“ bestimmt dann nur die Breite.",
    "e_center": "Kartenmittelpunkt",
    "e_use_ha": "Home-Assistant-Standort verwenden",
    "e_lat": "Breitengrad",
    "e_lon": "Längengrad",
    "e_ha_hint": "Wenn aktiviert, folgt die Karte automatisch dem Standort, der in Home Assistant unter Einstellungen → System hinterlegt ist.",
    "description": "Zeigt Messpunkte von ortsnetz-auslastung.de rund um den Home-Assistant-Standort.",
    "g_emergency": "Notstrom",
    "emergency_legend": "aktiv (Clientmeldung)",
    "emergency_active": "Notstrom aktiv – vom Client gemeldet",
    "emergency_note": "Kein Nachweis einer Netzstörung: Auch ein Test oder eine manuelle Netztrennung löst die Meldung aus.",
    "emergency_inactive": "Notstrom nicht aktiv",
    "emergency_marker": "Messpunkt mit aktivem Notstrom. Zum Öffnen drücken.",
    "emergency_history": "Grau: Notstrom aktiv"
  },
  "fr": {
    "basemap": "Fond de carte inaccessible (tiles.openfreemap.org)",
    "g_low": "Sous-tension",
    "g_normal": "Normal",
    "g_high": "Surtension",
    "below": "moins de 207 V",
    "above": "plus de 253 V",
    "coop_win": "Ctrl + molette pour zoomer sur la carte",
    "coop_mac": "⌘ + molette pour zoomer sur la carte",
    "coop_mobile": "Déplacez la carte avec deux doigts",
    "no_data": "Aucune donnée de ortsnetz-auslastung.de – réessayez plus tard",
    "not_loaded": "Intégration Ortsnetz Map non configurée",
    "backend": "Serveur inaccessible – vérifiez l’intégration",
    "loading": "Chargement des mesures …",
    "error": "Erreur",
    "maplibre": "Impossible de charger MapLibre",
    "debug": "Zoom {zoom} · {set} points placés · {clusters} groupes ({clusterPoints} points) · {singles} points isolés visibles",
    "point_title": "Point de mesure du réseau local",
    "not_measured": "non mesuré",
    "frequency": "Fréquence",
    "pv_forecast": "Prévision PV",
    "pv_unit": "kWh/kWc/jour",
    "readings": "Mesures",
    "stale": "⚠️ Mesure peut-être obsolète",
    "last_reading": "Dernière mesure",
    "history_loading": "Chargement de l’historique …",
    "history_na": "Historique indisponible",
    "no_history": "Aucune donnée d’historique",
    "voltage24": "Tension (24 h)",
    "no_voltage": "Aucune valeur de tension",
    "freq24": "Fréquence du réseau (24 h)",
    "no_freq": "Aucune valeur de fréquence",
    "sites": "{n} sites, mesure toutes les 5 minutes",
    "last24": "Mesures des dernières 24 heures :",
    "current": "Points de mesure actuels :",
    "marker_size": "Taille du marqueur :",
    "pv_yield": "production PV attendue en kWh/kWc/jour",
    "legend": "Légende",
    "points": "{n} points de mesure",
    "refresh_failed": "Échec de la mise à jour, dernières données : {t}",
    "cluster": "Groupe de {n} points de mesure : {parts}. Touchez pour zoomer.",
    "unknown": "inconnu",
    "e_display": "Affichage",
    "e_theme": "Apparence",
    "e_theme_auto": "Automatique (selon le thème)",
    "e_theme_light": "Clair",
    "e_theme_dark": "Sombre",
    "e_zoom": "Zoom",
    "e_phase": "Phase pour la couleur des marqueurs",
    "e_all_phases": "Toutes les phases (pire valeur)",
    "e_refresh": "Intervalle de mise à jour",
    "e_show_status": "Afficher l’état en bas à gauche",
    "e_show_legend": "Afficher la légende en bas à droite",
    "e_coop": "Deux doigts pour déplacer la carte (la page défile par-dessus)",
    "e_coop_hint": "Si cette case est cochée, un doigt fait défiler la page et non la carte ; déplacez la carte et zoomez avec deux doigts, ou sur ordinateur zoomez avec Ctrl (Mac : ⌘) + molette.",
    "e_size_hint": "La largeur et la hauteur se règlent dans l’onglet « Mise en page » de Home Assistant. La carte remplit entièrement la zone attribuée.",
    "e_height": "Hauteur",
    "e_height_grid": "Selon la grille de mise en page",
    "e_height_screen": "Part de la hauteur de l’écran",
    "e_height_landscape": "Paysage (ordinateur portable)",
    "e_height_portrait": "Portrait (téléphone)",
    "e_height_hint": "Part de la hauteur de l’écran sous la barre supérieure, séparément pour paysage et portrait ; 100 % remplit l’écran. L’onglet « Mise en page » ne règle alors que la largeur.",
    "e_center": "Centre de la carte",
    "e_use_ha": "Utiliser l’emplacement de Home Assistant",
    "e_lat": "Latitude",
    "e_lon": "Longitude",
    "e_ha_hint": "Si cette option est activée, la carte suit l’emplacement défini dans Home Assistant sous Paramètres → Système.",
    "description": "Affiche les points de mesure de ortsnetz-auslastung.de autour de l’emplacement de Home Assistant.",
    "g_emergency": "Alimentation de secours",
    "emergency_legend": "active (signalée par le client)",
    "emergency_active": "Alimentation de secours active – signalée par le client",
    "emergency_note": "Ne prouve pas une panne du réseau : un test ou une déconnexion manuelle peut aussi déclencher ce signalement.",
    "emergency_inactive": "Alimentation de secours inactive",
    "emergency_marker": "Point de mesure avec alimentation de secours active. Appuyez pour ouvrir.",
    "emergency_history": "Gris : alimentation de secours active"
  },
  "es": {
    "basemap": "Fondo del mapa no disponible (tiles.openfreemap.org)",
    "g_low": "Subtensión",
    "g_normal": "Normal",
    "g_high": "Sobretensión",
    "below": "menos de 207 V",
    "above": "más de 253 V",
    "coop_win": "Ctrl + rueda del ratón para ampliar el mapa",
    "coop_mac": "⌘ + rueda del ratón para ampliar el mapa",
    "coop_mobile": "Mueve el mapa con dos dedos",
    "no_data": "Sin datos de ortsnetz-auslastung.de – inténtalo más tarde",
    "not_loaded": "La integración Ortsnetz Map no está configurada",
    "backend": "Servidor no disponible – revisa la integración",
    "loading": "Cargando mediciones …",
    "error": "Error",
    "maplibre": "No se pudo cargar MapLibre",
    "debug": "Zoom {zoom} · {set} puntos colocados · {clusters} grupos ({clusterPoints} puntos) · {singles} puntos sueltos visibles",
    "point_title": "Punto de medición de la red local",
    "not_measured": "sin medir",
    "frequency": "Frecuencia",
    "pv_forecast": "Previsión FV",
    "pv_unit": "kWh/kWp/día",
    "readings": "Mediciones",
    "stale": "⚠️ La medición puede estar desactualizada",
    "last_reading": "Última medición",
    "history_loading": "Cargando historial …",
    "history_na": "Historial no disponible",
    "no_history": "Sin datos de historial",
    "voltage24": "Tensión (24 h)",
    "no_voltage": "Sin valores de tensión",
    "freq24": "Frecuencia de la red (24 h)",
    "no_freq": "Sin valores de frecuencia",
    "sites": "{n} ubicaciones, medición cada 5 minutos",
    "last24": "Mediciones de las últimas 24 horas:",
    "current": "Puntos de medición actuales:",
    "marker_size": "Tamaño del marcador:",
    "pv_yield": "producción FV prevista en kWh/kWp/día",
    "legend": "Leyenda",
    "points": "{n} puntos de medición",
    "refresh_failed": "Error al actualizar, últimos datos: {t}",
    "cluster": "Grupo de {n} puntos de medición: {parts}. Toca para ampliar.",
    "unknown": "desconocido",
    "e_display": "Visualización",
    "e_theme": "Apariencia",
    "e_theme_auto": "Automática (según el tema)",
    "e_theme_light": "Clara",
    "e_theme_dark": "Oscura",
    "e_zoom": "Zoom",
    "e_phase": "Fase para el color de los marcadores",
    "e_all_phases": "Todas las fases (peor valor)",
    "e_refresh": "Intervalo de actualización",
    "e_show_status": "Mostrar el estado abajo a la izquierda",
    "e_show_legend": "Mostrar la leyenda abajo a la derecha",
    "e_coop": "Dos dedos para mover el mapa (la página se desplaza sobre él)",
    "e_coop_hint": "Si está marcada, un dedo desplaza la página y no el mapa; mueve y amplía el mapa con dos dedos, o amplía en el ordenador con Ctrl (Mac: ⌘) + rueda del ratón.",
    "e_size_hint": "El ancho y la altura se ajustan en la pestaña «Diseño» de Home Assistant. El mapa ocupa toda la zona asignada.",
    "e_height": "Altura",
    "e_height_grid": "Según la cuadrícula de diseño",
    "e_height_screen": "Parte de la altura de la pantalla",
    "e_height_landscape": "Horizontal (portátil)",
    "e_height_portrait": "Vertical (móvil)",
    "e_height_hint": "Parte de la altura de la pantalla bajo la barra superior, por separado para horizontal y vertical; el 100 % llena la pantalla. La pestaña «Diseño» solo ajusta entonces el ancho.",
    "e_center": "Centro del mapa",
    "e_use_ha": "Usar la ubicación de Home Assistant",
    "e_lat": "Latitud",
    "e_lon": "Longitud",
    "e_ha_hint": "Si está activada, el mapa sigue la ubicación definida en Home Assistant en Configuración → Sistema.",
    "description": "Muestra los puntos de medición de ortsnetz-auslastung.de alrededor de la ubicación de Home Assistant.",
    "g_emergency": "Alimentación de emergencia",
    "emergency_legend": "activa (según el cliente)",
    "emergency_active": "Alimentación de emergencia activa – comunicada por el cliente",
    "emergency_note": "No demuestra un corte de la red: una prueba o una desconexión manual también puede activar el aviso.",
    "emergency_inactive": "Alimentación de emergencia inactiva",
    "emergency_marker": "Punto de medición con alimentación de emergencia activa. Pulsa para abrir.",
    "emergency_history": "Gris: alimentación de emergencia activa"
  },
  "pt": {
    "basemap": "Fundo do mapa indisponível (tiles.openfreemap.org)",
    "g_low": "Subtensão",
    "g_normal": "Normal",
    "g_high": "Sobretensão",
    "below": "abaixo de 207 V",
    "above": "acima de 253 V",
    "coop_win": "Ctrl + roda do rato para ampliar o mapa",
    "coop_mac": "⌘ + roda do rato para ampliar o mapa",
    "coop_mobile": "Mova o mapa com dois dedos",
    "no_data": "Sem dados de ortsnetz-auslastung.de – tente mais tarde",
    "not_loaded": "A integração Ortsnetz Map não está configurada",
    "backend": "Servidor indisponível – verifique a integração",
    "loading": "A carregar medições …",
    "error": "Erro",
    "maplibre": "Não foi possível carregar o MapLibre",
    "debug": "Zoom {zoom} · {set} pontos colocados · {clusters} grupos ({clusterPoints} pontos) · {singles} pontos isolados visíveis",
    "point_title": "Ponto de medição da rede local",
    "not_measured": "não medido",
    "frequency": "Frequência",
    "pv_forecast": "Previsão FV",
    "pv_unit": "kWh/kWp/dia",
    "readings": "Medições",
    "stale": "⚠️ A medição pode estar desatualizada",
    "last_reading": "Última medição",
    "history_loading": "A carregar o histórico …",
    "history_na": "Histórico indisponível",
    "no_history": "Sem dados de histórico",
    "voltage24": "Tensão (24 h)",
    "no_voltage": "Sem valores de tensão",
    "freq24": "Frequência da rede (24 h)",
    "no_freq": "Sem valores de frequência",
    "sites": "{n} locais, medição a cada 5 minutos",
    "last24": "Medições das últimas 24 horas:",
    "current": "Pontos de medição atuais:",
    "marker_size": "Tamanho do marcador:",
    "pv_yield": "produção FV prevista em kWh/kWp/dia",
    "legend": "Legenda",
    "points": "{n} pontos de medição",
    "refresh_failed": "Falha na atualização, últimos dados: {t}",
    "cluster": "Grupo de {n} pontos de medição: {parts}. Toque para ampliar.",
    "unknown": "desconhecido",
    "e_display": "Visualização",
    "e_theme": "Aspeto",
    "e_theme_auto": "Automático (segue o tema)",
    "e_theme_light": "Claro",
    "e_theme_dark": "Escuro",
    "e_zoom": "Zoom",
    "e_phase": "Fase para a cor dos marcadores",
    "e_all_phases": "Todas as fases (pior valor)",
    "e_refresh": "Intervalo de atualização",
    "e_show_status": "Mostrar o estado em baixo à esquerda",
    "e_show_legend": "Mostrar a legenda em baixo à direita",
    "e_coop": "Dois dedos para mover o mapa (a página desliza sobre ele)",
    "e_coop_hint": "Se estiver marcada, um dedo desliza a página e não o mapa; mova e amplie o mapa com dois dedos ou, no computador, amplie com Ctrl (Mac: ⌘) + roda do rato.",
    "e_size_hint": "A largura e a altura definem-se no separador «Layout» do Home Assistant. O mapa preenche toda a área atribuída.",
    "e_height": "Altura",
    "e_height_grid": "Segundo a grelha de layout",
    "e_height_screen": "Parte da altura do ecrã",
    "e_height_landscape": "Horizontal (portátil)",
    "e_height_portrait": "Vertical (telemóvel)",
    "e_height_hint": "Parte da altura do ecrã abaixo da barra superior, em separado para horizontal e vertical; 100 % preenche o ecrã. O separador «Layout» define então apenas a largura.",
    "e_center": "Centro do mapa",
    "e_use_ha": "Usar a localização do Home Assistant",
    "e_lat": "Latitude",
    "e_lon": "Longitude",
    "e_ha_hint": "Se estiver ativada, o mapa segue a localização definida no Home Assistant em Configuração → Sistema.",
    "description": "Mostra os pontos de medição de ortsnetz-auslastung.de em torno da localização do Home Assistant.",
    "g_emergency": "Alimentação de emergência",
    "emergency_legend": "ativa (comunicada pelo cliente)",
    "emergency_active": "Alimentação de emergência ativa – comunicada pelo cliente",
    "emergency_note": "Não prova uma falha da rede: um teste ou uma desconexão manual também pode gerar o aviso.",
    "emergency_inactive": "Alimentação de emergência inativa",
    "emergency_marker": "Ponto de medição com alimentação de emergência ativa. Prima para abrir.",
    "emergency_history": "Cinzento: alimentação de emergência ativa"
  },
  "it": {
    "basemap": "Sfondo della mappa non raggiungibile (tiles.openfreemap.org)",
    "g_low": "Sottotensione",
    "g_normal": "Normale",
    "g_high": "Sovratensione",
    "below": "sotto 207 V",
    "above": "sopra 253 V",
    "coop_win": "Ctrl + rotellina del mouse per ingrandire la mappa",
    "coop_mac": "⌘ + rotellina del mouse per ingrandire la mappa",
    "coop_mobile": "Sposta la mappa con due dita",
    "no_data": "Nessun dato da ortsnetz-auslastung.de – riprova più tardi",
    "not_loaded": "Integrazione Ortsnetz Map non configurata",
    "backend": "Server non raggiungibile – controlla l’integrazione",
    "loading": "Caricamento delle misure …",
    "error": "Errore",
    "maplibre": "Impossibile caricare MapLibre",
    "debug": "Zoom {zoom} · {set} punti inseriti · {clusters} gruppi ({clusterPoints} punti) · {singles} punti singoli visibili",
    "point_title": "Punto di misura della rete locale",
    "not_measured": "non misurata",
    "frequency": "Frequenza",
    "pv_forecast": "Previsione FV",
    "pv_unit": "kWh/kWp/giorno",
    "readings": "Misure",
    "stale": "⚠️ La misura potrebbe non essere aggiornata",
    "last_reading": "Ultima misura",
    "history_loading": "Caricamento dello storico …",
    "history_na": "Storico non disponibile",
    "no_history": "Nessun dato storico",
    "voltage24": "Tensione (24 h)",
    "no_voltage": "Nessun valore di tensione",
    "freq24": "Frequenza di rete (24 h)",
    "no_freq": "Nessun valore di frequenza",
    "sites": "{n} siti, misura ogni 5 minuti",
    "last24": "Misure delle ultime 24 ore:",
    "current": "Punti di misura attuali:",
    "marker_size": "Dimensione dell’indicatore:",
    "pv_yield": "produzione FV prevista in kWh/kWp/giorno",
    "legend": "Legenda",
    "points": "{n} punti di misura",
    "refresh_failed": "Aggiornamento non riuscito, ultimi dati: {t}",
    "cluster": "Gruppo di {n} punti di misura: {parts}. Tocca per ingrandire.",
    "unknown": "sconosciuto",
    "e_display": "Visualizzazione",
    "e_theme": "Aspetto",
    "e_theme_auto": "Automatico (segue il tema)",
    "e_theme_light": "Chiaro",
    "e_theme_dark": "Scuro",
    "e_zoom": "Zoom",
    "e_phase": "Fase per il colore degli indicatori",
    "e_all_phases": "Tutte le fasi (valore peggiore)",
    "e_refresh": "Intervallo di aggiornamento",
    "e_show_status": "Mostra lo stato in basso a sinistra",
    "e_show_legend": "Mostra la legenda in basso a destra",
    "e_coop": "Due dita per spostare la mappa (la pagina scorre sopra di essa)",
    "e_coop_hint": "Se selezionata, un dito fa scorrere la pagina e non la mappa; sposta e ingrandisci la mappa con due dita, oppure al computer ingrandisci con Ctrl (Mac: ⌘) + rotellina del mouse.",
    "e_size_hint": "Larghezza e altezza si impostano nella scheda «Layout» di Home Assistant. La mappa riempie tutta l’area assegnata.",
    "e_height": "Altezza",
    "e_height_grid": "Dalla griglia del layout",
    "e_height_screen": "Quota dell’altezza dello schermo",
    "e_height_landscape": "Orizzontale (portatile)",
    "e_height_portrait": "Verticale (telefono)",
    "e_height_hint": "Quota dell’altezza dello schermo sotto la barra superiore, separata per orizzontale e verticale; il 100 % riempie lo schermo. La scheda «Layout» imposta allora solo la larghezza.",
    "e_center": "Centro della mappa",
    "e_use_ha": "Usa la posizione di Home Assistant",
    "e_lat": "Latitudine",
    "e_lon": "Longitudine",
    "e_ha_hint": "Se attiva, la mappa segue la posizione impostata in Home Assistant in Impostazioni → Sistema.",
    "description": "Mostra i punti di misura di ortsnetz-auslastung.de intorno alla posizione di Home Assistant.",
    "g_emergency": "Alimentazione di emergenza",
    "emergency_legend": "attiva (segnalata dal client)",
    "emergency_active": "Alimentazione di emergenza attiva – segnalata dal client",
    "emergency_note": "Non dimostra un guasto della rete: anche un test o un distacco manuale può generare la segnalazione.",
    "emergency_inactive": "Alimentazione di emergenza non attiva",
    "emergency_marker": "Punto di misura con alimentazione di emergenza attiva. Premi per aprire.",
    "emergency_history": "Grigio: alimentazione di emergenza attiva"
  },
  "uk": {
    "basemap": "Тло карти недоступне (tiles.openfreemap.org)",
    "g_low": "Занижена напруга",
    "g_normal": "Норма",
    "g_high": "Завищена напруга",
    "below": "нижче 207 V",
    "above": "вище 253 V",
    "coop_win": "Ctrl + коліщатко миші, щоб масштабувати карту",
    "coop_mac": "⌘ + коліщатко миші, щоб масштабувати карту",
    "coop_mobile": "Рухайте карту двома пальцями",
    "no_data": "Немає даних від ortsnetz-auslastung.de – спробуйте пізніше",
    "not_loaded": "Інтеграцію Ortsnetz Map не налаштовано",
    "backend": "Сервер недоступний – перевірте інтеграцію",
    "loading": "Завантаження вимірювань …",
    "error": "Помилка",
    "maplibre": "Не вдалося завантажити MapLibre",
    "debug": "Масштаб {zoom} · точок на карті: {set} · груп: {clusters} (точок: {clusterPoints}) · видимих окремих точок: {singles}",
    "point_title": "Точка вимірювання місцевої мережі",
    "not_measured": "не вимірюється",
    "frequency": "Частота",
    "pv_forecast": "Прогноз СЕС",
    "pv_unit": "kWh/kWp/день",
    "readings": "Вимірювань",
    "stale": "⚠️ Вимірювання може бути застарілим",
    "last_reading": "Останнє вимірювання",
    "history_loading": "Завантаження історії …",
    "history_na": "Історія недоступна",
    "no_history": "Немає даних історії",
    "voltage24": "Напруга (24 год)",
    "no_voltage": "Немає значень напруги",
    "freq24": "Частота мережі (24 год)",
    "no_freq": "Немає значень частоти",
    "sites": "Місць: {n}, вимірювання кожні 5 хвилин",
    "last24": "Вимірювання за останні 24 години:",
    "current": "Поточні точки вимірювання:",
    "marker_size": "Розмір позначки:",
    "pv_yield": "очікуване виробництво СЕС у kWh/kWp/день",
    "legend": "Легенда",
    "points": "Точок вимірювання: {n}",
    "refresh_failed": "Не вдалося оновити, останні дані: {t}",
    "cluster": "Група, точок вимірювання: {n} ({parts}). Торкніться, щоб наблизити.",
    "unknown": "невідомо",
    "e_display": "Відображення",
    "e_theme": "Вигляд",
    "e_theme_auto": "Автоматично (за темою)",
    "e_theme_light": "Світлий",
    "e_theme_dark": "Темний",
    "e_zoom": "Масштаб",
    "e_phase": "Фаза для кольору позначок",
    "e_all_phases": "Усі фази (найгірше значення)",
    "e_refresh": "Інтервал оновлення",
    "e_show_status": "Показувати стан унизу ліворуч",
    "e_show_legend": "Показувати легенду внизу праворуч",
    "e_coop": "Два пальці, щоб рухати карту (сторінка прокручується поверх неї)",
    "e_coop_hint": "Якщо позначено, один палець прокручує сторінку, а не карту; рухайте й масштабуйте карту двома пальцями, а на комп’ютері масштабуйте за допомогою Ctrl (Mac: ⌘) + коліщатко миші.",
    "e_size_hint": "Ширину й висоту можна задати на вкладці «Макет» у Home Assistant. Карта повністю заповнює виділену область.",
    "e_height": "Висота",
    "e_height_grid": "За сіткою макета",
    "e_height_screen": "Частка висоти екрана",
    "e_height_landscape": "Горизонтально (ноутбук)",
    "e_height_portrait": "Вертикально (телефон)",
    "e_height_hint": "Частка висоти екрана під верхньою панеллю, окремо для горизонтальної та вертикальної орієнтації; 100 % заповнює екран. Тоді вкладка «Макет» задає лише ширину.",
    "e_center": "Центр карти",
    "e_use_ha": "Використовувати розташування Home Assistant",
    "e_lat": "Широта",
    "e_lon": "Довгота",
    "e_ha_hint": "Якщо ввімкнено, карта використовує розташування, задане в Home Assistant у розділі Налаштування → Система.",
    "description": "Показує точки вимірювання ortsnetz-auslastung.de навколо розташування Home Assistant.",
    "g_emergency": "Аварійне живлення",
    "emergency_legend": "активне (за даними клієнта)",
    "emergency_active": "Аварійне живлення активне – за повідомленням клієнта",
    "emergency_note": "Це не доводить збій мережі: повідомлення може спричинити також тест або ручне від’єднання.",
    "emergency_inactive": "Аварійне живлення неактивне",
    "emergency_marker": "Точка вимірювання з активним аварійним живленням. Натисніть, щоб відкрити.",
    "emergency_history": "Сірий: аварійне живлення активне"
  }
};
function cardLang(hass) {
  const code = hass?.locale?.language || hass?.language || globalThis.document?.querySelector?.("home-assistant")?.hass?.locale?.language || globalThis.navigator?.language || "en";
  const lang = String(code).toLowerCase().split(/[-_]/)[0];
  return Object.hasOwn(I18N, lang) ? lang : "en";
}
function texts(hass) {
  return I18N[cardLang(hass)];
}
function fill(text, values) {
  return text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}
function timeLocale(hass) {
  return hass?.locale?.language || hass?.language || cardLang(hass);
}

function fallbackStyle(dark) {
  return {
    version: 8,
    sources: {},
    layers: [{ id: "background", type: "background", paint: { "background-color": dark ? "#1f2937" : "#e5e7eb" } }],
  };
}

const SOURCE_ID = "ortsnetz-points";
const CLUSTER_LAYER_ID = "ortsnetz-clusters";
const LAYER_ID = "ortsnetz-points"; // Einzelpunkte
// Eigene Layer von unten nach oben.
const OWN_LAYER_IDS = [CLUSTER_LAYER_ID, LAYER_ID];
// MapLibre fasst bis Zoom 11 zusammen, ab Zoom 12 erscheinen nur Einzelpunkte.
const CLUSTER_MAX_ZOOM = 11;
const CLUSTER_RADIUS = 45;
// Treffbereich um den Tipp- bzw. Klickpunkt in Pixeln (Touch).
const HIT_TOLERANCE = 10;
// Abstand des Popups zum Kartenrand in Pixeln.
const POPUP_MARGIN = 12;
const STALE_AFTER_MS = 20 * 60 * 1000;

const HISTORY_GAP_MS = 12 * 60 * 1000; // größere Lücken unterbrechen die Linie
const PHASE_COLORS = ["#2563eb", "#db2777", "#0d9488"];
const BAND_COLORS = { warn: "rgba(245,158,11,0.28)", crit: "rgba(185,28,28,0.32)", emergency: "rgba(100,116,139,0.35)" };

// Notstrom: Der Client meldet emergency_power_active = true. Die Spannungen sind dann
// -1 (der Server verwirft sie), der Punkt hat also keinen Spannungsstatus. Er erscheint
// als eigener Marker mit durchgestrichenem Stecker, immer einzeln (nie im Cluster).
const EMERGENCY_KEY = "emergency";
const EMERGENCY_COLOR = "#172033";
const EMERGENCY_STATS_FIELD = "emergency_power_measurements";
// Eigenes Symbol: Stecker, rot durchgestrichen, auf dunklem Grund.
const EMERGENCY_ICON = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" focusable="false">'
  + `<rect width="24" height="24" rx="5" fill="${EMERGENCY_COLOR}"/>`
  + '<path d="M9 4.5v4.5M15 4.5v4.5M7 9h10v3a5 5 0 0 1-10 0zM12 17v3" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
  + `<path d="M4.5 19.5 19.5 4.5" stroke="${EMERGENCY_COLOR}" stroke-width="4"/>`
  + '<path d="M4.5 19.5 19.5 4.5" stroke="#fb7185" stroke-width="2" stroke-linecap="round"/></svg>';

// true, false oder null (unbekannt). Nur echte Booleans und deren Text zählen.
function emergencyState(value) {
  if (value === true || value === "true") return true;
  if (value === false || value === "false") return false;
  return null;
}

const DEFAULT_SCALE = { criticalLow: 207, warningLow: 218, warningHigh: 242, criticalHigh: 253 };

// Reihenfolge = Rangfolge bei Gleichstand (Unterspannung vor Überspannung).
// rank: Farbe eines Clusters = höchster Rang seiner Punkte (schlechtester Wert,
// bei gleicher Schwere Unterspannung).
const STATUSES = [
  { key: "crit_low", group: "low", label: "below", color: "#1d4ed8", severity: 2, low: true, rank: 4 },
  { key: "warn_low", group: "low", label: "207 – 218 V", color: "#38bdf8", severity: 1, low: true, rank: 2 },
  { key: "normal", group: "normal", label: "218 – 242 V", color: "#16a34a", severity: 0, low: false, rank: 0 },
  { key: "warn_high", group: "high", label: "242 – 253 V", color: "#f59e0b", severity: 1, low: false, rank: 1 },
  { key: "crit_high", group: "high", label: "above", color: "#b91c1c", severity: 2, low: false, rank: 3 },
];
const STATUS_BY_KEY = Object.fromEntries(STATUSES.map((s) => [s.key, s]));
const LEGEND_GROUPS = ["normal", "low", "high"];
// Anzeigetext eines Status (Spannungsbereich); "below"/"above" sind Übersetzungsschlüssel.
const statusLabel = (status, T) => T[status.label] ?? status.label;

// Je Cluster: Anzahl Punkte je Status (für die Tortendiagramme) und der höchste Rang.
const CLUSTER_PROPERTIES = {
  ...Object.fromEntries(
    STATUSES.map((s) => [s.key, ["+", ["case", ["==", ["get", "status"], s.key], 1, 0]]]),
  ),
  worst: ["max", ["get", "rank"]],
};

// Zuordnung der Zähler aus /v1/map/threshold-stats (Messungen der letzten 24 Stunden).
const STATS_FIELDS = {
  crit_low: "under_voltage_critical_measurements",
  warn_low: "under_voltage_warning_measurements",
  normal: "normal_measurements",
  warn_high: "over_voltage_warning_measurements",
  crit_high: "over_voltage_critical_measurements",
};

const DEFAULT_CONFIG = {
  zoom: 10,
  phase: "auto",
  refresh_interval: 300,
  show_status: true,
  show_legend: true,
  // Ein Finger scrollt die Seite, zwei Finger bewegen die Karte (Strg + Mausrad zoomt).
  cooperative_gestures: true,
  // auto: nach dem aktiven Home-Assistant-Theme; light/dark: fest.
  theme: "auto",
  // grid: Höhe aus dem Layout-Raster; screen: Anteil der Bildschirmhöhe in Prozent,
  // getrennt für Quer- und Hochformat.
  height: "grid",
  height_landscape: 100,
  height_portrait: 100,
  debug: false,
};
const THEMES = ["auto", "light", "dark"];
const HEIGHTS = ["grid", "screen"];

// Eingaben der Konfiguration: Zahlenbereiche [min, max].
const CONFIG_RANGES = {
  zoom: [1, 19], refresh_interval: [60, 3600], latitude: [-90, 90], longitude: [-180, 180],
  height_landscape: [20, 100], height_portrait: [20, 100],
};
// Ganzzahlige Eingaben.
const INTEGER_KEYS = ["refresh_interval", "height_landscape", "height_portrait"];

// Vollständige, bereinigte Konfiguration der Card (Standardwerte ergänzt).
function normalizeConfig(config) {
  const merged = { ...DEFAULT_CONFIG, ...config };
  merged.zoom = clamp(merged.zoom, ...CONFIG_RANGES.zoom, DEFAULT_CONFIG.zoom);
  merged.refresh_interval = clamp(merged.refresh_interval, ...CONFIG_RANGES.refresh_interval, DEFAULT_CONFIG.refresh_interval);
  merged.phase = ["auto", "L1", "L2", "L3"].includes(String(merged.phase)) ? String(merged.phase) : "auto";
  merged.theme = THEMES.includes(String(merged.theme)) ? String(merged.theme) : "auto";
  merged.height = HEIGHTS.includes(String(merged.height)) ? String(merged.height) : "grid";
  for (const key of ["height_landscape", "height_portrait"]) {
    merged[key] = Math.round(clamp(merged[key], ...CONFIG_RANGES[key], DEFAULT_CONFIG[key]));
  }
  merged.show_status = merged.show_status !== false;
  merged.show_legend = merged.show_legend !== false;
  merged.debug = merged.debug === true;
  merged.cooperative_gestures = merged.cooperative_gestures !== false;
  for (const key of ["latitude", "longitude"]) {
    const value = toNumber(merged[key]);
    if (value === null) delete merged[key];
    else merged[key] = value;
  }
  return merged;
}

const CONFIG_KEYS = [...Object.keys(DEFAULT_CONFIG), "latitude", "longitude"];

// Hinweistexte der kooperativen Gesten (Schlüssel aus MapLibre).
function cooperativeLocale(T) {
  return {
    "CooperativeGesturesHandler.WindowsHelpText": T.coop_win,
    "CooperativeGesturesHandler.MacHelpText": T.coop_mac,
    "CooperativeGesturesHandler.MobileHelpText": T.coop_mobile,
  };
}

// Nach einem fehlgeschlagenen Abruf erneut versuchen (Sekunden), danach nur im Intervall.
const RETRY_DELAYS = [15, 30, 60];

let mapLibrePromise;

function loadMapLibre() {
  if (window.ortsnetzMapLibre) return Promise.resolve(window.ortsnetzMapLibre);
  if (mapLibrePromise) return mapLibrePromise;

  mapLibrePromise = new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${MAPLIBRE_CSS}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = MAPLIBRE_CSS;
      document.head.appendChild(link);
    }

    const fail = (script) => {
      // Fehlgeschlagenes Laden nicht zwischenspeichern, damit ein späterer Versuch neu lädt.
      mapLibrePromise = undefined;
      script?.remove();
      reject(Object.assign(new Error("MapLibre could not be loaded"), { code: "maplibre" }));
    };
    // Geladen, aber ohne Bibliothek (z. B. Fehler beim Ausführen in einem alten WebView):
    // Script ebenfalls entfernen. Sonst wartete der nächste Versuch auf ein load-Ereignis,
    // das schon vorbei ist, und die Karte bliebe bei "Lade Messwerte …" stehen.
    const done = (script) => {
      if (!window.ortsnetzMapLibre) return fail(script);
      // Danach genügt die Prüfung auf window.ortsnetzMapLibre.
      mapLibrePromise = undefined;
      resolve(window.ortsnetzMapLibre);
    };

    const existing = document.querySelector(`script[src="${MAPLIBRE_JS}"]`);
    if (existing) {
      if (window.ortsnetzMapLibre) {
        resolve(window.ortsnetzMapLibre);
      } else {
        existing.addEventListener("load", () => done(existing), { once: true });
        existing.addEventListener("error", () => fail(existing), { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.type = "module";
    script.src = MAPLIBRE_JS;
    script.onload = () => done(script);
    script.onerror = () => fail(script);
    document.head.appendChild(script);
  });

  return mapLibrePromise;
}

// Text für innerHTML/setHTML: API-Werte dürfen kein HTML einschleusen.
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Nur einfache Farbwerte der API übernehmen (Hex, rgb/rgba, hsl/hsla), sonst null.
const COLOR_PATTERN = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\(\s*[0-9.,%\s/]+\))$/i;
function safeColor(value) {
  return typeof value === "string" && COLOR_PATTERN.test(value.trim()) ? value.trim() : null;
}

function clamp(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

// Leere Werte und -1 (nicht gemessen) ergeben null.
function toNumber(value) {
  if (value === "" || value == null) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function toVoltage(value) {
  const number = toNumber(value);
  return number !== null && number > 0 ? number : null;
}

// Erwarteter spezifischer PV-Ertrag in kWh/kWp/Tag (null ohne Forecast).
function forecastValue(point) {
  for (const key of ["forecast_kwh_per_kwp_day", "forecast_yield"]) {
    const number = toNumber(point[key]);
    if (number !== null && number >= 0) return number;
  }
  return null;
}

// Für die Markergröße auf 0–10 begrenzt.
function forecastYield(point) {
  const value = forecastValue(point);
  return value === null ? null : Math.min(10, value);
}

function isStaleFlag(value) {
  return value === true || value === "true";
}

// [lng, lat] oder null: endliche Zahlen im gültigen Bereich, nicht beide 0.
function toCoordinate(point) {
  const lat = toNumber(point?.latitude);
  const lng = toNumber(point?.longitude);
  if (lat === null || lng === null) return null;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180 || (lat === 0 && lng === 0)) return null;
  return [lng, lat];
}

// Verschiebung [dx, dy] für map.panBy, damit das Popup mit margin Pixeln Rand in der
// Karte liegt (panBy bewegt den Inhalt um -dx/-dy). Alle Werte in Pixeln relativ zur
// Karte. Ist das Popup zu groß, wird oben bzw. links ausgerichtet (Schließen-Kreuz und
// Anfang des Inhalts sichtbar). Der angetippte Punkt bleibt immer im Blickfeld.
function popupPanOffset(popup, view, point, margin = POPUP_MARGIN) {
  const axis = (start, end, size, at) => {
    let shift = 0;
    if (end - start > size - 2 * margin || start < margin) shift = start - margin;
    else if (end > size - margin) shift = end - (size - margin);
    const min = at - (size - margin);
    const max = at - margin;
    return Math.round(Math.min(max, Math.max(min, shift))) + 0;
  };
  return [axis(popup.left, popup.right, view.width, point.x), axis(popup.top, popup.bottom, view.height, point.y)];
}

// Kurzer Hash (cyrb53) zum Erkennen geänderter Daten.
function hashString(text) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${text.length}:${(h2 >>> 0).toString(16)}${(h1 >>> 0).toString(16)}`;
}

// Für setStyle: eigene Quelle und alle eigenen Layer (in ihrer Reihenfolge) in den
// neuen Stil übernehmen.
function keepOwnLayers(previous, next) {
  const source = previous?.sources?.[SOURCE_ID];
  if (!source) return next;
  const own = (previous.layers || []).filter((layer) => OWN_LAYER_IDS.includes(layer.id));
  return {
    ...next,
    sources: { ...next.sources, [SOURCE_ID]: source },
    layers: [...next.layers.filter((layer) => !OWN_LAYER_IDS.includes(layer.id)), ...own],
  };
}

// Statustext je Fehlerursache des WebSocket-Befehls.
function loadErrorText(error, T) {
  switch (error?.code) {
    case "no_data":
      return T.no_data;
    case "not_loaded":
    case "unknown_command":
      return T.not_loaded;
    default:
      return T.backend;
  }
}

class OrtsnetzMapCard extends HTMLElement {
  constructor() {
    super();
    // Eigener Shadow-Root: Die Styles der Card (auch :host und ha-card) gelten nur hier
    // und treffen weder die umgebende Section noch andere Karten; fremde Styles wirken
    // umgekehrt nicht auf Karte, Popup und Legende.
    this._root = this.attachShadow({ mode: "open" });
    this._config = { ...DEFAULT_CONFIG };
    this._hass = null;
    this._map = null;
    this._resizeObserver = null;
    this._refreshTimer = null;
    this._lastThemeDark = null;
    this._currentData = null;
    this._initialized = false;
    this._popup = null;
    this._lastLoad = 0;
    this._scale = { ...DEFAULT_SCALE };
    this._colors = Object.fromEntries(STATUSES.map((s) => [s.key, s.color]));
    this._enabled = new Set([...STATUSES.map((s) => s.key), EMERGENCY_KEY]);
    this._legendOpen = true;
    this._maplibregl = null;
    this._onVisibilityChange = () => this._handleVisibility();
    // Nach Wiederverbindung des WebSockets sofort neu abrufen.
    this._onReconnect = () => {
      if (this._map) this._loadMeasurements();
    };
    // Zuletzt berechnete Features (immer aktuell) und der Stand in der Kartenquelle.
    this._allFeatures = [];
    this._featuresHash = null;
    this._sourceHash = null;
    // Torten-Marker je cluster_id.
    this._pieMarkers = new Map();
    // Notstrom-Marker je Standort und die zugehörigen Punkte.
    this._emergencyMarkers = new Map();
    this._emergencyFeatures = [];
    this._paintedColors = null;
    // Erhöht sich bei jedem Auf- und Abbau; veraltete async-Schritte brechen damit ab.
    this._generation = 0;
    this._loadRequest = 0;
  }

  // Home Assistant ruft setConfig bei jeder Bearbeitung im Editor auf: Karte nie neu
  // aufbauen, sondern nur das Geänderte anpassen.
  setConfig(config) {
    const previous = this._config;
    this._config = normalizeConfig(config);
    if (this._initialized) this._applyConfigChange(previous, this._config);
  }

  _applyConfigChange(previous, next) {
    const changed = (key) => JSON.stringify(previous[key]) !== JSON.stringify(next[key]);
    if (!CONFIG_KEYS.some(changed)) return;
    if (this._statusElement) this._statusElement.hidden = !next.show_status;
    if (this._legendElement) {
      this._legendElement.hidden = !next.show_legend;
      this._renderLegend();
    }
    if (this._debugElement) this._debugElement.hidden = !next.debug;
    if (["height", "height_landscape", "height_portrait"].some(changed)) this._applyHeight();
    if (changed("theme")) {
      const wrap = this._root.querySelector(".ortsnetz-wrap");
      wrap?.classList.toggle("theme-light", next.theme === "light");
      wrap?.classList.toggle("theme-dark", next.theme === "dark");
    }
    const map = this._map;
    if (!map) return;
    if (next.debug) {
      this._watchDebug();
      this._updateDebug();
    }
    if (["zoom", "latitude", "longitude"].some(changed)) {
      map.jumpTo({ center: this._initialCenter(), zoom: next.zoom });
    }
    if (changed("refresh_interval")) this._startRefreshTimer();
    if (changed("phase")) this._renderPoints(this._currentData);
    if (changed("theme")) this._applyTheme();
    if (changed("cooperative_gestures")) {
      if (next.cooperative_gestures) map.cooperativeGestures.enable();
      else map.cooperativeGestures.disable();
    }
  }

  set hass(hass) {
    const firstSet = !this._hass;
    this._hass = hass;

    if (firstSet && this.isConnected) {
      this._initialize();
    } else if (this._map) {
      this._watchConnection();
      this._applyTheme();
    }
  }

  connectedCallback() {
    if (this._hass) this._initialize();
  }

  disconnectedCallback() {
    this._initRetryCount = 0;
    this._destroy();
  }

  _destroy(clearMarkup = true) {
    this._generation += 1;
    if (this._refreshTimer) {
      clearInterval(this._refreshTimer);
      this._refreshTimer = null;
    }
    document.removeEventListener("visibilitychange", this._onVisibilityChange);
    clearTimeout(this._retryTimer);
    this._retryTimer = null;
    this._retryCount = 0;
    clearTimeout(this._initRetryTimer);
    this._initRetryTimer = null;
    this._connection?.removeEventListener?.("ready", this._onReconnect);
    this._connection = null;
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    this._cornerObserver?.disconnect();
    this._cornerObserver = null;
    if (this._popup) {
      this._popup.remove();
      this._popup = null;
    }
    this._sourceHash = null;
    this._paintedColors = null;
    this._clearPies();
    this._clearEmergencyMarkers();
    if (this._map) {
      this._map.remove();
      this._map = null;
    }
    this._mapElement = null;
    this._statusElement = null;
    this._debugElement = null;
    this._legendElement = null;
    this._initialized = false;
    this._debugWatched = false;
    clearTimeout(this._styleTimer);
    this._scheduleStyleRetry(null);
    clearTimeout(this._problemTimer);
    this._problemTimer = null;
    this._mapProblem = null;
    this._styleReady = false;
    this._fallbackActive = false;
    this._lastThemeDark = null;
    if (clearMarkup) this._root.innerHTML = "";
  }

  async _initialize() {
    if (this._initialized || this._map || !this._hass) return;
    this._initialized = true;
    const generation = ++this._generation;

    this._root.innerHTML = `
      <ha-card>
        <style>
          @import url("${MAPLIBRE_CSS}");
          :host { display:block; width:100%; height:100%; min-height:0; }
          ha-card { display:block; box-sizing:border-box; width:100%; height:100%; min-height:0; overflow:hidden; }
          .ortsnetz-wrap { position:relative; overflow:hidden; border-radius:var(--ha-card-border-radius, 12px); width:100%; height:100%; min-height:168px; }
          /* Feste Ansicht (theme: light/dark): eigene Farben statt der des HA-Themes. */
          .ortsnetz-wrap.theme-light { --primary-background-color:#fafafa; --card-background-color:#fff; --primary-text-color:#212121; --secondary-text-color:#727272; --divider-color:rgba(0,0,0,.12); color-scheme:light; }
          .ortsnetz-wrap.theme-dark { --primary-background-color:#111111; --card-background-color:#1c1c1c; --primary-text-color:#e1e1e1; --secondary-text-color:#9b9b9b; --divider-color:rgba(225,225,225,.12); color-scheme:dark; }
          .ortsnetz-map { width:100%; height:100%; min-height:168px; background:var(--primary-background-color); }
          /* height: screen. Die Card meldet rows: "auto", ihre Höhe kommt also von hier:
             Anteil (--ortsnetz-h-*, 0,2 bis 1) des Bildschirms unter der Kopfleiste,
             abzüglich der Ränder der Ansicht. svh statt dvh: Die Höhe ändert sich nicht,
             wenn auf dem Handy beim Scrollen die Adressleiste ein- und ausfährt. Sie hängt
             nicht von der Breite ab, eine auftauchende Scrollbar ändert sie also nicht. */
          .ortsnetz-wrap.screen-height { --ortsnetz-screen:calc(100svh - var(--header-height, 56px) - 32px); height:max(168px, calc(var(--ortsnetz-screen) * var(--ortsnetz-h-portrait, 1))); }
          @media (orientation: landscape) {
            .ortsnetz-wrap.screen-height { height:max(168px, calc(var(--ortsnetz-screen) * var(--ortsnetz-h-landscape, 1))); }
          }
          .ortsnetz-status { white-space:pre-line; box-sizing:border-box; max-width:min(60%, calc(100% - 140px)); position:absolute; z-index:5; left:10px; bottom:var(--ortsnetz-overlay-bottom, 40px); padding:6px 9px; border-radius:7px; font-size:11px; background:color-mix(in srgb, var(--card-background-color) 92%, transparent); color:var(--primary-text-color); box-shadow:0 1px 4px rgba(0,0,0,.2); pointer-events:none; }
          .ortsnetz-status[hidden] { display:none; }
          .ortsnetz-debug { position:absolute; z-index:5; left:10px; top:10px; margin-left:44px; padding:4px 7px; border-radius:6px; font:11px/1.3 monospace; background:rgba(0,0,0,.72); color:#fff; pointer-events:none; }
          .ortsnetz-debug[hidden] { display:none; }
          .ortsnetz-legend { position:absolute; z-index:5; right:10px; bottom:var(--ortsnetz-overlay-bottom, 40px); max-width:min(240px, calc(100% - 20px)); max-height:calc(100% - var(--ortsnetz-overlay-bottom, 40px) - 32px); overflow:auto; box-sizing:border-box; padding:8px 11px; border-radius:8px; font-size:12px; line-height:1.35; background:color-mix(in srgb, var(--card-background-color) 94%, transparent); color:var(--primary-text-color); box-shadow:0 1px 6px rgba(0,0,0,.25); }
          .ortsnetz-legend[hidden] { display:none; }
          .legend-head { display:flex; align-items:center; justify-content:space-between; gap:12px; font-weight:700; font-size:13px; cursor:pointer; user-select:none; }
          .legend-toggle { font-weight:400; font-size:16px; line-height:1; opacity:.7; }
          .legend-sub { margin-top:2px; color:var(--secondary-text-color); }
          .legend-group { margin-top:8px; font-weight:700; }
          .legend-subgroup { margin-top:6px; font-weight:600; }
          .legend-row { display:flex; align-items:center; gap:7px; margin-top:3px; cursor:pointer; }
          .legend-dot { flex:0 0 auto; width:12px; height:12px; border-radius:50%; border:1.5px solid #fff; box-shadow:0 0 0 1px rgba(0,0,0,.25); }
          .legend-text { flex:1 1 auto; }
          .legend-count { font-variant-numeric:tabular-nums; font-weight:600; }
          .legend-row input { margin:0 0 0 4px; accent-color:var(--primary-color); }
          .legend-row.off { opacity:.45; }
          .legend-size { margin-top:8px; }
          /* Popup über Legende, Statuszeile (z-index 5) und Zoom-Schaltflächen. */
          .maplibregl-popup { z-index:6; }
          /* Torte im Marker. Das Marker-Element selbst positioniert MapLibre (.maplibregl-marker,
             position:absolute) und darf keine eigene position-Regel bekommen. */
          .ortsnetz-pie { position:relative; box-sizing:border-box; border:2px solid #fff; border-radius:50%; overflow:hidden; cursor:pointer; box-shadow:0 1px 4px rgba(0,0,0,.35); }
          .ortsnetz-pie svg { display:block; }
          .ortsnetz-pie span { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; color:#fff; font-weight:700; font-size:13px; text-shadow:0 0 3px rgba(0,0,0,.6); pointer-events:none; }
          .ortsnetz-pie:focus-visible { outline:3px solid var(--primary-color, #03a9f4); outline-offset:2px; }
          /* Notstrom-Marker: Symbol statt Kreis, über den Torten (beide sind MapLibre-Marker,
             position setzt MapLibre; hier nur die Stapelung). */
          .ortsnetz-emergency { z-index:2; width:26px; height:26px; box-sizing:border-box; border:2px solid #fff; border-radius:7px; overflow:hidden; cursor:pointer; box-shadow:0 1px 4px rgba(0,0,0,.4); line-height:0; }
          .ortsnetz-emergency.stale { opacity:.45; border-style:dashed; }
          .ortsnetz-emergency:focus-visible { outline:3px solid var(--primary-color, #03a9f4); outline-offset:2px; }
          .legend-icon { flex:0 0 auto; width:16px; height:16px; line-height:0; }
          .popup-emergency { margin:0 0 8px; font-weight:700; color:#be123c; }
          .popup-emergency-note { margin:-4px 0 8px; font-size:11px; opacity:.75; }
          .chart-note { font-size:10px; opacity:.7; }
          /* Hinweis der kooperativen Gesten unter Legende und Statuszeile (z-index 5). */
          .maplibregl-cooperative-gesture-screen { z-index:4; }
          .maplibregl-popup-content { background:var(--card-background-color); color:var(--primary-text-color); border-radius:10px; box-shadow:0 2px 10px rgba(0,0,0,.25); }
          .maplibregl-popup-anchor-bottom .maplibregl-popup-tip { border-top-color:var(--card-background-color); }
          .maplibregl-popup-anchor-top .maplibregl-popup-tip { border-bottom-color:var(--card-background-color); }
          .maplibregl-popup-anchor-left .maplibregl-popup-tip { border-right-color:var(--card-background-color); }
          .maplibregl-popup-anchor-right .maplibregl-popup-tip { border-left-color:var(--card-background-color); }
          .maplibregl-popup-close-button { color:var(--primary-text-color); font-size:18px; }
          .maplibregl-ctrl-group { background:var(--card-background-color); }
          .maplibregl-ctrl-group button { color:var(--primary-text-color); }
          .maplibregl-ctrl-attrib { background:color-mix(in srgb, var(--card-background-color) 88%, transparent) !important; color:var(--secondary-text-color); font-size:9px; }
          .maplibregl-ctrl-attrib a { color:var(--primary-color); }
          .popup-title { font-size:15px; font-weight:700; margin-bottom:8px; }
          .popup-value { font-weight:600; }
          .popup-phase { display:flex; align-items:center; gap:6px; }
          .popup-dot { display:inline-block; width:10px; height:10px; border-radius:50%; }
          .popup-muted { opacity:.6; font-weight:400; }
          .popup-time { margin-top:8px; font-size:11px; opacity:.7; }
          .popup-warning { margin-top:8px; font-size:12px; }
          .popup-charts { margin-top:10px; min-width:0; width:min(280px, calc(var(--ortsnetz-map-width, 400px) - 64px)); }
          /* Popup-Inhalt scrollt, wenn er höher als die Karte wäre (Spitze 10 px, Innenabstand 30 px,
             Rand 2 × 12 px). Das Schließen-Kreuz liegt außerhalb und bleibt sichtbar. */
          .popup-scroll { max-height:calc(var(--ortsnetz-map-height, 400px) - 64px); overflow:auto; overscroll-behavior:contain; }
          .chart-title { display:flex; justify-content:space-between; gap:8px; margin-top:6px; font-size:11px; font-weight:600; }
          .chart-title .phase { font-weight:700; margin-left:6px; }
          .chart-svg { display:block; width:100%; height:auto; }
          .chart-svg text { fill:currentColor; opacity:.65; font-size:9px; }
          .chart-svg .grid { stroke:currentColor; opacity:.15; }
        </style>
        <div class="ortsnetz-wrap${this._themeClass()}">
          <div class="ortsnetz-map"></div>
          <div class="ortsnetz-status" ${this._config.show_status ? "" : "hidden"}>${texts(this._hass).loading}</div>
          <div class="ortsnetz-legend" ${this._config.show_legend ? "" : "hidden"}></div>
          <div class="ortsnetz-debug" ${this._config.debug ? "" : "hidden"}></div>
        </div>
      </ha-card>`;

    this._mapElement = this._root.querySelector(".ortsnetz-map");
    this._applyHeight();
    this._statusElement = this._root.querySelector(".ortsnetz-status");
    this._debugElement = this._root.querySelector(".ortsnetz-debug");
    this._legendElement = this._root.querySelector(".ortsnetz-legend");
    this._legendOpen = this._mapElement.clientWidth >= 520;
    this._installLegendEvents();
    this._renderLegend();

    try {
      const maplibregl = await loadMapLibre();
      // Während des Ladens entfernt oder neu aufgebaut: dieser Aufbau ist überholt.
      if (generation !== this._generation || !this.isConnected) return;
      this._maplibregl = maplibregl;
      const dark = this._isDarkTheme();
      this._lastThemeDark = dark;

      this._map = new maplibregl.Map({
        container: this._mapElement,
        style: this._styleUrl(),
        center: this._initialCenter(),
        zoom: Number(this._config.zoom),
        // Kompakt: nur das (i), die Quellenangabe klappt auf. Mit eigenem Eintrag, sonst
        // ließe MapLibre den MapLibre-Link weg und blendete die Angabe im Ersatzstil
        // (ohne Quellen) ganz aus.
        attributionControl: {
          compact: true,
          customAttribution: '<a href="https://maplibre.org/" target="_blank" rel="noopener">MapLibre</a>',
        },
        // Kein Drehen oder Kippen: ohne Kompass ließe sich das nicht zurücksetzen.
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        // Deutsche Hinweise immer, damit sie auch nach späterem Einschalten passen.
        locale: cooperativeLocale(texts(this._hass)),
        ...(this._config.cooperative_gestures ? { cooperativeGestures: true } : {}),
      });
      this._map.touchZoomRotate.disableRotation();
      this._map.keyboard.disableRotation();

      this._map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-left");

      this._installMapEvents();
      this._installPointInteractions(maplibregl);
      this._watchStyle();
      this._watchConnection();
      // Daten unabhängig von der Karte laden: "load" feuert nicht, wenn Stil oder
      // Kacheln ausbleiben. Gezeichnet wird, sobald ein Stil da ist (style.load).
      this._loadMeasurements();

      this._startRefreshTimer();
      document.addEventListener("visibilitychange", this._onVisibilityChange);

      this._updateMapSize();
      this._resizeObserver = new ResizeObserver(() => {
        this._updateMapSize();
        this._map?.resize();
      });
      this._resizeObserver.observe(this._mapElement);
      // Legende und Statuszeile über der Quellenangabe halten, auch wenn sie aufklappt
      // oder umbricht.
      const corner = this._mapElement.querySelector(".maplibregl-ctrl-bottom-right");
      if (corner) {
        this._cornerObserver = new ResizeObserver(() => this._updateOverlayOffset());
        this._cornerObserver.observe(corner);
        this._updateOverlayOffset();
      }
      setTimeout(() => this._map?.resize(), 250);
      this._initRetryCount = 0;
    } catch (error) {
      if (generation !== this._generation) return;
      console.error("Ortsnetz Map initialization failed", error);
      // Halbfertigen Aufbau abräumen (Karte, Timer, Beobachter), Meldung stehen lassen
      // und nach 15, 30 und 60 s erneut versuchen.
      this._destroy(false);
      this._statusElement = this._root.querySelector(".ortsnetz-status");
      const T = texts(this._hass);
      this._setStatus(`${T.error}: ${error?.code === "maplibre" ? T.maplibre : error?.message || error}`);
      this._scheduleInitRetry();
    }
  }

  // Neuer Aufbau nach einem Startfehler (z. B. MapLibre nicht geladen). Höchstens so oft
  // wie RETRY_DELAYS Einträge hat; Entfernen der Card beendet die Versuche.
  _scheduleInitRetry() {
    const delay = RETRY_DELAYS[this._initRetryCount ?? 0];
    if (delay === undefined) return;
    this._initRetryCount = (this._initRetryCount ?? 0) + 1;
    this._initRetryTimer = setTimeout(() => {
      this._initRetryTimer = null;
      if (this.isConnected) this._initialize();
    }, delay * 1000);
  }

  // Abstand von Legende und Statuszeile zum unteren Rand: Höhe der Ecke unten rechts
  // (Quellenangabe samt Rand) plus 6 px, mindestens 28 px.
  _updateOverlayOffset() {
    const corner = this._mapElement?.querySelector(".maplibregl-ctrl-bottom-right");
    const wrap = this._root.querySelector(".ortsnetz-wrap");
    if (!corner || !wrap) return;
    wrap.style.setProperty("--ortsnetz-overlay-bottom", `${Math.max(28, corner.offsetHeight + 6)}px`);
  }

  // Bedarfsgesteuert: nur abrufen, solange der Tab sichtbar ist.
  _startRefreshTimer() {
    if (this._refreshTimer) clearInterval(this._refreshTimer);
    const refreshSeconds = Math.max(CONFIG_RANGES.refresh_interval[0], Number(this._config.refresh_interval) || DEFAULT_CONFIG.refresh_interval);
    this._refreshTimer = setInterval(() => {
      if (!document.hidden) this._loadMeasurements();
    }, refreshSeconds * 1000);
  }

  // Diagnosezeile bei jedem idle aktualisieren; erst anmelden, wenn debug an ist.
  _watchDebug() {
    if (this._debugWatched || !this._map) return;
    this._debugWatched = true;
    this._map.on("idle", () => this._updateDebug());
  }

  // Kartengröße als CSS-Variablen für das Popup (Breite der Diagramme, maximale Höhe).
  _updateMapSize() {
    const wrap = this._root.querySelector(".ortsnetz-wrap");
    if (!wrap || !this._mapElement) return;
    const width = this._mapElement.clientWidth;
    const height = this._mapElement.clientHeight;
    wrap.style.setProperty("--ortsnetz-map-width", `${width}px`);
    wrap.style.setProperty("--ortsnetz-map-height", `${height}px`);
    this._popup?.setMaxWidth(this._popupMaxWidth());
  }

  _popupMaxWidth() {
    const width = this._mapElement?.clientWidth || 344;
    return `${Math.max(160, Math.min(320, width - 2 * POPUP_MARGIN))}px`;
  }

  // Kartenmittelpunkt: eigene Koordinaten der Konfiguration, sonst der HA-Standort.
  _initialCenter() {
    const own = toCoordinate({ latitude: this._config.latitude, longitude: this._config.longitude });
    return own ?? toCoordinate(this._hass?.config) ?? [10.45, 51.16];
  }

  _installMapEvents() {
    // Start und jeder Stilwechsel: fehlende Quelle/Layer anlegen, Daten nachziehen.
    this._map.on("style.load", () => {
      this._styleReady = true;
      clearTimeout(this._styleTimer);
      if (!this._styleRetryUrl) this._setMapProblem(null);
      this._syncSource();
    });
    // Mit eigenem Handler gibt MapLibre Fehler nicht mehr einzeln auf der Konsole aus.
    this._map.on("error", (event) => this._handleMapError(event));
    // Lädt wieder eine Kachel der Basiskarte, ist das Problem vorbei. Fehlt noch der Stil oder
    // eine Quelle, sagt eine Kachel aus einer anderen Quelle nichts darüber.
    this._map.on("sourcedata", (event) => {
      if (event?.tile && !this._styleRetryUrl && event.sourceId !== SOURCE_ID) this._setMapProblem(null);
    });
    if (this._config.debug) this._watchDebug();
    // Einmal je Frame: Torten für die gerade gezeichneten Cluster anlegen, ändern, entfernen.
    // Ihre Position führt MapLibre bei jeder Bewegung selbst nach.
    this._map.on("render", () => this._updatePies());
  }

  // Lädt der Stil nicht innerhalb von STYLE_TIMEOUT_MS, auf den Ersatzstil wechseln.
  _watchStyle() {
    this._styleReady = false;
    clearTimeout(this._styleTimer);
    this._styleTimer = setTimeout(() => {
      if (!this._styleReady) this._useFallbackStyle();
    }, STYLE_TIMEOUT_MS);
  }

  _handleMapError(event) {
    // Fehler der eigenen Quelle betreffen nicht die Basiskarte.
    if (event?.sourceId === SOURCE_ID) return;
    if (!this._styleReady && !event?.sourceId) {
      this._useFallbackStyle();
      return;
    }
    this._setMapProblem(texts(this._hass).basemap);
    // Fehler ohne Kachel: Die Beschreibung der Quelle fehlt (der Stil kam z. B. noch aus dem
    // Browserspeicher). MapLibre fragt sie nicht noch einmal an, anders als einzelne Kacheln.
    const url = !event?.tile && this._map?.getStyle()?.sources?.[event?.sourceId]?.url;
    if (url) this._scheduleStyleRetry(url);
  }

  _useFallbackStyle() {
    if (!this._map || this._fallbackActive) return;
    this._fallbackActive = true;
    clearTimeout(this._styleTimer);
    this._setMapProblem(texts(this._hass).basemap);
    // Eigene Quelle und Layer legt style.load danach neu an (_syncSource).
    this._scheduleStyleRetry(this._styleUrl());
    this._map.setStyle(fallbackStyle(Boolean(this._lastThemeDark)), { diff: false });
  }

  // Adresse, die fehlte, später erneut anfragen; null beendet die Versuche.
  _scheduleStyleRetry(url) {
    clearTimeout(this._styleRetryTimer);
    this._styleRetryUrl = url;
    if (url) this._styleRetryTimer = setTimeout(() => this._retryStyle(), STYLE_RETRY_MS);
  }

  // Erst nur anfragen, ob die Adresse erreichbar ist: Ein setStyle auf Verdacht ließe die
  // Punkte bei jedem Fehlversuch kurz verschwinden.
  async _retryStyle() {
    const map = this._map;
    const url = this._styleRetryUrl;
    if (!map || !url) return;
    let reachable = false;
    if (!document.hidden) {
      try {
        reachable = (await fetch(url)).ok;
      } catch (error) {
        // Weiter offline.
      }
    }
    if (map !== this._map || url !== this._styleRetryUrl) return;
    if (reachable) this._loadStyle();
    else this._scheduleStyleRetry(url);
  }

  _styleUrl() {
    return this._lastThemeDark ? OPENFREEMAP_DARK_STYLE : OPENFREEMAP_LIGHT_STYLE;
  }

  // Beim WebSocket von Home Assistant für "ready" (Wiederverbindung) anmelden; wechselt
  // die Verbindung, beim alten Objekt abmelden.
  _watchConnection() {
    const connection = this._hass?.connection;
    if (connection === this._connection) return;
    this._connection?.removeEventListener?.("ready", this._onReconnect);
    this._connection = connection ?? null;
    this._connection?.addEventListener?.("ready", this._onReconnect);
  }

  _handleVisibility() {
    if (document.hidden || !this._map) return;
    const refreshMs = Math.max(CONFIG_RANGES.refresh_interval[0], Number(this._config.refresh_interval) || DEFAULT_CONFIG.refresh_interval) * 1000;
    if (Date.now() - this._lastLoad >= refreshMs) this._loadMeasurements();
  }

  _color(key) {
    return this._colors[key] || STATUS_BY_KEY[key].color;
  }

  // ---- Status je Messpunkt -------------------------------------------------

  _phaseStatus(voltage) {
    const scale = this._scale;
    if (voltage < scale.criticalLow) return STATUS_BY_KEY.crit_low;
    if (voltage < scale.warningLow) return STATUS_BY_KEY.warn_low;
    if (voltage <= scale.warningHigh) return STATUS_BY_KEY.normal;
    if (voltage <= scale.criticalHigh) return STATUS_BY_KEY.warn_high;
    return STATUS_BY_KEY.crit_high;
  }

  _phaseKeys() {
    const phase = this._config.phase;
    return phase === "auto" ? ["l1_v", "l2_v", "l3_v"] : [`${phase.toLowerCase()}_v`];
  }

  // Schlechtester Wert aller gemessenen Phasen; bei gleicher Schwere gewinnt Unterspannung.
  _pointStatus(point) {
    let best = null;
    for (const key of this._phaseKeys()) {
      const voltage = toVoltage(point[key]);
      if (voltage === null) continue;
      const status = this._phaseStatus(voltage);
      if (
        !best ||
        status.severity > best.severity ||
        (status.severity === best.severity && status.low && !best.low)
      ) {
        best = status;
      }
    }
    return best;
  }

  _isStale(point) {
    if (isStaleFlag(point.stale)) return true;
    // Bei einem Ausfall der API stammt ein "nicht veraltet" noch vom letzten Abruf.
    if (point.stale !== undefined && point.stale !== null && !this._currentData?.fetch_failed) return false;
    const time = Date.parse(point.observed_at);
    return Number.isFinite(time) && Date.now() - time > STALE_AFTER_MS;
  }

  // ---- Karte ---------------------------------------------------------------

  _installPointInteractions(maplibregl) {
    const map = this._map;
    map.on("mousemove", (event) => {
      map.getCanvas().style.cursor = this._featureAt(event.point) ? "pointer" : "";
    });
    // Bewegt der Nutzer die Karte selbst, wird das offene Popup nicht mehr nachgeführt.
    map.on("movestart", (event) => {
      if (event?.originalEvent) this._popupUserMoved = true;
    });
    map.on("click", (event) => {
      const feature = this._featureAt(event.point);
      if (!feature) return;
      if (feature.layer?.id === CLUSTER_LAYER_ID) this._zoomIntoCluster(feature);
      else this._openPopup(maplibregl, feature);
    });
  }

  // Cluster oder Einzelpunkt am Tippunkt, mit HIT_TOLERANCE Pixeln Spielraum.
  // Bei mehreren Treffern gewinnt der, dessen Rand dem Tippunkt am nächsten ist.
  _featureAt(point) {
    const map = this._map;
    if (!map || !point) return null;
    const layers = [CLUSTER_LAYER_ID, LAYER_ID].filter((id) => map.getLayer(id));
    if (!layers.length) return null;
    const box = [
      [point.x - HIT_TOLERANCE, point.y - HIT_TOLERANCE],
      [point.x + HIT_TOLERANCE, point.y + HIT_TOLERANCE],
    ];
    let best = null;
    let bestDistance = Infinity;
    for (const feature of map.queryRenderedFeatures(box, { layers })) {
      const at = map.project(feature.geometry.coordinates);
      const distance = Math.hypot(at.x - point.x, at.y - point.y) - this._featureRadius(feature);
      if (distance < bestDistance) {
        best = feature;
        bestDistance = distance;
      }
    }
    return best;
  }

  // Gezeichneter Radius in Pixeln (wie in den Layer-Ausdrücken).
  _featureRadius(feature) {
    const p = feature.properties || {};
    if (feature.layer?.id === CLUSTER_LAYER_ID) return Math.min(36, 14 + 2 * Math.sqrt(Number(p.point_count) || 0));
    const yieldValue = toNumber(p.forecast_yield);
    return yieldValue === null ? 7 : 5 + (Math.min(10, Math.max(0, yieldValue)) / 10) * 9;
  }

  async _zoomIntoCluster(feature) {
    const map = this._map;
    const center = feature.geometry.coordinates;
    let zoom;
    try {
      zoom = await map.getSource(SOURCE_ID).getClusterExpansionZoom(feature.properties.cluster_id);
    } catch (error) {
      zoom = map.getZoom() + 2;
    }
    if (map !== this._map) return;
    map.easeTo({ center, zoom });
  }

  _openPopup(maplibregl, feature) {
    const p = feature.properties || {};
    if (this._popup) this._popup.remove();
    // Feste Ankerseite: unter dem Punkt in der oberen Kartenhälfte, sonst darüber. So
    // springt das Popup nicht, wenn es wächst oder die Karte verschoben wird.
    const at = this._map.project(feature.geometry.coordinates);
    const height = this._mapElement?.clientHeight || 0;
    this._popupUserMoved = false;
    const popup = new maplibregl.Popup({
      closeButton: true,
      maxWidth: this._popupMaxWidth(),
      anchor: at.y < height / 2 ? "top" : "bottom",
    })
      .setLngLat(feature.geometry.coordinates)
      .setHTML(`<div class="popup-scroll">${this._popupHtml(p)}</div>`)
      .addTo(this._map);
    this._popup = popup;
    this._keepPopupVisible(popup);
    if (p.public_id) this._loadHistory(popup, String(p.public_id));
  }

  // Verschiebt die Karte, bis das Popup mit Rand vollständig sichtbar ist. Aufruf nach
  // dem Öffnen und nach jedem Nachladen; nicht mehr, sobald der Nutzer die Karte bewegt.
  _keepPopupVisible(popup) {
    requestAnimationFrame(() => {
      const map = this._map;
      if (!map || popup !== this._popup || this._popupUserMoved) return;
      // Läuft noch eine Verschiebung, erst danach messen.
      if (map.isMoving()) {
        map.once("moveend", () => this._keepPopupVisible(popup));
        return;
      }
      const element = popup.getElement();
      if (!element?.isConnected || !this._mapElement) return;
      const box = this._mapElement.getBoundingClientRect();
      const rect = element.getBoundingClientRect();
      const [dx, dy] = popupPanOffset(
        { left: rect.left - box.left, top: rect.top - box.top, right: rect.right - box.left, bottom: rect.bottom - box.top },
        { width: box.width, height: box.height },
        map.project(popup.getLngLat()),
      );
      if (dx || dy) map.panBy([dx, dy], { duration: 250 });
    });
  }

  _phaseRow(label, value) {
    const voltage = toVoltage(value);
    if (voltage === null) {
      return `<div class="popup-phase">${label}: <span class="popup-muted">${texts(this._hass).not_measured}</span></div>`;
    }
    const status = this._phaseStatus(voltage);
    return `<div class="popup-phase"><span class="popup-dot" style="background:${escapeHtml(this._color(status.key))}"></span>${label}: <span class="popup-value">${voltage.toFixed(1)} V</span></div>`;
  }

  _popupHtml(p) {
    const T = texts(this._hass);
    const frequency = toNumber(p.grid_frequency_hz);
    const yieldValue = toNumber(p.forecast_kwh_per_kwp_day);
    const forecastKwh = toNumber(p.pv_forecast_kwh);
    const sampleCount = toNumber(p.sample_count);
    const stale = isStaleFlag(p.stale);
    const emergency = emergencyState(p.emergency_power_active);
    const emergencyHtml = emergency === true
      ? `<div class="popup-emergency">${T.emergency_active}</div><div class="popup-emergency-note">${T.emergency_note}</div>`
      : emergency === false ? `<div class="popup-muted" style="margin-bottom:6px">${T.emergency_inactive}</div>` : "";
    return `
      <div>
        <div class="popup-title">${T.point_title}</div>
        ${emergencyHtml}
        ${this._phaseRow("L1", p.l1_v)}
        ${this._phaseRow("L2", p.l2_v)}
        ${this._phaseRow("L3", p.l3_v)}
        <div style="margin-top:8px">
          ${T.frequency}: <span class="popup-value">${frequency !== null ? frequency.toFixed(2) + " Hz" : "–"}</span><br>
          ${yieldValue !== null ? `${T.pv_forecast}: <span class="popup-value">${forecastKwh !== null ? forecastKwh.toFixed(1) + " kWh · " : ""}${yieldValue.toFixed(2)} ${T.pv_unit}</span><br>` : ""}
          ${T.readings}: <span class="popup-value">${sampleCount !== null ? Math.round(sampleCount) : "–"}</span>
        </div>
        ${stale ? `<div class="popup-warning">${T.stale}</div>` : ""}
        <div class="popup-time">${T.last_reading}: ${escapeHtml(this._formatDate(p.observed_at))}</div>
        ${p.public_id ? `<div class="popup-charts"><span class="popup-muted">${T.history_loading}</span></div>` : ""}
      </div>`;
  }

  // ---- Verlauf im Popup -----------------------------------------------------

  async _loadHistory(popup, publicId) {
    const container = popup.getElement()?.querySelector(".popup-charts");
    if (!container || !this._hass?.connection) return;
    try {
      const history = await this._hass.connection.sendMessagePromise({
        type: "ortsnetz_map/get_history",
        public_id: publicId,
      });
      if (!container.isConnected) return;
      container.innerHTML = this._historyHtml(history);
    } catch (error) {
      if (!container.isConnected) return;
      container.innerHTML = `<span class="popup-muted">${texts(this._hass).history_na}</span>`;
    }
    // Das Popup ist gewachsen: erneut prüfen, ob es noch in die Karte passt.
    this._keepPopupVisible(popup);
  }

  // Schlechtester Status über alle gemessenen Phasen: "crit", "warn" oder null.
  _worstSeverity(voltages) {
    let worst = 0;
    for (const voltage of voltages) {
      if (voltage === null) continue;
      worst = Math.max(worst, this._phaseStatus(voltage).severity);
    }
    return worst >= 2 ? "crit" : worst === 1 ? "warn" : null;
  }

  _historyHtml(history) {
    const samples = (Array.isArray(history?.samples) ? history.samples : [])
      .map((sample) => {
        // Notstromfenster: keine Werte des öffentlichen Netzes, grau hinterlegt.
        const e = emergencyState(sample.emergency_power_active) === true;
        return {
          t: Date.parse(sample.at),
          e,
          v: e ? [null, null, null] : [toVoltage(sample.l1_v), toVoltage(sample.l2_v), toVoltage(sample.l3_v)],
          f: (() => { const f = toNumber(sample.grid_frequency_hz); return !e && f !== null && f > 0 ? f : null; })(),
        };
      })
      .filter((sample) => Number.isFinite(sample.t))
      .sort((a, b) => a.t - b.t);
    if (!samples.length) return `<span class="popup-muted">${texts(this._hass).no_history}</span>`;

    let end = Date.parse(history.end);
    let start = Date.parse(history.start);
    if (!Number.isFinite(end)) end = samples[samples.length - 1].t;
    if (!Number.isFinite(start) || start >= end) start = end - 24 * 3600 * 1000;

    // Gelbe und rote Hintergrundbereiche, wo ein Messwert eine Grenze verletzt (Rot hat Vorrang).
    const bands = [];
    samples.forEach((sample, index) => {
      const severity = sample.e ? "emergency" : this._worstSeverity(sample.v);
      if (!severity) return;
      const next = samples[index + 1]?.t ?? sample.t + 5 * 60 * 1000;
      bands.push({ from: sample.t, to: Math.min(next, sample.t + 10 * 60 * 1000), severity });
    });

    const phasesPresent = [0, 1, 2].filter((i) => samples.some((sample) => sample.v[i] !== null));
    const legend = phasesPresent
      .map((i) => `<span class="phase" style="color:${PHASE_COLORS[i]}">L${i + 1}</span>`)
      .join("");

    const voltageChart = this._lineChart({
      samples, start, end, bands,
      series: phasesPresent.map((i) => ({ color: PHASE_COLORS[i], value: (sample) => sample.v[i] })),
      minSpan: 8, decimals: 0,
    });
    const emergencyBands = bands.filter((band) => band.severity === "emergency");
    const frequencyChart = this._lineChart({
      samples, start, end, bands: emergencyBands,
      series: [{ color: "var(--primary-color, #03a9f4)", value: (sample) => sample.f }],
      minSpan: 0.2, decimals: 2,
    });

    return `
      <div class="chart-title"><span>${texts(this._hass).voltage24}</span><span>${legend}</span></div>
      ${voltageChart || `<span class="popup-muted">${texts(this._hass).no_voltage}</span>`}
      <div class="chart-title"><span>${texts(this._hass).freq24}</span><span>Hz</span></div>
      ${frequencyChart || `<span class="popup-muted">${texts(this._hass).no_freq}</span>`}
      ${emergencyBands.length ? `<div class="chart-note">${texts(this._hass).emergency_history}</div>` : ""}`;
  }

  _lineChart({ samples, series, start, end, bands, minSpan, decimals }) {
    const W = 300, H = 96, left = 30, right = 4, top = 6, bottom = 78;
    const values = [];
    for (const sample of samples) for (const item of series) {
      const value = item.value(sample);
      if (value !== null && value !== undefined) values.push(value);
    }
    if (!values.length) return "";

    let lo = Math.min(...values);
    let hi = Math.max(...values);
    if (hi - lo < minSpan) {
      const mid = (hi + lo) / 2;
      lo = mid - minSpan / 2;
      hi = mid + minSpan / 2;
    }
    const pad = (hi - lo) * 0.08;
    lo -= pad;
    hi += pad;

    const span = end - start;
    const x = (t) => left + ((Math.min(end, Math.max(start, t)) - start) / span) * (W - left - right);
    const y = (value) => bottom - ((value - lo) / (hi - lo)) * (bottom - top);

    let svg = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img">`;
    for (const band of bands) {
      const x1 = x(band.from);
      const width = Math.max(1.5, x(band.to) - x1);
      svg += `<rect x="${x1.toFixed(1)}" y="${top}" width="${width.toFixed(1)}" height="${bottom - top}" fill="${BAND_COLORS[band.severity]}"/>`;
    }
    svg += `<line class="grid" x1="${left}" y1="${top}" x2="${W - right}" y2="${top}"/><line class="grid" x1="${left}" y1="${bottom}" x2="${W - right}" y2="${bottom}"/>`;
    svg += `<text x="${left - 3}" y="${top + 3}" text-anchor="end">${hi.toFixed(decimals)}</text>`;
    svg += `<text x="${left - 3}" y="${bottom}" text-anchor="end">${lo.toFixed(decimals)}</text>`;

    for (const item of series) {
      let path = "";
      let previous = null;
      for (const sample of samples) {
        const value = item.value(sample);
        if (value === null || value === undefined) { previous = null; continue; }
        const command = previous === null || sample.t - previous > HISTORY_GAP_MS ? "M" : "L";
        path += `${command}${x(sample.t).toFixed(1)} ${y(value).toFixed(1)}`;
        previous = sample.t;
      }
      svg += `<path d="${path}" fill="none" stroke="${item.color}" stroke-width="1.3" stroke-linejoin="round"/>`;
    }

    const time = (t) => new Date(t).toLocaleTimeString(timeLocale(this._hass), { hour: "2-digit", minute: "2-digit" });
    svg += `<text x="${left}" y="${H - 3}" text-anchor="start">${time(start)}</text>`;
    svg += `<text x="${(left + W - right) / 2}" y="${H - 3}" text-anchor="middle">${time(start + span / 2)}</text>`;
    svg += `<text x="${W - right}" y="${H - 3}" text-anchor="end">${time(end)}</text>`;
    return svg + "</svg>";
  }

  // ---- Legende -------------------------------------------------------------

  _installLegendEvents() {
    if (!this._legendElement) return;
    this._legendElement.addEventListener("click", (event) => {
      if (event.target.closest(".legend-head")) {
        this._legendOpen = !this._legendOpen;
        this._renderLegend();
      }
    });
    this._legendElement.addEventListener("change", (event) => {
      const key = event.target?.dataset?.status;
      if (!key) return;
      if (event.target.checked) this._enabled.add(key);
      else this._enabled.delete(key);
      this._renderLegend();
      this._renderPoints(this._currentData);
    });
  }

  // Bevorzugt die Zähler der letzten 24 Stunden vom Server, sonst die aktuellen Messpunkte.
  // Die Zähler gelten für alle Phasen; bei einer gewählten Phase passen sie nicht zur Karte.
  _statusCounts() {
    const counts = Object.fromEntries([...STATUSES.map((s) => [s.key, 0]), [EMERGENCY_KEY, 0]]);
    let withForecast = false;
    for (const point of this._currentData?.points || []) {
      if (forecastYield(point) !== null) withForecast = true;
    }

    const stats = this._currentData?.threshold_stats;
    const fromServer = this._config.phase === "auto" && stats && STATUSES.every((s) => Number.isFinite(Number(stats[STATS_FIELDS[s.key]])));
    if (fromServer) {
      for (const s of STATUSES) counts[s.key] = Number(stats[STATS_FIELDS[s.key]]);
    } else {
      for (const point of this._currentData?.points || []) {
        if (emergencyState(point.emergency_power_active) === true) continue;
        const status = this._pointStatus(point);
        if (status) counts[status.key] += 1;
      }
    }
    // Notstrom: Meldungen der letzten 24 Stunden vom Server, sonst die aktuellen Punkte.
    const emergencyStats = toNumber(stats?.[EMERGENCY_STATS_FIELD]);
    counts[EMERGENCY_KEY] = fromServer && emergencyStats !== null && emergencyStats >= 0
      ? emergencyStats
      : (this._currentData?.points || []).filter((point) => emergencyState(point.emergency_power_active) === true).length;
    return { counts, withForecast, fromServer: Boolean(fromServer) };
  }

  _renderLegend() {
    if (!this._legendElement || !this._config.show_legend) return;
    const { counts, withForecast, fromServer } = this._statusCounts();
    const sites = this._currentData?.points?.length ?? 0;
    const toggle = this._legendOpen ? "–" : "+";
    const T = texts(this._hass);

    let body = "";
    if (this._legendOpen) {
      body += `<div class="legend-sub">${fill(T.sites, { n: sites })}</div>`;
      body += `<div class="legend-group">${fromServer ? T.last24 : T.current}</div>`;
      for (const group of LEGEND_GROUPS) {
        const rows = STATUSES.filter((s) => s.group === group && (counts[s.key] > 0 || !this._enabled.has(s.key)));
        if (!rows.length) continue;
        body += `<div class="legend-subgroup">${T["g_" + group]}:</div>`;
        for (const s of rows) {
          const on = this._enabled.has(s.key);
          body += `<label class="legend-row ${on ? "" : "off"}">
            <span class="legend-dot" style="background:${escapeHtml(this._color(s.key))}"></span>
            <span class="legend-text">${statusLabel(s, T)}</span>
            <span class="legend-count">${counts[s.key]}</span>
            <input type="checkbox" data-status="${s.key}" ${on ? "checked" : ""}>
          </label>`;
        }
      }
      // Immer sichtbar, auch bei 0 Meldungen: So sieht man, dass die Karte Notstrom kennt.
      {
        const on = this._enabled.has(EMERGENCY_KEY);
        body += `<div class="legend-subgroup">${T.g_emergency}:</div>`;
        body += `<label class="legend-row ${on ? "" : "off"}">
            <span class="legend-icon">${EMERGENCY_ICON}</span>
            <span class="legend-text">${T.emergency_legend}</span>
            <span class="legend-count">${counts[EMERGENCY_KEY]}</span>
            <input type="checkbox" data-status="${EMERGENCY_KEY}" ${on ? "checked" : ""}>
          </label>`;
      }
      if (withForecast) {
        body += `<div class="legend-group legend-size">${T.marker_size}</div><div>${T.pv_yield}</div>`;
      }
    }

    this._legendElement.innerHTML = `<div class="legend-head"><span>${T.legend}</span><span class="legend-toggle">${toggle}</span></div>${body}`;
  }

  // ---- Theme ---------------------------------------------------------------

  // Höhe nach Bildschirm (height: screen) oder nach Layout-Raster.
  _applyHeight() {
    const wrap = this._root?.querySelector(".ortsnetz-wrap");
    if (!wrap) return;
    const screen = this._config.height === "screen";
    wrap.classList.toggle("screen-height", screen);
    for (const key of ["landscape", "portrait"]) {
      const name = `--ortsnetz-h-${key}`;
      if (screen) wrap.style.setProperty(name, String(this._config[`height_${key}`] / 100));
      else wrap.style.removeProperty(name);
    }
  }

  _themeClass() {
    return this._config.theme === "auto" ? "" : ` theme-${this._config.theme}`;
  }

  _isDarkTheme() {
    if (this._config.theme === "light") return false;
    if (this._config.theme === "dark") return true;
    if (typeof this._hass?.themes?.darkMode === "boolean") return this._hass.themes.darkMode;

    const hostStyles = getComputedStyle(this);
    const bg = (
      hostStyles.getPropertyValue("--primary-background-color") ||
      getComputedStyle(document.documentElement).getPropertyValue("--primary-background-color")
    ).trim();

    const rgb = bg.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
    if (rgb) {
      const brightness = (Number(rgb[1]) * 299 + Number(rgb[2]) * 587 + Number(rgb[3]) * 114) / 1000;
      return brightness < 128;
    }

    if (bg.startsWith("#")) {
      let hex = bg.slice(1);
      if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
      if (hex.length === 6) {
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        return (r * 299 + g * 587 + b * 114) / 1000 < 128;
      }
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  _applyTheme() {
    if (!this._map) return;
    const dark = this._isDarkTheme();
    if (dark === this._lastThemeDark) return;
    this._lastThemeDark = dark;
    this._loadStyle();
  }

  // Echten Stil laden, beim Themewechsel und nach einem Ausfall.
  _loadStyle() {
    this._scheduleStyleRetry(null);
    this._fallbackActive = false;
    this._watchStyle();
    // Eigene Quelle und Layer in den neuen Stil übernehmen; ohne transformStyle
    // entfernt MapLibre sie beim Stil-Diff und die Punkte verschwinden.
    // Danach legt style.load fehlende Quelle/Layer an (_syncSource). diff: false, weil
    // MapLibre einen per Diff übernommenen Stil ohne style.load einsetzt.
    this._map.setStyle(this._styleUrl(), {
      diff: false,
      transformStyle: keepOwnLayers,
    });
  }

  // ---- Daten ---------------------------------------------------------------

  async _loadMeasurements() {
    if (!this._hass?.connection) return;
    // "Lade …" nur beim ersten Laden; danach bleibt der letzte Stand sichtbar.
    if (!this._currentData) this._setStatus(texts(this._hass).loading);
    // Nur die zuletzt gestartete Anfrage darf die Anzeige ändern.
    const request = ++this._loadRequest;
    const generation = this._generation;

    try {
      const data = await this._hass.connection.sendMessagePromise({ type: "ortsnetz_map/get_points" });
      if (request !== this._loadRequest || generation !== this._generation) return;
      this._lastLoad = Date.now();
      this._currentData = data;
      this._applyScale(data);
      this._renderLegend();
      this._renderPoints(data);
      this._dataTime = this._formatDataTime(Date.now() - (toNumber(data.data_age) ?? 0) * 1000);
      this._setStatus(data.fetch_failed
        ? fill(texts(this._hass).refresh_failed, { t: this._dataTime })
        : `${fill(texts(this._hass).points, { n: data.points?.length ?? 0 })} · ${this._dataTime}`);
      this._retryCount = 0;
      clearTimeout(this._retryTimer);
      this._retryTimer = null;
    } catch (error) {
      if (request !== this._loadRequest || generation !== this._generation) return;
      console.error("Could not load Ortsnetz points", error);
      this._setStatus(
        this._currentData ? fill(texts(this._hass).refresh_failed, { t: this._dataTime }) : loadErrorText(error, texts(this._hass)),
      );
      this._scheduleRetry();
    }
  }

  // Nach einem Fehler nach 15, 30 und 60 s erneut versuchen (nur bei sichtbarem Tab);
  // danach übernimmt wieder das normale Intervall. Erfolg setzt die Zählung zurück.
  _scheduleRetry() {
    if (!this._map || this._retryTimer) return;
    const delay = RETRY_DELAYS[this._retryCount ?? 0];
    if (delay === undefined) return;
    this._retryCount = (this._retryCount ?? 0) + 1;
    const generation = this._generation;
    this._retryTimer = setTimeout(() => {
      this._retryTimer = null;
      if (generation !== this._generation || document.hidden) return;
      this._loadMeasurements();
    }, delay * 1000);
  }

  _applyScale(data) {
    // Schwellwerte und Farben kommen von der API (Farben: unter 207, 207–218, normal, 242–253, über 253).
    // Ungültige Farben (kein einfacher Farbwert) werden durch die Standardfarbe ersetzt.
    const colors = data?.scale?.colors;
    if (Array.isArray(colors) && colors.length === 5) {
      STATUSES.forEach((status, index) => {
        this._colors[status.key] = safeColor(colors[index]) ?? status.color;
      });
    }
    const scale = data?.scale || {};
    const threshold = (key) => toNumber(scale[key]) ?? DEFAULT_SCALE[key];
    this._scale = {
      criticalLow: threshold("criticalLow"),
      warningLow: threshold("warningLow"),
      warningHigh: threshold("warningHigh"),
      criticalHigh: threshold("criticalHigh"),
    };
  }

  // Berechnet die Features aus den Daten (Status, Legendenfilter, Koordinatenprüfung)
  // und gibt sie an die Karte weiter. Die Features werden immer gemerkt, auch wenn
  // die Karte gerade nicht bereit ist; style.load holt das Zeichnen dann nach.
  _renderPoints(data) {
    if (Array.isArray(data?.points)) {
      const features = [];
      const emergencyFeatures = [];
      for (const point of data.points) {
        const coordinates = toCoordinate(point);
        if (!coordinates) continue;
        const emergency = emergencyState(point.emergency_power_active);
        if (emergency === true) {
          // Eigener Marker statt Kreis; nie im Cluster, weil es keinen Spannungsstatus gibt.
          if (!this._enabled.has(EMERGENCY_KEY)) continue;
          emergencyFeatures.push({
            type: "Feature",
            geometry: { type: "Point", coordinates },
            properties: {
              emergency_power_active: true,
              stale: this._isStale(point),
              l1_v: point.l1_v ?? "",
              l2_v: point.l2_v ?? "",
              l3_v: point.l3_v ?? "",
              grid_frequency_hz: point.grid_frequency_hz ?? "",
              sample_count: point.sample_count ?? "",
              observed_at: point.observed_at ?? "",
              public_id: point.public_id ?? "",
            },
          });
          continue;
        }
        const status = this._pointStatus(point);
        if (!status || !this._enabled.has(status.key)) continue;

        const properties = {
          status: status.key,
          rank: status.rank,
          color: this._color(status.key),
          stale: this._isStale(point),
          l1_v: point.l1_v ?? "",
          l2_v: point.l2_v ?? "",
          l3_v: point.l3_v ?? "",
          grid_frequency_hz: point.grid_frequency_hz ?? "",
          sample_count: point.sample_count ?? "",
          observed_at: point.observed_at ?? "",
          forecast_yield: forecastYield(point) ?? "",
          // Marker und Popup lesen den Forecast aus denselben Feldern.
          forecast_kwh_per_kwp_day: forecastValue(point) ?? "",
          pv_forecast_kwh: point.pv_forecast_kwh ?? "",
          public_id: point.public_id ?? "",
          emergency_power_active: emergency === false ? false : "",
        };
        features.push({ type: "Feature", geometry: { type: "Point", coordinates }, properties });
      }
      this._allFeatures = features;
      this._featuresHash = hashString(JSON.stringify(features));
      this._emergencyFeatures = emergencyFeatures;
    }
    this._syncSource();
    this._syncEmergencyMarkers();
  }

  // ---- Notstrom-Marker ------------------------------------------------------

  // Ein HTML-Marker je Standort mit aktivem Notstrom. Marker überstehen Stilwechsel,
  // werden nur bei geänderten Daten neu gebaut und öffnen das Popup per Klick oder Taste.
  _syncEmergencyMarkers() {
    const map = this._map;
    if (!map || !this._maplibregl) return;
    const seen = new Set();
    for (const feature of this._emergencyFeatures) {
      const p = feature.properties;
      const id = p.public_id ? `id:${p.public_id}` : `at:${feature.geometry.coordinates.join(",")}`;
      if (seen.has(id)) continue;
      seen.add(id);
      const signature = JSON.stringify(feature);
      let marker = this._emergencyMarkers.get(id);
      if (!marker) {
        const element = document.createElement("div");
        element.className = "ortsnetz-emergency";
        element.dataset.emergency = "true";
        element.setAttribute("role", "button");
        element.setAttribute("tabindex", "0");
        element.innerHTML = EMERGENCY_ICON;
        const open = (event) => {
          event.stopPropagation();
          event.preventDefault();
          this._openPopup(this._maplibregl, marker.ortsnetzFeature);
        };
        element.addEventListener("click", open);
        element.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") open(event);
        });
        marker = new this._maplibregl.Marker({ element }).setLngLat(feature.geometry.coordinates).addTo(map);
        this._emergencyMarkers.set(id, marker);
      }
      if (marker.ortsnetzSignature !== signature) {
        marker.setLngLat(feature.geometry.coordinates);
        const element = marker.getElement();
        element.classList.toggle("stale", isStaleFlag(p.stale));
        element.setAttribute("aria-label", texts(this._hass).emergency_marker);
        element.title = texts(this._hass).emergency_active;
        marker.ortsnetzFeature = feature;
        marker.ortsnetzSignature = signature;
      }
    }
    for (const [id, marker] of this._emergencyMarkers) {
      if (seen.has(id)) continue;
      marker.remove();
      this._emergencyMarkers.delete(id);
    }
  }

  _clearEmergencyMarkers() {
    for (const marker of this._emergencyMarkers.values()) marker.remove();
    this._emergencyMarkers.clear();
  }

  _featureCollection() {
    return { type: "FeatureCollection", features: this._allFeatures };
  }

  // Quelle und Layer anlegen, sobald die Karte einen Stil hat. Ohne isStyleLoaded():
  // das ist nach jedem setData und während Kacheln laden false.
  _ensureSource() {
    const map = this._map;
    if (!map) return false;
    try {
      if (!map.getStyle()) return false;
      if (!map.getSource(SOURCE_ID)) {
        // Eine neue Quelle bekommt beim nächsten _syncSource die aktuellen Daten.
        this._sourceHash = null;
        map.addSource(SOURCE_ID, {
          type: "geojson",
          data: this._featureCollection(),
          cluster: true,
          clusterRadius: CLUSTER_RADIUS,
          clusterMaxZoom: CLUSTER_MAX_ZOOM,
          clusterProperties: CLUSTER_PROPERTIES,
        });
      }
      const layers = this._layers();
      layers.forEach((layer, index) => {
        if (map.getLayer(layer.id)) return;
        // Vor dem nächsten vorhandenen eigenen Layer einfügen, damit die Reihenfolge stimmt.
        const before = layers.slice(index + 1).find((next) => map.getLayer(next.id));
        map.addLayer(layer, before?.id);
      });
      return true;
    } catch (error) {
      // Stil noch nicht bereit: style.load ruft erneut auf.
      return false;
    }
  }

  _syncSource() {
    if (!this._ensureSource()) return;
    const map = this._map;
    if (this._sourceHash !== this._featuresHash) {
      map.getSource(SOURCE_ID).setData(this._featureCollection());
      this._sourceHash = this._featuresHash;
    }
    const color = this._clusterColor();
    const colorKey = JSON.stringify(color);
    if (this._paintedColors !== colorKey) {
      if (this._paintedColors !== null) map.setPaintProperty(CLUSTER_LAYER_ID, "circle-color", color);
      this._paintedColors = colorKey;
    }
  }

  // ---- Cluster als Tortendiagramme ----------------------------------------

  // Torten für die gerenderten Cluster. Kennung ist die cluster_id; Zahlen und Farben
  // dienen nur der Änderungsprüfung, damit bei Bewegung nichts neu aufgebaut wird.
  _updatePies() {
    const map = this._map;
    if (!map || !this._maplibregl) return;
    // Während eines Stilwechsels fehlt der Layer: Marker bis dahin stehen lassen.
    if (!map.getLayer(CLUSTER_LAYER_ID)) return;
    const seen = new Set();
    for (const feature of map.queryRenderedFeatures({ layers: [CLUSTER_LAYER_ID] })) {
      const p = feature.properties || {};
      const id = String(p.cluster_id);
      if (seen.has(id)) continue;
      seen.add(id);
      const signature = JSON.stringify([STATUSES.map((s) => Number(p[s.key]) || 0), STATUSES.map((s) => this._color(s.key))]);
      let marker = this._pieMarkers.get(id);
      if (!marker) {
        const element = document.createElement("div");
        marker = new this._maplibregl.Marker({ element }).setLngLat(feature.geometry.coordinates).addTo(map);
        this._pieMarkers.set(id, marker);
      }
      // Nach neuen Daten kann dieselbe cluster_id einen Cluster an anderer Stelle meinen
      // (auch mit gleichen Zahlen): Position nachführen, nur wenn sie sich geändert hat.
      const [lng, lat] = feature.geometry.coordinates;
      const previous = marker.ortsnetzFeature?.geometry.coordinates;
      if (previous && (previous[0] !== lng || previous[1] !== lat)) marker.setLngLat([lng, lat]);
      marker.ortsnetzFeature = feature;
      if (marker.ortsnetzSignature !== signature) {
        const pie = this._clusterElement(p);
        const zoom = (event) => {
          event.stopPropagation();
          event.preventDefault();
          this._zoomIntoCluster(marker.ortsnetzFeature);
        };
        pie.addEventListener("click", zoom);
        pie.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") zoom(event);
        });
        marker.getElement().replaceChildren(pie);
        marker.ortsnetzSignature = signature;
      }
    }
    for (const [id, marker] of this._pieMarkers) {
      if (seen.has(id)) continue;
      marker.remove();
      this._pieMarkers.delete(id);
    }
  }

  _clearPies() {
    for (const marker of this._pieMarkers.values()) marker.remove();
    this._pieMarkers.clear();
  }

  // Torte eines Clusters aus seinen Zählern je Status (Reihenfolge wie die Legende).
  _clusterElement(p) {
    const parts = STATUSES
      .map((s) => ({ status: s, n: Number(p[s.key]) || 0 }))
      .filter((part) => part.n > 0);
    const total = parts.reduce((sum, part) => sum + part.n, 0) || Number(p.point_count) || 0;
    // Gleiche Größe wie der Cluster-Kreis darunter (28–72 px).
    const size = Math.round(Math.min(72, 28 + 4 * Math.sqrt(total)));
    const r = (size - 4) / 2; // innerhalb des weißen Rands
    let shapes = "";
    if (parts.length <= 1) {
      const part = parts[0];
      const key = part?.status.key ?? "normal";
      shapes = `<circle cx="${r}" cy="${r}" r="${r}" fill="${escapeHtml(this._color(key))}" data-status="${key}" data-count="${part?.n ?? total}"/>`;
    } else {
      let angle = -Math.PI / 2;
      for (const part of parts) {
        const next = angle + (part.n / total) * 2 * Math.PI;
        const x1 = r + r * Math.cos(angle);
        const y1 = r + r * Math.sin(angle);
        const x2 = r + r * Math.cos(next);
        const y2 = r + r * Math.sin(next);
        const large = next - angle > Math.PI ? 1 : 0;
        shapes += `<path d="M${r} ${r} L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${escapeHtml(this._color(part.status.key))}" data-status="${part.status.key}" data-count="${part.n}"/>`;
        angle = next;
      }
    }
    const T = texts(this._hass);
    const label = fill(T.cluster, { n: total, parts: parts.map((part) => `${part.n} ${statusLabel(part.status, T)}`).join(", ") });
    const element = document.createElement("div");
    element.className = "ortsnetz-pie";
    if (p.cluster_id !== undefined) element.dataset.clusterId = String(p.cluster_id);
    element.setAttribute("role", "button");
    element.setAttribute("tabindex", "0");
    element.setAttribute("aria-label", label);
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    element.innerHTML = `<svg width="${size - 4}" height="${size - 4}" viewBox="0 0 ${size - 4} ${size - 4}" aria-hidden="true">${shapes}</svg><span aria-hidden="true">${total}</span>`;
    return element;
  }

  // Clusterfarbe nach dem höchsten Rang (siehe STATUSES.rank).
  _clusterColor() {
    const byRank = [...STATUSES].sort((a, b) => b.rank - a.rank);
    const expression = ["match", ["get", "worst"]];
    for (const status of byRank.slice(0, -1)) expression.push(status.rank, this._color(status.key));
    expression.push(this._color(byRank[byRank.length - 1].key));
    return expression;
  }

  _layers() {
    return [
      {
        id: CLUSTER_LAYER_ID,
        type: "circle",
        source: SOURCE_ID,
        filter: ["has", "point_count"],
        paint: {
          "circle-color": this._clusterColor(),
          // 28–72 px Durchmesser, wachsend mit der Anzahl.
          "circle-radius": ["min", 36, ["+", 14, ["*", 2, ["sqrt", ["get", "point_count"]]]]],
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 2,
          "circle-opacity": 0.95,
        },
      },
      {
        id: LAYER_ID,
        type: "circle",
        source: SOURCE_ID,
        filter: ["!", ["has", "point_count"]],
        paint: {
          // Radius nach erwartetem PV-Ertrag (0–10 kWh/kWp/Tag), ohne Forecast 7 px.
          "circle-radius": [
            "case",
            ["==", ["get", "forecast_yield"], ""],
            7,
            ["interpolate", ["linear"], ["to-number", ["get", "forecast_yield"], 0], 0, 5, 10, 14],
          ],
          "circle-color": ["get", "color"],
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 1.5,
          "circle-opacity": ["case", ["==", ["get", "stale"], true], 0.4, 0.95],
          "circle-stroke-opacity": ["case", ["==", ["get", "stale"], true], 0.5, 1],
        },
      },
    ];
  }

  // ---- Diagnose (Option debug) ----------------------------------------------

  // Zahlen für die Diagnosezeile: gesetzte Punkte, sichtbare Cluster und Einzelpunkte.
  _debugStats() {
    const map = this._map;
    const rendered = (layer, key) => {
      const found = new Map();
      if (!map?.getLayer(layer)) return found;
      // Features an Kachelgrenzen kommen mehrfach; je Kennung einmal zählen.
      for (const feature of map.queryRenderedFeatures({ layers: [layer] })) found.set(feature.properties?.[key], feature);
      return found;
    };
    const clusters = rendered(CLUSTER_LAYER_ID, "cluster_id");
    let clusterPoints = 0;
    for (const feature of clusters.values()) clusterPoints += Number(feature.properties.point_count) || 0;
    return {
      zoom: map ? map.getZoom() : 0,
      set: this._allFeatures.length,
      clusters: clusters.size,
      clusterPoints,
      singles: rendered(LAYER_ID, "public_id").size,
    };
  }

  _updateDebug() {
    if (!this._debugElement || !this._config.debug || !this._map) return;
    const stats = this._debugStats();
    const zoom = stats.zoom.toLocaleString(timeLocale(this._hass), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    this._debugElement.textContent = fill(texts(this._hass).debug, { ...stats, zoom });
  }

  // Uhrzeit der Daten, an einem anderen Tag mit Datum.
  _formatDataTime(time) {
    if (new Date(time).toDateString() !== new Date().toDateString()) return this._formatDate(time);
    return new Date(time).toLocaleTimeString(timeLocale(this._hass), { hour: "2-digit", minute: "2-digit" });
  }

  _formatDate(value) {
    if (!value) return texts(this._hass).unknown;
    return new Date(value).toLocaleString(timeLocale(this._hass), {
      day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit",
    });
  }

  _setStatus(text) {
    this._statusText = text;
    this._renderStatus();
  }

  // Zweite Zeile der Statusanzeige für Probleme mit der Karte; entprellt, weil
  // MapLibre je fehlender Kachel einen Fehler meldet.
  _setMapProblem(text) {
    if ((this._mapProblem ?? null) === text) return;
    this._mapProblem = text;
    if (this._problemTimer) return;
    this._problemTimer = setTimeout(() => {
      this._problemTimer = null;
      this._renderStatus();
    }, 500);
  }

  _renderStatus() {
    if (!this._statusElement) return;
    const lines = [this._statusText, this._mapProblem].filter(Boolean);
    this._statusElement.textContent = lines.join("\n");
  }

  getCardSize() { return 6; }

  getGridOptions() {
    // Bildschirmhöhe: Home Assistant übernimmt die Höhe der Card (rows: "auto").
    if (this._config?.height === "screen") {
      return { columns: 12, rows: "auto", min_columns: 3 };
    }
    return {
      columns: 12,
      rows: 8,
      min_columns: 3,
      min_rows: 3,
    };
  }

  // Ohne DOM testbar (Vitest).
  static popupPanOffset(...args) { return popupPanOffset(...args); }

  static getConfigElement() { return document.createElement("ortsnetz-map-card-editor"); }

  static getStubConfig() {
    return { zoom: 10, phase: "auto", refresh_interval: 300, show_status: true, show_legend: true, cooperative_gestures: true };
  }
}

class OrtsnetzMapCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    // Konfiguration wie in der YAML (ohne ergänzte Standardwerte).
    this._config = {};
    this._hass = null;
  }

  // Nur beim ersten hass neu zeichnen: hass ändert sich mehrmals pro Sekunde und
  // ein Neuaufbau würde laufende Eingaben verwerfen.
  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._render();
  }

  setConfig(config) {
    const next = { ...config };
    const changed = JSON.stringify(next) !== JSON.stringify(this._config);
    this._config = next;
    if (changed || !this._rendered) this._render();
  }

  // Werte für die Anzeige: Standardwerte ergänzt.
  get _view() { return normalizeConfig(this._config); }
  _usesHaLocation() { return this._view.latitude === undefined || this._view.longitude === undefined; }

  _render() {
    if (!this.shadowRoot) return;
    this._rendered = true;
    const view = this._view;
    const useHaLocation = this._usesHaLocation();
    const T = texts(this._hass);
    const lat = useHaLocation ? (this._hass?.config?.latitude ?? "") : view.latitude;
    const lon = useHaLocation ? (this._hass?.config?.longitude ?? "") : view.longitude;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; color:var(--primary-text-color); }
        .editor { display:grid; gap:16px; padding:8px 0; }
        .section { display:grid; gap:12px; }
        .section-title { font-size:14px; font-weight:600; color:var(--primary-text-color); }
        .grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
        label.field { display:grid; gap:6px; font-size:12px; color:var(--secondary-text-color); }
        input, select { box-sizing:border-box; width:100%; min-height:44px; padding:9px 12px; border:1px solid var(--divider-color); border-radius:8px; background:var(--card-background-color); color:var(--primary-text-color); font:inherit; font-size:14px; }
        input:focus, select:focus { outline:2px solid var(--primary-color); outline-offset:1px; }
        .check { display:flex; align-items:center; gap:10px; min-height:36px; font-size:14px; }
        .check input { width:20px; height:20px; min-height:0; }
        .hint { font-size:12px; line-height:1.4; color:var(--secondary-text-color); }
        .coords[hidden] { display:none; }
        .value-row { display:flex; gap:8px; align-items:center; }
        .value-row input { flex:1; }
        .unit { min-width:28px; color:var(--secondary-text-color); font-size:13px; }
        @media (max-width:520px) { .grid { grid-template-columns:1fr; } }
      </style>
      <div class="editor">
        <div class="section">
          <div class="section-title">${T.e_display}</div>
          <div class="grid">
            <label class="field">${T.e_zoom}<input data-key="zoom" type="number" min="1" max="19" step="1" value="${escapeHtml(view.zoom)}"></label>
            <label class="field">${T.e_theme}<select data-key="theme">
              <option value="auto" ${view.theme === "auto" ? "selected" : ""}>${T.e_theme_auto}</option>
              <option value="light" ${view.theme === "light" ? "selected" : ""}>${T.e_theme_light}</option>
              <option value="dark" ${view.theme === "dark" ? "selected" : ""}>${T.e_theme_dark}</option>
            </select></label>
            <label class="field">${T.e_height}<select data-key="height">
              <option value="grid" ${view.height === "grid" ? "selected" : ""}>${T.e_height_grid}</option>
              <option value="screen" ${view.height === "screen" ? "selected" : ""}>${T.e_height_screen}</option>
            </select></label>
            ${view.height === "screen" ? `
            <label class="field">${T.e_height_landscape}<div class="value-row"><input data-key="height_landscape" type="number" min="20" max="100" step="5" value="${escapeHtml(view.height_landscape)}"><span class="unit">%</span></div></label>
            <label class="field">${T.e_height_portrait}<div class="value-row"><input data-key="height_portrait" type="number" min="20" max="100" step="5" value="${escapeHtml(view.height_portrait)}"><span class="unit">%</span></div></label>` : ""}
            <label class="field">${T.e_phase}<select data-key="phase">
              <option value="auto" ${view.phase === "auto" ? "selected" : ""}>${T.e_all_phases}</option>
              <option value="L1" ${view.phase === "L1" ? "selected" : ""}>L1</option>
              <option value="L2" ${view.phase === "L2" ? "selected" : ""}>L2</option>
              <option value="L3" ${view.phase === "L3" ? "selected" : ""}>L3</option>
            </select></label>
            <label class="field">${T.e_refresh}<div class="value-row"><input data-key="refresh_interval" type="number" min="60" max="3600" step="60" value="${escapeHtml(view.refresh_interval)}"><span class="unit">s</span></div></label>
          </div>
          <label class="check"><input data-key="show_status" type="checkbox" ${view.show_status ? "checked" : ""}>${T.e_show_status}</label>
          <label class="check"><input data-key="show_legend" type="checkbox" ${view.show_legend ? "checked" : ""}>${T.e_show_legend}</label>
          <label class="check"><input data-key="cooperative_gestures" type="checkbox" ${view.cooperative_gestures ? "checked" : ""}>${T.e_coop}</label>
          <div class="hint">${T.e_coop_hint}</div>
          <div class="hint">${view.height === "screen" ? T.e_height_hint : T.e_size_hint}</div>
        </div>
        <div class="section">
          <div class="section-title">${T.e_center}</div>
          <label class="check"><input data-key="use_ha_location" type="checkbox" ${useHaLocation ? "checked" : ""}>${T.e_use_ha}</label>
          <div class="grid coords" ${useHaLocation ? "hidden" : ""}>
            <label class="field">${T.e_lat}<input data-key="latitude" type="number" min="-90" max="90" step="0.000001" value="${escapeHtml(lat)}"></label>
            <label class="field">${T.e_lon}<input data-key="longitude" type="number" min="-180" max="180" step="0.000001" value="${escapeHtml(lon)}"></label>
          </div>
          <div class="hint">${T.e_ha_hint}</div>
        </div>
      </div>`;

    this.shadowRoot.querySelectorAll("input, select").forEach((element) => {
      element.addEventListener("change", (event) => this._valueChanged(event));
    });
  }

  // Nur geänderte, gültige Werte schreiben; Standardwerte entfallen aus der YAML.
  _valueChanged(event) {
    const target = event.currentTarget;
    const key = target.dataset.key;
    if (!key) return;
    const next = { ...this._config };
    const setValue = (name, value) => {
      if (value === DEFAULT_CONFIG[name]) delete next[name];
      else next[name] = value;
    };
    let rerender = key === "use_ha_location" || key === "height";

    if (key === "use_ha_location") {
      if (target.checked) {
        delete next.latitude;
        delete next.longitude;
      } else {
        next.latitude = Number(this._hass?.config?.latitude ?? 0);
        next.longitude = Number(this._hass?.config?.longitude ?? 0);
      }
    } else if (["show_status", "show_legend", "cooperative_gestures"].includes(key)) {
      setValue(key, target.checked);
    } else if (key in CONFIG_RANGES) {
      const number = String(target.value).trim() === "" ? null : toNumber(target.value);
      if (number === null) {
        // Koordinaten: ungültige Eingabe verwerfen; Zoom/Intervall: zurück zum Standard.
        if (key === "latitude" || key === "longitude") {
          this._render();
          return;
        }
        delete next[key];
      } else {
        const [min, max] = CONFIG_RANGES[key];
        let value = Math.min(max, Math.max(min, number));
        if (INTEGER_KEYS.includes(key)) value = Math.round(value);
        setValue(key, value);
        rerender = value !== number;
      }
    } else {
      setValue(key, target.value);
    }

    this._config = next;
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: next }, bubbles: true, composed: true,
    }));
    // Geklemmte Werte und den Standort-Bereich neu anzeigen.
    if (rerender) this._render();
  }
}

// Registry-sicher registrieren (Issue #22). Lädt eine andere Karte oder ein Add-on den
// Polyfill @webcomponents/scoped-custom-element-registry, ersetzt er window.customElements
// durch eine neue, leere Registry. Home Assistant sucht Karten dort und meldet sonst
// "Custom element doesn't exist". Das passiert auch nach dem Laden dieser Datei, etwa wenn
// eine weitere Ressource erst später kommt. Darum wird idempotent in der jeweils aktuellen
// Registry angemeldet: sofort, zügig im Start (500 ms), danach alle 10 s und bei
// load, location-changed und Sichtbarkeitswechsel. Ein Durchlauf prüft nur zwei Einträge.
(function keepRegistered(definitions) {
  const ensure = () => {
    for (const [name, constructor] of definitions) {
      try {
        if (!customElements.get(name)) customElements.define(name, constructor);
      } catch (error) {
        // Name schon vergeben oder Klasse abgelehnt: ein anderer Lader war schneller.
      }
    }
  };
  ensure();
  let rounds = 0;
  const later = (delay) => {
    const timer = setTimeout(() => {
      ensure();
      later(rounds++ < 40 ? 500 : 10000);
    }, delay);
    if (timer && timer.unref) timer.unref(); // hält in Node-Tests den Prozess nicht offen
  };
  later(500);
  if (window.addEventListener) {
    window.addEventListener("load", ensure, { once: true });
    window.addEventListener("location-changed", ensure);
  }
  if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("visibilitychange", ensure);
})([
  ["ortsnetz-map-card-editor", OrtsnetzMapCardEditor],
  ["ortsnetz-map-card", OrtsnetzMapCard],
]);

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "ortsnetz-map-card")) {
  window.customCards.push({
    type: "ortsnetz-map-card",
    name: "Ortsnetz Map",
    description: texts(globalThis.document?.querySelector?.("home-assistant")?.hass).description,
    preview: false,
  });
}
