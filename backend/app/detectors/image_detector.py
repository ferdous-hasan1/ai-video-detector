import torch
import cv2

from PIL import Image

from transformers import (
    AutoImageProcessor,
    AutoModelForImageClassification
)

MODEL_NAME = "umm-maybe/AI-image-detector"

device = torch.device(
    "mps"
    if torch.backends.mps.is_available()
    else "cpu"
)

print(
    f"Using Device: {device}"
)

processor = AutoImageProcessor.from_pretrained(
    MODEL_NAME
)

model = AutoModelForImageClassification.from_pretrained(
    MODEL_NAME
)

model.to(device)
model.eval()


def analyze_frame(frame):

    rgb = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )

    image = Image.fromarray(rgb)

    inputs = processor(
        images=image,
        return_tensors="pt"
    ).to(device)

    with torch.no_grad():
        outputs = model(**inputs)

    probabilities = torch.softmax(
        outputs.logits,
        dim=-1
    )[0]

    return float(
        torch.max(probabilities)
    )