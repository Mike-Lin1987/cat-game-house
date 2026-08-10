"""Import built-in Image Gen mascot PNG outputs as local WebP assets."""

from __future__ import annotations

import argparse
import base64
import json
from pathlib import Path

from PIL import Image


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument('--mapping-base64', required=True)
    parser.add_argument('--overwrite', action='store_true')
    args = parser.parse_args()

    mappings = json.loads(base64.b64decode(args.mapping_base64).decode('utf-8'))
    mascot_root = Path(__file__).resolve().parents[1] / 'assets' / 'mascot'
    for mapping in mappings:
        source = Path(mapping['source'])
        target = mascot_root / mapping['file']
        if not source.is_file():
            raise FileNotFoundError(source)
        if target.exists() and not args.overwrite:
            raise FileExistsError(target)
        with Image.open(source) as image:
            image = image.convert('RGB')
            image.thumbnail((640, 640), Image.Resampling.LANCZOS)
            canvas = Image.new('RGB', (640, 640), '#fff8ec')
            canvas.paste(image, ((640 - image.width) // 2, (640 - image.height) // 2))
            canvas.save(target, 'WEBP', quality=84, method=6)

    manifest_path = mascot_root / 'generation-manifest.json'
    previous = json.loads(manifest_path.read_text(encoding='utf-8')) if manifest_path.exists() else []
    entries_by_file = {entry['file']: entry for entry in previous}
    for mapping in mappings:
        entries_by_file[mapping['file']] = {
                'file': mapping['file'],
                'status': 'generated',
                'source': 'ChatGPT/Codex built-in Image Gen',
                'generatedSource': Path(mapping['source']).name,
                'promptPattern': (
                    '世界冒險隊貓咪完整角色，指定 idle／happy／encourage 狀態；'
                    '暖奶油背景、兒童繪本扁平風、頭部右上保留裝飾錨點；無文字、標誌或浮水印。'
                ),
            }
    manifest_path.write_text(
        json.dumps(list(entries_by_file.values()), ensure_ascii=False, indent=2) + '\n',
        encoding='utf-8',
    )
    print(f'imported {len(mappings)} mascot images')


if __name__ == '__main__':
    main()
