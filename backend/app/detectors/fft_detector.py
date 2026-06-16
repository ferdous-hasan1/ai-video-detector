import cv2
import numpy as np


def fft_score(frame):

    gray = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2GRAY
    )

    fft = np.fft.fft2(gray)

    fft_shift = np.fft.fftshift(
        fft
    )

    magnitude = np.log(
        np.abs(fft_shift) + 1
    )

    return float(
        magnitude.std()
    )