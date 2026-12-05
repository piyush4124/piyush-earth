import { loadProgress } from "./storage.js";
import { experiments } from "./experiment-registry.js";
import { achievementList, levelForXp } from "./gamification.js";
import { initTheme } from "./theme.js";

const progress = loadProgress();
initTheme();

const level = levelForXp(progress.xp);
const count = Object.keys(progress.completed).length;
const discoveries = Object.values(progress.discoveries || {}).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
const achievements = achievementList(progress);
const categoryRows = [...new Set(experiments.map(e => e.category))].map(category => {
  const items = experiments.filter(e => e.category === category);
  const done = items.filter(e => progress.completed[e.id]).length;
  return { category, done, total: items.length };
});

document.querySelector("#profile-content").innerHTML = `
  <section class="experience-panel">
    <div class="meter-grid">
      <div class="meter"><strong>${progress.xp}</strong>Total XP<small>Next level at ${level.next} XP</small></div>
      <div class="meter"><strong>Level ${level.level}</strong>${level.name}</div>
      <div class="meter"><strong>${count} / 30</strong>Experiments</div>
      <div class="meter"><strong>${discoveries}</strong>Insights Explored</div>
      <div class="meter"><strong>${Object.keys(progress.daily).length}</strong>Daily Games</div>
      <div class="meter"><strong>${progress.streak.current}</strong>Day Streak<small>Best: ${progress.streak.longest}</small></div>
    </div>
    <h2 style="margin-top:28px">Category progress</h2>
    <div class="choice-grid">
      ${categoryRows.map(r => `
        <div class="choice">
          <strong>${r.category}</strong>${r.done} / ${r.total}
          <div class="progress-track" style="margin-top:10px"><div class="progress-fill" style="width:${(r.done / r.total) * 100}%"></div></div>
        </div>`).join("")}
    </div>
    <h2 style="margin-top:28px">Achievements</h2>
    <div class="choice-grid">
      ${achievements.map(a => `
        <div class="choice" style="opacity:${a[3] ? 1 : 0.55}">
          <strong>${a[3] ? "✓ " : "○ "}${a[1]}</strong>${a[2]}
        </div>`).join("")}
    </div>
    <h2 style="margin-top:28px">Recently played</h2>
    <div class="choice-grid">
      ${progress.recentlyPlayed.length
        ? progress.recentlyPlayed.map(id => {
            const e = experiments.find(x => x.id === id);
            return e ? `<a class="choice" href="../experiments/${e.slug}/"><strong>${e.title}</strong>${e.category}</a>` : "";
          }).join("")
        : "<div class='choice'><strong>Nothing yet</strong>Explore an experiment to begin.</div>"}
    </div>
  </section>`;
