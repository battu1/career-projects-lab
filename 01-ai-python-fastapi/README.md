# Python LLM API

Roadmap reference: OpenAI API in Python, Intermediate: https://roadmap.sh/projects/openai-api-python

## What it does

A small FastAPI service accepts a prompt, sends it to an OpenAI model using the Python SDK Responses API, and returns generated text. The API key is read from the environment. The service does not store prompts or responses.

## Architecture and request flow

Client -> POST /analyze -> FastAPI validates the JSON -> OpenAI client sends instructions and input -> response.output_text is returned as JSON.

The HTTP route owns input validation and response codes. The OpenAI SDK owns authentication and the API request. Keeping those jobs separate makes it easier to replace the model provider or add a non-LLM route later.

## Run it

1. Create a virtual environment and install requirements.txt.
2. Set OPENAI_API_KEY in your shell. Never commit the key.
3. Optionally set OPENAI_MODEL to a model available to your account.
4. Run uvicorn app:app from the src folder.
5. Open /docs and send a JSON body with a prompt to POST /analyze.

The sample default model is configurable. API access and billing depend on your OpenAI account. A missing key returns a clear service-unavailable response.

## Important concepts

- The request model limits prompt length and requested output size. These limits reduce accidental oversized requests but do not replace account-level usage controls.
- The system instruction frames how the model should answer. It is not a security boundary: treat user input as untrusted.
- Model text is probabilistic and can be wrong. Do not use it as a source of truth without review.
- Token limits bound output size. They do not guarantee a fixed response length or cost.
- The API deliberately avoids logging prompt content. In a real service, decide retention, privacy, and access controls before collecting user data.

## Common failures to understand

- HTTP 503 means no API key is configured.
- HTTP 502 means the upstream model request failed; inspect the server error without exposing the key.
- HTTP 422 means FastAPI rejected the request shape or field limits.
- A valid key can still fail because the selected model is unavailable or the account has no usable API quota.

## Extend it

Add request IDs, configurable timeout handling, structured output, a second provider, rate limiting, and a local mock provider for offline study. Explain how each choice changes latency, privacy, cost, and reliability.
