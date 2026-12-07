#!/usr/bin/env bash
# Publie BacQuest sur GitHub (dépôt public + GitHub Pages + release avec l'APK).
# Prérequis : git et GitHub CLI (https://cli.github.com), puis « gh auth login ».
# Usage : ./publier.sh [nom-du-depot]      (par défaut : bacquest)
set -euo pipefail
REPO="${1:-bacquest}"
OWNER="$(gh api user --jq .login)"
echo "Publication de $OWNER/$REPO…"
# remplace le nom d'utilisateur provisoire dans le README et la page
grep -rl "OWNER" README.md docs/index.html | xargs sed -i.bak "s#OWNER#$OWNER#g" && rm -f README.md.bak docs/index.html.bak
sed -i.bak "s#github.io/bacquest/#github.io/$REPO/#; s#github.com/$OWNER/bacquest#github.com/$OWNER/$REPO#g" README.md docs/index.html && rm -f README.md.bak docs/index.html.bak
[ -d .git ] || git init -b main
git add -A
git commit -m "Personnalise les liens pour $OWNER/$REPO" || true
gh repo create "$OWNER/$REPO" --public --source=. --push \
  --description "Réviser toute la terminale générale en autonomie, comme sur Duolingo (app Android pour candidats libres)"
# GitHub Pages depuis le dossier docs/ de la branche main
gh api -X POST "repos/$OWNER/$REPO/pages" -f "source[branch]=main" -f "source[path]=/docs" >/dev/null || echo "Pages : active-le dans Settings > Pages (branche main, dossier /docs)."
gh release create v1.4 docs/BacQuest.apk --title "BacQuest 1.4" \
  --notes "Bacs blancs officiels, mode examen, correction de copie en photo par IA, rappel quotidien, présentation de l'app. Installation : télécharge BacQuest.apk sur ton téléphone Android 8+."
echo "C'est en ligne :"
echo "  Dépôt : https://github.com/$OWNER/$REPO"
echo "  Page  : https://$OWNER.github.io/$REPO/  (disponible après 1 à 2 minutes)"
