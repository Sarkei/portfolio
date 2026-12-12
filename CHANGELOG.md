# Änderungen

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
