# Project study guide

Use this loop for every project. Keep a notebook with your own diagrams and answers; being able to explain your decisions matters more than copying the files.

## The six-step learning loop

1. **State the problem.** In two sentences, say who uses the project and what it should do.
2. **Draw the path.** Trace one request from the browser or client to the API, service, and database or external provider.
3. **Explain each boundary.** Say which component validates input, owns state, handles errors, and returns the response.
4. **Run the smallest flow.** Start only the dependencies the README requires and try one successful request.
5. **Cause a failure.** Stop a dependency, send invalid input, or change a local configuration value. Describe the symptom and the evidence that finds the cause.
6. **Extend and review.** Choose one exercise in the README, implement it, and explain the new trade-off. Keep the change small enough to reason about.

## Intermediate projects

For the URL service, caching proxy, and workout tracker, focus on HTTP methods and status codes, data shape, validation, persistence, cache lifetime, and failure responses. Draw the database tables or cache keys before editing code.

For the AI API, separate ordinary application code from model output. Explain credentials, input limits, token limits, upstream failures, and why generated text still needs human review.

For the Next.js store, compare server-side code with browser code. Trace how a route handler uses PostgreSQL without sending the connection string to the browser.

## Advanced projects

For QA, explain what each manual, UI, and API check proves, then add a failing case and identify which layer catches it.

For monitoring, distinguish application health from metric-scrape health. Read one metric query, then write a first-response note using the runbook.

For blue-green deployment, identify the active version, verify the candidate before switching, and reverse the switch. Explain what shared database changes could make rollback unsafe.

## Explain each project without notes

- What problem does it solve?
- What is the main request or deployment path?
- Which state is temporary, and which state persists?
- What are the three most likely failure modes?
- What data or credentials must stay private?
- What limitation would you remove before using it with real users?
- What did you personally implement, and what would you still need to verify?

Do not describe a local lab as production experience. Keep evidence such as screenshots, issue notes, and a short demo only after you have actually run the project yourself.
