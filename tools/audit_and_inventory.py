import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
manifest_path = ROOT / "data" / "image-manifest.json"
manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

missing = []
bad = []
lines = ["# Image inventory", "", f"Acquired: {manifest.get('acquiredAt', 'unknown')}", "", "Every item below is stored locally and linked to source and licence metadata.", ""]

for image_id, photo in manifest["images"].items():
    path = ROOT / photo["path"]
    if not path.exists():
        missing.append(image_id)
        continue
    try:
        with Image.open(path) as image:
            photo["width"], photo["height"] = image.size
            if image.format not in ("JPEG", "PNG", "WEBP"):
                bad.append(image_id)
    except Exception as exc:
        bad.append(image_id)
        continue
    lines.append(
        f"- `{image_id}` — {photo['title']} — "
        f"[{photo['creator']}]({photo['sourceUrl']}) — "
        f"[{photo['licence']}]({photo['licenceUrl']}) — "
        f"`{photo['path']}` — validated locally"
    )

manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
(ROOT / "assets" / "js" / "image-manifest.js").write_text(
    "export const imageManifest = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8"
)
if missing:
    lines.extend(["", "## Missing local files", "", *[f"- `{item}`" for item in missing]])
if bad:
    lines.extend(["", "## Format review needed", "", *[f"- `{item}`" for item in bad]])

(ROOT / "IMAGE_INVENTORY.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
print(json.dumps({
    "entries": len(manifest["images"]),
    "missing": missing,
    "formatReview": bad,
}, indent=2))
