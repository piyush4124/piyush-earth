import { imageManifest } from "./image-manifest.js";

function stripHtml(value) {
  return String(value || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function escapeAttr(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function photoForExperiment(id) {
  return imageManifest.images[id] || imageManifest.images["earth-mysteries"];
}

export function photoMarkup(id, options = {}) {
  const photo = photoForExperiment(id);
  const loading = options.loading || "lazy";
  const className = options.className || "experiment-photo";
  const focal = photo.focalPoint || "50% 50%";
  const fit = photo.fitMode || "cover";
  const base = options.base || "";
  const cleanCredit = stripHtml(photo.attribution);
  return `<img class="${className}" src="${base}${photo.path}" alt="${escapeAttr(photo.alt)}" width="${photo.width || 1600}" height="${photo.height || 900}" loading="${loading}" decoding="async" style="object-position:${focal};object-fit:${fit}" data-photo-credit="${escapeAttr(cleanCredit)}">`;
}

export function environmentPhotoMarkup(environment, options = {}) {
  const id = `env-${environment.toLowerCase()}`;
  return photoMarkup(id, options);
}
