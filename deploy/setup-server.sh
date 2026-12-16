#!/usr/bin/env bash
# One-time setup of a fresh Ubuntu 22.04 / 24.04 server for R&B Services Online.
#
#   1. git clone <repo> /var/www/rnb-services
#   2. sudo bash /var/www/rnb-services/deploy/setup-server.sh
#
# Installs Node 22, nginx, certbot and a firewall, creates an unprivileged `rnb` user,
# installs the app's dependencies and the systemd service, and puts nginx in front of it
# (HTTP only for now - run deploy/enable-https.sh once DNS points here).
# Safe to re-run. It never overwrites an existing server/.env.
# It does NOT build or start the site: do that with deploy/update.sh once server/.env is filled in.
set -euo pipefail

APP_USER="rnb"
APP_DIR="/var/www/rnb-services"
SERVICE="rnb-services"
DOMAIN="rnbservices.online"

[ "$(id -u)" -eq 0 ] || { echo "Please run as root:  sudo bash $0" >&2; exit 1; }

SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [ "$SRC_DIR" != "$APP_DIR" ]; then
  echo "This script expects the repository at $APP_DIR but it is at $SRC_DIR." >&2
  echo "Clone it there:  git clone <repo-url> $APP_DIR" >&2
  exit 1
fi

# shellcheck disable=SC1091
. /etc/os-release
case "${ID:-}-${VERSION_ID:-}" in
  ubuntu-22.04 | ubuntu-24.04) ;;
  *) echo "Note: written for Ubuntu 22.04/24.04; this is ${PRETTY_NAME:-unknown}. Continuing anyway." ;;
esac

echo "==> 1/7  System packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y ca-certificates curl gnupg git sudo nginx ufw certbot

echo "==> 2/7  Node.js 22"
node_major() { if command -v node >/dev/null 2>&1; then node -p 'process.versions.node.split(".")[0]'; else echo 0; fi; }
if [ "$(node_major)" -lt 22 ]; then
  install -d -m 0755 /etc/apt/keyrings
  curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor --yes -o /etc/apt/keyrings/nodesource.gpg
  echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_22.x nodistro main" > /etc/apt/sources.list.d/nodesource.list
  apt-get update
  apt-get install -y nodejs
fi
echo "    node $(node -v), npm $(npm -v)"

echo "==> 3/7  App user and dependencies"
id -u "$APP_USER" >/dev/null 2>&1 || useradd --system --create-home --home-dir "/home/$APP_USER" --shell /usr/sbin/nologin "$APP_USER"
chown -R "$APP_USER:$APP_USER" "$APP_DIR"
sudo -u "$APP_USER" -H bash -c "cd '$APP_DIR' && npm ci --no-audit --no-fund"
if [ ! -f "$APP_DIR/server/.env" ]; then
  install -o "$APP_USER" -g "$APP_USER" -m 600 "$APP_DIR/server/.env.example" "$APP_DIR/server/.env"
  echo "    created server/.env from the example (fill it in - see deploy/DEPLOY.md)"
fi

echo "==> 4/7  systemd service"
install -m 0644 "$APP_DIR/deploy/rnb-services.service" "/etc/systemd/system/$SERVICE.service"
systemctl daemon-reload
systemctl enable "$SERVICE" >/dev/null

echo "==> 5/7  nginx"
install -d -m 0755 /etc/nginx/snippets /var/www/certbot
install -m 0644 "$APP_DIR/deploy/nginx/rnb-proxy.conf" /etc/nginx/snippets/rnb-proxy.conf
if [ -e "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
  # HTTPS was already enabled on an earlier run: keep serving HTTPS
  install -m 0644 "$APP_DIR/deploy/nginx/rnb-ssl.conf" /etc/nginx/snippets/rnb-ssl.conf
  install -m 0644 "$APP_DIR/deploy/nginx/$DOMAIN.conf" "/etc/nginx/sites-available/$DOMAIN"
else
  install -m 0644 "$APP_DIR/deploy/nginx/$DOMAIN.http.conf" "/etc/nginx/sites-available/$DOMAIN"
fi
ln -sf "/etc/nginx/sites-available/$DOMAIN" "/etc/nginx/sites-enabled/$DOMAIN"
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable nginx >/dev/null
systemctl restart nginx

echo "==> 6/7  Firewall (only SSH, HTTP and HTTPS are open)"
ssh_ports="$(sshd -T 2>/dev/null | awk '$1=="port" {print $2}')"
[ -n "$ssh_ports" ] || ssh_ports=22
# also keep the port this very session is connected on, so we can never lock ourselves out
[ -z "${SSH_CONNECTION:-}" ] || ssh_ports="$ssh_ports ${SSH_CONNECTION##* }"
for p in $(printf '%s\n' $ssh_ports | sort -un); do ufw allow "$p/tcp" >/dev/null; done
ufw allow 80/tcp >/dev/null
ufw allow 443/tcp >/dev/null
ufw --force enable >/dev/null
ufw status | sed 's/^/    /'

echo "==> 7/7  Done"
cat <<EOF

Next steps (details in deploy/DEPLOY.md):
  1. Put your secrets in $APP_DIR/server/.env
  2. Build and start the site:   sudo bash $APP_DIR/deploy/update.sh
  3. When DNS points here:       sudo bash $APP_DIR/deploy/enable-https.sh you@example.com
EOF
