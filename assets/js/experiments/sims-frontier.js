function carbonBudget(ctx) {
  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="choice-grid">
        <label class="choice"><strong>Diet</strong>
          <select id="carbon-diet">
            <option value="1.5">Plant-based (~1.5 t)</option>
            <option value="2.2">Flexitarian / low meat (~2.2 t)</option>
            <option value="3.3" selected>Mixed (~3.3 t)</option>
            <option value="5.2">High beef &amp; dairy (~5.2 t)</option>
          </select>
        </label>
        <label class="choice"><strong>Weekly Driving (<span id="car-km-out">150 km/wk</span>)</strong>
          <input id="car-km" type="range" min="0" max="500" step="10" value="150">
          <select id="car-mode" style="margin-top:8px">
            <option value="0.00018" selected>Petrol car (~180 g/km)</option>
            <option value="0.00006">EV on average grid (~60 g/km)</option>
            <option value="0.00003">Public transit / e-bike (~30 g/km)</option>
          </select>
        </label>
        <label class="choice"><strong>Flights per year</strong>
          <select id="flights">
            <option value="0">None (0 t)</option>
            <option value="0.9" selected>1–2 short-haul (~0.9 t)</option>
            <option value="2.5">1 long-haul round trip (~2.5 t)</option>
            <option value="5.5">Frequent flyer (~5.5 t)</option>
          </select>
        </label>
        <label class="choice"><strong>Home Power &amp; Goods</strong>
          <select id="home-grid">
            <option value="1.1">Clean solar/hydro home (~1.1 t)</option>
            <option value="2.4" selected>World average grid (~2.4 t)</option>
            <option value="4.2">Coal-heavy grid + heating (~4.2 t)</option>
          </select>
        </label>
      </div>
      <div class="meter-grid" id="carbon-meters" style="margin-top:16px"></div>
      <div class="data-bar-list" id="carbon-bars" style="margin-top:14px"></div>
      <div class="aha-callout" id="carbon-aha"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="carbon-complete" type="button" disabled>Complete Carbon Budget</button>
    </div>
    <div class="feedback">Global Carbon Budget 2024 context: remaining ~130 GtCO₂ (50% chance for 1.5°C) or ~1,050 GtCO₂ (for 2.0°C) from 2025. Structural decarbonization of grids, steel, and transit is essential alongside personal choices.</div>
  `, {
    sourceKey: "earth",
    prompt: "Adjust at least 3 footprint categories to identify your largest lever and see how personal cuts compare to global budgets.",
    statusText: "1 / 3 levers explored"
  });

  const tracker = ctx.createTracker({ required: 3, label: "levers explored", buttonSelector: "#carbon-complete" });
  tracker.hit("init");

  function draw() {
    const diet = +document.querySelector("#carbon-diet").value;
    const carKm = +document.querySelector("#car-km").value;
    const carFactor = +document.querySelector("#car-mode").value;
    const carT = carKm * 52 * carFactor;
    const flight = +document.querySelector("#flights").value;
    const home = +document.querySelector("#home-grid").value;
    document.querySelector("#car-km-out").textContent = `${carKm} km/wk`;

    const total = diet + carT + flight + home;
    const parts = [
      { name: "Diet", val: diet, color: "var(--primary)" },
      { name: "Home & Goods", val: home, color: "var(--blue)" },
      { name: "Transport", val: carT, color: "var(--accent)" },
      { name: "Flights", val: flight, color: "#b85d43" }
    ];
    const top = [...parts].sort((a, b) => b.val - a.val)[0];

    document.querySelector("#carbon-meters").innerHTML = `
      <div class="meter"><strong>${total.toFixed(1)} t CO₂e/yr</strong>Estimated annual footprint<small>World fossil avg ~4.7 t/person</small></div>
      <div class="meter"><strong>${top.name} (${Math.round((top.val / total) * 100)}%)</strong>Largest source<small>${top.val.toFixed(1)} t CO₂e/yr</small></div>
      <div class="meter"><strong>~3–4 yrs</strong>Global 1.5°C runway left<small>~130 GtCO₂ left at 41.6 Gt/yr</small></div>
      <div class="meter"><strong>~25 yrs</strong>Global 2.0°C runway left<small>~1,050 GtCO₂ remaining</small></div>`;

    document.querySelector("#carbon-bars").innerHTML = parts.map(p => `
      <div class="data-bar-row">
        <div class="data-bar-head"><strong>${p.name}</strong><span>${p.val.toFixed(2)} t (${Math.round((p.val / total) * 100)}%)</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${(p.val / total) * 100}%;background:${p.color}"></div></div>
      </div>`).join("");

    document.querySelector("#carbon-aha").innerHTML = `
      <p class="eyebrow">Highest-leverage insight</p>
      <p>Your single biggest category is <strong>${top.name}</strong> (${top.val.toFixed(1)} t/yr). Cutting the top source in half saves <strong>${(top.val / 2).toFixed(1)} t/yr</strong> — far more than micro-gestures like turning off phone chargers or skipping plastic bags (~0.02 t/yr).</p>`;
  }

  ["#carbon-diet", "#car-km", "#car-mode", "#flights", "#home-grid"].forEach(sel => {
    document.querySelector(sel).addEventListener("input", () => { tracker.hit(sel); draw(); });
    document.querySelector(sel).addEventListener("change", () => { tracker.hit(sel); draw(); });
  });
  document.querySelector("#carbon-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  draw();
}

function probabilityMachine(ctx) {
  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Probability experiment
        <select id="prob-type">
          <option value="monty">Monty Hall (Switch vs Stay)</option>
          <option value="birthday">Birthday Paradox (Group match odds)</option>
          <option value="coins">Coin Flips &amp; Random Streaks</option>
          <option value="dice">Dice &amp; Law of Large Numbers</option>
        </select>
      </label>
      <label class="control" id="room-wrap" hidden>Room size (<span id="prob-room-out">23</span> people)
        <input id="prob-room" type="range" min="5" max="65" value="23">
      </label>
      <label class="control">Trials to simulate
        <select id="prob-trials">
          <option value="100">100 trials (noisy!)</option>
          <option value="1000" selected>1,000 trials</option>
          <option value="10000">10,000 trials (converged)</option>
        </select>
      </label>
      <button class="button button-secondary" id="prob-run" type="button">Run Simulation</button>
      <button class="button button-primary" id="prob-complete" type="button" disabled>Complete Lab</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="meter-grid" id="prob-result"></div>
      <div class="aha-callout" id="prob-aha" style="margin-top:14px"></div>
    </div>
  `, {
    sourceKey: "science",
    prompt: "Run at least 3 different probability experiments and watch observed frequencies converge toward theory.",
    statusText: "0 / 3 experiments run"
  });

  const tracker = ctx.createTracker({ required: 3, label: "experiments run", buttonSelector: "#prob-complete" });
  const typeEl = document.querySelector("#prob-type");
  const roomWrap = document.querySelector("#room-wrap");
  const roomInput = document.querySelector("#prob-room");

  function run() {
    const type = typeEl.value;
    const trials = +document.querySelector("#prob-trials").value;
    tracker.hit(type);

    if (type === "monty") {
      let stayWins = 0;
      let switchWins = 0;
      for (let i = 0; i < trials; i++) {
        const prize = Math.floor(Math.random() * 3);
        const pick = Math.floor(Math.random() * 3);
        if (pick === prize) stayWins++;
        else switchWins++;
      }
      document.querySelector("#prob-result").innerHTML = `
        <div class="meter"><strong>${((switchWins / trials) * 100).toFixed(2)}%</strong>Switch Door Win Rate<small>Theoretical: 66.67% (2/3)</small></div>
        <div class="meter"><strong>${((stayWins / trials) * 100).toFixed(2)}%</strong>Stay Door Win Rate<small>Theoretical: 33.33% (1/3)</small></div>
        <div class="meter"><strong>${trials.toLocaleString()}</strong>Simulated games<small>Switching wins ~2× as often!</small></div>`;
      document.querySelector("#prob-aha").innerHTML = `<p class="eyebrow">Why switching doubles your odds</p><p>Your first pick only hits the prize 1/3 of the time. In the 2/3 of games where you initially missed, the host MUST reveal the other empty goat door — concentrating all 2/3 probability onto the single remaining closed door.</p>`;
    } else if (type === "birthday") {
      const n = +roomInput.value;
      document.querySelector("#prob-room-out").textContent = n;
      let matches = 0;
      for (let i = 0; i < trials; i++) {
        const seen = new Set();
        for (let k = 0; k < n; k++) {
          const b = Math.floor(Math.random() * 365);
          if (seen.has(b)) { matches++; break; }
          seen.add(b);
        }
      }
      let pNo = 1;
      for (let k = 0; k < n; k++) pNo *= (365 - k) / 365;
      const theo = (1 - pNo) * 100;
      const pairs = (n * (n - 1)) / 2;
      document.querySelector("#prob-result").innerHTML = `
        <div class="meter"><strong>${((matches / trials) * 100).toFixed(2)}%</strong>Observed match rate<small>Across ${trials.toLocaleString()} random rooms</small></div>
        <div class="meter"><strong>${theo.toFixed(2)}%</strong>Exact mathematical odds<small>For ${n} people</small></div>
        <div class="meter"><strong>${pairs.toLocaleString()}</strong>Distinct pairs compared<small>n(n−1)/2 growth</small></div>`;
      document.querySelector("#prob-aha").innerHTML = `<p class="eyebrow">Why 23 people beats 50%</p><p>With ${n} people, there are <strong>${pairs.toLocaleString()} pairs</strong> that could collide. Try comparing 100 trials vs 10,000 trials to see sample noise vanish!</p>`;
    } else if (type === "coins") {
      let heads = 0;
      let curStreak = 0;
      let maxStreak = 0;
      let prev = -1;
      for (let i = 0; i < trials; i++) {
        const flip = Math.random() < 0.5 ? 1 : 0;
        if (flip === 1) heads++;
        if (flip === prev) curStreak++;
        else { curStreak = 1; prev = flip; }
        if (curStreak > maxStreak) maxStreak = curStreak;
      }
      document.querySelector("#prob-result").innerHTML = `
        <div class="meter"><strong>${((heads / trials) * 100).toFixed(2)}%</strong>Heads observed<small>Theoretical: 50.00%</small></div>
        <div class="meter"><strong>${maxStreak} in a row</strong>Longest streak seen!<small>In ${trials.toLocaleString()} fair flips</small></div>
        <div class="meter"><strong>${Math.abs(heads - trials / 2).toLocaleString()}</strong>Flips away from 50%<small>Absolute drift grows, % shrinks</small></div>`;
      document.querySelector("#prob-aha").innerHTML = `<p class="eyebrow">Clumpiness of true randomness</p><p>Even in 100% fair flips, a longest streak of <strong>${maxStreak} identical flips in a row</strong> appeared naturally! Humans faking randomness avoid streaks — exposing fake data instantly.</p>`;
    } else {
      let sixes = 0;
      let sum = 0;
      for (let i = 0; i < trials; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        if (roll === 6) sixes++;
        sum += roll;
      }
      document.querySelector("#prob-result").innerHTML = `
        <div class="meter"><strong>${((sixes / trials) * 100).toFixed(2)}%</strong>Rolled a 6<small>Theoretical: 16.67% (1/6)</small></div>
        <div class="meter"><strong>${(sum / trials).toFixed(3)}</strong>Mean roll value<small>Theoretical expected value: 3.500</small></div>
        <div class="meter"><strong>${trials.toLocaleString()}</strong>Independent dice rolls<small>Switch 100 vs 10,000 trials!</small></div>`;
      document.querySelector("#prob-aha").innerHTML = `<p class="eyebrow">Law of Large Numbers</p><p>At 100 trials, rolling a 6 easily swings from 10% to 24%. At 10,000 trials, the average locks tightly onto <strong>16.67%</strong> and mean <strong>3.50</strong> — not because dice remember past rolls, but because large samples drown out noise.</p>`;
    }
  }

  typeEl.addEventListener("change", () => {
    roomWrap.hidden = typeEl.value !== "birthday";
    run();
  });
  roomInput.addEventListener("input", () => {
    document.querySelector("#prob-room-out").textContent = roomInput.value;
  });
  roomInput.addEventListener("change", run);
  document.querySelector("#prob-run").addEventListener("click", run);
  document.querySelector("#prob-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  run();
}

