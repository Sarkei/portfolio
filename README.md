# Portfolio — Tim Nagraszus

Meine Bewerbungs- und Projektseite: eine statische Seite, die zeigt, was ich baue — mit
Bildschirmfotos aus den laufenden Anwendungen, nicht mit Platzhaltern.

**Live: [portfolio.nas-timgreen.com](https://portfolio.nas-timgreen.com)**

![Startseite, dunkles Design](docs/bilder/startseite-desktop-dunkel.png)

## Was die Seite kann

| Bereich | Was drin steht |
| --- | --- |
| **Start** | Kurzvorstellung, gerechnete Kennzahlen (Projekte, Dauerbetrieb, Web-Apps, Ausbildungsjahr), ausgewählte Projekte, eingesetzte Technik, Kontaktzeile |
| **Projekte** | Alle eigenen Anwendungen, filterbar nach Art; jede Karte führt auf eine eigene Seite `#/projekte/<id>` |
| **Projekt-Detail** | Problem, Funktionen, Technik, Kennzahlen und Umschalter Desktop/Mobil für die Bildschirmfotos |
| **Über mich** | Werdegang mit Stationen, Schwerpunkte, Arbeitsweise |
| **Skills** | Technologien nach Bereich, jeweils mit dem, was ich damit gebaut habe |
| **Lebenslauf** | Werdegang als Seite plus PDF zum Herunterladen |
| **Kontakt** | E-Mail, GitHub, direkter Weg in die Projekt-Demos |
| **Impressum, Datenschutz** | Rechtstexte; die Seite setzt keine Cookies und lädt nichts von Drittanbietern |

Dazu: Hell/Dunkel-Umschalter (Wahl bleibt im Browser gespeichert), Tastaturbedienung,
sauberes Druckbild für den Lebenslauf und eine eigene Mobilansicht mit Leiste am unteren Rand.

<p>
  <img src="docs/bilder/startseite-desktop-hell.png" alt="Startseite, helles Design" width="49%">
  <img src="docs/bilder/projekte-desktop-dunkel.png" alt="Projektübersicht" width="49%">
</p>

![Projekt-Detailseite](docs/bilder/projekt-detail-desktop-hell.png)

<img src="docs/bilder/startseite-mobil-hell.png" alt="Startseite auf dem Handy" width="300">

## Technik

Vite, React 19, TypeScript, Tailwind 4 als Utility-Schicht über einem eigenen Tokens-Kit.
Vollständig statisch: kein Server, keine Datenbank, kein Tracking. Ausgeliefert von nginx,
öffentlich über einen Cloudflare Tunnel.

```
src/
  App.tsx              Rahmen, Hash-Router, Theme, Navigation
  pages/               Home, Projects, ProjectDetail, About, Skills, Lebenslauf, Kontakt, Legal
  components/          ProjectCard, Cover, PageHeader
  data/projects.ts     alle Projektinhalte an einer Stelle
  data/cv.ts           Werdegang und Lebenslauf
  data/site.ts         Person, Kontakt, Impressum
  design/tokens.css    Farben, Schrift, Abstände, Radien, Schatten
  design/ui.css        Bausteine (Karten, Knöpfe, Abschnitte)
  design/portfolio.css seitenspezifische Layouts (Bahn links, Tabbar unten)
public/shots/          Bildschirmfotos der vorgestellten Apps (WebP)
public/lebenslauf.pdf  Lebenslauf zum Herunterladen
```

## Inhalte ändern

Alle Texte und Projektangaben stehen in `src/data/`. Ein Projekt braucht `title`, `subtitle`,
`summary`, `problem`, `features`, `stack`, `highlights` und optional `shots`:

```ts
shots: { desktop: '/shots/meal-desktop.webp', mobile: '/shots/meal-mobile.webp' }
```

Ohne Bild bekommt ein Projekt automatisch ein gestaltetes Cover mit Symbol und Stack-Chips.

**Bild und Text eines Projekts werden immer zusammen mit der App gepflegt:** sobald sich an einer
Anwendung etwas ändert (Design, Funktionen, Version), kommen hier neue Bildschirmfotos und ein
aktueller Beschreibungstext hin. Das Portfolio zeigt nie einen älteren Stand als die App selbst.

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Ausliefern

Die Seite läuft als statischer Ordner im nginx-Container, eingebunden aus
`/volume1/docker/configs/portfolio/html`. Deploy ist deshalb Kopieren, kein Image-Bau:

```bash
npm run build
cp -r dist/. /volume1/docker/configs/portfolio/html/
```

Kein Neustart nötig, nginx liest die Dateien direkt. Vorher den Altstand sichern:

```bash
tar czf /volume1/docker/configs/portfolio/html.bak-$(date +%Y%m%d-%H%M).tgz \
  -C /volume1/docker/configs/portfolio html
```

Route: `portfolio.nas-timgreen.com → http://portfolio:80` (Cloudflare Tunnel).

## Bildschirmfotos erneuern

Aufgenommen aus der laufenden Seite mit Playwright (Chromium), Handy 390 × 844 bei doppelter
Pixeldichte, Desktop 1440 × 900, jeweils hell und dunkel:

```bash
node scripts/screenshots.mjs                                   # Live-Seite
BASIS=http://localhost:4173 node scripts/screenshots.mjs       # gegen `npm run preview`
```

Die Bilder in `docs/bilder/` sind Aufnahmen ohne Zuschnitt.

Die Projektkacheln in `public/shots/` liegen je Projekt in **hell und dunkel** vor
(`<projekt>-desktop-hell.webp`, `-desktop-dunkel.webp`, `-mobil-hell.webp`, `-mobil-dunkel.webp`).
Die Seite zeigt die Fassung, die zum gewählten Design passt. Neu aufnehmen:

```bash
bash scripts/bilder-bauen.sh            # alle Projekte
bash scripts/bilder-bauen.sh darts kita # einzelne
```

Aufgenommen wird über `shots.cjs` aus den Werkzeugen des Stacks: jede App meldet sich mit ihrem
Demo-Konto an, das Theme wird vor dem Bild gesetzt. Zuschnitt und Umrechnung auf WebP (Qualität 82)
macht derselbe Lauf. Konfiguration je Projekt: `scripts/bilder/<projekt>.json`.

## Grenzen

- Kein Kontaktformular und kein Backend — Kontakt läuft über `mailto:` und GitHub.
- Impressum und Datenschutz sind ohne vollständige Anschrift formuliert und vor echtem Einsatz
  rechtlich zu prüfen.
- Der Hash-Router (`#/projekte/...`) braucht keine Serverregeln, dafür stehen die Pfade nicht
  sauber in Suchmaschinen.
