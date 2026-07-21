#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export NEXT_TELEMETRY_DISABLED=1
echo "Starting ISI® Elite Training demo on http://localhost:3000"
exec ./node_modules/.bin/next dev -p 3000 -H 0.0.0.0
