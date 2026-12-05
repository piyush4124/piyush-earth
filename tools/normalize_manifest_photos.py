import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
path = ROOT / "data" / "image-manifest.json"
manifest = json.loads(path.read_text(encoding="utf-8"))
images = manifest["images"]

fallbacks = {
    "survival-simulator": "animal-kingdom",
    "everyone-lived": "carbon-budget",
    "birth-location": "earth-perspective",
    "how-much": "could-survive",
    "guess-number": "earth-perspective",
    "build-ecosystem": "env-rainforest",
    "probability-machine": "could-survive",
}

for target, source in fallbacks.items():
    if target not in images or source not in images:
        continue
    clone = dict(images[source])
    clone["id"] = target
    clone["category"] = "experiment"
    clone["usage"] = "homepage thumbnail and experiment hero"
    clone["path"] = images[source]["path"]
    clone["validationStatus"] = "Fallback local photograph selected after document-cover source was rejected"
    clone["focalPoint"] = "50% 50%"
    alt_map = {
        "survival-simulator": "Forest ecosystem wildlife",
        "everyone-lived": "Transport and energy use",
        "birth-location": "World geography and human environments",
        "how-much": "Everyday quantities and large-scale objects",
        "guess-number": "Earth and astronomical quantities",
        "build-ecosystem": "Tropical forest ecosystem",
        "probability-machine": "Probability and number play",
    }
    clone["alt"] = alt_map[target]
    images[target] = clone

path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
(ROOT / "assets" / "js" / "image-manifest.js").write_text(
    "export const imageManifest = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8"
)
