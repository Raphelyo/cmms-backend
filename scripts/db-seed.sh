#!/usr/bin/env bash
set -euo pipefail
: "${DB_HOST:?}" "${DB_PORT:?}" "${DB_USER:?}" "${DB_PASS:?}" "${DB_NAME:?}"
: "${ADMIN_INITIAL_EMAIL:?}" "${ADMIN_INITIAL_PASSWORD:?}"
CONN="postgresql://${DB_USER}:${DB_PASS}@${DB_HOST}:${DB_PORT}/${DB_NAME}"

psql "$CONN" -c "CREATE EXTENSION IF NOT EXISTS pgcrypto;"

psql "$CONN" <<SQL
DO \$\$
DECLARE v_user_id uuid; v_role_id uuid;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM usuarios WHERE email = '${ADMIN_INITIAL_EMAIL}') THEN
    INSERT INTO usuarios (email, nome, password_hash)
    VALUES ('${ADMIN_INITIAL_EMAIL}', 'Administrador', crypt('${ADMIN_INITIAL_PASSWORD}', gen_salt('bf', 10)))
    RETURNING id INTO v_user_id;
  ELSE
    SELECT id INTO v_user_id FROM usuarios WHERE email = '${ADMIN_INITIAL_EMAIL}';
    UPDATE usuarios SET password_hash = crypt('${ADMIN_INITIAL_PASSWORD}', gen_salt('bf', 10)) WHERE id = v_user_id;
  END IF;

  SELECT id INTO v_role_id FROM roles WHERE name = 'ADMIN';
  IF NOT EXISTS (SELECT 1 FROM usuarios_roles WHERE usuario_id = v_user_id AND role_id = v_role_id) THEN
    INSERT INTO usuarios_roles (usuario_id, role_id) VALUES (v_user_id, v_role_id);
  END IF;
END\$\$;
SQL

echo "Seed OK: admin = ${ADMIN_INITIAL_EMAIL}"
