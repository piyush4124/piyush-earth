import { experiments, categories } from "./experiment-registry.js";
import { loadProgress, saveProgress } from "./storage.js";
import { getDailyGame, countdownToNextUtc } from "./daily-game.js";
import { levelForXp, markPlayed } from "./gamification.js";
import { initTheme } from "./theme.js";
import { photoMarkup } from "./photo-library.js";

const progress = loadProgress();
const daily = getDailyGame();
window.PiyushEarthDailyId = daily.id;

function countDiscoveries(prog) {
  return Object.values(prog.discoveries || {}).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
}

function card(experiment) {
  const completed = progress.completed[experiment.id];
  return `<a class="experiment-card" href="./experiments/${experiment.slug}/" data-category="${experiment.category}">
    ${completed ? '<span class="completion-badge">Completed</span>' : ""}
    <div class="card-art" style="--card:${experiment.color}">${photoMarkup(experiment.id, { base: "./", className: "card-photo", loading: "lazy" })}</div>
    <div class="card-body">
      <span class="card-category">${experiment.category}</span>
      <h3>${experiment.title}</h3>
      <p>${experiment.description}</p>
      <div class="card-meta"><span>${experiment.time}</span><span>${experiment.difficulty}</span></div>
    </div>
  </a>`;
}

function render() {
  initTheme();
  const level = levelForXp(progress.xp);
  const insightsCount = countDiscoveries(progress);
  document.querySelector("#hero-stats").innerHTML =
    `<div><strong>${level.level}</strong>Level · ${level.name}</div>
     <div><strong>${progress.xp} XP</strong>Progress points</div>
     <div><strong>${Object.keys(progress.completed).length}/30</strong>Completed</div>
     <div><strong>${insightsCount}</strong>Insights discovered</div>
     <div class="level-progress">
       <div><strong>Next level</strong><span>${Math.max(0, level.next - progress.xp)} XP to go</span></div>
       <progress max="${Math.max(1, level.next - level.current)}" value="${Math.max(0, progress.xp - level.current)}" aria-label="Progress to level ${level.level + 1}"></progress>
       <a href="./profile/">View achievements and progress →</a>
     </div>`;

  document.querySelector("#daily-card").innerHTML =
    `<div>
      <span class="eyebrow">Game of the Day · UTC</span>
      <div class="daily-art">${photoMarkup(daily.id, { base: "./", className: "daily-photo", loading: "eager" })}</div>
      <h2>${daily.title}</h2>
      <p>${daily.description}</p>
    </div>
    <div>
      <p>${daily.time} · ${daily.difficulty} · ${progress.completed[daily.id] ? "Completed today" : "Ready to explore"}</p>
      <p class="reward-hint">Earn 100 XP for each new completion, plus 50 XP for the daily challenge.</p>
      <p id="daily-countdown">Next game in ${countdownToNextUtc()} UTC</p>
      <a class="button" href="./experiments/${daily.slug}/">Play Now</a>
    </div>`;

  document.querySelector("#category-filters").innerHTML = categories.map((category, i) =>
    `<button type="button" class="filter-chip ${i === 0 ? "active" : ""}" data-category="${category}">${category}</button>`).join("");
  renderGrid();
}

let activeCategory = "All";
let activeStatus = "all";

function filteredExperiments() {
  let list = [...experiments];
  if (activeCategory !== "All") list = list.filter(item => item.category === activeCategory);
  if (activeStatus === "completed") list = list.filter(item => progress.completed[item.id]);
  if (activeStatus === "uncompleted") list = list.filter(item => !progress.completed[item.id]);
  const sort = document.querySelector("#experiment-sort")?.value || "registry";
  if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "completion") list.sort((a, b) => Number(Boolean(progress.completed[b.id])) - Number(Boolean(progress.completed[a.id])));
  return list;
}

function renderGrid() {
  const list = filteredExperiments();
  document.querySelector("#experiments").innerHTML = list.length
    ? list.map(card).join("")
    : `<div class="choice" style="grid-column:1/-1"><strong>No experiments match this filter</strong>Try switching category or progress status.</div>`;
}

document.addEventListener("click", event => {
  const clickedCard = event.target.closest(".experiment-card");
  if (clickedCard) {
    const parts = clickedCard.getAttribute("href").split("/").filter(Boolean);
    const slug = parts.at(-1);
    const item = experiments.find(experiment => experiment.slug === slug);
    if (item) markPlayed(item.id);
  }
  const category = event.target.closest("[data-category]");
  if (category && category.classList.contains("filter-chip")) {
    activeCategory = category.dataset.category;
    document.querySelectorAll("#category-filters .filter-chip").forEach(button => button.classList.toggle("active", button === category));
    renderGrid();
  }
  const status = event.target.closest("[data-status]");
  if (status) {
    activeStatus = status.dataset.status;
    document.querySelectorAll("#status-filters .filter-chip").forEach(button => button.classList.toggle("active", button === status));
    renderGrid();
  }
});

document.querySelector("#experiment-sort").addEventListener("change", renderGrid);
document.querySelector("#surprise-me").addEventListener("click", () => {
  const uncompleted = experiments.filter(item => !progress.completed[item.id] && item.id !== daily.id);
  const choices = uncompleted.length ? uncompleted : experiments.filter(item => item.id !== daily.id);
  const item = choices[Math.floor(Math.random() * choices.length)];
  location.href = `./experiments/${item.slug}/`;
});

const searchDialog = document.querySelector("#search-dialog");
const searchResults = document.querySelector("#search-results");
document.querySelector("#search-open").addEventListener("click", () => {
  searchDialog.showModal();
  const input = document.querySelector("#global-search");
  if (!input.value.trim()) {
    searchResults.innerHTML = `<p style="color:var(--muted)">Try searching by topic: <em>whale</em>, <em>Mandelbrot</em>, <em>carbon</em>, <em>tides</em>, or <em>Monty Hall</em>.</p>`;
  }
  input.focus();
});
searchDialog.addEventListener("click", event => {
  if (event.target === searchDialog) searchDialog.close();
});
document.querySelector("#global-search").addEventListener("input", event => {
  const term = event.target.value.trim().toLowerCase();
  const matches = term ? experiments.filter(item => `${item.title} ${item.category} ${item.description}`.toLowerCase().includes(term)) : [];
  searchResults.innerHTML = matches.map(item =>
    `<a class="search-result" href="./experiments/${item.slug}/">${item.title}<span>${item.category} · ${item.description}</span></a>`).join("") ||
    (term ? `<p>No experiments found.</p>` : `<p style="color:var(--muted)">Try searching by topic: <em>whale</em>, <em>Mandelbrot</em>, <em>carbon</em>, <em>tides</em>, or <em>Monty Hall</em>.</p>`);
});

setInterval(() => {
  const node = document.querySelector("#daily-countdown");
  if (node) node.textContent = `Next game in ${countdownToNextUtc()} UTC`;
}, 1000);

render();

const hour = new Date().getHours();
if (hour >= 0 && hour < 5) {
  const latest = loadProgress();
  latest.nightOwl = true;
  saveProgress(latest);
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
