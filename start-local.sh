#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

echo ""
echo "  ISI Elite Training demo"
echo "  Starting http://localhost:3000"
echo ""

if [ ! -x ./node_modules/.bin/next ]; then
  echo "Missing node_modules. Run: npm install"
  exit 1
fi

# Free the port if something else holds it
fuser -k 3000/tcp 2>/dev/null || true
sleep 0.5

export NEXT_TELEMETRY_DISABLED=1
exec ./node_modules/.bin/next dev -p 3000 -H 0.0.0.0
