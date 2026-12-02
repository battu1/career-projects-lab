import os

from fastapi import FastAPI, HTTPException
from openai import APIError, OpenAI
from pydantic import BaseModel, Field

app = FastAPI(title="Python LLM API", version="1.0.0")


class AnalyzeRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=12000)
    instructions: str = Field(
        default="Answer clearly. If the prompt asks for uncertain facts, state uncertainty.",
        min_length=1,
        max_length=2000,
    )


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/analyze")
def analyze(request: AnalyzeRequest) -> dict[str, str]:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(status_code=503, detail="OPENAI_API_KEY is not configured")

    try:
        client = OpenAI(api_key=api_key)
        response = client.responses.create(
            model=os.getenv("OPENAI_MODEL", "gpt-6.2-sol"),
            instructions=request.instructions,
            input=request.prompt,
            max_output_tokens=int(os.getenv("MAX_OUTPUT_TOKENS", "300")),
        )
    except (APIError, ValueError) as exc:
        raise HTTPException(status_code=502, detail="The model request failed") from exc

    return {"text": response.output_text}
