#!/bin/sh
set -eu
cd "$(dirname "$0")"
node --test test.js editor.test.js linux/alt.test.js
version=$(node -p "require('./package.json').version")
raiz=$(mktemp -d)
trap 'rm -rf "$raiz"' EXIT
lib="$raiz/usr/lib/hexatecla"
mods="$lib/linux/node_modules"
mkdir -p dist "$raiz/DEBIAN" "$mods/x11" "$mods/os-homedir" "$raiz/usr/bin" "$raiz/etc/xdg/autostart"
chmod 755 "$raiz"
install -m 755 cli.js "$lib/"
install -m 644 convertir.js "$lib/"
install -m 644 linux/alt.js linux/codigos.js "$lib/linux/"
install -m 755 linux/iniciar.sh "$raiz/usr/bin/hexatecla-alt"
install -m 644 linux/hexatecla.desktop "$raiz/etc/xdg/autostart/"
cp -r linux/node_modules/x11/lib "$mods/x11/"
install -m 644 linux/node_modules/x11/package.json linux/node_modules/x11/LICENSE "$mods/x11/"
install -m 644 linux/node_modules/os-homedir/index.js linux/node_modules/os-homedir/license linux/node_modules/os-homedir/package.json "$mods/os-homedir/"
find "$mods" -type f -exec chmod 644 {} +
find "$mods" -type d -exec chmod 755 {} +
ln -s ../lib/hexatecla/cli.js "$raiz/usr/bin/hexatecla"
cat > "$raiz/DEBIAN/control" <<EOF
Package: hexatecla
Version: $version
Architecture: all
Maintainer: renatolupulo496-netizen <renatolupulo496-netizen@users.noreply.github.com>
Depends: nodejs (>= 18), xdotool, x11-xserver-utils, util-linux
Description: Codigos Alt decimales con Bloq Num para escritorios X11
EOF
dpkg-deb --root-owner-group --build "$raiz" "dist/hexatecla_${version}_all.deb"
