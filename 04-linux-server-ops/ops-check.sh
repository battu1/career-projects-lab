#!/usr/bin/env bash
set -u

service_name=nginx
if [ "$#" -gt 0 ]; then
  service_name=$1
fi

section() {
  printf '\n== %s ==\n' "$1"
}

section "Host"
hostname
date -Is
uname -a

section "Load"
uptime

section "Memory"
if command -v free >/dev/null 2>&1; then
  free -h
else
  echo "free command is unavailable"
fi

section "Disk"
df -hT

section "Service: $service_name"
if command -v systemctl >/dev/null 2>&1; then
  systemctl --no-pager --full status "$service_name" || true
else
  echo "systemctl is unavailable"
fi

section "Listening sockets"
if command -v ss >/dev/null 2>&1; then
  ss -lnt
else
  echo "ss command is unavailable"
fi

section "Recent service log"
if command -v journalctl >/dev/null 2>&1; then
  journalctl -u "$service_name" -n 30 --no-pager || true
else
  echo "journalctl is unavailable"
fi

echo
echo "Read-only summary complete. Review each result; this script made no changes."
