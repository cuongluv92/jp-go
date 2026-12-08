#!/usr/bin/env python3
"""Prepare one JLPT media set locally using FFmpeg and FFprobe."""

import argparse
import hashlib
import json
import re
import shutil
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory


AUDIO_TYPES = {
    ".m4a": "audio/mp4",
    ".mp4": "audio/mp4",
    ".aac": "audio/aac",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".opus": "audio/ogg",
    ".wav": "audio/wav",
    ".flac": "audio/flac",
    ".webm": "audio/webm",
}


def encode(source, target, options):
    subprocess.run([
        "ffmpeg", "-nostdin", "-v", "error", "-i", str(source),
        "-map_metadata", "-1", "-fflags", "+bitexact", *options, str(target),
    ], check=True)


def digest(path):
    with path.open("rb") as content:
        return hashlib.file_digest(content, "sha256").hexdigest()


def store_asset(path, prefix, label, content_type, root):
    sha256 = digest(path)
    key = f"{prefix}/{label}-{sha256}{path.suffix}"
    target = root / key
    target.parent.mkdir(parents=True, exist_ok=True)
    size = path.stat().st_size
    path.replace(target)
    return {"key": key, "sha256": sha256, "bytes": size, "contentType": content_type}


def duration_ms(path):
    duration = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(path),
    ], text=True)
    return round(float(duration) * 1000)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--level", choices=("N5", "N4", "N3", "N2", "N1"), required=True)
    cli.add_argument("--year", type=int, required=True)
    cli.add_argument("--session", choices=("07", "12"), required=True)
    cli.add_argument("--audio", type=Path, required=True)
    cli.add_argument("--audio-format", choices=("original", "opus", "aac"), default="original")
    cli.add_argument("--image", type=Path, action="append", default=[])
    cli.add_argument("--output", type=Path, required=True)
    args = cli.parse_args()

    if not 2010 <= args.year <= 9999:
        cli.error("year must be between 2010 and 9999")
    if args.level in {"N4", "N5"} and (args.year, args.session) == (2010, "07"):
        cli.error("N4 and N5 were not held in July 2010")

    images = [(p.stem.lower(), p) for p in args.image]
    labels = {label for label, _ in images}
    if len(labels) != len(images) or any(not re.fullmatch(r"[a-z0-9][a-z0-9_-]*", label) for label in labels):
        cli.error("image basenames must be unique and use letters, digits, underscores or hyphens")
    if not all(path.is_file() for path in [args.audio, *args.image]):
        cli.error("all inputs must be existing files")
    source_suffix = args.audio.suffix.lower()
    if args.audio_format == "original" and source_suffix not in AUDIO_TYPES:
        cli.error("unsupported audio extension for original mode; choose an explicit conversion")
    audio_codec = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "a:0",
        "-show_entries", "stream=codec_name", "-of", "csv=p=0", str(args.audio),
    ], text=True).strip()
    if not audio_codec:
        cli.error("audio input has no decodable audio stream")

    prefix = f"jlpt/{args.level}/{args.year}/{args.session}"
    args.output.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=args.output) as temporary:
        stage = Path(temporary)
        if args.audio_format == "original":
            track = stage / f"listening{source_suffix}"
            content_type = AUDIO_TYPES[source_suffix]
            shutil.copyfile(args.audio, track)
        elif args.audio_format == "opus":
            track = stage / "listening.ogg"
            options = ["-ar", "48000", "-c:a", "libopus", "-application", "voip",
                       "-b:a", "20k", "-vbr", "constrained", "-compression_level", "10"]
            content_type = "audio/ogg"
        else:
            track = stage / "listening.m4a"
            options = ["-ar", "32000", "-c:a", "aac", "-b:a", "24k", "-movflags", "+faststart"]
            content_type = "audio/mp4"
        if args.audio_format != "original":
            encode(args.audio, track, ["-map", "0:a:0", "-vn", "-ac", "1", *options])
        length = duration_ms(track)

        for label, source in images:
            encode(source, stage / f"{label}.webp", [
                "-map", "0:v:0", "-frames:v", "1", "-c:v", "libwebp",
                "-quality", "85", "-compression_level", "6",
            ])

        audio = store_asset(track, f"{prefix}/audio", "listening", content_type, args.output)
        manifest = {
            "version": 1,
            "audio": {**audio, "durationMs": length},
            "images": {
                label: store_asset(stage / f"{label}.webp", f"{prefix}/images",
                                   label, "image/webp", args.output)
                for label, _ in images
            },
        }
        index = stage / "manifest.json"
        index.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
        index.replace(args.output / prefix / "manifest.json")


if __name__ == "__main__":
    main()
