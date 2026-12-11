#!/usr/bin/env bash
# Local preview of the site on http://<server-ip>:4322 (plain static server).
# The "Latest writing" section reads the local blog on port 4321 when the
# page runs on 4322, so start the blog's preview too (blog: ./scripts/server.sh start).
#
#   ./preview.sh start | stop | status
set -euo pipefail
cd "$(dirname "$0")"
PORT=4322
PIDFILE=/tmp/schwartzdaniel-preview.pid

case "${1:-}" in
  start)
    if [ -f "$PIDFILE" ] && kill -0 "$(cat "$PIDFILE")" 2>/dev/null; then
      echo "Already running: http://$(hostname -I | awk '{print $1}'):$PORT/"; exit 0
    fi
    nohup python3 -m http.server "$PORT" --bind 0.0.0.0 --directory app >/tmp/schwartzdaniel-preview.log 2>&1 &
    echo $! > "$PIDFILE"
    echo "Preview: http://$(hostname -I | awk '{print $1}'):$PORT/"
    ;;
  stop)
    [ -f "$PIDFILE" ] && kill "$(cat "$PIDFILE")" 2>/dev/null && echo "Stopped." || echo "Not running."
    rm -f "$PIDFILE"
    ;;
  status)
    [ -f "$PIDFILE" ] && kill -0 "$(cat "$PIDFILE")" 2>/dev/null && echo "Running on port $PORT." || echo "Not running."
    ;;
  *) echo "usage: $0 start|stop|status" >&2; exit 1 ;;
esac
