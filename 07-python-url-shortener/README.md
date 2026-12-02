# URL Shortening Service

Roadmap reference: URL Shortening Service, Intermediate: https://roadmap.sh/projects/url-shortening-service

## What it does

A FastAPI service creates short codes for valid HTTP/HTTPS URLs, retrieves or updates a destination, deletes a short code, records visits through a redirect route, and reports statistics. SQLite persists the records in a local file.

## Request flow

POST /shorten -> Pydantic validates the URL -> application generates a random code -> SQLite stores the record.

GET /r/{code} -> database lookup -> visit counter increment -> HTTP redirect to the destination.

The /shorten/{code} routes expose record management. The redirect route is separate so management reads do not inflate visit statistics.

## Run it

Create a Python virtual environment, install requirements.txt, and run Uvicorn from the src folder. Open /docs to explore the endpoints. The database file is created locally and should not contain sensitive URLs.

## Concepts to explain

Explain why short-code collisions need a uniqueness constraint, why a redirect should not accept an arbitrary destination supplied by the caller, how SQL parameters prevent injection, and what the difference is between a redirect response and a JSON lookup response.

## Extend it

Add expiry dates, custom codes, pagination, per-user ownership, rate limits, and a migration plan. Think through abuse cases such as phishing links, private URLs, and high-volume redirects before exposing the service publicly.
