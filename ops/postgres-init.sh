#!/bin/sh
# Runs once, when the PostgreSQL data volume is first initialised (docker-entrypoint-initdb.d).
#   yamicc      superuser/owner: migrations, seed, admin (never used by the running app or HAPI)
#   yamicc_app  the backend at runtime: DML on all tables, INSERT/SELECT only on audit_event (migration 003)
#   hapi        HAPI FHIR: owns database hapi only, no access to database yamicc
set -e
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d postgres <<SQL
CREATE ROLE yamicc_app LOGIN PASSWORD '$APP_DB_PASSWORD';
CREATE ROLE hapi LOGIN PASSWORD '$HAPI_DB_PASSWORD';
CREATE DATABASE hapi OWNER hapi;
REVOKE CONNECT ON DATABASE hapi FROM PUBLIC;
REVOKE CONNECT ON DATABASE yamicc FROM PUBLIC;
GRANT CONNECT ON DATABASE yamicc TO yamicc_app;
SQL
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d yamicc <<SQL
GRANT USAGE ON SCHEMA public TO yamicc_app;
ALTER DEFAULT PRIVILEGES FOR ROLE $POSTGRES_USER IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO yamicc_app;
ALTER DEFAULT PRIVILEGES FOR ROLE $POSTGRES_USER IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO yamicc_app;
SQL
