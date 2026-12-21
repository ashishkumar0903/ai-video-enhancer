
import subprocess


def encode_video(
    input_video,
    output_video,
    width=1920,
    height=1080
):
    command = [
        "ffmpeg",
        "-y",
        "-i", str(input_video),
        "-vf",
        f"scale={width}:{height}:flags=lanczos",
        "-c:v", "libx264",
        "-preset", "slow",
        "-crf", "17",
        "-c:a", "aac",
        "-b:a", "192k",
        str(output_video),
    ]

    subprocess.run(
        command,
        check=True,
        capture_output=True,
        text=True,
    )

    return output_video
