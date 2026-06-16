import cv2

from app.detectors.image_detector import (
    analyze_frame
)

from app.detectors.fft_detector import (
    fft_score
)

from app.detectors.metadata_detector import (
    get_video_metadata
)


def analyze_video(
    video_path,
    num_frames=30
):

    cap = cv2.VideoCapture(video_path)

    total_frames = int(
        cap.get(
            cv2.CAP_PROP_FRAME_COUNT
        )
    )

    if total_frames == 0:
        return {
            "frames_analyzed": 0,
            "ai_probability": 0,
            "metadata": {}
        }

    step = max(
        1,
        total_frames // num_frames
    )

    image_scores = []
    fft_scores = []

    analyzed = 0

    for i in range(
        0,
        total_frames,
        step
    ):

        cap.set(
            cv2.CAP_PROP_POS_FRAMES,
            i
        )

        success, frame = cap.read()

        if not success:
            continue

        image_scores.append(
            analyze_frame(frame)
        )

        fft_scores.append(
            fft_score(frame)
        )

        analyzed += 1

        if analyzed >= num_frames:
            break

    cap.release()

    image_avg = (
        sum(image_scores)
        / len(image_scores)
    )

    fft_avg = (
        sum(fft_scores)
        / len(fft_scores)
    )

    final_score = (
        image_avg * 0.8
        +
        min(
            fft_avg / 100,
            1
        ) * 0.2
    )

    metadata = get_video_metadata(
        video_path
    )

    return {
        "frames_analyzed": analyzed,
        "ai_probability": round(
            final_score * 100,
            2
        ),
        "metadata": metadata
    }