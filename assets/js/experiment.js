import { experiments } from "./experiment-registry.js";
import { loadProgress, saveProgress } from "./storage.js";
import { awardXp, completeExperiment, markPlayed } from "./gamification.js";
import { initTheme } from "./theme.js";
import { photoForExperiment, photoMarkup, environmentPhotoMarkup } from "./photo-library.js";
import { getDailyGame } from "./daily-game.js";

const app = document.querySelector("#experiment-app");
const slug = app?.dataset?.slug;
const experiment = experiments.find(item => item.slug === slug);
const progress = loadProgress();
window.PiyushEarthDailyId = getDailyGame().id;

initTheme();

if (experiment) {
  markPlayed(experiment.id);
  document.title = `${experiment.title} — piyush.earth`;
}

const experimentNav = document.querySelector(".main-nav");
if (experimentNav) {
  const projectsLink = document.createElement("a");
  projectsLink.href = "../../projects/";
  projectsLink.textContent = "Projects";
  experimentNav.appendChild(projectsLink);
}

const SOURCES = {
  general: '<a href="https://science.nasa.gov/" target="_blank" rel="noreferrer">NASA Science</a>; <a href="https://ourworldindata.org/" target="_blank" rel="noreferrer">Our World in Data</a>',
  science: '<a href="https://science.nasa.gov/" target="_blank" rel="noreferrer">NASA Science</a>; <a href="https://www.usgs.gov/" target="_blank" rel="noreferrer">USGS</a>; <a href="https://www.nist.gov/" target="_blank" rel="noreferrer">NIST</a>',
  biology: '<a href="https://www.iucnredlist.org/" target="_blank" rel="noreferrer">IUCN Red List</a>; <a href="https://animaldiversity.org/" target="_blank" rel="noreferrer">Animal Diversity Web</a>; <a href="https://www.pnas.org/" target="_blank" rel="noreferrer">PNAS</a>',
  earth: '<a href="https://www.usgs.gov/" target="_blank" rel="noreferrer">USGS</a>; <a href="https://www.noaa.gov/" target="_blank" rel="noreferrer">NOAA</a>; <a href="https://www.ipcc.ch/" target="_blank" rel="noreferrer">IPCC</a>',
  human: '<a href="https://data.worldbank.org/" target="_blank" rel="noreferrer">World Bank Data</a>; <a href="https://population.un.org/wpp/" target="_blank" rel="noreferrer">UN World Population Prospects 2024</a>; <a href="https://hdr.undp.org/" target="_blank" rel="noreferrer">UNDP HDR</a>'
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function toast(message) {
  document.querySelectorAll(".reward-toast").forEach(n => n.remove());
  const node = document.createElement("div");
  node.className = "reward-toast";
  node.setAttribute("role", "status");
  node.textContent = message;
  document.body.appendChild(node);
  setTimeout(() => node.remove(), 2600);
}

function complete(button) {
  if (!experiment) return 0;
  if (button) button.disabled = true;
  const already = Boolean(loadProgress().completed[experiment.id]);
  const earned = completeExperiment(experiment.id);
  const pill = document.querySelector("#exp-status-pill");
  if (pill) {
    pill.textContent = "Completed";
    pill.classList.add("ready");
  }
  if (earned) toast(`Experience complete · +${earned} XP`);
  else if (!already) toast("Experience complete");
  else toast("Completed again · keep exploring");
  return earned;
}

function createTracker({ required = 1, label = "steps explored", buttonSelector = null, autoComplete = false } = {}) {
  const seen = new Set();
  const updateUi = () => {
    const pill = document.querySelector("#exp-status-pill");
    const done = seen.size >= required;
    const isCompleted = Boolean(loadProgress().completed[experiment.id]);
    if (pill) {
      if (isCompleted) {
        pill.textContent = "Completed";
        pill.classList.add("ready");
      } else if (done) {
        pill.textContent = autoComplete ? "Completed" : "Goal reached · ready to finish";
        pill.classList.add("ready");
      } else {
        pill.textContent = `${seen.size} / ${required} ${label}`;
        pill.classList.remove("ready");
      }
    }
    if (buttonSelector) {
      const btn = document.querySelector(buttonSelector);
      if (btn) btn.disabled = !done && !isCompleted;
    }
  };
  updateUi();
  return {
    hit(key) {
      const before = seen.size;
      seen.add(String(key));
      updateUi();
      if (autoComplete && before < required && seen.size >= required) {
        complete();
      }
    },
    count: () => seen.size,
    isReady: () => seen.size >= required || Boolean(loadProgress().completed[experiment.id]),
    refresh: updateUi
  };
}

let resetHandler = null;
function reset() {
  if (typeof resetHandler === "function") resetHandler();
  else location.reload();
}

async function share() {
  const data = { title: experiment.title, text: experiment.description, url: location.href };
  if (navigator.share) await navigator.share(data).catch(() => {});
  else {
    await navigator.clipboard?.writeText(location.href).catch(() => {});
    toast("Link copied");
  }
}

function shell(content, options = "general") {
  const opts = typeof options === "string" ? { sourceKey: options } : options;
  const sourceKey = opts.sourceKey || "general";
  const prompt = opts.prompt || "Interact with the model below to uncover key discoveries.";
  const statusText = loadProgress().completed[experiment.id] ? "Completed" : (opts.statusText || "Explore to complete");
  resetHandler = opts.onReset || null;
  const photo = photoForExperiment(experiment.id);
  const creditText = String(photo.attribution || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  app.innerHTML = `
    <header class="experiment-header">
      <div>
        <p class="eyebrow">${escapeHtml(experiment.category)}</p>
        <h1>${escapeHtml(experiment.title)}</h1>
        <p class="experiment-intro">${escapeHtml(experiment.description)}</p>
      </div>
      <div class="experiment-actions">
        <button class="button button-secondary" id="share-experiment" type="button">Share</button>
        <button class="button button-secondary" id="reset-experiment" type="button">Reset</button>
        <a class="button button-primary" href="../../">Explore</a>
      </div>
    </header>
    <div class="experiment-cover">
      ${photoMarkup(experiment.id, { base: "../../", className: "hero-photo", loading: "eager" })}
      <span class="cover-caption">${escapeHtml(creditText)}</span>
    </div>
    <section class="experience-panel">
      <div class="exp-prompt-bar">
        <p><strong>Your exploration:</strong> ${escapeHtml(prompt)}</p>
        <span class="exp-status-pill ${loadProgress().completed[experiment.id] ? "ready" : ""}" id="exp-status-pill">${escapeHtml(statusText)}</span>
      </div>
      ${content}
      <div class="sources">
        <strong>Sources &amp; scientific notes:</strong> ${opts.sourcesHtml || SOURCES[sourceKey] || SOURCES.general} · Values distinguish documented measurements from educational estimates or simplified models.
      </div>
    </section>
    <section class="insights-section" id="insights-section" aria-live="polite">
      <div class="insights-header">
        <div>
          <p class="eyebrow">Curiosity &amp; deeper science</p>
          <h2>What makes this fascinating</h2>
        </div>
        <span class="insights-counter" id="insights-counter">Loading insights…</span>
      </div>
      <div class="insights-grid" id="insights-grid"></div>
    </section>
    <section class="connections-section" id="connections-section" hidden>
      <p class="eyebrow">Cross-experiment connections</p>
      <div class="connections-grid" id="connections-grid"></div>
    </section>`;

  document.querySelector("#reset-experiment").addEventListener("click", reset);
  document.querySelector("#share-experiment").addEventListener("click", share);
  loadInsights();
}

function tagClass(tag = "") {
  const t = tag.toLowerCase();
  if (t.includes("misconception")) return "misconception";
  if (t.includes("mechanism") || t.includes("science")) return "mechanism";
  if (t.includes("scale") || t.includes("perspective")) return "perspective";
  return "";
}

async function loadInsights() {
  const grid = document.querySelector("#insights-grid");
  const counter = document.querySelector("#insights-counter");
  const connSection = document.querySelector("#connections-section");
  const connGrid = document.querySelector("#connections-grid");
  if (!grid || !experiment) return;

  try {
    const response = await fetch("../../data/insights.json");
    if (!response.ok) throw new Error("Failed to fetch insights");
    const all = await response.json();
    const entry = all[experiment.id];
    if (!entry) return;

    const saved = loadProgress();
    const readSet = new Set(saved.discoveries?.[experiment.id] || []);
    const insights = entry.insights || [];

    const updateCounter = () => {
      if (counter) counter.textContent = `${readSet.size} / ${insights.length} insights explored`;
    };
    updateCounter();

    grid.innerHTML = insights.map((item, index) => {
      const obj = typeof item === "string" ? { tag: "Insight", hook: item } : item;
      const isOpen = readSet.has(index);
      const hasBody = Boolean(obj.why || obj.perspective || obj.matter || obj.source);
      return `
        <article class="insight-card" data-insight-idx="${index}">
          <div class="insight-card-top">
            <span class="insight-num">${String(index + 1).padStart(2, "0")}</span>
            <span class="tag-pill ${tagClass(obj.tag)}">${escapeHtml(obj.tag || "Discovery")}</span>
          </div>
          <p class="insight-hook">${escapeHtml(obj.hook)}</p>
          ${hasBody ? `<button type="button" class="insight-toggle" aria-expanded="${isOpen}">${isOpen ? "Hide explanation" : "Why & perspective →"}</button>` : ""}
          ${hasBody ? `
            <div class="insight-body" ${isOpen ? "" : "hidden"}>
              ${obj.why ? `<p><strong>Why it happens:</strong> ${escapeHtml(obj.why)}</p>` : ""}
              ${obj.perspective ? `<p><strong>In perspective:</strong> ${escapeHtml(obj.perspective)}</p>` : ""}
              ${obj.matter ? `<p><strong>Why it matters:</strong> ${escapeHtml(obj.matter)}</p>` : ""}
              ${obj.source ? `<p class="insight-source">Source: ${obj.sourceUrl ? `<a href="${escapeHtml(obj.sourceUrl)}" target="_blank" rel="noreferrer">${escapeHtml(obj.source)}</a>` : escapeHtml(obj.source)}</p>` : ""}
            </div>` : ""}
        </article>`;
    }).join("");

    grid.querySelectorAll(".insight-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".insight-card");
        const idx = Number(card.dataset.insightIdx);
        const body = card.querySelector(".insight-body");
        const opening = body.hidden;
        body.hidden = !opening;
        btn.setAttribute("aria-expanded", String(opening));
        btn.textContent = opening ? "Hide explanation" : "Why & perspective →";
        if (opening && !readSet.has(idx)) {
          readSet.add(idx);
          const prog = loadProgress();
          prog.discoveries = prog.discoveries || {};
          prog.discoveries[experiment.id] = [...readSet];
          saveProgress(prog);
          updateCounter();
          if (readSet.size === 3) {
            awardXp(15, "Deep curiosity");
            toast("Curiosity bonus · +15 XP");
          }
        }
      });
    });

    const connections = entry.connections || entry.deeper || [];
    if (connections.length && connSection && connGrid) {
      connSection.hidden = false;
      connGrid.innerHTML = connections.map(link => {
        const cleanSlug = String(link.slug || link.url || "").replace(/^(\.\.\/)+/, "").replace(/\/$/, "");
        const targetExp = experiments.find(e => e.slug === cleanSlug);
        const href = targetExp ? `../${targetExp.slug}/` : link.url;
        const category = targetExp ? targetExp.category : "Related experiment";
        const label = targetExp ? targetExp.title : link.label;
        const bridge = link.why || link.bridge || "Continue exploring how this idea connects across disciplines.";
        return `
          <a class="connection-card" href="${escapeHtml(href)}">
            <span class="eyebrow">${escapeHtml(category)}</span>
            <strong>${escapeHtml(label)} →</strong>
            <p>${escapeHtml(bridge)}</p>
          </a>`;
      }).join("");
    }
  } catch {
    if (counter) counter.textContent = "Offline mode";
    grid.innerHTML = "<p>Educational notes could not be loaded.</p>";
  }
}

