function earthPerspective(ctx) {
  const scales = [
    { name: "Human", size: "1.7 m", log: 0.2, light: "5.7 nanoseconds", ringPx: 28, corePx: 8,
      fact: "Your everyday reference frame — built from ~30 trillion cells that only exist inside a thin planetary shell.",
      aha: "If you scale a human down to a 1-mm grain of sand, Earth would still be a 7.5-km mountain." },
    { name: "Living Biosphere Shell", size: "~20 km thick", log: 4.3, light: "67 microseconds", ringPx: 62, corePx: 14,
      fact: "Nearly all life — from Mount Everest's jumping spiders to Mariana Trench microbes — occupies a 20-km film.",
      aha: "On a standard 30-cm classroom globe, Earth's entire breathable atmosphere and deep oceans are thinner than two coats of paint." },
    { name: "Earth", size: "12,742 km diameter", log: 7.1, light: "42.5 milliseconds", ringPx: 98, corePx: 26,
      fact: "A rocky planet moving at 107,000 km/h around the Sun, wrapped in a thin nitrogen-oxygen blanket.",
      aha: "Gravity pulls our planet into a sphere smoother (proportionally) than a regulation billiard ball." },
    { name: "Earth–Moon Gap", size: "384,400 km", log: 8.6, light: "1.28 seconds", ringPx: 140, corePx: 10,
      fact: "About 30 Earth diameters of mostly empty vacuum separate us from our only natural satellite.",
      aha: "Every other planet in our Solar System (Mercury through Neptune) lined up edge-to-edge fits inside the space between Earth and the Moon!" },
    { name: "Earth–Sun Distance (1 AU)", size: "149.6 million km", log: 11.2, light: "8 min 20 sec", ringPx: 176, corePx: 16,
      fact: "Light leaves the Sun and reaches your eyes 499 seconds later — meaning we always see the Sun in the past.",
      aha: "Volume scales as radius³: roughly 1.3 million Earths could pack inside the Sun." },
    { name: "Solar System (Neptune orbit)", size: "~9 billion km wide", log: 13.0, light: "8.3 hours across", ringPx: 208, corePx: 12,
      fact: "Out here, sunlight is 900 times dimmer than on Earth, and radio commands to Voyager 1 take over 22 hours each way.",
      aha: "Even at Voyager 1's ~61,000 km/h speed, reaching the nearest neighboring star would take over 70,000 years." },
    { name: "Proxima Centauri (Nearest Star)", size: "4.24 light-years", log: 16.6, light: "4.24 years", ringPx: 236, corePx: 8,
      fact: "Roughly 40 trillion km away — measured geometrically via stellar parallax using Earth's orbit as a baseline.",
      aha: "If the Sun were a coin in Delhi, Proxima Centauri would be another coin over 500 km away." },
    { name: "Milky Way Galaxy", size: "~100,000 light-years", log: 21.0, light: "100,000 years", ringPx: 266, corePx: 20,
      fact: "A spiral city of ~100–400 billion stars orbiting a central supermassive black hole (Sagittarius A*).",
      aha: "Our Solar System takes ~225–250 million years to complete a single 'galactic year' — last time we were here, early dinosaurs were emerging." },
    { name: "Local Galactic Group", size: "~10 million light-years", log: 23.0, light: "10 million years", ringPx: 294, corePx: 14,
      fact: "Milky Way and Andromeda are approaching at ~110 km/s, yet stars are so sparse almost none will physically collide.",
      aha: "Galaxies are mostly empty space: colliding galaxies pass through each other like swarms of bees while gravity reshuffles their orbits." },
    { name: "Observable Universe", size: "~93 billion light-years", log: 26.9, light: "13.8B yr age → 93B ly wide", ringPx: 324, corePx: 6,
      fact: "Space itself expanded while ancient light traveled toward us, stretching the cosmic horizon far beyond 13.8 billion light-years.",
      aha: "The observable sphere is just what light has had time to reach us from; the full universe beyond our horizon is likely vastly larger." }
  ];

  let index = 3;
  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="scale-stage" id="scale-stage"></div>
    </div>
    <div class="controls">
      <label class="control">Cosmic zoom level (<span id="zoom-step">4 / 10</span>)
        <input id="scale-range" type="range" min="0" max="${scales.length - 1}" value="${index}">
      </label>
      <button class="button button-secondary" id="scale-prev" type="button">← Zoom In</button>
      <button class="button button-secondary" id="scale-next" type="button">Zoom Out →</button>
      <button class="button button-primary" id="scale-complete" type="button" disabled>Complete Exploration</button>
    </div>
  `, {
    sourceKey: "science",
    prompt: "Slide or step through at least 5 cosmic scales to compare distances, light travel time, and why human intuition breaks.",
    statusText: "1 / 5 scales explored"
  });

  const tracker = ctx.createTracker({ required: 5, label: "scales explored", buttonSelector: "#scale-complete" });
  tracker.hit(index);

  function render() {
    const s = scales[index];
    document.querySelector("#zoom-step").textContent = `${index + 1} / ${scales.length}`;
    document.querySelector("#scale-range").value = index;
    document.querySelector("#scale-stage").innerHTML = `
      <div class="scale-visual">
        <div class="scale-ring" style="width:${s.ringPx}px;height:${s.ringPx}px">
          <div class="scale-core" style="width:${s.corePx}px;height:${s.corePx}px"></div>
        </div>
      </div>
      <div class="scale-readout">
        <span class="tag-pill perspective">~10^${s.log.toFixed(1)} metres</span>
        <h2>${s.name}</h2>
        <div class="scale-measure">${s.size} · Light time: ${s.light}</div>
        <p>${s.fact}</p>
        <div class="aha-callout"><p class="eyebrow">Why this scale surprises</p><p>${s.aha}</p></div>
      </div>`;
  }

  const move = next => {
    index = Math.max(0, Math.min(scales.length - 1, next));
    tracker.hit(index);
    render();
  };

  document.querySelector("#scale-range").addEventListener("input", e => move(+e.target.value));
  document.querySelector("#scale-prev").addEventListener("click", () => move(index - 1));
  document.querySelector("#scale-next").addEventListener("click", () => move(index + 1));
  document.querySelector("#scale-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function historyTimeline(ctx) {
  const events = [
    { real: "13.8 billion years ago", cal: "Jan 1 · 00:00", clock: "00:00:00 (cosmic start)", title: "Big Bang & First Atoms",
      summary: "Space expands from a hot dense state; hydrogen and helium form ~380,000 years later.",
      change: "No carbon, oxygen, or iron existed yet — stars had to forge heavier elements first." },
    { real: "4.54 billion years ago", cal: "Sep 2", clock: "00:00 (Earth clock begins)", title: "Earth Accretes",
      summary: "Dust and rock coalesce from the solar nebula; a Mars-sized impact soon forms our Moon.",
      change: "The Moon stabilized Earth's axial tilt, moderating long-term seasonal extremes." },
    { real: "~3.7–4.0 billion years ago", cal: "~Sep 25", clock: "03:45 AM", title: "Earliest Life Appears",
      summary: "Microbial biosignatures appear in ancient rocks remarkably soon after oceans stabilize.",
      change: "For the next ~3 billion years, Earth belongs solely to single-celled organisms." },
    { real: "2.4 billion years ago", cal: "Oct 29", clock: "11:19 AM", title: "Great Oxidation Event",
      summary: "Cyanobacteria release free O2 as photosynthetic waste, rusting oceans and transforming skies.",
      change: "Oxygen poisoned anaerobic life while unlocking high-energy aerobic respiration and ozone." },
    { real: "541 million years ago", cal: "Dec 17", clock: "09:08 PM", title: "Cambrian Explosion",
      summary: "Nearly every major modern animal body plan (eyes, shells, early vertebrates) diversifies rapidly.",
      change: "Predator-prey arms races accelerated evolution across sunlit shallow seas." },
    { real: "252 million years ago", cal: "Dec 25", clock: "10:40 PM", title: "The Great Dying (End-Permian)",
      summary: "Massive Siberian volcanism triggers extreme warming and ocean acidification, wiping out ~81% of marine species.",
      change: "Surviving archosaurs later diversified into dinosaurs, pterosaurs, and birds." },
    { real: "66 million years ago", cal: "Dec 30", clock: "11:39 PM", title: "Chicxulub Impact",
      summary: "A ~10 km asteroid ends non-avian dinosaurs; small nocturnal mammals inherit empty niches.",
      change: "Within 10 million years, mammals radiated into whales, bats, primates, and giants." },
    { real: "~300,000 years ago", cal: "Dec 31 · 11:48 PM", clock: "11:59:54 PM", title: "Homo sapiens Emerges",
      summary: "Anatomically modern humans evolve in Africa with complex toolkits, language, and cooperation.",
      change: "On Earth's 24-hour clock, our entire species arrives with just 6 seconds left before midnight." },
    { real: "12,000 years ago", cal: "Dec 31 · 11:59:32 PM", clock: "11:59:59.77 PM", title: "Agriculture Begins",
      summary: "Stable post-Ice-Age Holocene climates allow independent farming revolutions across continents.",
      change: "Dense food surpluses enabled cities, writing (~5,000 yrs ago), and rapid population growth." },
    { real: "1760s – Today", cal: "Dec 31 · 11:59:59.4s", clock: "Final 0.005 seconds", title: "Industrial & Digital Era",
      summary: "Fossil energy, germ theory, electricity, and computing transform human lifespan and planetary climate.",
      change: "Life expectancy more than doubled globally, while humans became a geological force." }
  ];

  let mode = "cal";
  let active = 7;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Time compression lens
        <select id="time-lens">
          <option value="cal">Cosmic Calendar (13.8B yrs = 1 year)</option>
          <option value="clock">Earth 24-Hour Clock (4.54B yrs = 24h)</option>
          <option value="real">Real Geological Time</option>
        </select>
      </label>
      <button class="button button-primary" id="timeline-complete" type="button" disabled>Finish Timeline</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="aha-callout" id="era-detail" style="margin-top:0;margin-bottom:16px"></div>
      <div class="timeline" id="timeline-list"></div>
    </div>
  `, {
    sourceKey: "earth",
    prompt: "Switch time lenses and click at least 5 historical transitions to understand what actually changed.",
    statusText: "1 / 5 transitions inspected"
  });

  const tracker = ctx.createTracker({ required: 5, label: "transitions inspected", buttonSelector: "#timeline-complete" });
  tracker.hit(active);

  function render() {
    const e = events[active];
    document.querySelector("#era-detail").innerHTML = `
      <p class="eyebrow">${e.real} · Cosmic Calendar: ${e.cal} · Earth Clock: ${e.clock}</p>
      <p><strong>${e.title}:</strong> ${e.summary}</p>
      <p style="margin-top:6px;color:var(--muted)"><strong>What changed:</strong> ${e.change}</p>`;

    document.querySelector("#timeline-list").innerHTML = events.map((ev, i) => `
      <div class="timeline-row ${i === active ? "active" : ""}" data-idx="${i}" tabindex="0" role="button">
        <strong>${mode === "cal" ? ev.cal : mode === "clock" ? ev.clock : ev.real}</strong>
        <div><b>${ev.title}</b><br><span style="color:var(--muted)">${ev.summary}</span></div>
      </div>`).join("");

    document.querySelectorAll(".timeline-row").forEach(row => {
      const pick = () => {
        active = +row.dataset.idx;
        tracker.hit(active);
        render();
      };
      row.addEventListener("click", pick);
      row.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pick(); } });
    });
  }

  document.querySelector("#time-lens").addEventListener("change", e => {
    mode = e.target.value;
    tracker.hit(`lens-${mode}`);
    render();
  });
  document.querySelector("#timeline-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function oneSecondEarth(ctx) {
  const intervals = {
    second: { label: "1 Second", mult: 1 },
    minute: { label: "1 Minute", mult: 60 },
    hour: { label: "1 Hour", mult: 3600 },
    day: { label: "1 Day", mult: 86400 },
    year: { label: "1 Year", mult: 31536000 }
  };

  const metrics = [
    { name: "Human births", perSec: 132e6 / 31536000, unit: "babies", note: "UN WPP 2024 (~132M/yr)" },
    { name: "Human deaths", perSec: 63e6 / 31536000, unit: "people", note: "UN WPP 2024 (~63M/yr)" },
    { name: "Net population growth", perSec: 69e6 / 31536000, unit: "net people", note: "~2.19/sec net addition" },
    { name: "Fossil CO₂ emitted", perSec: 37.4e9 / 31536000, unit: "tonnes", note: "Global Carbon Budget 2024" },
    { name: "Lightning flashes", perSec: 44, unit: "flashes", note: "NASA/NOAA satellite avg (~1.4B/yr)" },
    { name: "Electricity generated", perSec: 30000e6 / 31536000, unit: "MWh", note: "~30,000 TWh/yr global grid" }
  ];

  let elapsedSec = 0;
  let ticking = false;
  let timer = null;
  let puzzleSolved = false;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Time interval
        <select id="interval">
          ${Object.entries(intervals).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("")}
        </select>
      </label>
      <button class="button button-secondary" id="live-tick-btn" type="button">Start Live Accumulation</button>
      <button class="button button-primary" id="counters-finish" type="button" disabled>Complete Counter</button>
    </div>
    <div class="experience-stage block-stage">
      <div id="live-banner" class="aha-callout" style="margin-top:0;margin-bottom:14px">
        <p class="eyebrow">Rates vs Accumulation</p>
        <p id="live-status">Switch intervals or press <strong>Start Live Accumulation</strong> to watch static annual averages accumulate in real time.</p>
      </div>
      <div class="meter-grid" id="counter-grid"></div>
      <div class="feedback" id="rate-puzzle">
        <strong>Quick intuition check:</strong> At ~2.19 net people per second, how long does Earth take to add a city of <strong>1 million</strong> people?
        <div class="controls" style="margin-top:10px">
          <button class="button button-secondary puzzle-opt" data-ans="wrong1" type="button">~12 hours</button>
          <button class="button button-secondary puzzle-opt" data-ans="correct" type="button">~5.3 days</button>
          <button class="button button-secondary puzzle-opt" data-ans="wrong2" type="button">~6 months</button>
        </div>
        <p id="puzzle-out" style="margin:8px 0 0;color:var(--muted)"></p>
      </div>
    </div>
  `, {
    sourceKey: "human",
    prompt: "Compare at least 3 time intervals (or run live accumulation) and answer the intuition check.",
    statusText: "1 / 3 steps explored",
    onReset() { clearInterval(timer); location.reload(); }
  });

  const tracker = ctx.createTracker({ required: 3, label: "steps explored", buttonSelector: "#counters-finish" });
  tracker.hit("second");

  function fmt(val) {
    if (val >= 1e9) return `${(val / 1e9).toFixed(2)}B`;
    if (val >= 1e6) return `${(val / 1e6).toFixed(2)}M`;
    if (val >= 100) return Math.round(val).toLocaleString();
    return val.toLocaleString(undefined, { maximumFractionDigits: val < 10 ? 2 : 1 });
  }

  function render() {
    const key = document.querySelector("#interval").value;
    const mult = ticking ? elapsedSec : intervals[key].mult;
    document.querySelector("#counter-grid").innerHTML = metrics.map(m => `
      <div class="meter">
        <strong>${fmt(m.perSec * mult)}</strong>
        ${m.name}
        <small>${m.unit} · ${m.note}</small>
      </div>`).join("");
    if (ticking) {
      document.querySelector("#live-status").innerHTML = `Accumulating since you pressed Play: <strong>${elapsedSec} seconds</strong> elapsed (smoothed model estimate, not live hospital/meter sensors).`;
    }
  }

  document.querySelector("#interval").addEventListener("change", e => {
    ticking = false;
    clearInterval(timer);
    document.querySelector("#live-tick-btn").textContent = "Start Live Accumulation";
    tracker.hit(e.target.value);
    render();
  });

  document.querySelector("#live-tick-btn").addEventListener("click", e => {
    ticking = !ticking;
    if (ticking) {
      elapsedSec = 1;
      e.currentTarget.textContent = "Pause Accumulation";
      tracker.hit("live-tick");
      render();
      timer = setInterval(() => { elapsedSec++; render(); }, 1000);
    } else {
      clearInterval(timer);
      e.currentTarget.textContent = "Resume Accumulation";
    }
  });

  document.querySelectorAll(".puzzle-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      tracker.hit("puzzle");
      const out = document.querySelector("#puzzle-out");
      if (btn.dataset.ans === "correct") {
        puzzleSolved = true;
        out.innerHTML = "<strong>Exactly!</strong> 1,000,000 ÷ 2.19 ≈ 456,621 seconds ≈ <strong>5.28 days</strong>. Every five days, Earth gains the population of a major city.";
      } else {
        out.innerHTML = "Check the rate: 86,400 seconds/day × 2.19 ≈ 189,000 net people/day — so 1,000,000 takes ~<strong>5.3 days</strong>!";
      }
    });
  });

  document.querySelector("#counters-finish").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function earthChanged(ctx) {
  const presets = {
    preindustrial: { label: "Pre-Industrial (1850)", co2: 285, landIce: 100, forest: 36, albedoIce: 22 },
    current: { label: "Present Day (2024)", co2: 422, landIce: 98, forest: 31, albedoIce: 15 },
    paris: { label: "+1.5°C Pathway", co2: 450, landIce: 95, forest: 34, albedoIce: 13 },
    high: { label: "High Warming (~+3°C)", co2: 680, landIce: 85, forest: 25, albedoIce: 8 },
    iceage: { label: "Last Glacial Max (-5°C)", co2: 190, landIce: 135, forest: 22, albedoIce: 32 }
  };

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      ${Object.entries(presets).map(([k, p]) => `<button class="button button-secondary preset-btn" data-preset="${k}" type="button">${p.label}</button>`).join("")}
    </div>
    <div class="experience-stage block-stage">
      <div class="choice-grid">
        <label class="choice"><strong>Atmospheric CO₂</strong><input id="co2" type="range" min="180" max="850" value="422"><span id="co2-out">422 ppm</span></label>
        <label class="choice"><strong>Reflective Sea Ice Cover</strong><input id="ice" type="range" min="4" max="35" value="15"><span id="ice-out">15%</span></label>
        <label class="choice"><strong>Global Forest Cover</strong><input id="forest" type="range" min="15" max="45" value="31"><span id="forest-out">31%</span></label>
      </div>
      <div class="meter-grid" id="earth-meters" style="margin-top:14px"></div>
      <div class="aha-callout" id="earth-feedback"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="earth-complete" type="button" disabled>Complete Scenario Exploration</button>
    </div>
  `, {
    sourceKey: "earth",
    prompt: "Test at least 3 climate presets or slider combinations to explore feedbacks, sea-level physics, and reversibility.",
    statusText: "1 / 3 scenarios tested"
  });

  const tracker = ctx.createTracker({ required: 3, label: "scenarios tested", buttonSelector: "#earth-complete" });
  tracker.hit("initial");

  function compute() {
    const co2 = +document.querySelector("#co2").value;
    const ice = +document.querySelector("#ice").value;
    const forest = +document.querySelector("#forest").value;

    document.querySelector("#co2-out").textContent = `${co2} ppm (vs 280 pre-industrial)`;
    document.querySelector("#ice-out").textContent = `${ice}% polar ocean reflectivity`;
    document.querySelector("#forest-out").textContent = `${forest}% land cover`;

    // Educational equilibrium sensitivity (~3°C per CO2 doubling) + simplified albedo term
    const radiativeTemp = 3.0 * Math.log2(co2 / 285);
    const albedoShift = (15 - ice) * 0.08;
    const forestShift = (31 - forest) * 0.03;
    const temp = radiativeTemp + albedoShift + forestShift;

    const seaLevel2100 = Math.max(0, 0.15 + Math.max(0, temp) * 0.28).toFixed(2);
    const seaLevelLong = temp > 2 ? "~5–15 m over centuries (ice sheets)" : temp > 0.8 ? "~0.5–3 m multi-century" : "Stable / lower";
    const coralRisk = temp >= 2.0 ? ">99% reef decline (IPCC)" : temp >= 1.5 ? "70–90% decline (IPCC)" : temp >= 1.0 ? "Localized bleaching" : "Low stress";
    const amoc = temp >= 2.5 ? "Strong weakening risk" : temp >= 1.5 ? "Moderate slowing" : "Stable circulation";

    document.querySelector("#earth-meters").innerHTML = `
      <div class="meter"><strong>${temp >= 0 ? "+" : ""}${temp.toFixed(1)}°C</strong>Modeled temp shift<small>Equilibrium estimate vs 1850</small></div>
      <div class="meter"><strong>${seaLevel2100} m</strong>2100 sea-level range<small>Thermal expansion + melt</small></div>
      <div class="meter"><strong>${coralRisk}</strong>Tropical coral risk<small>IPCC AR6 sensitivity</small></div>
      <div class="meter"><strong>${amoc}</strong>Ocean AMOC belt<small>Freshwater density effect</small></div>`;

    let note = "";
    if (temp >= 2.8) {
      note = `<strong>Abrupt & hard-to-reverse regime:</strong> At +${temp.toFixed(1)}°C, low reflective ice (${ice}%) creates a positive ice-albedo loop — dark oceans absorb extra solar energy, while Greenland/West Antarctica face multi-century melt commitment (${seaLevelLong}).`;
    } else if (temp >= 1.5) {
      note = `<strong>Amplified warming (+${temp.toFixed(1)}°C):</strong> Sea ice melting doesn't raise oceans directly (Archimedes' principle), yet removing reflective ice accelerates regional warming ~4× faster in the Arctic and speeds land glacier melt.`;
    } else if (temp <= -2) {
      note = `<strong>Glacial state (${temp.toFixed(1)}°C):</strong> High ice cover (${ice}%) bounces sunlight back to space, locking Earth in a cool feedback loop while locking ocean water into continental ice sheets.`;
    } else {
      note = `<strong>Moderate forcing (+${temp.toFixed(1)}°C):</strong> Keep in mind this is a simplified educational model: real climate models simulate cloud feedbacks, ocean heat lag, and regional rainfall shifts.`;
    }
    document.querySelector("#earth-feedback").innerHTML = `<p class="eyebrow">Feedback analysis</p><p>${note}</p>`;
  }

  document.querySelectorAll(".preset-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const p = presets[btn.dataset.preset];
      document.querySelector("#co2").value = p.co2;
      document.querySelector("#ice").value = p.albedoIce;
      document.querySelector("#forest").value = p.forest;
      tracker.hit(btn.dataset.preset);
      compute();
    });
  });

  ["#co2", "#ice", "#forest"].forEach(sel => {
    document.querySelector(sel).addEventListener("input", () => {
      tracker.hit(sel);
      compute();
    });
  });

  document.querySelector("#earth-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  compute();
}

