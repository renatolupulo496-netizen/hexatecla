#!/bin/sh
set -eu
if [ -n "$XDG_RUNTIME_DIR" ]; then
  exec flock -n -F "$XDG_RUNTIME_DIR/hexatecla-alt.lock" /usr/bin/node /usr/lib/hexatecla/linux/alt.js
fi
exec /usr/bin/node /usr/lib/hexatecla/linux/alt.js
