#!/bin/sh
# Turn scripts/thumbnails.html into the link preview pictures in quiz-app/icons/ (needs Google Chrome).
# After a change, raise ?v= on og:image in index.html, exam.html and build_study_pages.py: chat apps keep old pictures.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT
shot() {
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$PROFILE" --window-size=1200,630 \
    --virtual-time-budget=8000 --screenshot="$PWD/quiz-app/icons/$2" "file://$PWD/scripts/thumbnails.html?page=$1"
}
shot home og-image.png
shot personalization og-personalization.png
shot intelligence og-intelligence.png
shot braze og-braze.png
shot together og-together.png