function howRareAreYou(ctx) {
  const traits = [
    { name: "Left-handed", p: 0.105, note: "Roughly 10–11% globally, stable for millennia; weakly linked to twin discordance." },
    { name: "Speaks 2+ languages", p: 0.43, note: "Estimated ~43% of people are bilingual or multilingual — common globally!" },
    { name: "Has green or hazel eyes", p: 0.07, note: "Green (~2%) and hazel (~5%) vary dramatically by ancestry and geography." },
    { name: "Born in a leap year (Feb 29)", p: 1 / 1461, note: "~0.068% (1 in 1,461) — genuinely independent of culture or wealth." },
    { name: "Owns a valid passport", p: 0.25, note: "Varies wildly by country (~50%+ in parts of Europe, lower globally) and correlates with travel." },
    { name: "Is an identical twin", p: 0.004, note: "Monozygotic twinning happens roughly 3–4 times per 1,000 births worldwide — largely random." },
    { name: "Has watched a total solar eclipse", p: 0.02, note: "Depends strongly on travel, age, and whether a path of totality crossed your region." },
    { name: "Has AB-negative blood", p: 0.006, note: "~0.6% globally, though blood type frequencies cluster regionally." }
  ];

  let chosen = new Set([0, 1]);
  let roomN = 23;

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="choice-grid" id="trait-grid">
        ${traits.map((t, i) => `
          <button type="button" class="choice rarity-choice ${chosen.has(i) ? "selected" : ""}" data-i="${i}">
            <strong>${t.name}</strong>
            <span>~${(t.p * 100) < 1 ? (t.p * 100).toFixed(2) : Math.round(t.p * 100)}%</span><br>
            <small>${t.note}</small>
          </button>`).join("")}
      </div>
      <div class="meter-grid" id="rarity-meters" style="margin-top:16px"></div>
      <div class="aha-callout" id="rarity-callout"></div>
      <div class="feedback" style="margin-top:16px">
        <strong>Birthday Paradox Lab:</strong> How many random people in a room before two probably share a birthday?
        <div class="controls" style="margin-top:10px">
          <label class="control">People in room (<span id="room-n">23</span>)
            <input id="room-range" type="range" min="2" max="70" value="23">
          </label>
          <div class="meter" style="min-width:190px"><strong id="bday-prob">50.7%</strong><span id="bday-pairs">253 pairs compared</span></div>
        </div>
      </div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="rarity-complete" type="button" disabled>Complete Probability Lab</button>
    </div>
  `, {
    sourceKey: "human",
    prompt: "Toggle at least 3 traits AND adjust the Birthday Paradox room slider to compare naive vs population-level probability.",
    statusText: "1 / 4 interactions"
  });

  const tracker = ctx.createTracker({ required: 4, label: "interactions", buttonSelector: "#rarity-complete" });
  tracker.hit("init");

  function drawTraits() {
    const arr = [...chosen];
    const pNaive = arr.length ? arr.reduce((acc, idx) => acc * traits[idx].p, 1) : 1;
    const oneIn = Math.max(1, Math.round(1 / pNaive));
    const popCount = Math.round(8.2e9 * pNaive);
    // Correlation warning if correlated cultural traits (languages, passport, eclipse) are combined
    const corrSelected = [1, 4, 6].filter(i => chosen.has(i)).length;

    document.querySelector("#rarity-meters").innerHTML = arr.length ? `
      <div class="meter"><strong>1 in ${oneIn.toLocaleString()}</strong>Naive independent odds</div>
      <div class="meter"><strong>~${popCount.toLocaleString()}</strong>People on Earth matching<small>Out of 8.2 billion humans</small></div>
      <div class="meter"><strong>${corrSelected >= 2 ? "Correlated!" : "Mostly distinct"}</strong>Independence check<small>${corrSelected >= 2 ? "True odds are less rare" : "Low overlap detected"}</small></div>
    ` : `<div class="meter"><strong>Select traits</strong>Pick one or more traits above</div>`;

    document.querySelector("#rarity-callout").innerHTML = arr.length ? `
      <p class="eyebrow">Statistical reality check</p>
      <p>${corrSelected >= 2
        ? "Because traits like owning a passport, speaking multiple languages, and traveling for an eclipse correlate strongly by income and geography, multiplying them <strong>overstates</strong> how rare that combination really is."
        : `Even at ~1 in ${oneIn.toLocaleString()}, across 8.2 billion living humans that exact trait profile still appears roughly <strong>${popCount.toLocaleString()} times</strong> on Earth right now!`}</p>
    ` : `<p class="eyebrow">Pick traits above</p><p>Watch how multiplying small percentages changes both individual odds and Earth-wide totals.</p>`;
  }

  function drawBirthday() {
    let pNoMatch = 1;
    for (let k = 0; k < roomN; k++) pNoMatch *= (365 - k) / 365;
    const pMatch = (1 - pNoMatch) * 100;
    const pairs = (roomN * (roomN - 1)) / 2;
    document.querySelector("#room-n").textContent = roomN;
    document.querySelector("#bday-prob").textContent = `${pMatch.toFixed(1)}%`;
    document.querySelector("#bday-pairs").textContent = `${pairs.toLocaleString()} pairs compared`;
  }

  document.querySelectorAll(".rarity-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = +btn.dataset.i;
      if (chosen.has(i)) chosen.delete(i); else chosen.add(i);
      btn.classList.toggle("selected", chosen.has(i));
      tracker.hit(`trait-${i}`);
      drawTraits();
    });
  });

  document.querySelector("#room-range").addEventListener("input", e => {
    roomN = +e.target.value;
    tracker.hit("birthday");
    drawBirthday();
  });

  document.querySelector("#rarity-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  drawTraits();
  drawBirthday();
}

export const implementations = {
  "earth-in-perspective": earthPerspective,
  "history-of-everything": historyTimeline,
  "one-second-on-earth": oneSecondEarth,
  "what-if-earth-changed": earthChanged,
  "how-rare-are-you": howRareAreYou
};
