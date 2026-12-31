#!/bin/sh
# Builds what the film on /tools/jsonme/ shows, with {me} itself: its write page, and the CV of John Doe, who is made up.
#   sh demos/jsonme/build.sh && node ../landingpage/bin/landing.mjs capture demos/jsonme/shots.mjs
set -e
here=$(cd "$(dirname "$0")" && pwd); me=${ME:-$here/../../../jsonme/me}
rm -rf "$here/_site"
sh "$me/site/build.sh" "$here/_site" > /dev/null
node "$me/src/build.mjs" --src "$me/examples/john-doe" --out "$here/_site/cv" --site-url https://johndoe.github.io
