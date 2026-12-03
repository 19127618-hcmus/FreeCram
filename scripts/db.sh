#!/usr/bin/env bash
# Run psql against the Supabase database with the credentials in .env (never printed).
#   ./scripts/db.sh -f supabase/schema.sql     # apply the schema
#   ./scripts/db.sh -c "select count(*) from attempts"
# Uses DATABASE_URL if it is set; otherwise the direct host db.<project-ref>.supabase.co.
set -euo pipefail
cd "$(dirname "$0")/.."
set -a
. ./.env
set +a

if [ -n "${DATABASE_URL:-}" ]; then
  # The dashboard's string contains [YOUR-PASSWORD]: fill it from SUPABASE_DB_PASSWORD.
  if [[ "$DATABASE_URL" == *"[YOUR-PASSWORD]"* ]]; then
    export PGPASSWORD="${SUPABASE_DB_PASSWORD:?SUPABASE_DB_PASSWORD is empty in .env}"
    DATABASE_URL="${DATABASE_URL/:\[YOUR-PASSWORD\]@/@}"
  fi
  exec psql "$DATABASE_URL" -v ON_ERROR_STOP=1 "$@"
fi

export PGPASSWORD="${SUPABASE_DB_PASSWORD:?SUPABASE_DB_PASSWORD is empty in .env}"
export PGCONNECT_TIMEOUT=15
exec psql "host=db.${SUPABASE_PROJECT_REF:?SUPABASE_PROJECT_REF is empty in .env}.supabase.co port=5432 dbname=postgres user=postgres sslmode=require" \
  -v ON_ERROR_STOP=1 "$@"
