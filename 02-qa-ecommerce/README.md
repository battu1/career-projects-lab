# E-commerce QA Automation Lab

Roadmap reference: Writing end-to-end test cases for an e-commerce app, Advanced: https://roadmap.sh/projects/e2e-test-ecommerce-app

## What it does

A tiny local store provides a product list and an in-memory cart. This adapts the roadmap brief into a self-contained local target; it does not connect to the roadmap's hosted bookstore. The QA materials include a manual test plan, browser checks in JavaScript with Playwright, and direct API checks in Python with pytest.

## Architecture and test layers

Browser -> store page -> local Node service -> in-memory product/cart data.

The manual plan describes behavior in user language. Playwright checks important browser flows such as adding an item and seeing the cart update. pytest checks the API contract directly, without opening a browser. UI tests catch wiring and interaction failures; API tests isolate backend behavior and usually run faster.

## Run it

1. Install a current Node.js release and Python 3.
2. From this folder, install npm dependencies and the packages in requirements.txt.
3. Install the Playwright Chromium browser once using the documented Playwright install command.
4. Run npm run test:e2e for browser checks and npm run test:api for API checks. The API checks expect the sample server to be running at port 4173.

The Playwright configuration starts the sample store automatically. Cart data resets when the server restarts. This is a test fixture, not an ecommerce service.

## Manual test session

Use test-plan.md and record actual outcomes in a copy of the test log template. For any failure, capture the environment, exact steps, expected result, actual result, and evidence. A defect report is a record of observed behavior, not a guess about the root cause.

## Interview topics

Be ready to explain why one case belongs at the UI layer and another at the API layer; what makes a test independent; how you avoid fragile selectors; how to distinguish a product bug from an environment issue; and what extra checks are required before a real checkout can accept payments.

## Extend it

Add quantity boundaries, empty-cart behavior, duplicate clicks, keyboard navigation, accessibility checks, data reset endpoints, and a database-backed cart. Add a reproducible defect and show which layer catches it.

