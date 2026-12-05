const KEY = "piyush-earth-progress-v1";

export function defaultProgress() {
  return {
    version: 1,
    xp: 0,
    completed: {},
    recentlyPlayed: [],
    daily: {},
    records: {},
    streak: { current: 0, longest: 0, lastDate: null },
    achievements: {},
    discoveries: {},
    theme: "light"
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    const progress = { ...defaultProgress(), ...parsed };
    if (!progress.themeMode) {
      progress.themeMode = progress.theme === "dark" ? "dark" : "light";
    }
    return progress;
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress) {
  localStorage.setItem(KEY, JSON.stringify(progress));
}
