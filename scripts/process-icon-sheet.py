#!/usr/bin/env python3
"""Split an equally spaced GPT Image contact sheet into transparent WebP icons."""

from __future__ import annotations

import argparse
import importlib.util
import json
from pathlib import Path

from PIL import Image

_processor_path = Path(__file__).with_name('process-game-icon.py')
_processor_spec = importlib.util.spec_from_file_location('game_icon_processor', _processor_path)
if _processor_spec is None or _processor_spec.loader is None:
    raise ImportError(f'Cannot load {_processor_path}')
_processor = importlib.util.module_from_spec(_processor_spec)
_processor_spec.loader.exec_module(_processor)
process = _processor.process


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument('--input', required=True)
    parser.add_argument('--out-dir', required=True)
    parser.add_argument('--columns', type=int, required=True)
    parser.add_argument('--rows', type=int, required=True)
    parser.add_argument('--names', nargs='+', required=True)
    parser.add_argument('--size', type=int, choices=(256, 512), default=256)
    args = parser.parse_args()

    if len(args.names) != args.columns * args.rows:
        raise ValueError('names must match columns times rows')

    source = Image.open(args.input).convert('RGB')
    cell_width = source.width / args.columns
    cell_height = source.height / args.rows
    output_dir = Path(args.out_dir)
    output_dir.mkdir(parents=True, exist_ok=True)
    scratch_dir = output_dir / '.sheet-cells'
    scratch_dir.mkdir(parents=True, exist_ok=True)
    metrics = []
    for index, name in enumerate(args.names):
        row, column = divmod(index, args.columns)
        bounds = (
            round(column * cell_width), round(row * cell_height),
            round((column + 1) * cell_width), round((row + 1) * cell_height),
        )
        cell_path = scratch_dir / f'{name}.png'
        source.crop(bounds).save(cell_path)
        result = process(cell_path, output_dir / f'{name}.webp', args.size, 'green')
        metrics.append({'id': name, **result})

    print(json.dumps(metrics, ensure_ascii=False, sort_keys=True))


if __name__ == '__main__':
    main()
