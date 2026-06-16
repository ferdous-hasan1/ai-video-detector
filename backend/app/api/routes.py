import os
import shutil

from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

from app.services.analyzer import analyze_video

router = APIRouter()

UPLOAD_DIR = "app/uploads"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)


@router.post("/analyze-video")
async def analyze_video_route(
    file: UploadFile = File(...)
):

    path = os.path.join(
        UPLOAD_DIR,
        file.filename
    )

    with open(path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    result = analyze_video(path)

    os.remove(path)

    score = result["ai_probability"]

    if score >= 75:
        verdict = "Likely AI Generated"

    elif score <= 25:
        verdict = "Likely Authentic"

    else:
        verdict = "Uncertain"

    return {
        **result,
        "verdict": verdict,
        "status": "completed"
    }