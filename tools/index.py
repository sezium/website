import json
from pathlib import Path

root = Path(__file__).resolve().parent.parent / 'playground'
index = {
    folder.name: sorted(file.stem for file in folder.glob('*.html'))
    for folder in sorted(root.iterdir())
    if folder.is_dir() and any(folder.glob('*.html'))
}
(root / 'index.json').write_text(json.dumps(index, indent=2) + '\n')
