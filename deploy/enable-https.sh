#!/usr/bin/env bash
# Get the free Let's Encrypt certificate and switch nginx to HTTPS.
# Run it ONCE, after the DNS records point at this server and the site works over plain HTTP:
#
#   sudo bash /var/www/rnb-services/deploy/enable-https.sh you@example.com
#
# The e-mail is only used by Let's Encrypt for expiry warnings. Running this script accepts the
# Let's Encrypt subscriber agreement (https://letsencrypt.org/repository/) on your behalf.
# Renewal is automatic (certbot's systemd timer); nginx is reloaded after each renewal.
set -euo pipefail

DOMAIN="rnbservices.online"
WWW="www.$DOMAIN"
APP_DIR="/var/www/rnb-services"
SITE="/etc/nginx/sites-available/$DOMAIN"
EMAIL="${1:-}"

[ "$(id -u)" -eq 0 ] || { echo "Please run as root:  sudo bash $0 you@example.com" >&2; exit 1; }
case "$EMAIL" in
  *@*.*) ;;
  *) echo "Usage: sudo bash $0 you@example.com" >&2; exit 1 ;;
esac

# --- DNS must already point here, or Let's Encrypt fails (and blocks retries for a while) ---
if [ -z "${SKIP_DNS_CHECK:-}" ]; then
  mine=" $(hostname -I) "
  for name in "$DOMAIN" "$WWW"; do
    resolved="$(getent ahostsv4 "$name" | awk '{print $1}' | sort -u | tr '\n' ' ')"
    ok=no
    for ip in $resolved; do
      if [[ "$mine" == *" $ip "* ]]; then ok=yes; fi
    done
    if [ "$ok" != yes ]; then
      echo "DNS check failed: $name points to '${resolved:-nothing}', but this server is:$mine" >&2
      echo "Fix the DNS records (deploy/DEPLOY.md, step 2), wait a few minutes and try again." >&2
      echo "(If this server really is behind NAT and the check is wrong, re-run with SKIP_DNS_CHECK=1.)" >&2
      exit 1
    fi
  done
fi

echo "==> Requesting the certificate"
install -d -m 0755 /var/www/certbot
certbot certonly --webroot -w /var/www/certbot -d "$DOMAIN" -d "$WWW" \
  --email "$EMAIL" --agree-tos --no-eff-email --non-interactive \
  --deploy-hook "systemctl reload nginx"

echo "==> Switching nginx to HTTPS"
backup="$(mktemp)"
cp "$SITE" "$backup"
install -m 0644 "$APP_DIR/deploy/nginx/rnb-ssl.conf" /etc/nginx/snippets/rnb-ssl.conf
install -m 0644 "$APP_DIR/deploy/nginx/$DOMAIN.conf" "$SITE"
if ! nginx -t; then
  echo "The new nginx config is invalid - restoring the previous one." >&2
  cp "$backup" "$SITE"
  exit 1
fi
systemctl reload nginx
rm -f "$backup"

echo "==> Checking automatic renewal"
certbot renew --dry-run

echo
echo "HTTPS is on. Quick check:"
curl -sSI "https://$DOMAIN" | head -n 5 || true
echo
echo "Open https://$DOMAIN in your browser."
