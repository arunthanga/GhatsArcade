#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
umask 077
if [[ ! -f .env ]]; then
 domain=ghatsarcade.in
 [[ "$domain" =~ ^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ ]] || exit 1
 read -rp 'WhatsApp number including country code, digits only: ' phone
 [[ "$phone" =~ ^[0-9]{8,15}$ ]] || exit 1
 cat > .env <<EOF
DOMAIN=$domain
NEXT_PUBLIC_WHATSAPP_NUMBER=$phone
POSTGRES_PASSWORD=$(openssl rand -hex 32)
APP_PASSWORD=$(openssl rand -hex 32)
BETTER_AUTH_SECRET=$(openssl rand -hex 48)
EOF
fi
docker compose config -q
docker compose build app
docker compose up -d --wait db
docker compose run --rm --no-deps migrate
if [[ "$(docker compose exec -T db psql -U ghats -d ghats -Atc "SELECT count(*) FROM \"User\" WHERE role='OWNER'")" == 0 ]]; then
 read -rp 'Owner email: ' OWNER_EMAIL
 read -rsp 'New owner password (at least 16 characters): ' OWNER_PASSWORD
 echo
 [[ ${#OWNER_PASSWORD} -ge 16 && "$OWNER_EMAIL" == *@*.* ]] || exit 1
 export OWNER_EMAIL OWNER_PASSWORD
 docker compose run --rm --no-deps -e OWNER_EMAIL -e OWNER_PASSWORD app pnpm prisma db seed
 unset OWNER_EMAIL OWNER_PASSWORD
fi
docker compose up -d --wait app worker gateway
docker compose ps
