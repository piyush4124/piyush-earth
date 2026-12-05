import { imageManifest } from "./image-manifest.js";
import { initTheme } from "./theme.js";

initTheme();

const list = document.querySelector("#credits-list");
list.className = "credit-grid";

const cleanText = value => {
  const node = document.createElement("div");
  node.innerHTML = String(value || "");
  return node.textContent.replace(/\s+/g, " ").trim();
};

const uniqueEntries = [];
const seen = new Set();
for (const photo of Object.values(imageManifest.images)) {
  const key = `${photo.path}::${photo.sourceUrl}`;
  if (!seen.has(key)) {
    seen.add(key);
    uniqueEntries.push(photo);
  }
}

list.innerHTML = uniqueEntries.map(photo => `
  <article class="credit-item">
    <strong>${cleanText(photo.title)}</strong>
    <p>${cleanText(photo.attribution)}</p>
    <p><a href="${photo.sourceUrl}" target="_blank" rel="noreferrer">${cleanText(photo.source)}</a> · <a href="${photo.licenceUrl}" target="_blank" rel="noreferrer">${cleanText(photo.licence)}</a></p>
    <small>${photo.path}</small>
  </article>
`).join("");
