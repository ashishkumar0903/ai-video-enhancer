
import torch


def detect_hardware():
    if torch.cuda.is_available():
        return {
            "device": "cuda",
            "gpu": torch.cuda.get_device_name(0),
        }

    return {
        "device": "cpu",
        "gpu": None,
    }


def enhance_frame(frame, output_scale=4):
    """
    AI frame enhancement integration point.

    Real-ESRGAN model loading and inference
    will be connected in the next implementation phase.
    """

    raise NotImplementedError(
        "AI upscaling model has not been integrated yet."
    )
