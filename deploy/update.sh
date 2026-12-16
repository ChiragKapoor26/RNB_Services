#!/usr/bin/env bash
# Deploy the latest code: pull from GitHub, install, build, restart.
# Use it for the first start and after every change you push:
#
#   sudo bash /var/www/rnb-services/deploy/update.sh
#
# The whole script sits inside main() and ends with `exit` on purpose: `git pull` can replace this
# very file while it is running, and bash must not read half of an old and half of a new script.
set -euo pipefail

APP_USER="rnb"
APP_DIR="/var/www/rnb-services"
SERVICE="rnb-services"
PORT="5174"

main() {
  [ "$(id -u)" -eq 0 ] || { echo "Please run as root:  sudo bash $0" >&2; exit 1; }

  if [ ! -f "$APP_DIR/server/.env" ]; then
    echo "server/.env is missing - the bot and the enquiry email would not work. See deploy/DEPLOY.md (step 5)." >&2
    exit 1
  fi
  # The app runs as $APP_USER and silently ignores an unreadable .env, so always make it readable by that user only.
  chown "$APP_USER:$APP_USER" "$APP_DIR/server/.env"
  chmod 600 "$APP_DIR/server/.env"
  if [ -f "$APP_DIR/.env" ]; then
    chown "$APP_USER:$APP_USER" "$APP_DIR/.env"
    chmod 600 "$APP_DIR/.env"
  fi

  echo "==> Pulling the latest code, installing and building (takes a minute or two)"
  sudo -u "$APP_USER" -H bash -euo pipefail -c "cd '$APP_DIR' && git pull --ff-only && npm ci --no-audit --no-fund && npm run build"

  echo "==> Restarting the site"
  systemctl restart "$SERVICE"

  echo "==> Waiting for it to answer"
  for _ in $(seq 1 20); do
    if health="$(curl -fsS "http://127.0.0.1:$PORT/api/health" 2>/dev/null)"; then
      echo "    OK: $health"
      echo "    (\"bot\":true = RNB Bot has its key; \"email\":true = enquiry email is configured)"
      return 0
    fi
    sleep 1
  done

  echo "The site did not come up. Last log lines:" >&2
  journalctl -u "$SERVICE" -n 40 --no-pager >&2 || true
  return 1
}

main "$@"
exit $?
