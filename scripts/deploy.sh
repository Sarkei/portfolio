#!/usr/bin/env bash
#
# Portfolio ausliefern: bauen, Altstand sichern, `dist/` in den Bind-Mount kopieren.
#
# Das Portfolio läuft nicht als Image — nginx liest `/volume1/docker/configs/portfolio/html`
# direkt aus dem Dateisystem. Deploy ist deshalb Kopieren, kein `compose up`.
#
# Zwei Fallen, die hier abgefangen werden:
#   1. Ein Build mit strenger umask (z. B. als Agent-User) erzeugt Dateien mit 600 —
#      nginx antwortet dann mit 403. Deshalb am Ende chmod.
#   2. `cp -r` ohne vorherige Sicherung lässt keinen Rückweg. Deshalb ein tgz daneben.
#   3. nginx liest seine Konfiguration aus `conf/default.conf` im Bind-Mount, nicht aus
#      dem Repo. Ohne das Mitkopieren lief eine geänderte `nginx.conf` nie live
#      (so blieb am 2026-12-12 der alte Cache-Kopf stehen). Danach nginx neu starten.

set -euo pipefail

# Pfad ist der **Host**-Pfad: docker löst ihn im Daemon auf, nicht im Agent-Container.
# /host/... wäre falsch — dort legt Docker still ein leeres Verzeichnis an.
ZIEL="${ZIEL:-/volume1/docker/configs/portfolio}"
BAU_DIR="$(cd "$(dirname "$0")/.." && pwd)"

cd "$BAU_DIR"

docker run --rm \
  -v "$BAU_DIR:/app" -v portfolio_node_modules:/app/node_modules \
  -w /app node:20-alpine sh -c "npm ci --no-audit --no-fund >/dev/null && npm run build"

docker run --rm -v "$ZIEL:/ziel" -v "$BAU_DIR/dist:/dist:ro" alpine sh -c "
  tar czf /ziel/html.bak-\$(date +%Y%m%d-%H%M).tgz -C /ziel html 2>/dev/null || true
  cp -r /dist/. /ziel/html/
  find /ziel/html -type f -exec chmod 644 {} \;
  find /ziel/html -type d -exec chmod 755 {} \;
"

docker run --rm -v "$ZIEL:/ziel" -v "$BAU_DIR/nginx.conf:/quelle/nginx.conf:ro" alpine sh -c "
  if ! cmp -s /quelle/nginx.conf /ziel/conf/default.conf; then
    cp /ziel/conf/default.conf /ziel/conf/default.conf.bak-\$(date +%Y%m%d-%H%M)
    cp /quelle/nginx.conf /ziel/conf/default.conf
    chmod 644 /ziel/conf/default.conf
    echo '[deploy] nginx.conf uebernommen'
  fi
"

# nginx liest die Datei nur beim Start; ein Reload genuegt, ist hier aber nicht
# erlaubt (kein docker exec) — also ein sauberer Neustart des Containers.
docker restart portfolio >/dev/null 2>&1 && sleep 2 || true

echo "[deploy] ausgeliefert nach $ZIEL/html"
curl -fsS -o /dev/null -w "[deploy] live: %{http_code}\n" https://portfolio.nas-timgreen.com/
