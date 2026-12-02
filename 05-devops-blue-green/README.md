# Blue-Green Deployment Lab

Roadmap reference: Blue-Green Deployment, Advanced: https://roadmap.sh/projects/blue-green-deployment

## What it demonstrates

Two versions of the same Node service run at once. Nginx directs normal traffic to one color. A small script checks the candidate version's health endpoint, swaps the active upstream config, then asks Nginx to reload. The previous version remains available for a quick reversal.

## Deployment flow

Build image -> start blue and green containers -> check the inactive version on its direct port -> copy the selected Nginx config -> reload Nginx -> check the public health endpoint.

This models the blue-green idea, but it is a local Docker lab. The GitHub Actions workflow builds the image; it does not publish to a registry or deploy to a remote server.

## Run it

Use a Linux shell with Docker Compose and curl. Start the stack from this folder. The proxy listens on port 8080; blue and green are directly reachable on ports 3001 and 3002. Run the switch script with blue or green. The script refuses to switch if the target health endpoint fails.

## Why keep both versions live?

The candidate can be checked before receiving user traffic. Switching the upstream is fast, and switching back is a simple config change. The trade-offs are the cost of running duplicate capacity and the need for compatible data formats when versions share a database.

## Extend it

Add a release identifier, an automated smoke check through the proxy, a canary stage, an approval gate, a deployment log, and a database migration compatibility exercise. Explain what would happen if the old version cannot read data written by the new version.
