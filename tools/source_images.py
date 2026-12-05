import json
import os
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "images" / "experiments"
OUT.mkdir(parents=True, exist_ok=True)

subjects = json.loads((ROOT / "data" / "image-sourcing-plan.json").read_text(encoding="utf-8"))

allowed = ("public domain", "cc0", "creative commons attribution", "cc by", "cc-by")

def api_search(term):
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
        "origin": "*"
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    request = urllib.request.Request(url, headers={"User-Agent": "piyush-earth-image-curator/1.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)

def licence_ok(info):
    metadata = info.get("extmetadata", {})
    licence = (metadata.get("LicenseShortName", {}).get("value") or "").lower()
    restrictions = (metadata.get("Restrictions", {}).get("value") or "").lower()
    return not restrictions and any(text in licence for text in allowed)

existing_manifest = {}
manifest_path = ROOT / "data" / "image-manifest.json"
if manifest_path.exists():
    try:
        existing_manifest = json.loads(manifest_path.read_text(encoding="utf-8")).get("images", {})
    except Exception:
        existing_manifest = {}

manifest = {
    "acquiredAt": subjects["acquiredAt"],
    "images": existing_manifest
}
inventory = list(existing_manifest.values())
missing = []

for item in subjects["subjects"]:
    if item["id"] in existing_manifest:
        continue
    found = None
    try:
        data = api_search(item["search"])
        pages = data.get("query", {}).get("pages", {})
        for page in pages.values():
            for info in page.get("imageinfo", []):
                if not licence_ok(info):
                    continue
                thumb = info.get("thumburl") or info.get("url")
                if thumb:
                    found = (page, info, thumb)
                    break
            if found:
                break
    except Exception as exc:
        missing.append({"id": item["id"], "subject": item["subject"], "search": item["search"], "reason": str(exc)})
        continue

    if not found:
        missing.append({"id": item["id"], "subject": item["subject"], "search": item["search"], "reason": "No reuse-compatible Commons result"})
        continue

    page, info, thumb = found
    metadata = info.get("extmetadata", {})
    filename = item["id"] + ".jpg"
    destination = OUT / filename
    try:
        request = urllib.request.Request(thumb, headers={"User-Agent": "piyush-earth-image-curator/1.0"})
        with urllib.request.urlopen(request, timeout=45) as response:
            content = response.read()
        destination.write_bytes(content)
    except Exception as exc:
        missing.append({"id": item["id"], "subject": item["subject"], "search": item["search"], "reason": str(exc)})
        continue

    title = metadata.get("ObjectName", {}).get("value") or page.get("title", "").replace("File:", "")
    creator = metadata.get("Artist", {}).get("value") or metadata.get("Credit", {}).get("value") or "Wikimedia Commons contributor"
    licence = metadata.get("LicenseShortName", {}).get("value") or "Licence not identified"
    licence_url = metadata.get("LicenseUrl", {}).get("value") or "https://commons.wikimedia.org/wiki/Commons:Licensing"
    source_url = "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(page["title"].replace(" ", "_"))
    attribution = f"{creator} — {title}"

    entry = {
        "id": item["id"],
        "title": title,
        "path": "assets/images/experiments/" + filename,
        "alt": item["subject"],
        "creator": creator,
        "source": "Wikimedia Commons",
        "sourceUrl": source_url,
        "directUrl": thumb,
        "licence": licence,
        "licenceUrl": licence_url,
        "attribution": attribution,
        "category": "experiment",
        "focalPoint": "50% 50%",
        "usage": "homepage thumbnail and experiment hero",
        "width": 1600,
        "height": 900,
        "validationStatus": "Downloaded; metadata recorded; visual subject review needed"
    }
    manifest["images"][item["id"]] = entry
    inventory.append(entry)
    time.sleep(.15)

(ROOT / "data" / "image-manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
js = "export const imageManifest = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n"
(ROOT / "assets" / "js" / "image-manifest.js").write_text(js, encoding="utf-8")
(ROOT / "IMAGE_INVENTORY.md").write_text(
    "# Image inventory\n\n" +
    "\n".join([
        f"- `{x['id']}` — {x['title']} — [{x['creator']}]({x['sourceUrl']}) — {x['licence']} — `{x['path']}` — {x['validationStatus']}"
        for x in inventory
    ]) +
    ("\n\n## Outstanding\n\n" + "\n".join([
        f"- `{x['id']}` — {x['subject']} — search: `{x['search']}` — reason: {x['reason']}"
        for x in missing
    ]) if missing else "\n\n## Outstanding\n\nNone."),
    encoding="utf-8"
)
print(json.dumps({"downloaded": len(inventory), "missing": len(missing), "missingIds": [x["id"] for x in missing]}, indent=2))
