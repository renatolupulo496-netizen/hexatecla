#!/bin/sh
set -eu
cd "$(dirname "$0")"
v=$(node -p "require('./package.json').version")
deb="dist/hexatecla_${v}_all.deb"
vsix="dist/hexatecla-$v.vsix"
if [ "$#" -eq 0 ]; then
  sh deb.sh
  npx --yes --package=@vscode/vsce@4.1.1 vsce package --no-dependencies --allow-missing-repository --skip-license --out "$vsix"
  (cd dist && sha256sum "hexatecla_${v}_all.deb" "hexatecla-$v.vsix" > SHA256SUMS)
  exit 0
fi
[ "$1" = "--borrador" ] && [ "$#" -eq 2 ] || exit 2
(cd dist && sha256sum -c SHA256SUMS)
test -z "$(git status --porcelain)"
test "$(git rev-parse HEAD)" = "$(git rev-parse "v$v^{commit}")"
gh release create "v$v" "$deb" "$vsix" dist/SHA256SUMS --repo "$2" --verify-tag --draft --title "Hexatecla $v" --notes-file README.md
