#!/usr/bin/env python3
"""Convert a flat chroma-key GPT Image output to a transparent game WebP."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from PIL import Image


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument('--input', required=True)
    parser.add_argument('--out', required=True)
    parser.add_argument('--size', type=int, choices=(256, 512), required=True)
    parser.add_argument('--key', choices=('green', 'magenta'), default='green')
    return parser.parse_args()


def is_key_pixel(red: int, green: int, blue: int, key: str) -> bool:
    if key == 'magenta':
        return red > 170 and blue > 170 and red - green > 70 and blue - green > 70
    # GPT's flat key is near RGB(0, 255, 0). A tight threshold preserves
    # legitimate sage, grass and teal subjects that happen to be green.
    return green > 180 and green - red > 70 and green - blue > 70 and red < 105 and blue < 105


def process(source_path: Path, output_path: Path, size: int, key: str) -> dict:
    source = Image.open(source_path).convert('RGB')
    mask = Image.new('L', source.size, 255)
    mask_pixels = mask.load()
    source_pixels = source.load()

    for y in range(source.height):
        for x in range(source.width):
            if is_key_pixel(*source_pixels[x, y], key):
                mask_pixels[x, y] = 0

    bounds = mask.getbbox()
    if bounds is None:
        raise ValueError('No foreground subject remained after chroma removal')

    rgba = source.convert('RGBA')
    rgba.putalpha(mask)
    pixels = rgba.load()
    alpha = rgba.getchannel('A')
    alpha_pixels = alpha.load()

    # Remove a few connected chroma-reflection pixels at the silhouette edge.
    # Limiting this cleanup to pixels beside transparency preserves intentional
    # green subjects such as grass, trees and sage operation arrows.
    for _ in range(10):
        to_clear = []
        for y in range(1, rgba.height - 1):
            for x in range(1, rgba.width - 1):
                if alpha_pixels[x, y] == 0:
                    continue
                if not any(alpha_pixels[x + dx, y + dy] == 0
                           for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1))):
                    continue
                red, green, blue, _ = pixels[x, y]
                if green > 105 and green > red * 1.14 and green > blue * 1.14:
                    to_clear.append((x, y))
        if not to_clear:
            break
        for x, y in to_clear:
            alpha_pixels[x, y] = 0
            pixels[x, y] = (0, 0, 0, 0)
    rgba.putalpha(alpha)

    for y in range(rgba.height):
        for x in range(rgba.width):
            opacity = alpha_pixels[x, y]
            if opacity == 0:
                pixels[x, y] = (0, 0, 0, 0)
                continue
            red, green, blue, _ = pixels[x, y]
            pixels[x, y] = (red, green, blue, opacity)

    padding = max(8, round(max(bounds[2] - bounds[0], bounds[3] - bounds[1]) * 0.035))
    crop = rgba.crop((
        max(0, bounds[0] - padding),
        max(0, bounds[1] - padding),
        min(rgba.width, bounds[2] + padding),
        min(rgba.height, bounds[3] + padding),
    ))
    target_extent = round(size * 0.90)
    crop.thumbnail((target_extent, target_extent), Image.Resampling.LANCZOS)
    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    canvas.alpha_composite(crop, ((size - crop.width) // 2, (size - crop.height) // 2))

    canvas_pixels = canvas.load()
    for y in range(size):
        for x in range(size):
            red, green, blue, opacity = canvas_pixels[x, y]
            if opacity == 0:
                canvas_pixels[x, y] = (0, 0, 0, 0)
            elif opacity < 255 and key == 'green':
                canvas_pixels[x, y] = (red, min(green, max(red, blue)), blue, opacity)
            elif opacity < 255 and key == 'magenta':
                ceiling = green
                canvas_pixels[x, y] = (min(red, ceiling), green, min(blue, ceiling), opacity)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(output_path, 'WEBP', lossless=True, method=6)

    final_alpha = canvas.getchannel('A')
    final_pixels = canvas.load()
    fringe_pixels = 0
    for y in range(size):
        for x in range(size):
            opacity = final_alpha.getpixel((x, y))
            if not 0 < opacity < 255:
                continue
            red, green, blue, _ = final_pixels[x, y]
            if is_key_pixel(red, green, blue, key):
                fringe_pixels += 1

    return {
        'width': size,
        'height': size,
        'alphaMin': final_alpha.getextrema()[0],
        'alphaMax': final_alpha.getextrema()[1],
        'transparentCorners': [
            final_alpha.getpixel((0, 0)),
            final_alpha.getpixel((size - 1, 0)),
            final_alpha.getpixel((0, size - 1)),
            final_alpha.getpixel((size - 1, size - 1)),
        ],
        'coverage': round(sum(value > 0 for value in final_alpha.get_flattened_data()) / (size * size), 6),
        'keyFringePixels': fringe_pixels,
    }


def main() -> None:
    args = parse_args()
    metrics = process(Path(args.input), Path(args.out), args.size, args.key)
    print(json.dumps(metrics, ensure_ascii=False, sort_keys=True))


if __name__ == '__main__':
    main()
