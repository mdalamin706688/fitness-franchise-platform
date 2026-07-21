#!/usr/bin/env bash
cd "$(dirname "$0")"
export NEXT_TELEMETRY_DISABLED=1
echo "Opening http://localhost:3000 ..."
(sleep 2 && (xdg-open http://localhost:3000 2>/dev/null || true)) &
exec ./node_modules/.bin/next dev -p 3000 -H 0.0.0.0
