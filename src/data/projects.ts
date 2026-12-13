export type Category = 'web' | 'game' | 'bot';

/**
 * Bildschirmfotos je Projekt. Jedes Bild gibt es in hell und dunkel, damit die
 * Vorschau zum gewählten Design der Seite passt. Spiele und der Bot haben nur
 * eine Ansicht — dort bleibt `desktop` die einzige Quelle.
 */
export type Shot = {
  desktop?: string;
  desktopDunkel?: string;
  mobile?: string;
  mobileDunkel?: string;
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  ai?: boolean;
  year: string;
  status: 'live' | 'intern' | 'archiv';
  summary: string;
  problem: string;
  features: string[];
  stack: string[];
  highlights: { label: string; value: string }[];
  shots?: Shot;
  repo?: string;
  demo?: string;
  /** 'demo' = Beispieldaten ohne Anmeldung, 'live' = echte Anwendung ohne Login. */
  demoArt?: 'demo' | 'live';
  coverIcon:
    | 'calendar'
    | 'target'
    | 'car'
    | 'folder'
    | 'sparkles'
    | 'dumbbell'
    | 'wallet'
    | 'gamepad'
    | 'trophy'
    | 'bot';
};

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Alle Projekte' },
  { id: 'web', label: 'Web-Anwendungen' },
  { id: 'game', label: 'Spiele' },
  { id: 'bot', label: 'Bots & Automatisierung' },
];