const MODULE_MAP = {
  "earth-in-perspective": "./experiments/earth-cosmos.js",
  "history-of-everything": "./experiments/earth-cosmos.js",
  "one-second-on-earth": "./experiments/earth-cosmos.js",
  "what-if-earth-changed": "./experiments/earth-cosmos.js",
  "how-rare-are-you": "./experiments/earth-cosmos.js",

  "animal-kingdom": "./experiments/animals-life.js",
  "human-sized-animals": "./experiments/animals-life.js",
  "survival-simulator": "./experiments/animals-life.js",
  "endangered-species": "./experiments/animals-life.js",
  "value-of-a-life": "./experiments/animals-life.js",

  "life-in-weeks": "./experiments/humans-society.js",
  "everyone-lived-like-you": "./experiments/humans-society.js",
  "you-are-made-of": "./experiments/humans-society.js",
  "where-time-goes": "./experiments/humans-society.js",
  "birth-location": "./experiments/humans-society.js",

  "scale-of-everything": "./experiments/science-numbers.js",
  "how-much-is-that": "./experiments/science-numbers.js",
  "guess-the-number": "./experiments/science-numbers.js",
  "what-if": "./experiments/science-numbers.js",
  "infinite-playground": "./experiments/science-numbers.js",

  "the-last-human": "./experiments/sims-earth.js",
  "build-your-own-ecosystem": "./experiments/sims-earth.js",
  "animal-olympics": "./experiments/sims-earth.js",
  "a-day-without-humans": "./experiments/sims-earth.js",
  "counter-of-life": "./experiments/sims-earth.js",

  "your-carbon-budget": "./experiments/sims-frontier.js",
  "probability-machine": "./experiments/sims-frontier.js",
  "evolution-playground": "./experiments/sims-frontier.js",
  "could-you-survive": "./experiments/sims-frontier.js",
  "earths-biggest-mysteries": "./experiments/sims-frontier.js"
};

const ctx = {
  app,
  slug,
  experiment,
  shell,
  complete,
  toast,
  awardXp,
  loadProgress,
  saveProgress,
  photoMarkup,
  environmentPhotoMarkup,
  createTracker,
  escapeHtml
};

async function boot() {
  const modPath = MODULE_MAP[slug];
  if (!experiment || !modPath) {
    app.innerHTML = `<section class="experience-panel"><div class="choice"><strong>Experiment unavailable</strong>This route is not registered. <a href="../../">Return home</a>.</div></section>`;
    return;
  }
  try {
    const mod = await import(modPath);
    const fn = mod.implementations?.[slug];
    if (fn) fn(ctx);
    else throw new Error(`Missing implementation for ${slug}`);
  } catch (err) {
    console.error(err);
    app.innerHTML = `<section class="experience-panel"><div class="choice"><strong>Could not load experiment</strong>Please refresh or check your connection.</div></section>`;
  }
}

boot();
