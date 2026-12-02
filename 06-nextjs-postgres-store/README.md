# Next.js Storefront and E-commerce API

Roadmap reference: E-commerce API, Intermediate: https://roadmap.sh/projects/ecommerce-api

## What it does

A Next.js App Router interface reads products from PostgreSQL and lets a demo visitor add products to a cart. Route Handlers form the HTTP API. Checkout is a mock confirmation only; this project does not charge money, authenticate users, or claim production readiness.

## Architecture and request flow

Browser -> Next.js page -> GET /api/products -> PostgreSQL.

Clicking Add -> POST /api/cart -> route handler validates product ID -> PostgreSQL upserts the demo cart row -> browser refreshes the cart count.

The page and route handlers run in the Next.js server process. The PostgreSQL connection string is read from environment variables. The database initialization file creates sample products and the tables.

## Run it

Install Docker Compose. Start the database and app from this folder, wait for the database health check, and open the app on port 3002. Products are inserted from db/init.sql when the database volume is first created.

If you edit the seed file after the database volume exists, the entrypoint will not rerun it automatically. Remove the local volume only when you are willing to erase the practice data.

## Concepts to explain

Explain how a route handler maps HTTP methods to code, why server-side database credentials must not be sent to the browser, why a cart needs ownership in a real app, and why a payment provider must confirm checkout on the server. The demo uses a single guest cart so the main database flow stays visible.

## Extend it

Add authentication, per-user carts, quantity checks, inventory transactions, pagination, and a provider sandbox. Use database constraints as well as application checks. Never store card numbers.
