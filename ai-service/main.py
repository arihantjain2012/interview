import os
import json

from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

app = FastAPI()
client = OpenAI()  # automatically reads OPENAI_API_KEY from the environment


class QuestionRequest(BaseModel):
    role: str
    difficulty: str = "medium"
    count: int = 5
class EvaluateRequest(BaseModel):
    role: str
    question: str
    answer: str


@app.post("/evaluate-answer")
def evaluate_answer(req: EvaluateRequest):
    prompt = f"""You are an experienced technical interviewer for a {req.role} position.

Question asked: {req.question}

Candidate's answer: {req.answer}

Evaluate the answer. Return ONLY a JSON object in this exact shape:
{{
  "score": <integer 1-10>,
  "strengths": ["point 1", "point 2"],
  "improvements": ["point 1", "point 2"],
  "verdict": "<one-sentence overall assessment>"
}}

Be fair but honest. An empty or wrong answer should score low."""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        response_format={"type": "json_object"},
    )

    data = json.loads(response.choices[0].message.content)

    return {"success": True, "evaluation": data}


@app.get("/health")
def health():
    return {"status": "ok", "service": "ai-service"}


@app.post("/generate-questions")
def generate_questions(req: QuestionRequest):
    prompt = f"""You are an experienced technical interviewer.
Generate {req.count} {req.difficulty}-difficulty interview questions
for a {req.role} position.

Return ONLY a JSON object in this exact shape:
{{"questions": ["question 1", "question 2"]}}"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        response_format={"type": "json_object"},
    )

    data = json.loads(response.choices[0].message.content)

    return {"success": True, "questions": data["questions"]}
