#!/usr/bin/env bash
#
# Projektbilder fürs Portfolio aufnehmen: je Projekt hell und dunkel,
# Desktop 1440×900 und Handy 390×844 (×2 = 780×1688), als WebP.
#
#   bash scripts/bilder-bauen.sh            # alle Projekte
#   bash scripts/bilder-bauen.sh darts kita # einzelne
#
# Zwei Schritte, zwei Container:
#   1. Aufnahme mit `shots.cjs` aus den Werkzeugen des Stacks (Playwright, anmelden
#      über die Demo-Endpunkte der Apps). Konfiguration je Projekt in `scripts/bilder/`.
#   2. Umrechnung auf WebP mit Pillow. Geschrieben wird nach `public/shots/`.
#
# Fallen, die hier abgefangen sind:
#   - `--shm-size=1g`, sonst stirbt Chromium im Container.
#   - `--network host`: manche Apps antworten nur über den Host.
#   - Der Werkzeugpfad ist innen `/volume1/opencode/tools`; `/host/opencode/tools`
#     ergibt im Container ein leeres Verzeichnis.
#   - Die Rohbilder gehören root (Container ohne Abbildung auf den Agent-User);
#     aufgeräumt wird deshalb selbst im Container.

set -euo pipefail

WURZEL="$(cd "$(dirname "$0")/.." && pwd)"
ROH="$WURZEL/.tmp-shots/bilder"
ZIEL="$WURZEL/public/shots"
SPIELWERKZEUGE=/volume1/opencode/tools

if [ "$#" -gt 0 ]; then
  PROJEKTE=("$@")
else
  PROJEKTE=()
  for datei in "$WURZEL"/scripts/bilder/*.json; do
    PROJEKTE+=("$(basename "$datei" .json)")
  done
fi

mkdir -p "$ROH" "$ZIEL"

for projekt in "${PROJEKTE[@]}"; do
  echo "[bilder] $projekt"
  docker run --rm --network host --shm-size=1g \
    -v "$WURZEL:/app" \
    -v shots_node_modules:/nm \
    -v "$SPIELWERKZEUGE:/tools" \
    -e CONFIG="/app/scripts/bilder/$projekt.json" \
    -e NODE_PATH=/nm/node_modules \
    -w /app mcr.microsoft.com/playwright:v1.60.0-jammy node /tools/shots.cjs
done

docker run --rm -v "$WURZEL:/app" python:3.12-slim sh -c "
  pip install --quiet pillow
  python3 - <<'PY'
from PIL import Image
import pathlib

roh = pathlib.Path('/app/.tmp-shots/bilder')
ziel = pathlib.Path('/app/public/shots')
for ordner in sorted(roh.iterdir()):
    for art, breite in (('desktop', 1440), ('mobil', 780)):
        for theme in ('hell', 'dunkel'):
            quelle = ordner / f'{art}-{theme}.png'
            if not quelle.exists():
                continue
            bild = Image.open(quelle).convert('RGB')
            if bild.width != breite:
                bild = bild.resize((breite, round(bild.height * breite / bild.width)), Image.LANCZOS)
            ziel_datei = ziel / f'{ordner.name}-{art}-{theme}.webp'
            bild.save(ziel_datei, 'WEBP', quality=82, method=6)
            print(f'{ziel_datei.name}: {ziel_datei.stat().st_size // 1024} KB')
PY
"

echo "[bilder] fertig — Rohbilder liegen in .tmp-shots/bilder"
