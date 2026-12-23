#!/bin/sh
set -eu
umask 077
cd "$(dirname "$0")/.."
dest=${1:?Use an absolute backup directory outside the checkout}
case "$dest" in /*) ;; *) exit 2 ;; esac
mkdir -p "$dest"
dir=$(cd "$dest" && pwd -P)
case "$dir/" in "$(pwd -P)/"*) exit 2 ;; esac
tmp=$(mktemp -d "$dir/.snapshot.XXXXXXXX")
docker compose exec -T db pg_dump -U ghats -d ghats -Fc > "$tmp/database.dump"
docker compose exec -T db pg_restore --list < "$tmp/database.dump" > "$tmp/manifest.txt"
docker compose exec -T app tar czf - -C /media . > "$tmp/media.tar.gz"
gzip -t "$tmp/media.tar.gz"
(cd "$tmp" && sha256sum database.dump media.tar.gz > SHA256SUMS)
mv "$tmp" "$dir/$(date -u +%Y%m%dT%H%M%SZ)"
