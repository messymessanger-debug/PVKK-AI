# PVKK AI — Stage 1 Starter

A responsive, premium-style demo website for a proposed PVKK Institute of Technology AI assistant.

## What's included
- Responsive React + Vite frontend
- Home page, course overview, quick links and AI chat panel
- Telugu / English UI toggle
- Demo chat responses clearly marked as demo content
- FastAPI backend health endpoint and placeholder chat endpoint
- College details seeded from publicly visible pages on https://www.pvkkit.ac.in/

## Important accuracy note
This is an independent student demo, not an official PVKK website or approved college service.
Some official-site pages show older dates or inconsistent details. Treat this starter's college data as
reference-only and verify it with the college before publishing. Do not present unverified details as current.

## Requirements
- Node.js 20+ (recommended)
- Python 3.10+

## Run frontend
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Run backend (optional in Stage 1)
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend health: http://127.0.0.1:8000/api/health

## Next stage
Connect official web pages and college-provided PDFs into a verified knowledge base (RAG), then connect
a model provider. Never put an AI API key in frontend code; keep secrets on the backend.
