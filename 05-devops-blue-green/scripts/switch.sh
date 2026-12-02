#!/usr/bin/env bash
set -euo pipefail

target=""
if [ "$#" -gt 0 ]; then
  target=$1
fi

case "$target" in
  blue) health_port=3001 ;;
  green) health_port=3002 ;;
  *) echo "Usage: $0 blue|green" >&2; exit 2 ;;
esac

script_dir=$(cd "$(dirname "$0")" && pwd)
project_dir=$(cd "$script_dir/.." && pwd)

curl --fail --silent --show-error "http://127.0.0.1:$health_port/health" >/dev/null
cp "$project_dir/nginx/variants/$target.conf" "$project_dir/nginx/conf.d/active.conf"
docker compose -f "$project_dir/docker-compose.yml" exec -T proxy nginx -s reload
curl --fail --silent --show-error http://127.0.0.1:8080/health
