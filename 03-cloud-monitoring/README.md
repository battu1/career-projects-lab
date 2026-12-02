# Service Monitoring and Incident Lab

Roadmap reference: Prometheus and Grafana, Advanced: https://roadmap.sh/projects/prometheus-and-grafana

## What it does

A small Node service exposes health and Prometheus metrics. Docker Compose starts the service, Prometheus, and Grafana on a local network. A runbook turns the dashboard into a repeatable first-response workflow.

## Architecture

Browser or curl -> service on port 3000. Prometheus scrapes service:3000/metrics every 15 seconds. Grafana queries Prometheus over the Compose network. The browser reaches Prometheus on port 9090 and Grafana on port 3001.

The service owns counters and process uptime. Prometheus stores sampled time series. Grafana visualizes queries. Keeping collection separate from visualization helps distinguish missing metrics from a dashboard query problem.

## Run and observe

Install Docker Compose, start the stack from this folder, then open Grafana at port 3001 and Prometheus at port 9090. The local Grafana login is admin with the password change-me in the compose configuration; change it before any shared or remote use.

Open the sample service on port 3000. Use /fail to increment the demonstration error counter, then query the metric in Prometheus. Stop the stack with Docker Compose down.

## Incident workflow

1. Record the time, affected route, and user-visible symptom.
2. Check /health and the Prometheus target status.
3. Check service container status and recent logs.
4. Compare request and error counters and inspect CPU/memory symptoms.
5. Form a hypothesis, capture evidence, and make one reversible change at a time.
6. Verify recovery and write a short incident note.

The lab runs locally. It does not connect to AWS, page an on-call person, or establish production alert thresholds.

## Extend it

Add latency histograms, alert rules with meaningful thresholds, a dashboard provisioning file, resource limits, and a short post-incident template. Explain why counter rates are more useful than raw cumulative counters for traffic trends.
