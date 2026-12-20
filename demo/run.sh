#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if [ ! -d node_modules ]; then
  echo "Instalando dependencias (primera vez)..."
  npm install --no-fund --no-audit
fi
echo "Lanzando NVIDIA Mission Control (interactivo)..."
node mission-control.mjs
