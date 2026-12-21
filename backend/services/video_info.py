
import json
import subprocess


def inspect_video(path):
    result = subprocess.run(
        [
            "ffprobe",
            "-v", "error",
            "-select_streams", "v:0",
            "-show_entries",
            "stream=width,height,codec_name,avg_frame_rate",
            "-show_entries",
            "format=duration,size",
            "-of", "json",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )

    data = json.loads(result.stdout)

    streams = data.get("streams", [])

    if not streams:
        raise ValueError("No video stream detected")

    stream = streams[0]
    video_format = data.get("format", {})

    return {
        "width": stream.get("width"),
        "height": stream.get("height"),
        "codec": stream.get("codec_name"),
        "frame_rate": stream.get("avg_frame_rate"),
        "duration": float(video_format.get("duration", 0)),
        "size": int(video_format.get("size", 0)),
    }
