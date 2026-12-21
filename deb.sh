#!/bin/sh
set -eu
cd "$(dirname "$0")"
node --test test.js editor.test.js
version=$(node -p "require('./package.json').version")
raiz=$(mktemp -d)
trap 'rm -rf "$raiz"' EXIT
mkdir -p dist "$raiz/DEBIAN" "$raiz/usr/lib/hexatecla" "$raiz/usr/bin"
chmod 755 "$raiz"
install -m 755 cli.js "$raiz/usr/lib/hexatecla/"
install -m 644 convertir.js "$raiz/usr/lib/hexatecla/"
ln -s ../lib/hexatecla/cli.js "$raiz/usr/bin/hexatecla"
cat > "$raiz/DEBIAN/control" <<EOF
Package: hexatecla
Version: $version
Architecture: all
Maintainer: renatolupulo496-netizen <renatolupulo496-netizen@users.noreply.github.com>
Depends: nodejs (>= 18)
Description: Convierte puntos de codigo Unicode hexadecimales en texto
EOF
dpkg-deb --root-owner-group --build "$raiz" "dist/hexatecla_${version}_all.deb"
