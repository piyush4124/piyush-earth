const CACHE = "piyush-earth-v16";
const CORE = [
  "./", "./index.html", "./404.html", "./manifest.webmanifest",
  "./assets/css/variables.css", "./assets/css/global.css", "./assets/css/components.css",
  "./assets/css/home.css", "./assets/css/experiments.css", "./assets/css/credits.css", "./assets/css/projects.css",
  "./assets/js/app.js", "./assets/js/experiment.js", "./assets/js/experiment-registry.js",
  "./assets/js/storage.js", "./assets/js/daily-game.js", "./assets/js/gamification.js",
  "./assets/js/profile.js", "./assets/js/theme.js", "./assets/js/illustrations.js",
  "./assets/js/photo-library.js", "./assets/js/image-manifest.js", "./assets/js/credits.js", "./assets/js/projects.js",
  "./assets/js/experiments/earth-cosmos.js", "./assets/js/experiments/animals-life.js",
  "./assets/js/experiments/humans-society.js", "./assets/js/experiments/science-numbers.js",
  "./assets/js/experiments/sims-earth.js", "./assets/js/experiments/sims-frontier.js",
  "./data/image-manifest.json", "./data/insights.json", "./credits/", "./projects/", "./favicon.svg"
];
[
  "earth-in-perspective", "history-of-everything", "one-second-on-earth", "what-if-earth-changed", "how-rare-are-you",
  "animal-kingdom", "human-sized-animals", "survival-simulator", "endangered-species", "value-of-a-life", "life-in-weeks",
  "everyone-lived-like-you", "you-are-made-of", "where-time-goes", "birth-location", "scale-of-everything", "how-much-is-that",
  "guess-the-number", "what-if", "infinite-playground", "the-last-human", "build-your-own-ecosystem", "animal-olympics",
  "a-day-without-humans", "counter-of-life", "your-carbon-budget", "probability-machine", "evolution-playground",
  "could-you-survive", "earths-biggest-mysteries"
].forEach(slug => CORE.push(`./experiments/${slug}/`));
[
  "earth-perspective", "history-everything", "one-second-earth", "earth-changed", "how-rare", "animal-kingdom", "human-sized",
  "survival-simulator", "endangered-species", "value-life", "life-weeks", "everyone-lived", "made-of", "where-time",
  "birth-location", "scale-everything", "how-much", "guess-number", "what-if", "infinite-playground", "last-human",
  "build-ecosystem", "animal-olympics", "day-without-humans", "counter-life", "carbon-budget", "probability-machine",
  "evolution-playground", "could-survive", "earth-mysteries",
  "env-rainforest", "env-desert", "env-arctic", "env-mountain", "env-grassland", "env-island"
].forEach(id => CORE.push(`./assets/images/experiments/${id}.jpg`));

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match("./404.html")))
  );
});
