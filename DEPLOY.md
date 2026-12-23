# Ghats Arcade • ghatsarcade.in

This release targets one Linux host running Docker Engine and Docker Compose v2 with Bash, OpenSSL and gzip. Use an account with Docker access. The default gateway needs TCP 80 and 443 available. PostgreSQL is internal. The public address is https://ghatsarcade.in and staff sign in at /admin/login.

## Fresh installation

1. Point the apex DNS A record to the server IPv4 address. Add AAAA only if IPv6 reaches this server. Permit inbound TCP 80 and 443 in the hosting panel and firewall. Leave the existing mail DNS records alone. The packaged gateway serves the apex only.
2. Copy the release archive to the server. Extract into a new directory. If this server already runs a reverse proxy on ports 80/443, see below before starting.
3. Run these commands from the directory containing the archive.

```bash
mkdir -p ghatsarcade
tar -xzf GhatsArcade-release.tar.gz -C ghatsarcade
cd ghatsarcade
bash scripts/launch.sh
```

On first launch the script creates a private .env with the domain, WhatsApp number and generated secrets. It builds the app, initializes PostgreSQL, applies migrations, prompts for the Owner account and starts the app, mail worker and Caddy. Supply credentials in the terminal only. Save the .env securely outside this machine. Reuse the same Compose project directory, volumes and secrets on upgrades. The app's public contact details are in src/lib/site-contact.ts. Review these, the content and the WhatsApp number before publishing. Optional Resend delivery requires RESEND_API_KEY and RESEND_FROM_EMAIL in .env and a verified sender. Recreate app and worker after configuration changes.

If a hosting panel already handles HTTPS, replace the gateway ports with ["127.0.0.1:8088:80"], replace the first line of Caddyfile with `:80 {` and set `header_up X-Forwarded-Proto https` inside the reverse_proxy block. Configure the existing proxy to forward the apex host and original Host header to 127.0.0.1:8088. Keep the database and application ports internal.

## Acceptance before taking inquiries

- Check `docker compose ps` and `curl -fsS https://ghatsarcade.in/api/health`. Confirm the certificate and public pages. Check /admin/leads redirects signed-out visitors to login.
- Sign in, add real project content, check public contact links and required disclaimers. Submit a synthetic inquiry. Find it in Sales queue, log a human response and schedule a follow-up. Verify the Owner export, an Admin denial of export, logout and media after restart.
- Monitor the health endpoint externally. Confirm failures reach an operator. The dashboard flags late replies and failed mail. Set up additional paging for outages and archive lag. The retry worker is for email receipts. It does not send automatic WhatsApp messages.

## Existing SQLite business data

Rehearse on a separate non-public host. Keep the old service and backup intact. Stop intake during final transfer, snapshot the old SQLite database consistently and copy its media. Use a fresh PostgreSQL volume. Do not launch into an empty CRM if you intend to import. Prepare .env from .env.example using independent 32-byte random hex values for APP_PASSWORD, POSTGRES_PASSWORD and BETTER_AUTH_SECRET. Use the real domain. Then run:

```bash
docker compose build app
docker compose up -d --wait db
docker compose run --rm --no-deps migrate
docker compose run --rm --no-deps -v /secure/old.db:/legacy.db:ro app node scripts/import-sqlite.mjs /legacy.db
docker compose run --rm --no-deps -v /secure/uploads:/old:ro app cp -a /old/. /media/
```

Replace /secure paths with the protected copies. The importer requires the previous Prisma tables, reads SQLite without writing it and uses one transaction on an empty destination. Existing sessions and verification tokens expire at cutover. Legacy messages are preserved as one historical inquiry per lead. Review duplicate contacts and response deadlines manually. Compare counts and samples, check staff access and file URLs, then run the launch script. If validation fails keep traffic on the old system. If new inquiries already arrived, reconcile them before rollback.

## Backups and restoration

Run `sh scripts/backup.sh /srv/ghats-backups` from the release directory. Each snapshot contains a PostgreSQL custom dump, a media archive, manifest and checksums. Schedule it nightly on the host. For example, after confirming the actual paths and a successful manual run, install this crontab entry for the Docker operator.

```
15 1 * * * cd /srv/ghatsarcade && sh scripts/backup.sh /srv/ghats-backups
```

Use separate encrypted off-host storage with failure alerts. Test on an isolated server with the same release and new secrets. Start only db using the fresh-install instructions. Set SNAP to the absolute snapshot directory.

```bash
(cd "$SNAP" && sha256sum -c SHA256SUMS)
docker compose exec -T db pg_restore --exit-on-error --single-transaction --no-owner -U ghats -d ghats < "$SNAP/database.dump"
docker compose run --rm --no-deps -T app tar xzf - -C /media < "$SNAP/media.tar.gz"
docker compose up -d --wait app
```

Do not start outbound delivery during a drill. Compare recovered leads, follow-ups, roles, logins and media. Record elapsed time and the last recovered write. Reconcile offline entries and opt-outs before reopening.

**Outstanding production work.** A periodic logical dump cannot deliver point-in-time recovery. Configure provider-backed PostgreSQL recovery or encrypted base backups plus continuous WAL archiving, then demonstrate the 15-minute data loss and two-hour recovery targets before relying on them. The example Compose deployment is single-host. No server-side schedule, external alerts, delivery provider or recovery guarantee is enabled by unpacking this archive. Load testing, a live restore drill, detailed attribution reports, automatic escalation, bulk imports and individual retention policies remain acceptance work.
