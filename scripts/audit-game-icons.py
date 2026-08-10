#!/usr/bin/env python3
"""Write reproducible image QA evidence for the committed game icon manifest."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
MANIFEST_PATH = ROOT / 'assets' / 'game-icons' / 'manifest.json'
QA_PATH = ROOT / 'assets' / 'game-icons' / 'qa.json'


def is_key_fringe(red: int, green: int, blue: int, alpha: int, chroma_key: str) -> bool:
    if not 0 < alpha < 255:
        return False
    if chroma_key.lower() == '#ff00ff':
        return red > 80 and blue > 80 and red > green * 1.08 and blue > green * 1.08
    return green > 80 and green > red * 1.08 and green > blue * 1.08


def audit_icon(game_id: str, icon: dict, default_chroma_key: str) -> dict:
    icon_path = ROOT / icon['path']
    raw = icon_path.read_bytes()
    image = Image.open(icon_path).convert('RGBA')
    alpha = image.getchannel('A')
    pixels = image.load()
    key_fringe_pixels = sum(
        is_key_fringe(*pixels[x, y], icon.get('chromaKey', default_chroma_key))
        for y in range(image.height)
        for x in range(image.width)
    )
    return {
        'gameId': game_id,
        'iconId': icon['id'],
        'sha256': hashlib.sha256(raw).hexdigest(),
        'width': image.width,
        'height': image.height,
        'alphaMin': alpha.getextrema()[0],
        'alphaMax': alpha.getextrema()[1],
        'transparentCorners': [
            alpha.getpixel((0, 0)),
            alpha.getpixel((image.width - 1, 0)),
            alpha.getpixel((0, image.height - 1)),
            alpha.getpixel((image.width - 1, image.height - 1)),
        ],
        'coverage': round(
            sum(value > 0 for value in alpha.get_flattened_data())
            / (image.width * image.height),
            6,
        ),
        'keyFringePixels': key_fringe_pixels,
    }


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding='utf-8'))
    records = [
        audit_icon(game['id'], icon, manifest['style']['chromaKey'])
        for game in manifest['games']
        for icon in game['icons']
    ]
    payload = {
        'version': 1,
        'generatedBy': 'scripts/audit-game-icons.py',
        'records': records,
    }
    QA_PATH.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + '\n',
        encoding='utf-8',
    )
    print(f'Wrote {QA_PATH.relative_to(ROOT)} with {len(records)} records')


if __name__ == '__main__':
    main()
