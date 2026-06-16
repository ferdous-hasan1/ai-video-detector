import cv2


def get_video_metadata(
    video_path
):

    cap = cv2.VideoCapture(
        video_path
    )

    fps = cap.get(
        cv2.CAP_PROP_FPS
    )

    frame_count = cap.get(
        cv2.CAP_PROP_FRAME_COUNT
    )

    duration = (
        frame_count / fps
        if fps else 0
    )

    cap.release()

    return {
        "fps": round(fps, 2),
        "frames": int(frame_count),
        "duration": round(duration, 2)
    }