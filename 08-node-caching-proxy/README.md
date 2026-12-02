# Allowlisted Caching Proxy

Roadmap reference: Caching Proxy, Intermediate: https://roadmap.sh/projects/caching-server

## What it does

A Node.js HTTP service forwards GET requests to configured upstream origins. Successful responses are cached in memory for a short time. Responses include X-Cache: HIT or MISS so the behavior is visible.

## Request flow

Client -> /proxy?url=... -> parse and validate destination -> confirm origin is on UPSTREAM_ALLOWLIST -> check cache -> fetch upstream on a miss -> cache successful response -> return body and selected headers.

The allowlist is important: a proxy that fetches any user-provided URL can be abused to reach internal services. This demo only accepts HTTPS destinations whose origin is explicitly configured.

This version uses environment configuration instead of the roadmap brief's CLI interface. It also restricts upstream origins for safety.

## Run it

Use a current Node.js release. Set UPSTREAM_ALLOWLIST to one or more HTTPS origins separated by commas, then start the service. Request a URL whose origin matches the list. Repeat the request before the cache expires and inspect X-Cache.

The cache is in memory, so it clears when the process restarts and is not shared by multiple instances. This project is for local learning, not a public proxy.

## Concepts to explain

Explain what makes a cache key, why a TTL bounds staleness, why errors are not cached, why this cache does not implement HTTP cache directives, and why an origin allowlist reduces server-side request forgery risk.

## Extend it

Add byte limits, cache eviction metrics, conditional requests, explicit cache-control handling, per-origin timeouts, and a distributed cache. Decide which response headers are safe to forward.

