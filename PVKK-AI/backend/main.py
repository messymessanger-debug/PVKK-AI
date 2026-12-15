from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="PVKK AI API", version="0.1.0")

# Development-only CORS. Restrict this to your deployed frontend domain before launch.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    language: str = "en"

@app.get("/api/health")
def health():
    return {"status": "ok", "project": "PVKK AI", "stage": 1}

@app.post("/api/chat")
def chat(payload: ChatRequest):
    # Stage 1 placeholder: do not pretend this is a live AI answer.
    # Stage 3 will retrieve verified college sources and call the model from this backend.
    return {
        "answer": (
            "AI integration is not connected yet. This is the Stage 1 API placeholder. "
            "Please check the official PVKK website for verified information."
        ),
        "mode": "placeholder",
        "sources": ["https://www.pvkkit.ac.in/"]
    }