function evolutionPlayground(ctx) {
  let gen = 0;
  let counts = [20, 20, 20]; // [Camouflaged/Light, Medium, Bold/Heavy]

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Environment &amp; Selection Pressure
        <select id="evo-env">
          <option value="forest">Clean Pale Birch Bark (Favors Pale)</option>
          <option value="soot">Soot-Darkened Bark (Favors Dark)</option>
          <option value="neutral">No Predation (Pure Genetic Drift!)</option>
        </select>
      </label>
      <label class="control">Population size (<span id="evo-pop-out">60</span> — small = stronger drift!)
        <input id="evo-pop" type="range" min="12" max="150" step="6" value="60">
      </label>
      <label class="control">Mutation rate
        <select id="evo-mut">
          <option value="0.01">Low (1%)</option>
          <option value="0.06" selected>Moderate (6%)</option>
          <option value="0.18">High (18%)</option>
        </select>
      </label>
    </div>
    <div class="experience-stage block-stage">
      <div class="chart-bars" id="evo-bars"></div>
      <div class="meter-grid" id="evo-meters" style="margin-top:14px"></div>
      <div class="aha-callout" id="evo-aha"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="evo-next" type="button">Advance +5 Generations</button>
      <button class="button button-secondary" id="evo-reset-pop" type="button">Reset Equal Mix</button>
      <button class="button button-primary" id="evo-complete" type="button" disabled>Complete Evolution Lab</button>
    </div>
    <div class="feedback">Model note: simulates discrete-generation Wright-Fisher selection, mutation, and sampling drift on one trait — real genomes involve thousands of interacting genes and shifting niches.</div>
  `, {
    sourceKey: "biology",
    prompt: "Run at least 3 generation cycles and test switching environments (or shrinking population size to see genetic drift).",
    statusText: "0 / 3 experiments run",
    onReset() { resetPop(); }
  });

  const tracker = ctx.createTracker({ required: 3, label: "experiments run", buttonSelector: "#evo-complete" });

  function totalPop() { return counts[0] + counts[1] + counts[2]; }

  function resetPop() {
    const N = +document.querySelector("#evo-pop").value;
    document.querySelector("#evo-pop-out").textContent = N;
    const each = Math.floor(N / 3);
    counts = [each, each, N - each * 2];
    gen = 0;
    draw();
  }

  function stepGenerations(steps = 5) {
    const env = document.querySelector("#evo-env").value;
    const N = +document.querySelector("#evo-pop").value;
    const mut = +document.querySelector("#evo-mut").value;

    const fitness = env === "forest" ? [1.35, 1.0, 0.65]
      : env === "soot" ? [0.65, 1.0, 1.35]
      : [1.0, 1.0, 1.0];

    for (let g = 0; g < steps; g++) {
      const weights = counts.map((c, i) => c * fitness[i]);
      const sumW = weights[0] + weights[1] + weights[2] || 1;
      const probs = weights.map(w => w / sumW);

      const next = [0, 0, 0];
      for (let ind = 0; ind < N; ind++) {
        const r = Math.random();
        let trait = r < probs[0] ? 0 : r < probs[0] + probs[1] ? 1 : 2;
        if (Math.random() < mut) {
          trait = Math.floor(Math.random() * 3);
        }
        next[trait]++;
      }
      counts = next;
      gen++;
    }
    tracker.hit(`gen-${gen}`);
    draw();
  }

  function draw() {
    const N = totalPop() || 1;
    const env = document.querySelector("#evo-env").value;
    const labels = ["Pale Wing", "Spotted", "Dark Wing"];
    const colors = ["#9eb89e", "#6d8f72", "#2f4736"];

    document.querySelector("#evo-bars").innerHTML = counts.map((c, i) => {
      const pct = Math.round((c / N) * 100);
      return `<div class="chart-bar" style="height:${Math.max(12, pct)}%;background:${colors[i]}"><span>${pct}%</span><span>${labels[i]} (${c})</span></div>`;
    }).join("");

    document.querySelector("#evo-meters").innerHTML = `
      <div class="meter"><strong>Gen ${gen}</strong>Generations elapsed<small>Population N = ${N}</small></div>
      <div class="meter"><strong>${Math.round((counts[0] / N) * 100)}%</strong>Pale moths<small>${counts[0]} individuals</small></div>
      <div class="meter"><strong>${Math.round((counts[1] / N) * 100)}%</strong>Spotted moths<small>${counts[1]} individuals</small></div>
      <div class="meter"><strong>${Math.round((counts[2] / N) * 100)}%</strong>Dark moths<small>${counts[2]} individuals</small></div>`;

    let msg = "";
    if (env === "neutral") {
      msg = N <= 24
        ? "<strong>Genetic drift in action!</strong> With zero selection advantage, tiny population size (N=" + N + ") causes wild random swings — traits can disappear purely by sampling luck."
        : "With equal fitness across traits, larger populations preserve diversity while drifting slowly.";
    } else if (env === "forest") {
      msg = "<strong>Pale camouflage favored:</strong> Birds spot dark moths easily on pale bark, shifting frequencies toward pale — switch to 'Soot-Darkened Bark' to watch natural selection reverse direction!";
    } else {
      msg = "<strong>Industrial melanism (soot bark):</strong> Dark wings evade predators better on darkened trunks — just like Britain's peppered moths during the 1800s.";
    }
    document.querySelector("#evo-aha").innerHTML = `<p class="eyebrow">Evolutionary mechanism</p><p>${msg}</p>`;
  }

  document.querySelector("#evo-pop").addEventListener("input", () => {
    tracker.hit("pop");
    resetPop();
  });
  document.querySelector("#evo-env").addEventListener("change", e => {
    tracker.hit(`env-${e.target.value}`);
    draw();
  });
  document.querySelector("#evo-next").addEventListener("click", () => stepGenerations(5));
  document.querySelector("#evo-reset-pop").addEventListener("click", resetPop);
  document.querySelector("#evo-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  resetPop();
}

function couldSurvive(ctx) {
  const envProfiles = {
    Desert: {
      drain: { water: -14, food: -4, temp: -6, energy: -4 },
      fact: "Intense dry heat forces rapid evaporative sweating (~1+ L/hr in sun) — shade and water conservation decide survival.",
      actionNotes: {
        water: "Dug to shaded damp sand & condensed morning dew (+26 water, -8 energy).",
        food: "Foraged prickly pear & seeds at dusk (+20 food, -6 energy).",
        shelter: "Built sun-shade tarp to cut sweat loss (+22 thermal comfort, -7 energy).",
        rest: "Rested in shade during peak noon heat (+22 energy, -3 water)."
      }
    },
    Arctic: {
      drain: { water: -7, food: -6, temp: -14, energy: -4 },
      fact: "Freezing wind strips heat fast, while dry cold air steals moisture with every breath — shelter & calories are critical.",
      actionNotes: {
        water: "Melted clean snow carefully without chilling core (+22 water, -7 energy).",
        food: "Found high-fat emergency rations to fuel shivering (+24 food, -6 energy).",
        shelter: "Packed windproof snow trench (+28 core warmth, -9 energy).",
        rest: "Conserved heat inside insulated shelter (+22 energy, -4 warmth)."
      }
    },
    Rainforest: {
      drain: { water: -11, food: -5, temp: -6, energy: -9 },
      fact: "100% humidity stops sweat from evaporating cleanly, while untreated warm water carries pathogens.",
      actionNotes: {
        water: "Collected rainwater and boiled/purified stream water (+25 water, -7 energy).",
        food: "Harvested safe starch roots & fruit (+22 food, -6 energy).",
        shelter: "Raised dry hammock above damp insects (+22 thermal comfort, -8 energy).",
        rest: "Rested out of afternoon downpour (+24 energy, -4 temp)."
      }
    },
    Mountain: {
      drain: { water: -9, food: -6, temp: -12, energy: -8 },
      fact: "Thin high-altitude air forces faster breathing (losing water) while wind chill and steep terrain burn calories.",
      actionNotes: {
        water: "Filtered glacial meltwater (+24 water, -7 energy).",
        food: "Ate dense energy carbohydrates for altitude (+22 food, -6 energy).",
        shelter: "Found rock windbreak away from ridge (+26 thermal comfort, -8 energy).",
        rest: "Paced breathing to acclimatize (+24 energy, -4 warmth)."
      }
    },
    Grassland: {
      drain: { water: -11, food: -7, temp: -7, energy: -5 },
      fact: "Open plains give clear sightlines yet almost zero midday shade or natural wind cover.",
      actionNotes: {
        water: "Located seasonal creek & filtered water (+24 water, -7 energy).",
        food: "Gathered edible tubers & grains (+22 food, -6 energy).",
        shelter: "Wove grass windbreak and sun canopy (+24 thermal comfort, -7 energy).",
        rest: "Recovered during cooler twilight (+22 energy, -4 water)."
      }
    },
    Island: {
      drain: { water: -13, food: -6, temp: -6, energy: -5 },
      fact: "Surrounded by 3.5% salt seawater — drinking ocean water accelerates dehydration by forcing kidneys to flush salt.",
      actionNotes: {
        water: "Built solar still & caught rain (+25 water, -8 energy).",
        food: "Gathered coastal shellfish & coconut (+23 food, -6 energy).",
        shelter: "Anchored palm lean-to above high-tide line (+22 thermal comfort, -7 energy).",
        rest: "Rested out of midday UV glare (+22 energy, -4 water)."
      }
    }
  };

  const environments = Object.keys(envProfiles);
  const state = { water: 68, food: 68, temp: 68, energy: 72 };
  let selected = null, turn = 1, finished = false, score = 0;
  const maxTurns = 8;

  ctx.shell(`
    <section class="survival-layout">
      <div class="survival-toolbar">
        <label for="survive-env">Environment
          <select id="survive-env">${environments.map(e => `<option>${e}</option>`).join("")}</select>
        </label>
        <div class="turn-status"><strong id="turn-count">Turn 1 / ${maxTurns}</strong><span id="survival-score">Score 0</span></div>
      </div>
      <div class="environment-preview" id="survive-preview">${ctx.environmentPhotoMarkup("Desert", { base: "../../", className: "environment-photo", loading: "eager" })}</div>
      <section class="resource-section"><p class="eyebrow">Physiological meters</p><div class="resource-grid" id="survive-meters"></div></section>
      <section class="action-section"><p class="eyebrow">Choose one priority this turn</p><div class="survival-actions">
        <button type="button" class="survival-choice" data-act="water"><strong>Secure Safe Water</strong><span>Hydration &amp; purification; spends energy.</span></button>
        <button type="button" class="survival-choice" data-act="food"><strong>Gather Calories</strong><span>Fuel metabolism; spends energy.</span></button>
        <button type="button" class="survival-choice" data-act="shelter"><strong>Build Shelter</strong><span>Cut wind chill, sun heat, &amp; sweat loss.</span></button>
        <button type="button" class="survival-choice" data-act="rest"><strong>Rest &amp; Pace</strong><span>Restore energy while environment drains slowly.</span></button>
      </div></section>
      <div class="aha-callout" id="survive-feedback" aria-live="polite"><p class="eyebrow">Desert biome physics</p><p>${envProfiles.Desert.fact}</p></div>
      <div class="game-primary"><button type="button" class="button button-primary" id="confirm-action" disabled>Confirm Turn Action</button></div>
      <div class="results-screen" id="survive-results" hidden></div>
    </section>
    <div class="feedback">Educational simulation only: models simplified human hydration, thermoregulation, and caloric trade-offs — never real wilderness safety training.</div>
  `, {
    sourceKey: "earth",
    prompt: "Survive all 8 turns by countering each biome's dominant physiological drain without letting any meter hit zero.",
    statusText: "Turn 1 / 8",
    onReset() { resetGame(); }
  });

  const initialCover = document.querySelector(".experiment-cover");
  if (initialCover) initialCover.innerHTML = ctx.environmentPhotoMarkup("Desert", { base: "../../", className: "environment-photo", loading: "eager" });

  function draw() {
    const labels = { water: "Hydration", food: "Calories", temp: "Core Temp", energy: "Energy" };
    document.querySelector("#survive-meters").innerHTML = Object.entries(state).map(([k, v]) => {
      const level = Math.round(v);
      return `<div class="resource-meter"><div><strong>${level}%</strong><span>${labels[k]}</span></div><div class="progress-track"><div class="progress-fill ${level < 28 ? "critical" : ""}" style="width:${level}%"></div></div></div>`;
    }).join("");
    document.querySelector("#turn-count").textContent = `Turn ${turn} / ${maxTurns}`;
    document.querySelector("#survival-score").textContent = `Score ${score}`;
  }

  function resetGame() {
    Object.assign(state, { water: 68, food: 68, temp: 68, energy: 72 });
    selected = null; turn = 1; finished = false; score = 0;
    const env = document.querySelector("#survive-env").value;
    document.querySelector("#survive-results").hidden = true;
    document.querySelectorAll(".survival-choice").forEach(b => b.classList.remove("selected"));
    document.querySelector("#confirm-action").disabled = true;
    document.querySelector("#survive-feedback").innerHTML = `<p class="eyebrow">${env} biome physics</p><p>${envProfiles[env].fact}</p>`;
    draw();
  }

  document.querySelector("#survive-env").addEventListener("change", e => {
    const env = e.target.value;
    document.querySelector("#survive-preview").innerHTML = ctx.environmentPhotoMarkup(env, { base: "../../", className: "environment-photo", loading: "eager" });
    const cover = document.querySelector(".experiment-cover");
    if (cover) cover.innerHTML = ctx.environmentPhotoMarkup(env, { base: "../../", className: "environment-photo", loading: "eager" });
    resetGame();
  });

  document.querySelectorAll(".survival-choice").forEach(b => b.addEventListener("click", () => {
    if (finished) return;
    selected = b.dataset.act;
    document.querySelectorAll(".survival-choice").forEach(x => x.classList.toggle("selected", x === b));
    document.querySelector("#confirm-action").disabled = false;
  }));

  document.querySelector("#confirm-action").addEventListener("click", () => {
    if (!selected || finished) return;
    const env = document.querySelector("#survive-env").value;
    const prof = envProfiles[env];

    // Apply environmental drain first
    Object.entries(prof.drain).forEach(([k, dv]) => { state[k] += dv; });

    // Apply chosen action
    if (selected === "water") { state.water += 25; state.energy -= 7; }
    else if (selected === "food") { state.food += 23; state.energy -= 6; }
    else if (selected === "shelter") { state.temp += 25; state.energy -= 8; }
    else if (selected === "rest") { state.energy += 24; }

    Object.keys(state).forEach(k => { state[k] = Math.max(0, Math.min(100, state[k])); });

    const failedKey = Object.keys(state).find(k => state[k] <= 0);
    const survivedTurn = !failedKey;
    if (survivedTurn) score += 15 + Math.round(Math.min(...Object.values(state)) * 0.2);

    document.querySelector("#survive-feedback").innerHTML = `
      <p class="eyebrow">Turn ${turn} outcome · ${env}</p>
      <p>${prof.actionNotes[selected]} ${failedKey ? `<strong>Critical failure:</strong> ${failedKey} hit 0% under ${env} conditions.` : ""}</p>`;

    selected = null;
    document.querySelectorAll(".survival-choice").forEach(x => x.classList.remove("selected"));
    document.querySelector("#confirm-action").disabled = true;

    if (failedKey || turn >= maxTurns) {
      finished = true;
      const won = !failedKey && turn >= maxTurns;
      const res = document.querySelector("#survive-results");
      res.hidden = false;
      res.innerHTML = `
        <p class="eyebrow">${won ? "Simulation Survived" : "Physiological Limit Reached"}</p>
        <h2>${won ? `You balanced ${env} physics through all 8 turns!` : `${failedKey.toUpperCase()} dropped to zero on turn ${turn}.`}</h2>
        <p>Turns completed: ${turn} / ${maxTurns} · Final Score: ${score}</p>
        <div class="results-actions">
          <button type="button" class="button button-primary" id="survival-play-again">Play Again</button>
          <a class="button button-secondary" href="../../">Explore More</a>
        </div>`;
      document.querySelector("#survival-play-again").addEventListener("click", resetGame);
      if (won) ctx.complete();
    } else {
      turn++;
      const pill = document.querySelector("#exp-status-pill");
      if (pill && !ctx.loadProgress().completed[ctx.experiment.id]) pill.textContent = `Turn ${turn} / ${maxTurns}`;
    }
    draw();
  });
  draw();
}

function earthMysteries(ctx) {
  const mysteries = [
    {
      title: "Dark Matter & Dark Energy (~95% of Cosmos)",
      domain: "Cosmology",
      known: "Ordinary atomic matter makes up only ~5% of the universe's energy-mass density (~27% dark matter, ~68% dark energy).",
      evidence: "Flat galaxy rotation curves, gravitational lensing arcs around galaxy clusters, Type Ia supernovae acceleration, and Planck CMB ripples.",
      hypotheses: "WIMPs, axions, or sterile neutrinos for dark matter; vacuum energy (cosmological constant Λ) or evolving quintessence for dark energy.",
      unknown: "The actual particle identity of dark matter and why dark energy's density has its tiny observed value.",
      active: "Euclid & Roman space telescopes, underground xenon detectors, and CERN particle searches."
    },
    {
      title: "Origin of Life (Abiogenesis)",
      domain: "Astrobiology & Chemistry",
      known: "Microbial life appeared on Earth remarkably early (~3.7–4.1 billion years ago), and amino acids + nucleobases form naturally without life.",
      evidence: "Carbon isotope ratios in ancient zircons/rocks, stromatolite fossils, and organic molecules delivered inside carbonaceous meteorites.",
      hypotheses: "RNA World (self-replicating RNA before DNA/proteins), alkaline hydrothermal vent metabolism-first, and wet-dry tidal cycling.",
      unknown: "How non-living chemistry crossed the threshold into error-correcting genetic heredity inside a cell membrane.",
      active: "Prebiotic lab synthesis, Mars Sample Return biosignature checks, and ocean-world plume missions (Europa Clipper)."
    },
    {
      title: "Deep Ocean & Chemosynthetic Worlds",
      domain: "Earth & Marine Science",
      known: "Over 65% of Earth's surface lies beneath deep oceans hosting ecosystems powered by chemical energy rather than sunlight.",
      evidence: "Hydrothermal vent tubeworms, giant hadal amphipods surviving >1,000 atm pressure, and sonar bathymetry gaps.",
      hypotheses: "Vast deep-crustal microbial biospheres beneath ocean floors may rival surface biomass in genetic novelty.",
      unknown: "Most deep-sea biodiversity, abyssal carbon cycling rates, and full high-resolution seafloor topography.",
      active: "Autonomous AUV fleets, Seabed 2030 mapping, and DNA metabarcoding of abyssal water samples."
    },
    {
      title: "Consciousness (The Hard Problem)",
      domain: "Neuroscience & Philosophy",
      known: "~86 billion neurons and ~100 trillion synapses correlate measurably with perception, attention, anesthesia, and wakefulness.",
      evidence: "fMRI, single-neuron recordings, split-brain studies, and reproducible neural markers separating conscious from unconscious states.",
      hypotheses: "Global Neuronal Workspace Theory, Integrated Information Theory (IIT), and Higher-Order / Predictive Processing models.",
      unknown: "Why electrochemical firing produces subjective felt experience ('what it feels like' to see red or feel joy), and which animals share it.",
      active: "Adversarial multi-lab neuroscience collaborations testing competing predictions head-to-head."
    },
    {
      title: "Origin of Complex Cells (Eukaryogenesis)",
      domain: "Evolutionary Biology",
      known: "Every plant, fungus, and animal descends from one rare merger ~1.8–2B years ago when an archaeon engulfed an energy-producing bacterium (mitochondria).",
      evidence: "Mitochondria still keep their own circular DNA and bacterial-style ribosomes inside every one of your cells.",
      hypotheses: "Syntrophy (hydrogen-trading) between Asgard archaea and alphaproteobacteria gradually locked into permanent symbiosis.",
      unknown: "Why complex cells appear to have arisen only once in 4 billion years while simple bacteria flourished everywhere.",
      active: "Culturing deep-sea Asgard archaea (like Lokiarchaeota) to watch how complex cellular machinery evolved."
    }
  ];

  let active = 0;

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="choice-grid">
        ${mysteries.map((m, i) => `
          <button type="button" class="choice mystery-choice ${i === 0 ? "selected" : ""}" data-i="${i}">
            <span class="tag-pill mechanism">${m.domain}</span>
            <strong style="margin-top:8px">${m.title}</strong>
          </button>`).join("")}
      </div>
      <div class="choice-grid" id="mystery-detail" style="margin-top:16px"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="mystery-complete" type="button" disabled>Finish Frontier Explorer</button>
    </div>
  `, {
    sourceKey: "science",
    prompt: "Explore at least 4 frontiers to separate established evidence from leading hypotheses and active experiments.",
    statusText: "1 / 4 mysteries explored"
  });

  const tracker = ctx.createTracker({ required: 4, label: "mysteries explored", buttonSelector: "#mystery-complete" });
  tracker.hit(0);

  function render() {
    const m = mysteries[active];
    document.querySelectorAll(".mystery-choice").forEach((b, i) => b.classList.toggle("selected", i === active));
    document.querySelector("#mystery-detail").innerHTML = `
      <div class="choice"><span class="tag-pill">1. Established</span><strong style="margin-top:8px">What science knows</strong><span>${m.known}</span></div>
      <div class="choice"><span class="tag-pill">2. Evidence</span><strong style="margin-top:8px">Key observations</strong><span>${m.evidence}</span></div>
      <div class="choice"><span class="tag-pill mechanism">3. Leading ideas</span><strong style="margin-top:8px">Competing hypotheses</strong><span>${m.hypotheses}</span></div>
      <div class="choice"><span class="tag-pill misconception">4. Open edge</span><strong style="margin-top:8px">What remains unknown</strong><span>${m.unknown}</span></div>
      <div class="choice"><span class="tag-pill perspective">5. Active research</span><strong style="margin-top:8px">What scientists test now</strong><span>${m.active}</span></div>`;
  }

  document.querySelectorAll(".mystery-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      active = +btn.dataset.i;
      tracker.hit(active);
      render();
    });
  });
  document.querySelector("#mystery-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

export const implementations = {
  "your-carbon-budget": carbonBudget,
  "probability-machine": probabilityMachine,
  "evolution-playground": evolutionPlayground,
  "could-you-survive": couldSurvive,
  "earths-biggest-mysteries": earthMysteries
};
