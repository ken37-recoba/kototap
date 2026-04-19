#!/bin/bash
# dev.sh — start Next.js with env vars sourced from .env.local
#
# Google Drive sometimes presents .env.local as a virtual/streaming file
# that Next.js's dotenv loader can't read. Bash's `source` works fine,
# so we load the file ourselves and hand the vars to `npm run dev`.
#
# Usage:  ./dev.sh

set -e

if [ ! -f .env.local ]; then
  echo "Error: .env.local not found. Run 'cp .env.example .env.local' first."
  exit 1
fi

# Load .env.local into the current shell (auto-export each KEY=value line).
set -a
# shellcheck disable=SC1091
. ./.env.local
set +a

if [ -z "$GEMINI_API_KEY" ] || [ "$GEMINI_API_KEY" = "your_gemini_api_key_here" ]; then
  echo "Error: GEMINI_API_KEY is empty or still the placeholder in .env.local."
  exit 1
fi

echo "✅ Loaded .env.local — GEMINI_API_KEY starts with ${GEMINI_API_KEY:0:10}..."
echo "   Running: npm run dev"
echo ""

exec npm run dev
