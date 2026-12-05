import os
from pathlib import Path

import pytest


def _make_url():
    if os.environ.get("TEST_DATABASE_URL"):
        return os.environ["TEST_DATABASE_URL"]
    import psycopg

    try:
        connection = psycopg.connect(
            "postgresql://yamicc:yamicc@localhost:5433/postgres",
            autocommit=True, connect_timeout=2,
        )
        url = "postgresql+psycopg://yamicc:yamicc@localhost:5433/yamicc_test"
    except psycopg.OperationalError:
        # A previous demo stack or another Postgres instance may own this port.
        import pgserver

        d = str(Path.home() / ".yamicc-pg")
        pgserver.get_server(d, cleanup_mode=None)
        connection = psycopg.connect(
            f"postgresql://postgres:@/postgres?host={d}", autocommit=True,
        )
        url = f"postgresql+psycopg://postgres:@/yamicc_test?host={d}"
    with connection as c:
        if not c.execute("SELECT 1 FROM pg_database WHERE datname='yamicc_test'").fetchone():
            c.execute("CREATE DATABASE yamicc_test")
    return url


import tempfile  # noqa: E402

os.environ.update(JWT_SECRET="test-jwt-secret-" + "x" * 32, PSEUDONYM_KEY="test-pseudonym-key-" + "x" * 32,
                  AUDIT_KEY="test-audit-key-" + "x" * 32,
                  AUDIT_ANCHOR=os.path.join(tempfile.mkdtemp(), "audit-anchor.log"))
os.environ["DATABASE_URL"] = _make_url()  # must be set before importing app.*

from fastapi.testclient import TestClient  # noqa: E402
from sqlalchemy import text  # noqa: E402

from app import seed  # noqa: E402
from app.db import engine, migrate  # noqa: E402
from app.main import app  # noqa: E402


@pytest.fixture(autouse=True)
def fresh_db():
    open(os.environ["AUDIT_ANCHOR"], "w").close()  # new DB, new anchor
    with engine.begin() as c:
        c.execute(text("DROP SCHEMA public CASCADE"))
        c.execute(text("CREATE SCHEMA public"))
    migrate()
    seed.load()


@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c


@pytest.fixture
def auth(client):
    def _auth(user):
        t = client.post("/auth/login", json={"username": user, "password": "demo"}).json()["accessToken"]
        return {"Authorization": f"Bearer {t}"}
    return _auth
