# Deploying R&B Services Online to a Hostinger KVM (Ubuntu)

One server runs everything:

```
Visitor ──HTTPS──▶ nginx (ports 80/443) ──▶ Node app on 127.0.0.1:5174 ──▶ serves the website + /api (RNB Bot, enquiry email)
```

The Node app is kept running by `systemd`, the HTTPS certificate is free (Let's Encrypt) and renews itself.
Nothing is stored in a database, so there is nothing to back up except `server/.env`.

Everything below is typed into the server's terminal unless it says **on your PC**.
Replace `YOUR_SERVER_IP` with the IPv4 address shown for the KVM in Hostinger's hPanel.

---

## Before you start

- [ ] The KVM runs **plain Ubuntu 22.04 or 24.04** (no control panel such as CloudPanel/Plesk - they would clash with nginx).
- [ ] You can log in as `root`: either hPanel's **Browser terminal**, or `ssh root@YOUR_SERVER_IP` from PowerShell.
- [ ] If you turned on Hostinger's firewall in hPanel, it allows ports **22, 80 and 443**.
- [ ] You can log in to GoDaddy and manage the DNS of `rnbservices.online`.
- [ ] Your local `server/.env` has the DeepSeek key (it is copied to the server in step 5).

## Step 1 - Push these files to GitHub (on your PC)

The server downloads the code from GitHub, so the `deploy/` folder must be pushed first:

```powershell
git add -A
git commit -m "Add deployment files"
git push
```

## Step 2 - Point the domain at the server (GoDaddy)

Do this first - DNS changes can take from a few minutes to a few hours.

GoDaddy -> **My Products** -> `rnbservices.online` -> **DNS** (button names may differ slightly). Make the records look like this:

| Type  | Name  | Value            | TTL         |
|-------|-------|------------------|-------------|
| A     | `@`   | `YOUR_SERVER_IP` | 600 seconds |
| CNAME | `www` | `@`              | 1 hour      |

- **Delete** the existing `A` record for `@` that points to "Parked" / "WebsiteBuilder Site" - two `A` records would split visitors between two servers.
- Keep the existing `CNAME www -> @` if it is already there.
- Remove any `AAAA` record for `@` or `www` unless it is your server's IPv6 address, and switch off GoDaddy **Domain forwarding** if it is on.
- Leave the nameservers and any MX/TXT (e-mail) records alone.

Check it (on your PC, PowerShell) - both lines must print `YOUR_SERVER_IP`:

```powershell
nslookup rnbservices.online 8.8.8.8
nslookup www.rnbservices.online 8.8.8.8
```

You can carry on with steps 3-6 while it propagates. Only step 7 needs it.

## Step 3 - Log in and download the code

```bash
ssh root@YOUR_SERVER_IP        # skip if you are already in the browser terminal
apt-get update && apt-get install -y git
git clone https://github.com/ChiragKapoor26/RNB_Services.git /var/www/rnb-services
```

## Step 4 - One-time server setup

```bash
bash /var/www/rnb-services/deploy/setup-server.sh
```

This installs Node 22, nginx, certbot and a firewall (SSH, HTTP and HTTPS only), creates an unprivileged `rnb` user, installs the app's
dependencies and the systemd service, and puts nginx in front of the app. It takes a few minutes and is safe to run again.

## Step 5 - Add your secrets

The secrets live only on the server, in `/var/www/rnb-services/server/.env`. They are never in GitHub.

**Easiest - copy your working local file** (on your PC, from the project folder):

```powershell
scp server\.env root@YOUR_SERVER_IP:/var/www/rnb-services/server/.env
```

Then **on the server** open it and set the production values:

```bash
nano /var/www/rnb-services/server/.env
```

| Setting | Value |
|---|---|
| `ALLOWED_ORIGINS` | `https://rnbservices.online,https://www.rnbservices.online` |
| `DEEPSEEK_API_KEY`, `DEEPSEEK_MODEL`, `DEEPSEEK_BASE_URL` | as on your PC (RNB Bot) |
| `EMAIL_DRY_RUN` | `false` |
| `RESEND_API_KEY`, `MAIL_FROM`, `CLIENT_EMAIL` | **needed for the enquiry form to send e-mail** - see "Set up Resend" right below. `MAIL_FROM=noreply@rnbservices.online`; `CLIENT_EMAIL` is the inbox that receives enquiries (several: separate with commas) |
| `WHATSAPP_NUMBER` | optional, digits only, e.g. `233200000000` |

Save with `Ctrl+O`, `Enter`, then `Ctrl+X`. You can leave `PORT`, `SERVE_STATIC` and `LISTEN_HOST` alone: the service file sets them.

> E-mail goes out through Resend's web API over HTTPS, so it does not depend on any mail port being open on the server.
> Until the Resend settings are filled in, the website works but the enquiry form tells visitors that e-mail is unavailable.

### Set up Resend (the enquiry e-mail)

You can do this at any time - it does not depend on the server being ready.

1. Sign up at [resend.com](https://resend.com), go to **Domains -> Add Domain** and enter `rnbservices.online`.
2. Resend shows a short list of DNS records (a `resend._domainkey` TXT record for signing, plus an MX and a TXT record on a `send` subdomain).
   Add each one in GoDaddy DNS exactly as shown. In GoDaddy's **Name** field enter only the part before `.rnbservices.online`
   (for example `send`, not `send.rnbservices.online`). These records do not touch the `@` / `www` records from step 2 or any existing mail setup.
3. Press **Verify** in Resend. It usually takes a few minutes, sometimes longer.
4. **API Keys -> Create API Key** with *Sending access* for this domain. Copy the key - it is shown once. This is `RESEND_API_KEY`.
5. Put the three values in `server/.env` (table above), then `systemctl restart rnb-services`. `/api/health` should show `"email":true`.

Until the domain is verified you can test with `MAIL_FROM=onboarding@resend.dev` and `CLIENT_EMAIL` set to the e-mail address of your own Resend account:
the enquiry arrives, but the visitor's auto-confirmation is rejected (that is normal and never blocks the form).

## Step 6 - Build and start the site

```bash
bash /var/www/rnb-services/deploy/update.sh
```

It downloads the latest code, installs, builds and restarts the service, then prints the health check, for example:

```
OK: {"ok":true,"uptime":1,"email":true,"bot":true}
```

`"bot":true` means RNB Bot has its key. `"email":true` means the enquiry e-mail is configured.
At this point `http://YOUR_SERVER_IP/api/health` also answers in a browser.
(The *website* only displays properly on the domain over HTTPS - its security policy upgrades every request to https.)

## Step 7 - Switch on HTTPS (needs step 2 to have propagated)

```bash
bash /var/www/rnb-services/deploy/enable-https.sh YOUR_EMAIL_ADDRESS
```

Use a real e-mail address: Let's Encrypt only uses it to warn you if a certificate is about to expire. Running the script accepts
Let's Encrypt's [subscriber agreement](https://letsencrypt.org/repository/). The script checks the DNS first and stops with a clear message if it is not ready.

When it finishes, `https://rnbservices.online` should load, and `http://` and `www.` redirect to it.

## Step 8 - Check it works

- [ ] `https://rnbservices.online` loads with the padlock; `https://www.rnbservices.online` redirects to it.
- [ ] A deep link works after a refresh: `https://rnbservices.online/services/events`.
- [ ] `https://rnbservices.online/api/health` shows `"bot":true`.
- [ ] Open the RNB Bot and ask something: the answer appears word by word.
- [ ] Send a test enquiry from `/contact` and check the inbox in `CLIENT_EMAIL` (needs the Resend settings). The visitor address you typed should also get a confirmation e-mail.
- [ ] On a phone: the page loads, the Apps section shows the App Store and Google Play buttons.
- [ ] `https://rnbservices.online/sitemap.xml` and `/robots.txt` load.

---

## Updating the site later

On your PC: commit and `git push`. Then on the server:

```bash
bash /var/www/rnb-services/deploy/update.sh
```

If a later update changes anything in `deploy/nginx/` or `deploy/rnb-services.service`, run `deploy/setup-server.sh` again (safe) to apply it.

**Google Maps key:** `VITE_GOOGLE_MAPS_API_KEY` is baked into the website at build time. To turn the interactive map on, put the key in
`/var/www/rnb-services/.env` (one line: `VITE_GOOGLE_MAPS_API_KEY=...`) and run `update.sh`. Restrict the key by referrer to
`https://rnbservices.online/*` in Google Cloud.

## Handy commands

```bash
systemctl status rnb-services                 # is the app running?
journalctl -u rnb-services -n 100 --no-pager  # last 100 log lines (no visitor details or secrets are logged)
journalctl -u rnb-services -f                 # watch logs live (Ctrl+C to stop)
systemctl restart rnb-services                # restart after editing server/.env
nginx -t && systemctl reload nginx            # check + reload the nginx config
certbot certificates                          # when does the certificate expire?
systemctl list-timers | grep certbot          # automatic renewal is scheduled
ufw status                                    # firewall rules
```

After editing `server/.env`, run `systemctl restart rnb-services`.

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| **502 Bad Gateway** | The app is not running. `systemctl status rnb-services` and `journalctl -u rnb-services -n 50 --no-pager`. Often `server/dist/index.js` is missing: run `update.sh`. |
| `update.sh` ends with "Killed" during the build | Out of memory. Add swap: `fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile && echo '/swapfile none swap sw 0 0' >> /etc/fstab`, then re-run. |
| `enable-https.sh`: "DNS check failed" | The A records are not live yet or still point elsewhere (step 2). Wait and retry; check with `nslookup`. Don't spam it - Let's Encrypt blocks repeated failures for an hour. |
| nginx fails to start in setup: "address already in use" | Something else holds port 80, usually Apache: `systemctl disable --now apache2`, then re-run setup. |
| Page is blank or unstyled over `http://` | Expected before step 7 - the security policy forces https for every file. Use the domain with HTTPS. |
| Enquiry form says e-mail is unavailable | `RESEND_API_KEY`, `MAIL_FROM` or `CLIENT_EMAIL` is empty (`/api/health` must show `"email":true`), or Resend is rejecting the send. Check `journalctl -u rnb-services -n 50 --no-pager` for a line like `send failed: resend 403 validation_error: ... domain is not verified` (finish the DNS step in Resend) or `resend 401 ...` (wrong API key). Then `systemctl restart rnb-services`. |
| RNB Bot says it is unavailable | `DEEPSEEK_API_KEY` missing/invalid or the DeepSeek balance is empty. `/api/health` must show `"bot":true`. |
| Chat answer arrives all at once or times out | Check that `deploy/nginx` is the installed version (`nginx -T \| grep -A3 "location /api/"` shows `proxy_buffering off`). |
| You lose SSH access | Use hPanel's **Browser terminal**. The firewall only opens SSH, 80 and 443. |

## Good practice (not done by the scripts)

- Turn on Hostinger's **automatic backups/snapshots** for the KVM.
- Set a **monthly spend cap** on the DeepSeek dashboard.
- Set up **SSH key login** and then disable password login (`PasswordAuthentication no` in `/etc/ssh/sshd_config`) - only after you have tested the key.
- Before announcing the site, go through section 6 of the main [README](../README.md): the client still owes contact details, licensed photos and a legal review of `/privacy` and `/terms`.
