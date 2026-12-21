#!/bin/sh
set -eu
export LANG=C.UTF-8
export XDG_RUNTIME_DIR=$(mktemp -d)
archivo=$(mktemp)
xterm -u8 -e sh -c 'stty raw -echo; cat > "$1"' sh "$archivo" &
terminal=$!
sleep .4
setxkbmap "${1:-latam}"
xdotool windowfocus "$(xdotool search --pid "$terminal" | head -1)"
hexatecla-alt &
programa=$!
trap 'kill "$programa" "$terminal" 2>/dev/null || true; rm -f "$archivo"' EXIT
sleep .5
xdotool key Num_Lock
sleep .2
xdotool key 79
sleep 1
xset q | grep Num
escribir() {
  xdotool keydown Alt_L key "$@" keyup Alt_L
  sleep .18
}
escribir 87 88 89
escribir 87 88 84
escribir 85 83
escribir 90 88 83 87
xdotool key 80
xdotool key Num_Lock
sleep .15
xdotool key a
sleep .1
xset q | grep -E "Num Lock: +off"
xdotool key Num_Lock
sleep 1.2
escribir 87 88 89
sleep .2
kill -0 "$programa"
cat "$archivo"
echo
test "$(cat "$archivo")" = '7{}@ñ8a{'
