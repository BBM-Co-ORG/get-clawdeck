"""Build both public catalogs from the individual workspace templates."""
import json
from pathlib import Path

folder = Path(__file__).resolve().parent
examples = []
for path in sorted(folder.glob("*/template.json")):
    example = json.loads(path.read_text())
    example.update(file=str(path.relative_to(folder)), readme=str(path.parent.relative_to(folder) / "README.md"))
    examples.append(example)
ids = [example["id"] for example in examples]
if not examples or len(ids) != len(set(ids)):
    raise ValueError("Templates must have unique IDs")
content = json.dumps({"version": 1, "examples": examples}, ensure_ascii=False, indent=2) + "\n"
(folder / "index.json").write_text(content)
(folder.parent.parent / "workspace-catalog.json").write_text(content)
