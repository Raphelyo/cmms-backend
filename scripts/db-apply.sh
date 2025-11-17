#!/usr/bin/env bash
set -euo pipefail
: "${DB_HOST:?}" "${DB_PORT:?}" "${DB_USER:?}" "${DB_PASS:?}" "${DB_NAME:?}"
CONN="postgresql://${DB_USER}:${DB_PASS}@${DB_HOST}:${DB_PORT}/${DB_NAME}"
psql "$CONN" -f migrations/20251020_enable_pgcrypto.sql
psql "$CONN" -f migrations/20251020_init.sql
psql "$CONN" -f migrations/20251020_auth.sql
