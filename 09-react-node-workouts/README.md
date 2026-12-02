# Workout Tracker

Roadmap reference: Workout Tracker, Intermediate: https://roadmap.sh/projects/fitness-workout-tracker

## What it does

A focused learning slice of the Workout Tracker brief: a React interface lists workouts and submits new entries to an Express REST API. PostgreSQL stores the type, duration, and date. Docker Compose starts the database and API; the React development server runs separately. Authentication, workout plans, reports, and automated tests remain extension exercises.

## Request flow

React form -> POST /api/workouts -> Express validates fields -> parameterized INSERT into PostgreSQL -> API returns the saved row -> React refreshes the list.

The database is the persistent source of truth. React state is only the current browser view. The API performs basic validation because browser checks alone can be bypassed.

## Run it

Start the database and API with Docker Compose. In the client folder, install dependencies and start the Vite development server. Open the local Vite address. The sample database credentials are for local learning only.

## Concepts to explain

Explain why database queries use parameters, why the API owns validation as well as the client, why a database volume keeps records after the container stops, and why a real user-specific fitness app needs authentication and privacy controls.

## Extend it

Add edit/delete actions, weekly summaries, input boundaries, pagination, user accounts, and a chart. Keep workout duration in a numeric unit and dates in a consistent format. Decide how a database migration should preserve existing records.

