#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LOGO_DIR="$ROOT_DIR/apps/web/public/logos"

mkdir -p "$LOGO_DIR"

curl -L "https://upload.wikimedia.org/wikipedia/commons/e/ee/Redis_logo.svg" \
  -o "$LOGO_DIR/redis-logo.svg"

curl -L "https://upload.wikimedia.org/wikipedia/commons/b/b8/Lufthansa_Logo_2018.svg" \
  -o "$LOGO_DIR/lufthansa-logo.svg"

echo "Fetched logo assets into $LOGO_DIR"
