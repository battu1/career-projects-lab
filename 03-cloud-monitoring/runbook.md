# First-response runbook

## Symptom: service endpoint is unavailable

1. Note the timestamp and exact URL.
2. Request /health locally and from the browser. If only one path fails, compare it with the service routes.
3. Inspect Compose service status and recent service logs.
4. Check Prometheus target health. A scrape failure means metrics collection is impaired; it does not by itself prove the application is unavailable.
5. Check host disk, memory, CPU load, and port conflicts.
6. Capture command output before changing configuration. Restart only after recording the current state.
7. Verify /health, metrics scraping, and dashboard recovery.

## Symptom: dashboard has no data

Confirm Prometheus is up, the target is healthy, the configured scrape path is /metrics, and Grafana uses the Prometheus service URL from inside the Compose network. A browser URL such as localhost:9090 is not the address containers use to reach each other.

## Incident note

Time observed:
User impact:
Evidence:
Actions taken:
Recovery check:
Follow-up:
