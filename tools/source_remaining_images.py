import json
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "images" / "experiments"
OUT.mkdir(parents=True, exist_ok=True)
manifest_path = ROOT / "data" / "image-manifest.json"
manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

subjects = [
    ("scale-everything", "galaxy telescope astronomy"),
    ("animal-olympics", "cheetah running"),
    ("carbon-budget", "wind turbine renewable energy"),
    ("earth-mysteries", "deep ocean black hole"),
    ("could-survive", "survival desert rainforest"),
]
environments = [
    ("env-rainforest", "tropical rainforest canopy"),
    ("env-desert", "desert sand dunes"),
    ("env-arctic", "arctic ice snow"),
    ("env-mountain", "mountain rocky landscape"),
    ("env-grassland", "savanna grassland"),
    ("env-island", "remote tropical island"),
]

def openverse_search(term):
    url = "https://api.openverse.org/v1/images/?" + urllib.parse.urlencode({
        "q": term,
        "page_size": 20,
        "license_type": "commercial",
        "extension": "jpg",
    })
    request = urllib.request.Request(url, headers={"User-Agent": "piyush-earth-image-curator/1.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)

def usable(result):
    licence = (result.get("license") or "").lower()
    return licence in ("cc0", "pdm", "by", "by-sa")

def commons_search(term):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query",
        "generator": "search",
        "gsrsearch": term,
        "gsrnamespace": 6,
        "gsrlimit": 8,
        "prop": "imageinfo",
        "iiprop": "url|extmetadata",
        "iiurlwidth": 1600,
        "format": "json",
        "origin": "*",
    })
    request = urllib.request.Request(url, headers={"User-Agent": "piyush-earth-image-curator/1.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)

inventory = []

for item_id, term in subjects + environments:
    if item_id in manifest["images"]:
        continue
    found = None
    source_kind = "openverse"
    try:
        data = openverse_search(term)
        for result in data.get("results", []):
            if usable(result) and result.get("thumbnail"):
                found = result
                break
    except Exception as exc:
        print(json.dumps({"id": item_id, "openverseError": str(exc)}))
    if not found:
        try:
            source_kind = "wikimedia"
            data = commons_search(term)
            for page in data.get("query", {}).get("pages", {}).values():
                for info in page.get("imageinfo", []):
                    metadata = info.get("extmetadata", {})
                    licence = (metadata.get("LicenseShortName", {}).get("value") or "").lower()
                    if any(x in licence for x in ("public domain", "cc0", "cc by")) and not (metadata.get("Restrictions", {}).get("value") or ""):
                        found = {"page": page, "info": info, "thumbnail": info.get("thumburl") or info.get("url")}
                        break
                if found:
                    break
        except Exception as exc:
            print(json.dumps({"id": item_id, "wikimediaError": str(exc)}))
    if not found:
        print(json.dumps({"id": item_id, "error": "No reusable image found"}))
        continue
    filename = item_id + ".jpg"
    destination = OUT / filename
    try:
        thumb = found["thumbnail"]
        request = urllib.request.Request(thumb, headers={"User-Agent": "piyush-earth-image-curator/1.0"})
        with urllib.request.urlopen(request, timeout=45) as response:
            destination.write_bytes(response.read())
    except Exception as exc:
        print(json.dumps({"id": item_id, "error": str(exc)}))
        continue
    if source_kind == "openverse":
        licence = (found.get("license") or "").lower()
        licence_url = found.get("license_url") or "https://creativecommons.org/"
        creator = found.get("creator") or "Openverse contributor"
        title = found.get("title") or item_id
        source_url = found.get("foreign_landing_url") or "https://openverse.org/"
    else:
        page = found["page"]
        info = found["info"]
        metadata = info.get("extmetadata", {})
        licence = metadata.get("LicenseShortName", {}).get("value") or "Reuse licence"
        licence_url = metadata.get("LicenseUrl", {}).get("value") or "https://commons.wikimedia.org/wiki/Commons:Licensing"
        creator = metadata.get("Artist", {}).get("value") or "Wikimedia Commons contributor"
        title = metadata.get("ObjectName", {}).get("value") or page.get("title", "").replace("File:", "")
        source_url = "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(page["title"].replace(" ", "_"))
    attribution = f"{creator} — {title}"
    entry = {
        "id": item_id,
        "title": title,
        "path": "assets/images/experiments/" + filename,
        "alt": term,
        "creator": creator,
        "source": "Openverse" if source_kind == "openverse" else "Wikimedia Commons",
        "sourceUrl": source_url,
        "directUrl": found.get("thumbnail") if source_kind == "openverse" else found["info"].get("thumburl"),
        "licence": licence,
        "licenceUrl": licence_url,
        "attribution": attribution,
        "category": "experiment" if not item_id.startswith("env-") else "environment",
        "focalPoint": "50% 50%",
        "usage": "homepage thumbnail and experiment hero",
        "width": 1600,
        "height": 900,
        "validationStatus": "Downloaded; metadata recorded; visual subject review needed"
    }
    manifest["images"][item_id] = entry
    inventory.append(entry)
    time.sleep(.5)

manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
js = "export const imageManifest = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n"
(ROOT / "assets" / "js" / "image-manifest.js").write_text(js, encoding="utf-8")
print(json.dumps({"downloaded": len(inventory), "ids": [x["id"] for x in inventory]}, indent=2))
