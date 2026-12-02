import os
import secrets
import sqlite3
from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException
from fastapi.responses import RedirectResponse
from pydantic import BaseModel, Field, HttpUrl

DB_PATH = os.getenv("URLS_DB_PATH", "urls.db")
app = FastAPI(title="URL Shortening Service", version="1.0.0")


class UrlInput(BaseModel):
    url: HttpUrl


class UrlRecord(BaseModel):
    url: HttpUrl
    shortCode: str = Field(min_length=4, max_length=16, pattern=r"^[a-zA-Z0-9_-]+$")


def connect() -> sqlite3.Connection:
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_db() -> None:
    with connect() as db:
        db.execute(
            """CREATE TABLE IF NOT EXISTS urls (
                id INTEGER PRIMARY KEY,
                original_url TEXT NOT NULL,
                short_code TEXT NOT NULL UNIQUE,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                access_count INTEGER NOT NULL DEFAULT 0
            )"""
        )


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def as_record(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "url": row["original_url"],
        "shortCode": row["short_code"],
        "createdAt": row["created_at"],
        "updatedAt": row["updated_at"],
    }


initialize_db()


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/shorten", status_code=201)
def create_short_url(data: UrlInput) -> dict:
    original_url = str(data.url)
    for _ in range(5):
        code = secrets.token_urlsafe(6).replace("-", "a").replace("_", "b")[:8]
        timestamp = now_iso()
        try:
            with connect() as db:
                cursor = db.execute(
                    "INSERT INTO urls (original_url, short_code, created_at, updated_at) VALUES (?, ?, ?, ?)",
                    (original_url, code, timestamp, timestamp),
                )
                row = db.execute("SELECT * FROM urls WHERE id = ?", (cursor.lastrowid,)).fetchone()
                return as_record(row)
        except sqlite3.IntegrityError:
            continue
    raise HTTPException(status_code=503, detail="Could not allocate a unique short code")


@app.get("/shorten/{code}")
def get_short_url(code: str) -> dict:
    with connect() as db:
        row = db.execute("SELECT * FROM urls WHERE short_code = ?", (code,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Short code not found")
    return as_record(row)


@app.put("/shorten/{code}")
def update_short_url(code: str, data: UrlInput) -> dict:
    timestamp = now_iso()
    with connect() as db:
        result = db.execute(
            "UPDATE urls SET original_url = ?, updated_at = ? WHERE short_code = ?",
            (str(data.url), timestamp, code),
        )
        row = db.execute("SELECT * FROM urls WHERE short_code = ?", (code,)).fetchone()
    if result.rowcount == 0 or row is None:
        raise HTTPException(status_code=404, detail="Short code not found")
    return as_record(row)


@app.delete("/shorten/{code}", status_code=204)
def delete_short_url(code: str) -> None:
    with connect() as db:
        result = db.execute("DELETE FROM urls WHERE short_code = ?", (code,))
    if result.rowcount == 0:
        raise HTTPException(status_code=404, detail="Short code not found")


@app.get("/shorten/{code}/stats")
def get_stats(code: str) -> dict:
    with connect() as db:
        row = db.execute("SELECT * FROM urls WHERE short_code = ?", (code,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Short code not found")
    return {**as_record(row), "accessCount": row["access_count"]}


@app.get("/r/{code}")
def redirect_short_url(code: str) -> RedirectResponse:
    with connect() as db:
        row = db.execute("SELECT original_url FROM urls WHERE short_code = ?", (code,)).fetchone()
        if row is None:
            raise HTTPException(status_code=404, detail="Short code not found")
        db.execute("UPDATE urls SET access_count = access_count + 1 WHERE short_code = ?", (code,))
    return RedirectResponse(url=row["original_url"], status_code=307)
