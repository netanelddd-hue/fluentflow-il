#!/usr/bin/env python3
from PIL import Image, ImageDraw, ImageFont

def make_icon(size: int, path: str) -> None:
    img = Image.new("RGBA", (size, size), (11, 13, 16, 255))
    draw = ImageDraw.Draw(img)
    margin = int(size * 0.08)
    radius = int(size * 0.22)
    draw.rounded_rectangle(
        [margin, margin, size - margin, size - margin],
        radius=radius,
        fill=(21, 24, 30, 255),
        outline=(42, 49, 64, 255),
        width=max(2, size // 64),
    )
    # Accent bars
    bar_w = int(size * 0.08)
    draw.rounded_rectangle(
        [int(size * 0.22), int(size * 0.28), int(size * 0.22) + bar_w, int(size * 0.72)],
        radius=bar_w // 2,
        fill=(129, 140, 248, 255),
    )
    draw.rounded_rectangle(
        [int(size * 0.36), int(size * 0.38), int(size * 0.36) + bar_w, int(size * 0.72)],
        radius=bar_w // 2,
        fill=(45, 212, 191, 255),
    )
    draw.rounded_rectangle(
        [int(size * 0.50), int(size * 0.32), int(size * 0.50) + bar_w, int(size * 0.72)],
        radius=bar_w // 2,
        fill=(245, 158, 11, 255),
    )
    # Flow arc
    draw.arc(
        [int(size * 0.58), int(size * 0.30), int(size * 0.82), int(size * 0.70)],
        start=300,
        end=80,
        fill=(244, 246, 248, 255),
        width=max(3, size // 28),
    )
    img.save(path, "PNG")

make_icon(192, "/agent/public/icon-192.png")
make_icon(512, "/agent/public/icon-512.png")
make_icon(180, "/agent/public/apple-touch-icon.png")
print("icons written")
