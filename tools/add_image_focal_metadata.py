import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
path = ROOT / "data" / "image-manifest.json"
manifest = json.loads(path.read_text(encoding="utf-8"))

focal_points = {
    "earth-perspective": (50, 50),
    "history-everything": (50, 55),
    "one-second-earth": (50, 50),
    "earth-changed": (50, 55),
    "how-rare": (50, 40),
    "animal-kingdom": (50, 50),
    "human-sized": (50, 48),
    "survival-simulator": (50, 50),
    "endangered-species": (50, 42),
    "value-life": (50, 50),
    "life-weeks": (50, 45),
    "everyone-lived": (50, 50),
    "made-of": (50, 50),
    "where-time": (50, 50),
    "birth-location": (50, 45),
    "scale-everything": (50, 50),
    "how-much": (50, 50),
    "guess-number": (50, 50),
    "what-if": (50, 50),
    "infinite-playground": (50, 50),
    "last-human": (50, 58),
    "build-ecosystem": (50, 50),
    "animal-olympics": (50, 45),
    "day-without-humans": (50, 55),
    "counter-life": (50, 50),
    "carbon-budget": (50, 50),
    "probability-machine": (50, 50),
    "evolution-playground": (50, 50),
    "could-survive": (50, 55),
    "earth-mysteries": (50, 50),
}

for image_id, photo in manifest["images"].items():
    x, y = focal_points.get(image_id, (50, 50))
    photo["focalPointX"] = x
    photo["focalPointY"] = y
    photo["focalPoint"] = f"{x}% {y}%"
    photo["fitMode"] = "contain" if image_id in ("infinite-playground", "scale-everything", "probability-machine") else "cover"
    photo["aspectRatio"] = "16:9"
    photo["mobileFocalPoint"] = f"{x}% {y}%"

path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
(ROOT / "assets" / "js" / "image-manifest.js").write_text(
    "export const imageManifest = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8"
)
