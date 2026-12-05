import { loadProgress, saveProgress } from "./storage.js";
import { experiments } from "./experiment-registry.js";

export function levelForXp(xp) {
  const thresholds = [0, 100, 250, 500, 850, 1300, 1900, 2600];
  let level = 1;
  for (let i = 0; i < thresholds.length; i++) if (xp >= thresholds[i]) level = i + 1;
  if (level === thresholds.length) level += Math.floor((xp - thresholds.at(-1)) / 900);
  const current = thresholds[level - 1] ?? thresholds.at(-1) + (level - thresholds.length) * 900;
  const next = thresholds[level] ?? current + 900;
  return { level, name: ["Curious Beginner","Explorer","Discoverer","Scientist","Naturalist","Knowledge Seeker","Master Explorer","Cosmic Thinker"][level - 1] ?? "Cosmic Thinker", next, current };
}

export function awardXp(amount, reason = "") {
  const progress = loadProgress();
  progress.xp += amount;
  saveProgress(progress);
  window.dispatchEvent(new CustomEvent("xp-earned", { detail: { amount, reason } }));
  return progress;
}

export function markPlayed(id) {
  const progress = loadProgress();
  progress.recentlyPlayed = [id, ...progress.recentlyPlayed.filter(x => x !== id)].slice(0, 8);
  saveProgress(progress);
}

export function completeExperiment(id) {
  const progress = loadProgress();
  let earned = 0;
  if (!progress.completed[id]) {
    progress.completed[id] = new Date().toISOString();
    earned += 100;
  }
  const today = new Date().toISOString().slice(0, 10);
  if (window.PiyushEarthDailyId === id && !progress.daily[today]) {
    progress.daily[today] = id;
    earned += 50;
  }
  progress.xp += earned;
  saveProgress(progress);
  if (earned) window.dispatchEvent(new CustomEvent("xp-earned", { detail: { amount: earned, reason: "Experiment completed" } }));
  if (window.PiyushEarthDailyId === id) updateStreak(progress, today);
  return earned;
}

export function updateStreak(progress, today) {
  if (!progress.streak.lastDate) {
    progress.streak.current = 1;
  } else {
    const last = new Date(progress.streak.lastDate + "T00:00:00Z");
    const now = new Date(today + "T00:00:00Z");
    const days = (now - last) / 86400000;
    progress.streak.current = days === 1 ? progress.streak.current + 1 : days === 0 ? progress.streak.current : 1;
  }
  progress.streak.lastDate = today;
  progress.streak.longest = Math.max(progress.streak.longest, progress.streak.current);
  saveProgress(progress);
}

export function achievementList(progress) {
  const count = Object.keys(progress.completed).length;
  const base = [
    ["first", "First Steps", "Complete your first experiment", count >= 1],
    ["curious", "Curious Mind", "Complete five experiments", count >= 5],
    ["explorer", "Explorer", "Complete ten experiments", count >= 10],
    ["master", "Master Explorer", "Complete all 30 experiments", count >= 30],
    ["animal", "Animal Lover", "Complete all animal experiments", experiments.filter(x => x.category === "Animals & Life").every(x => progress.completed[x.id])],
    ["scientist", "Scientist", "Complete all science experiments", experiments.filter(x => x.category === "Science & Space").every(x => progress.completed[x.id])],
    ["daily", "Daily Habit", "Reach a 3-day daily-game streak", progress.streak.current >= 3],
    ["night", "Night Owl", "Explore between midnight and 5 AM", progress.nightOwl],
    ["perfect", "Perfect Guess", "Get an estimation exactly right", progress.records.exactGuess === true]
  ];
  base.push(["complete", "Completionist", "Unlock every other achievement", base.every(item => item[3])]);
  return base;
}
