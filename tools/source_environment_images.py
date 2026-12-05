import json
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "images" / "experiments"
manifest_path = ROOT / "data" / "image-manifest.json"
manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

subjects = [
    ("env-rainforest", "tropical rainforest canopy"),
    ("env-grassland", "savanna grassland"),
    ("env-island", "tropical island beach"),
]

allowed = ("public domain", "cc0", "cc by")

for item_id, term in subjects:
    params = {
        "action": "query",
        "generator": "search",
        "gsrsearch": term,
        "gsrnamespace": 6,
        "gsrlimit": 12,
        "prop": "imageinfo",
        "iiprop": "url|extmetadata",
        "iiurlwidth": 1600,
        "format": "json",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    request = urllib.request.Request(url, headers={"User-Agent": "piyush-earth-image-curator/1.0"})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            data = json.load(response)
    except Exception as exc:
        print(json.dumps({"id": item_id, "error": str(exc)}))
        continue

    found = None
    for page in data.get("query", {}).get("pages", {}).values():
        for info in page.get("imageinfo", []):
            metadata = info.get("extmetadata", {})
            licence = (metadata.get("LicenseShortName", {}).get("value") or "").lower()
            restrictions = (metadata.get("Restrictions", {}).get("value") or "").lower()
            if not restrictions and any(x in licence for x in allowed):
                found = (page, info)
                break
        if found:
            break
    if not found:
        print(json.dumps({"id": item_id, "error": "No reusable Commons image"}))
        continue

    page, info = found
    metadata = info.get("extmetadata", {})
    thumb = info.get("thumburl") or info.get("url")
    destination = OUT / (item_id + ".jpg")
    try:
        request = urllib.request.Request(thumb, headers={"User-Agent": "piyush-earth-image-curator/1.0"})
        with urllib.request.urlopen(request, timeout=45) as response:
            destination.write_bytes(response.read())
    except Exception as exc:
        print(json.dumps({"id": item_id, "error": str(exc)}))
        continue

    title = metadata.get("ObjectName", {}).get("value") or page["title"].replace("File:", "")
    creator = metadata.get("Artist", {}).get("value") or "Wikimedia Commons contributor"
    licence = metadata.get("LicenseShortName", {}).get("value") or "Reuse licence"
    licence_url = metadata.get("LicenseUrl", {}).get("value") or "https://commons.wikimedia.org/wiki/Commons:Licensing"
    source_url = "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(page["title"].replace(" ", "_"))
    manifest["images"][item_id] = {
        "id": item_id,
        "title": title,
        "path": "assets/images/experiments/" + destination.name,
        "alt": term,
        "creator": creator,
        "source": "Wikimedia Commons",
        "sourceUrl": source_url,
        "directUrl": thumb,
        "licence": licence,
        "licenceUrl": licence_url,
        "attribution": f"{creator} — {title}",
        "category": "environment",
        "focalPoint": "50% 50%",
        "usage": "Could You Survive environment",
        "width": 1600,
        "height": 900,
        "validationStatus": "Downloaded; metadata recorded; visual subject review needed"
    }

manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
(ROOT / "assets" / "js" / "image-manifest.js").write_text(
    "export const imageManifest = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8"
)
print(json.dumps({"downloaded": [x for x in subjects if (OUT / (x[0] + ".jpg")).exists()]}, indent=2))