export const projects: Project[] = [
  {
    id: 'meal-planner',
    title: 'Meal Planner',
    subtitle: 'Gemeinsame Essensplanung mit KI',
    category: 'web',
    ai: true,
    year: '2026',
    status: 'live',
    summary:
      'Web-App für Haushalte: Wochenplan, gemeinsame Rezeptsammlung und ein KI-Assistent, der aus den Vorgaben aller Mitglieder einen Plan baut und die Einkaufsliste daraus ableitet.',
    problem:
      'Wer für mehrere Personen kocht, sammelt Rezepte in Chats, Zetteln und Screenshots. Diese App bündelt Sammlung, Planung und Einkauf an einer Stelle — inklusive Allergien, Küchenvorlieben und Zeitbudget.',
    features: [
      'Eigene Rezeptsammlung mit Suche, Bewertungen, Favoriten und Kommentaren je Haushalt',
      'Wochenplan per Drag & Drop, auf Wunsch komplett von der KI erzeugt — nach Ernährungsform, Allergien und Küchengeräten aller Haushaltsmitglieder',
      'Einkaufsliste, die aus dem Plan abgeleitet und nach Zutaten gruppiert wird; Mengen werden über Einheiten hinweg korrekt summiert',
      'Echtzeit-Synchronisation zwischen allen Geräten eines Haushalts über Server-Sent Events',
      'Rezepte werden nie gelöscht, sondern archiviert — Bewertungen und Historie bleiben erhalten',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind 4', 'Express', 'PostgreSQL', 'DeepSeek API', 'Docker'],
    highlights: [
      { label: 'Bereiche', value: '6' },
      { label: 'Rollen', value: '3' },
      { label: 'Live seit', value: '2026' },
    ],
    shots: {
      desktop: '/shots/meal-desktop-hell.webp',
      desktopDunkel: '/shots/meal-desktop-dunkel.webp',
      mobile: '/shots/meal-mobil-hell.webp',
      mobileDunkel: '/shots/meal-mobil-dunkel.webp',
    },
    demo: 'https://demo-mealplanner.nas-timgreen.com/',
    repo: 'https://github.com/Sarkei/meal-planner',
    coverIcon: 'calendar',
  },
  {
    id: 'darts-tracker',
    title: 'Darts Tracker',
    subtitle: 'Match-Tracking, Statistik und Rangliste',
    category: 'web',
    ai: true,
    year: '2026',
    status: 'live',
    summary:
      'Selbst gehostete Darts-App fürs Wohnzimmer: Live-Scoring nach offiziellen Regeln, Checkout-Vorschläge, Wurfhistorie, Elo-Rangliste und ein Kamera-Modus, der das Handy als Sensor nutzt.',
    problem:
      'Papierbögen können keine Averages, Doppelquoten oder Checkout-Wege ausrechnen. Die App ist die Anzeigetafel für ein oder mehrere Geräte — Handy zum Eingeben, Tablet als Board.',
    features: [
      'Spielstand wird aus den gespeicherten Wurf-Ereignissen neu berechnet — Undo und Korrekturen bleiben exakt',
      'Regelwerk inklusive Bust, Double-In/Double-Out, Leg- und Satzwechsel sowie Checkout-Vorschlägen mit Alternativen',
      'Statistik mit Treffer-Heatmap, Average, First-9, Doppel- und Checkoutquote, 180ern und Busts',
      'Elo-Rangliste (K = 32) aus allen beendeten Matches',
      'KI-Analyse und Trainingsplan aus den eigenen Wurfdaten',
      'Kamera-Tracking als eigener Modus: Board-Erkennung im Browser, Live-Dashboard auf einem zweiten Gerät',
    ],
    stack: ['React PWA', 'TypeScript', 'Express', 'PostgreSQL', 'SSE', 'DeepSeek API', 'Docker'],
    highlights: [
      { label: 'Spieler', value: '2 – 8' },
      { label: 'Startpunkte', value: '301–1001' },
      { label: 'Kameras', value: '1–2' },
    ],
    shots: {
      desktop: '/shots/darts-desktop-hell.webp',
      desktopDunkel: '/shots/darts-desktop-dunkel.webp',
      mobile: '/shots/darts-mobil-hell.webp',
      mobileDunkel: '/shots/darts-mobil-dunkel.webp',
    },
    demo: 'https://demo-darts.nas-timgreen.com/',
    repo: 'https://github.com/Sarkei/darts-tracker',
    coverIcon: 'target',
  },
  {
    id: 'mitfahr-io',
    title: 'MitFahr.io',
    subtitle: 'Fahrgemeinschaften fair abrechnen',
    category: 'web',
    year: '2026',
    status: 'live',
    summary:
      'Eine App für Fahrgemeinschaften: Fahrten eintragen, Spritkosten automatisch aus dem tagesaktuellen Tankpreis berechnen und in einer Matrix sehen, wer wem was schuldet.',
    problem:
      'Nach jeder gemeinsamen Fahrt beginnt dieselbe Rechnerei. MitFahr.io rechnet die Kosten je Insasse aus, schreibt den Tankpreis fest und hält offene Beträge samt Begleichung nachvollziehbar.',
    features: [
      'Kosten je Fahrt aus Kilometern, Verbrauch und automatisch abgerufenem Tankpreis (MTS-K-Daten)',
      'Zahlungsmatrix mit Fahrern und Mitfahrern: einzelne Zelle oder alle offenen Beträge einer Person begleichen',
      'Personen-Übersicht mit Fahrten, Kilometern und offenen Beträgen je Mitglied',
      'Konto-Seite mit Zuhause-Adresse (Schnellwahl beim Eintragen), Preisquelle und Web-Push aufs Handy',
      'Rollen und Rechte: normale Konten tragen eigene Fahrten ein, Admins verwalten Personen und Einstellungen',
      'Passwort vergessen per E-Mail-Code, Admin-Dashboard mit Kontenübersicht und Passwort-Reset',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind 4', 'Express', 'PostgreSQL', 'Cloudflare Tunnel', 'Docker'],
    highlights: [
      { label: 'Bereiche', value: '4' },
      { label: 'Tankpreis', value: 'live' },
      { label: 'Kosten', value: 'pro Kopf' },
    ],
    shots: {
      desktop: '/shots/mitfahr-desktop-hell.webp',
      desktopDunkel: '/shots/mitfahr-desktop-dunkel.webp',
      mobile: '/shots/mitfahr-mobil-hell.webp',
      mobileDunkel: '/shots/mitfahr-mobil-dunkel.webp',
    },
    demo: 'https://demo-mitfahr.nas-timgreen.com/',
    repo: 'https://github.com/Sarkei/tankpreis-rechner',
    coverIcon: 'car',
  },
  {
    id: 'education-planner',
    title: 'Education Planner',
    subtitle: 'Schulunterlagen wie in OneNote',
    category: 'web',
    year: '2026',
    status: 'live',
    summary:
      'Dateiverwaltung für die Berufsschule: links der Ordnerbaum, rechts das Dokument im Office-Editor. Alles liegt als echte Datei auf dem eigenen Server, inklusive Volltextsuche und Versionen.',
    problem:
      'Unterlagen liegen verstreut in Cloud-Ordnern, Downloads und Mails. Der Education Planner bringt sie in eine Struktur, die sich wie ein Notizbuch bedient — und die Daten bleiben auf der eigenen Hardware.',
    features: [
      'Ordnerbaum mit Drag & Drop, Papierkorb und Wiederherstellung',
      'Word-, Excel- und PowerPoint-Dateien direkt im Browser bearbeiten (ONLYOFFICE), inklusive gemeinsamem Arbeiten',
      'Automatisches Speichern mit Versionierung — die letzten 20 Fassungen bleiben erhalten',
      'Volltextsuche über Inhalte von docx, xlsx, pptx, PDF und Textdateien mit deutschen Wortstämmen',
      'Uploads in 8-MB-Teilen, damit auch große Dateien durch den Tunnel kommen',
      'Galerie- und Listenansicht, Freigaben pro Ordner oder Datei',
    ],
    stack: ['React 19', 'TypeScript', 'Express', 'PostgreSQL', 'ONLYOFFICE Docs', 'Docker'],
    highlights: [
      { label: 'Versionen', value: '20' },
      { label: 'Formate', value: '15+' },
      { label: 'Suche', value: 'Volltext' },
    ],
    shots: {
      desktop: '/shots/edu-desktop-hell.webp',
      desktopDunkel: '/shots/edu-desktop-dunkel.webp',
      mobile: '/shots/edu-mobil-hell.webp',
      mobileDunkel: '/shots/edu-mobil-dunkel.webp',
    },
    demo: 'https://demo-education.nas-timgreen.com/',
    repo: 'https://github.com/Sarkei/education-planner',
    coverIcon: 'folder',
  },
  {
    id: 'kita-planner',
    title: 'Kita-Planer',
    subtitle: 'Pädagogische Angebote per KI',
    category: 'web',
    ai: true,
    year: '2025',
    status: 'live',
    summary:
      'Aus wenigen Angaben — Thema, Zielgruppe, Dauer — entsteht ein vollständiges pädagogisches Angebot mit Materialliste, Zielen, Vorbereitung und Schritten, optional zweisprachig und illustriert.',
    problem:
      'Angebote für den Morgenkreis oder die Turnstunde entstehen oft abends nach Dienstschluss. Der Kita-Planer liefert einen fertigen Entwurf, den Erzieherinnen nur noch prüfen und anpassen müssen.',
    features: [
      'Kategorien von Morgenkreis über Experimente bis Kamishibai, Zielgruppen von Krippe bis Vorschule',
      'Strukturierte Ausgabe per JSON-Modus, damit Titel, Material und Schritte einzeln weiterverarbeitet werden können',
      'Bibliothek mit Suche, PDF-Export und optionalen Illustrationen',
      'Zweisprachige Angebote (Deutsch/Englisch) für mehrsprachige Gruppen',
    ],
    stack: ['React', 'TypeScript', 'Mistral API', 'PostgreSQL', 'Docker'],
    highlights: [
      { label: 'Kategorien', value: '7' },
      { label: 'Export', value: 'PDF' },
      { label: 'Sprachen', value: 'DE / EN' },
    ],
    repo: 'https://github.com/Sarkei/kita-planner',
    shots: {
      desktop: '/shots/kita-desktop-hell.webp',
      desktopDunkel: '/shots/kita-desktop-dunkel.webp',
      mobile: '/shots/kita-mobil-hell.webp',
      mobileDunkel: '/shots/kita-mobil-dunkel.webp',
    },
    demo: 'https://demo-kita.nas-timgreen.com/',
    coverIcon: 'sparkles',
  },
  {
    id: 'fitness-tracker',
    title: 'VRTX Fitness',
    subtitle: 'Training, Ernährung und KI-Coach',
    category: 'web',
    ai: true,
    year: '2026',
    status: 'live',
    summary:
      'Trainings- und Ernährungs-App: Sätze werden live protokolliert, Mahlzeiten per Text, Foto oder Barcode erfasst, und ein KI-Coach leitet daraus Wochenpläne und Fortschrittsberichte ab.',
    problem:
      'Trainingsapps zwingen in feste Pläne. VRTX geht vom tatsächlichen Training aus und verbindet Volumen, Ernährung und Körperdaten in einer Auswertung.',
    features: [
      'Live-Sessions mit Satzprotokoll, Vorlagen und Wochenplänen',
      'Mahlzeiten per Freitext, Foto oder Barcode mit Nährwertschätzung',
      'KI-Coach für Trainingspläne und Wochenberichte auf Basis der eigenen Daten',
      'Gewichtsverlauf, Körpermaße, Check-ins und Tagesziele',
      'Datenexport als JSON oder CSV',
    ],
    stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Open Food Facts', 'Docker'],
    highlights: [
      { label: 'Module', value: '6' },
      { label: 'Quellen', value: 'Text/Foto/EAN' },
      { label: 'Export', value: 'JSON/CSV' },
    ],
    repo: 'https://github.com/Sarkei/fitness-tracker',
    shots: {
      desktop: '/shots/fitness-desktop-hell.webp',
      desktopDunkel: '/shots/fitness-desktop-dunkel.webp',
      mobile: '/shots/fitness-mobil-hell.webp',
      mobileDunkel: '/shots/fitness-mobil-dunkel.webp',
    },
    demo: 'https://demo-fitness.nas-timgreen.com/',
    coverIcon: 'dumbbell',
  },
  {
    id: 'eishockey',
    title: 'Eishockey',
    subtitle: 'DEL2, DEL und NHL in einer App',
    category: 'web',
    year: '2026',
    status: 'live',
    summary:
      'Spielplan, Tabelle und Live-Ergebnisse für DEL2, DEL und NHL — mit Lieblingsverein, Zonen in der Tabelle, News, Kalender-Abo und Push, wenn das eigene Spiel beginnt.',
    problem:
      'Die offiziellen Apps zeigen Werbung, decken eine Liga ab und lassen die NHL außen vor. Diese App bündelt alle drei Wettbewerbe, kennt den eigenen Verein und meldet Anpfiff und Tore aus der eigenen Instanz.',
    features: [
      'Startseite mit Tabellenplatz, nächstem Spiel, letzten Ergebnissen und News des Lieblingsvereins',
      'Live-Spiele mit Uhr, Dritteln, Torschützen, Strafen und Torschüssen — Zustand je Partie gerechnet, nicht aus Feldvorhandensein gelesen',
      'Tabelle mit Playoff-, Pre-Playoff- und Playdown-Zonen; Umschalter nur, wenn ein Spiel die Zahlen verändern kann',
      'Ergebnisse mit Richtung und Gegnernamen aus Sicht des eigenen Vereins',
      'Kalender-Abo (ICS) und Web-Push für Anpfiff und Ergebnisse, ohne Drittanbieter',
      'Quellen del-2.org, penny-del.org und nhl.com, serverseitig zwischengespeichert',
    ],
    stack: ['React 19', 'TypeScript', 'Express', 'PostgreSQL', 'Web Push', 'Docker', 'Android-Widgets'],
    highlights: [
      { label: 'Wettbewerbe', value: '3' },
      { label: 'Widgets', value: '2' },
      { label: 'Live-Takt', value: '15 s' },
    ],
    shots: {
      desktop: '/shots/eishockey-desktop-hell.webp',
      desktopDunkel: '/shots/eishockey-desktop-dunkel.webp',
      mobile: '/shots/eishockey-mobil-hell.webp',
      mobileDunkel: '/shots/eishockey-mobil-dunkel.webp',
    },
    demo: 'https://eishockey.nas-timgreen.com/?demo=1',
    repo: 'https://github.com/Sarkei/icehockey',
    coverIcon: 'trophy',
  },
  {
    id: 'scoretab',
    title: 'ScoreTab',
    subtitle: 'Punktezähler für den Spieleabend',
    category: 'web',
    year: '2026',
    status: 'live',
    summary:
      'Punktezähler für Karten- und Brettspiele: Spieler und Gruppen, Regel-Vorlagen, Rundenmatrix mit Zwischensummen, Siegerermittlung, Historie und Bestenliste — als PWA, APK und Windows-App, offline nutzbar.',
    problem:
      'Wer Kniffel, Wizard oder Doppelkopf mit mehreren Tischen spielt, führt sonst drei Zettel. ScoreTab kennt die Gewinnregeln, mehrere parallele Partien, den Team-Modus und rechnet die Rangliste selbst.',
    features: [
      'Regel-Vorlagen: höchste oder niedrigste Punktzahl gewinnt, Zielpunkt, Rundenlimit je Spieleranzahl, Einzel- oder Teammodus',
      'Rundenmatrix mit Zwischensummen, Rangliste mit Medaillen und Vorzeichen-Umschalter je Feld',
      'Eingabe per Tab/Enter, auf Touch-Geräten mit eigenem Zahlenpad inklusive Minus',
      'Mehrere laufende Runden parallel; nach jeder Runde gespeichert und fortsetzbar',
      'Historie mit Filtern und Rundendetails, Bestenliste mit Quote und Diagramm der Spielarten',
      'Offline nutzbar: der Stand liegt lokal und geht zusätzlich an den Server',
      'Installierbar: PWA am Handy, APK mit Selbst-Update, Windows-Setup und Portable',
      'Eigene Gestaltung im gemeinsamen Gerüst aller Apps, hell und dunkel aus einer Palette',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind 4', 'Express', 'SQLite', 'Docker'],
    highlights: [
      { label: 'Bereiche', value: '6' },
      { label: 'Spieler', value: '2 – 20' },
      { label: 'Plattformen', value: '3' },
    ],
    shots: {
      desktop: '/shots/score-desktop-hell.webp',
      desktopDunkel: '/shots/score-desktop-dunkel.webp',
      mobile: '/shots/score-mobil-hell.webp',
      mobileDunkel: '/shots/score-mobil-dunkel.webp',
    },
    demo: 'https://score.nas-timgreen.com/',
    demoArt: 'live',
    repo: 'https://github.com/Sarkei/score',
    coverIcon: 'gamepad',
  },
  {
    id: 'budget-tracker',
    title: 'Budget Tracker',
    subtitle: 'Private Finanzen, sauber getrennt',
    category: 'web',
    year: '2026',
    status: 'live',
    summary:
      'Blazor-Server-Anwendung für mehrere Konten, Daueraufträge, geplante Zahlungen, Spartöpfe und gemeinsame Ausgaben — mit echter SQLite-Datei im eigenen Container.',
    problem:
      'Finanz-Apps liegen in der Cloud und mischen private Daten mit Werbung. Diese Variante läuft vollständig auf eigener Hardware und bleibt trotzdem bedienbar wie eine moderne Web-App.',
    features: [
      'Mehrere Konten mit Typ, Währung, Farbe und Anfangssaldo; Umschaltung über die Seitenleiste',
      'Wiederkehrende Posten mit Intervallen, Ratenzahlungen und geplanten Zahlungen',
      'Spartöpfe mit Fortschritt und Auswertungen nach Kategorie und Zeitraum',
      'Fremdwährungen mit tagesaktuellem Kurs',
      'Gemeinsame Ausgaben in Gruppen',
    ],
    stack: ['C#', '.NET 8', 'Blazor Server', 'SQLite', 'Docker'],
    highlights: [
      { label: 'Sprache', value: 'C#' },
      { label: 'Speicher', value: 'SQLite' },
      { label: 'Betrieb', value: 'self-hosted' },
    ],
    repo: 'https://github.com/Sarkei/budget-tracker',
    shots: {
      desktop: '/shots/budget-desktop-hell.webp',
      desktopDunkel: '/shots/budget-desktop-dunkel.webp',
      mobile: '/shots/budget-mobil-hell.webp',
      mobileDunkel: '/shots/budget-mobil-dunkel.webp',
    },
    demo: 'https://demo-budget.nas-timgreen.com/',
    coverIcon: 'wallet',
  },
  {
    id: 'space-invaders',
    title: 'Space Invaders',
    subtitle: 'Ein Spiel, zwei Renderer',
    category: 'game',
    year: '2025',
    status: 'archiv',
    summary:
      'Space-Invaders-Variante in Java 21: dieselbe Spiellogik läuft als Swing-Anwendung auf dem Desktop und als Browser-Spiel, das über WebSockets ferngesteuert wird.',
    problem:
      'Ein Experiment zur Trennung von Spiellogik und Darstellung: die Engine kennt weder Fenster noch Pixel, sie liefert Zeichenaufrufe oder JSON — je nach Client.',
    features: [
      'Wellen mit drei Alien-Typen, steigender Geschwindigkeit und Punkte-Multiplikatoren',
      'Munitionssystem mit Nachschub-Drops statt Dauerfeuer',
      '20 Upgrades in vier Kategorien',
      'Zwei Clients auf einer Engine: Swing-Desktop und Browser über WebSocket',
    ],
    stack: ['Java 21', 'Swing', 'WebSockets', 'Maven'],
    highlights: [
      { label: 'Renderer', value: '2' },
      { label: 'Upgrades', value: '20' },
      { label: 'Engine', value: 'geteilt' },
    ],
    repo: 'https://github.com/Sarkei/space-invaders',
    shots: { desktop: '/shots/space-desktop.webp' },
    coverIcon: 'gamepad',
  },
  {
    id: 'freqtrade-bot',
    title: 'Freqtrade KI-Bot',
    subtitle: 'Selbstoptimierende Scalping-Strategie',
    category: 'bot',
    ai: true,
    year: '2026',
    status: 'intern',
    summary:
      'Spot-Bot für Binance: Eine 1-Minuten-Scalping-Strategie wird von einem zweiten Container zyklisch nachoptimiert, journaliert und per Telegram gemeldet — mit Rollback, wenn ein Lauf schlechter ist.',
    problem:
      'Strategieparameter veralten mit dem Markt. Der Bot testet Änderungen im Backtest, übernimmt sie nur bei messbarer Verbesserung und schreibt ausschließlich die Parameterdatei — nie Code oder Konfiguration.',
    features: [
      'Pullback-Einstieg mit Marktfilter, RSI-, Volumen- und ATR-Bedingungen',
      'Gestaffelte Take-Profit-Stufen und nachziehender Stop-Loss',
      'Optimierungszyklus aus Live-Analyse, Backtest, Hyperopt und Hold-out-Prüfung',
      'Übernahme nur bei Score-Verbesserung von mindestens 3 % und geprüftem Drawdown',
      'Audit-Log, Markdown-Reports und Telegram-Benachrichtigung bei jedem geschlossenen Trade',
    ],
    stack: ['Python', 'Freqtrade', 'Pandas', 'Docker', 'DeepSeek / Gemini'],
    highlights: [
      { label: 'Zeitrahmen', value: '1 min' },
      { label: 'Trigger', value: '12 Trades' },
      { label: 'Risiko', value: 'Stop −2,2 %' },
    ],
    repo: 'https://github.com/Sarkei/freqtrade-ki-bot',
    shots: { desktop: '/shots/bot-desktop.webp' },
    coverIcon: 'bot',
  },
];
