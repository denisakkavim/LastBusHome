#!/bin/sh
# Local touchscreen development preview. No dependencies are installed.
set -eu
cd "$(dirname "$0")"
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
if ! command -v node >/dev/null 2>&1; then
  echo 'This development preview needs Node. The offline player still opens from Last Bus Home.html.'
  exit 1
fi
exec node tools/preview-touch.js "$@"
