
import uuid
from pathlib import Path

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os

from config import (
    UPLOAD_DIR,
    MAX_UPLOAD_SIZE,
    ALLOWED_EXTENSIONS,
)

from services.video_info import inspect_video
from services.upscaler import detect_hardware

app = FastAPI(
    title="AI Video Enhancer",
    description="AI video restoration and upscaling API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://ai-video-enhancer-frontend.onrender.com"
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

jobs = {}


@app.get("/")
def home():
    return {
        "name": "AI Video Enhancer",
        "status": "running",
        "version": "1.0.0",
    }


@app.get("/api/system")
def system_info():
    return {
        "hardware": detect_hardware(),
        "ai_engine": "Not yet integrated",
    }


@app.post("/api/upload")
async def upload_video(file: UploadFile = File(...)):

    extension = Path(file.filename or "").suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported video format",
        )

    job_id = str(uuid.uuid4())

    destination = UPLOAD_DIR / f"{job_id}{extension}"

    size = 0

    try:
        with destination.open("wb") as output:

            while True:
                chunk = await file.read(1024 * 1024)

                if not chunk:
                    break

                size += len(chunk)

                if size > MAX_UPLOAD_SIZE:
                    raise HTTPException(
                        status_code=413,
                        detail="Maximum upload size is 2 GB",
                    )

                output.write(chunk)

        metadata = inspect_video(destination)

        jobs[job_id] = {
            "status": "uploaded",
            "progress": 0,
            "file": str(destination),
            "metadata": metadata,
        }

        return {
            "job_id": job_id,
            "status": "uploaded",
            "metadata": metadata,
        }

    except Exception:
        destination.unlink(missing_ok=True)
        raise


@app.get("/api/jobs/{job_id}")
def get_job(job_id: str):

    job = jobs.get(job_id)

    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found",
        )

    return {
        "job_id": job_id,
        "status": job["status"],
        "progress": job["progress"],
        "metadata": job["metadata"],
    }
