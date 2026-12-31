#!/usr/bin/env bash
set -euo pipefail

THEME_NAME="darklight"
if [[ -n "${THEME_NAME}" && -f "package.json" ]]; then
  echo "Building ${THEME_NAME}..." | tee /dev/null
fi
