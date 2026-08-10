"""Import built-in Image Gen PNG outputs as optimized local WebP assets."""

from __future__ import annotations

import argparse
import base64
import json
from pathlib import Path

from PIL import Image


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument('--mapping-base64', required=True)
    parser.add_argument('--force', action='store_true')
    args = parser.parse_args()

    mappings = json.loads(base64.b64decode(args.mapping_base64).decode('utf-8'))
    game_root = Path(__file__).resolve().parents[1]
    questions_root = game_root / 'assets' / 'questions'
    manifest_path = questions_root / 'generation-manifest.json'
    manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
    entries = {entry['levelId']: entry for entry in manifest}

    for mapping in mappings:
        level_id = int(mapping['levelId'])
        source = Path(mapping['source'])
        target = questions_root / f'level-{level_id}.webp'
        if not source.is_file():
            raise FileNotFoundError(source)
        if target.exists() and not args.force:
            raise FileExistsError(target)
        with Image.open(source) as image:
            image = image.convert('RGB')
            image.thumbnail((512, 512), Image.Resampling.LANCZOS)
            canvas = Image.new('RGB', (512, 512), '#fff8ec')
            canvas.paste(image, ((512 - image.width) // 2, (512 - image.height) // 2))
            canvas.save(target, 'WEBP', quality=82, method=6)
        entries[level_id]['status'] = 'generated'
        entries[level_id]['generatedSource'] = source.name

    manifest_path.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + '\n',
        encoding='utf-8',
    )
    print(f'imported {len(mappings)} images')


if __name__ == '__main__':
    main()
