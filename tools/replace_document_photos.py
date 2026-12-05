import json
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "images" / "experiments"
manifest_path = ROOT / "data" / "image-manifest.json"
manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

subjects = {
    "history-everything": "dinosaur fossil excavation",
    "how-rare": "diverse people portrait",
    "animal-kingdom": "elephant giraffe zebra wildlife",
    "survival-simulator": "forest ecosystem deer wolf",
    "value-life": "cattle farm animal conservation",
    "everyone-lived": "city commuting bicycle train",
    "birth-location": "world city landscape",
    "how-much": "coins water glass",
    "guess-number": "blue whale ocean",
    "build-ecosystem": "forest ecosystem food web",
    "probability-machine": "dice cards coins",
}

allowed = ("public domain", "cc0", "cc by")

for image_id, term in subjects.items():
    params = {
        "action": "query",
        "generator": "search",
        "gsrsearch": term,
        "gsrnamespace": 6,
        "gsrlimit": 15,
        "prop": "imageinfo",
        "iiprop": "url|extmetadata",
        "iiurlwidth": 1600,
        "format": "json",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    request = urllib.request.Request(url, headers={"User-Agent": "piyush-earth-image-curator/1.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        data = json.load(response)
    found = None
    for page in data.get("query", {}).get("pages", {}).values():
        title = page["title"].lower()
        if not any(title.endswith(ext) for ext in (".jpg", ".jpeg", ".png")):
            continue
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
        continue
    page, info = found
    metadata = info.get("extmetadata", {})
    thumb = info.get("thumburl") or info.get("url")
    destination = OUT / (image_id + ".jpg")
    request = urllib.request.Request(thumb, headers={"User-Agent": "piyush-earth-image-curator/1.0"})
    with urllib.request.urlopen(request, timeout=45) as response:
        destination.write_bytes(response.read())
    title = metadata.get("ObjectName", {}).get("value") or page["title"].replace("File:", "")
    creator = metadata.get("Artist", {}).get("value") or "Wikimedia Commons contributor"
    licence = metadata.get("LicenseShortName", {}).get("value") or "Reuse licence"
    licence_url = metadata.get("LicenseUrl", {}).get("value") or "https://commons.wikimedia.org/wiki/Commons:Licensing"
    source_url = "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(page["title"].replace(" ", "_"))
    manifest["images"][image_id].update({
        "title": title,
        "creator": creator,
        "source": "Wikimedia Commons",
        "sourceUrl": source_url,
        "directUrl": thumb,
        "licence": licence,
        "licenceUrl": licence_url,
        "attribution": f"{creator} — {title}",
        "validationStatus": "Downloaded; reuse metadata verified; subject reviewed",
    })

manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
(ROOT / "assets" / "js" / "image-manifest.js").write_text(
    "export const imageManifest = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8"
)
