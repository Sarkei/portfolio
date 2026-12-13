# Änderungen

## 2.1.2 — 2026-12-13

**Geändert**
- Projektbilder für MitFahr, ScoreTab, Kita, Education und Darts neu aufgenommen: die untere
  Navigationsleiste dieser fünf Apps ist jetzt dieselbe schwebende Pille wie in Fitness, Meal
  und Eishockey. Das Portfolio zeigte dort noch die alte flache Leiste.

## 2.1.1 — 2026-12-13

**Geändert**
- **Demo-Links zeigen auf die Demo-Instanzen.** Meal Planner und MitFahr führten auf die
  Produktivadressen und damit auf die Anmeldemaske; Eishockey ebenso. Jetzt: `demo-mealplanner`,
  `demo-mitfahr`, `eishockey…?demo=1`. ScoreTab ist keine Demo und heißt deshalb „Anwendung öffnen".
  Unter dem Knopf steht, was einen erwartet (Beispielkonto oder laufende Daten).
- Projektbilder für Meal Planner, Eishockey und Budget Tracker neu aufgenommen — Eishockey zeigte
  vorher die Anmeldemaske, Meal Planner eine leere Woche. Dazu ein Stempel `?v=` an den Bildern,
  damit die Cloudflare-Kante nicht bis zu eine Stunde das alte Bild hält.

## 2.1.0 — 2026-12-13

**Neu**
- Projektbilder in beiden Designs: jedes Projekt liegt als helles und dunkles Bildschirmfoto vor,
  Karten und Detailseiten zeigen die Fassung, die zum gewählten Design passt (`ProjektBild`,
  Theme über `ThemaKontext`). 32 neue Bilder aus den laufenden Instanzen, je Desktop 1440×900
  und Mobil 390×844.
- Fassungsnummer im Fuß („Fassung 2.1.0") — damit lässt sich am Gerät sofort erkennen, ob die
  ausgelieferte Seite geladen ist oder noch ein alter Stand im Zwischenspeicher liegt.
- `scripts/bilder/<projekt>.json` und `scripts/bilder-bauen.sh`: der Weg zu den Bildern ist
  wiederholbar (Aufnahme über `/host/opencode/tools/shots.cjs`, Umrechnung auf WebP).

**Geändert**
- Einstiegsseite wird mit `Cache-Control: no-store` ausgeliefert. `no-cache` genügt manchen
  Browsern nicht: nach einem Deploy blieb dort das alte Gerüst stehen (Befund vom 2026-12-12).
- Alte Einzelbilder und die ungenutzten PNG-Originale in `public/shots/full` entfernt
  (1,4 MB Ballast, nirgends referenziert).

## 2.0.1 — 2026-12-12

**Geändert**
- ScoreTab-Kachel und Detailseite auf den neuen Stand: Beschreibung, Funktionsliste
  (Gerüst, echte Adressen, Offline, Selbst-Update) und Kennzahlen (6 Bereiche, 2–20 Spieler,
  3 Plattformen). Neue Bilder aus der umgebauten App (hell, 1440×900 und 390×844).

## 2.0.0 — 2026-12-12

Kompletter Umbau der Gestaltung und Navigation.

**Neu**
- Eigenes Designsystem: OKLCH-Tokens (`src/design/tokens.css`) und Bausteine
  (`src/design/ui.css`), darauf eine redaktionelle Schicht (`src/design/portfolio.css`).
  Keine festen Farbwerte mehr in den Seiten, alles über Tokens; Dark Mode aus derselben Quelle.
- Navigation: feste Bahn links ab 1024 px, Tabbar unten auf dem Handy. Jede Seite hat eine
  Kapitelnummer, der aktive Bereich ist in beiden Leisten markiert.
- Projekt-Detailseiten als eigene Routen (`#/projekte/<id>`) statt Dialog: verlinkbar,
  mit Verlauf, „Alle Projekte" über den echten Browser-Verlauf und Blättern zum nächsten Projekt.
- Startseite neu: Held mit Porträt, Kennzahlen aus den Daten (nicht getippt), ausgewählte
  Projekte, Arbeitsweise, Kontaktblock.
- Eigene Kopfzeile je Seite mit Kapitelnummer, Titel in Serif und Einleitung.

**Geändert**
- Über mich, Skills, Kontakt, Impressum und Datenschutz auf dieselben Bausteine umgestellt;
  Steckbrief, Zeitlinie und Skilllisten statt Kartenstapel.
- Lebenslauf: Rahmen und Knöpfe im neuen Stil, die A4-Blätter und die Druckansicht bleiben
  unverändert.
- Footer als eigene Zeile mit allen Wegen (Kontakt, Lebenslauf, PDF, GitHub, Recht).

**Entfernt**
- `ProjectModal.tsx` (durch die Detailseite ersetzt), `.grain`-Muster und alte Farbvariablen
  in `index.css`.

**Geprüft**
- Typprüfung still, Build grün (93 kB gzip JavaScript, 11 kB CSS).
- 36 Ansichten in Chromium: 9 Routen × 1440/390 px × hell/dunkel, keine Konsolenfehler,
  kein Querscrollen, keine leeren Bilder, Sidebar/Tabbar je Breite korrekt.
