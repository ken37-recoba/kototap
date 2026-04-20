#!/bin/bash
# deploy.sh — 変更を main に push → Vercel が自動で本番に反映
set -e
MSG="${1:-update $(date +%Y-%m-%d\ %H:%M)}"
cd "$(dirname "$0")"
if grep -q '"typecheck"' package.json 2>/dev/null; then
  echo "🔍 typecheck..."
  npm run typecheck
fi
if git diff --quiet && git diff --cached --quiet; then
  echo "✅ 変更なし。push するものがありません。"
  exit 0
fi
git add -A
git commit -m "$MSG"
git push
echo ""
echo "✅ push 完了。Vercel の自動デプロイが走ります。"
