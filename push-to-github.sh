#!/usr/bin/env bash
set -euo pipefail

REPO_URL="https://github.com/thrishith05/smarteats.git"

if [ ! -d .git ]; then
  git init
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REPO_URL"
else
  git remote add origin "$REPO_URL"
fi

# stage everything
git add .

# create commit if necessary
if git diff --cached --quiet; then
  echo "No staged changes; reusing existing commit history."
else
  git commit -m "SmartEats initial implementation"
fi

# ensure main branch
if git rev-parse --verify main >/dev/null 2>&1; then
  git checkout main
else
  git checkout -b main
fi

# push
git push -u origin main
