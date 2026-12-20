#!/usr/bin/env bash
# Genera index.html, entrega.html y el PDF a partir de entrega.md.
# Requiere pandoc y Google Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."

pandoc entrega.md --from markdown --to html5 --no-highlight \
  --template herramientas/plantilla.html --output index.html
cp index.html entrega.html

google-chrome --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=Entrega_Nemotron3Ultra_FabioRieker.pdf "file://$PWD/index.html"
