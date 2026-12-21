
# AI Video Enhancer

A web-based video restoration and enhancement platform.

## Features

- Video upload
- Video metadata inspection
- Output resolution configuration
- AI enhancement architecture
- CPU/GPU detection

## Backend

Open terminal:

    cd backend

Create environment:

    python -m venv venv

Activate on Windows:

    venv\Scripts\activate

Install:

    pip install -r requirements.txt

Run:

    uvicorn main:app --reload --port 8000

## Frontend

Open another terminal:

    cd frontend

Install:

    npm install

Run:

    npm run dev

Open:

    http://localhost:3000

API documentation:

    http://localhost:8000/docs
