function animalKingdom(ctx) {
  const species = [
    { name: "Blue whale", group: "Mammal", massKg: 150000, lenM: 28, lifeYr: 85, status: "Endangered",
      sense: "Low-frequency calls travel hundreds of km underwater",
      tradeoff: "Largest animal ever known; ~180 kg heart beats 2–8 bpm on deep dives, needs ~4 tonnes of krill daily in summer.",
      role: "Pumps iron-rich nutrients to ocean surfaces, boosting carbon-absorbing phytoplankton." },
    { name: "Etruscan shrew", group: "Mammal", massKg: 0.0018, lenM: 0.04, lifeYr: 2, status: "Least Concern",
      sense: "Hyper-sensitive facial whiskers hunt insects in total darkness",
      tradeoff: "Smallest mammal by mass; heart beats ~1,200–1,500 bpm and must eat up to 2× its body weight daily or starve in hours.",
      role: "Voracious nocturnal insect controller in Mediterranean scrub." },
    { name: "African savanna elephant", group: "Mammal", massKg: 6000, lenM: 6.5, lifeYr: 65, status: "Endangered",
      sense: "Detects seismic infrasound vibrations through sensitive foot pads",
      tradeoff: "Pillar-like legs and 22-month gestation support huge brains and social memory, but slow breeding makes poaching recovery slow.",
      role: "Keystone ecosystem engineer that opens savanna clearings and disperses large tree seeds." },
    { name: "Cheetah", group: "Mammal", massKg: 52, lenM: 1.4, lifeYr: 12, status: "Vulnerable",
      sense: "Binocular daytime vision with dark tear-stripe glare reducers",
      tradeoff: "Hits ~93–105 km/h in 3 seconds, but sacrificed jaw power and endurance; often yields kills to lions or hyenas.",
      role: "Diurnal open-savanna pursuit specialist regulating medium gazelle populations." },
    { name: "Peregrine falcon", group: "Bird", massKg: 0.9, lenM: 0.45, lifeYr: 15, status: "Least Concern",
      sense: "8× sharper spatial acuity than humans; spots prey >3 km away",
      tradeoff: "Bony nostril baffles slow >320 km/h dive airflow so lungs don't rupture; lightweight bones trade heavy strength for speed.",
      role: "Cosmopolitan aerial apex predator recovered strongly after DDT bans." },
    { name: "Bar-headed goose", group: "Bird", massKg: 2.5, lenM: 0.75, lifeYr: 20, status: "Least Concern",
      sense: "Magnetic and visual landscape navigation across mountain passes",
      tradeoff: "High-oxygen-affinity hemoglobin and unidirectional lungs allow flapping over 7,000 m Himalayan peaks where sea-level mammals pass out.",
      role: "Long-distance wetland grazer linking South Asian and Central Asian ecosystems." },
    { name: "Arctic tern", group: "Bird", massKg: 0.11, lenM: 0.35, lifeYr: 30, status: "Least Concern",
      sense: "Tracks global sun compasses and ocean wind patterns",
      tradeoff: "Flies ~70,000–90,000 km annually from Arctic to Antarctic and back — experiencing more daylight than almost any creature.",
      role: "Polar marine surface feeder connecting hemispheres." },
    { name: "Greenland shark", group: "Fish", massKg: 900, lenM: 5.0, lifeYr: 350, status: "Vulnerable",
      sense: "Electroreception and sharp smell compensate for parasitic eye damage",
      tradeoff: "Frigid -1 to 5°C waters slow metabolism to ~1 cm/year growth; reaches maturity around ~150 years and lives 250–400+ years.",
      role: "Slow-cruising deep Arctic predator and scavenger." },
    { name: "Great white shark", group: "Fish", massKg: 1100, lenM: 5.2, lifeYr: 70, status: "Vulnerable",
      sense: "Ampullae of Lorenzini detect micro-volt bioelectric muscle fields",
      tradeoff: "Regional endothermy keeps swimming muscles warmer than cold seas, raising burst power at higher calorie cost.",
      role: "Apex marine regulator shaping seal and sea-lion foraging behavior." },
    { name: "Common octopus", group: "Invertebrate", massKg: 4.5, lenM: 0.8, lifeYr: 2, status: "Least Concern",
      sense: "Chemotactile suckers taste everything they touch; skin senses light",
      tradeoff: "~500 million neurons (two-thirds inside its 8 arms!) solve puzzles and camouflage instantly, yet life ends right after one brood.",
      role: "Smart, adaptable benthic predator of crabs and mollusks." },
    { name: "Peacock mantis shrimp", group: "Invertebrate", massKg: 0.09, lenM: 0.15, lifeYr: 6, status: "Least Concern",
      sense: "12–16 photoreceptor types + polarized light detection",
      tradeoff: "Spring-loaded club strikes at ~80 km/h creating cavitation bubbles; barcode-like color eyes prioritize instant speed over fine hue blending.",
      role: "Reef crevice predator cracking hard-shelled mollusks." },
    { name: "Leafcutter ant", group: "Invertebrate", massKg: 0.00001, lenM: 0.01, lifeYr: 1, status: "Least Concern",
      sense: "Pheromone trails coordinate colonies of millions",
      tradeoff: "Individual ants weigh milligrams, yet colonies farm subterranean fungus gardens and prune more tropical foliage than mammal herds.",
      role: "Major tropical nutrient cycler and soil aerator." },
    { name: "Komodo dragon", group: "Reptile", massKg: 70, lenM: 2.6, lifeYr: 30, status: "Endangered",
      sense: "Forked tongue samples airborne molecules in stereo via Jacobson's organ",
      tradeoff: "Ectothermic metabolism lets dragons survive weeks between big meals on dry Indonesian islands, aided by anticoagulant venom.",
      role: "Largest living lizard and island apex scavenger-predator." },
    { name: "Emperor penguin", group: "Bird", massKg: 30, lenM: 1.15, lifeYr: 20, status: "Near Threatened",
      sense: "Counter-current heat exchangers in flippers and feet preserve warmth",
      tradeoff: "Dives past 500 m for 20+ minutes and fasts up to 4 months incubating eggs in -40°C polar darkness; awkward on land.",
      role: "Antarctic sea-ice predator dependent on stable seasonal ice." },
    { name: "Sea otter", group: "Mammal", massKg: 28, lenM: 1.25, lifeYr: 18, status: "Endangered",
      sense: "Sensitive paws crack shellfish with rock tools",
      tradeoff: "Lacks insulating blubber — relies on Earth's densest fur (~150,000 hairs/cm²) and burns ~25% of body weight in food daily.",
      role: "Keystone predator eating sea urchins so underwater kelp forests thrive." },
    { name: "Ruby-throated hummingbird", group: "Bird", massKg: 0.0034, lenM: 0.09, lifeYr: 5, status: "Least Concern",
      sense: "Sees ultraviolet nectar guides invisible to humans",
      tradeoff: "Wings beat ~50 times/sec for hovering; enters nightly torpor (dropping heart rate from ~1,200 to ~50 bpm) just to survive sleep.",
      role: "Precision pollinator coevolved with tubular red/orange flowers." }
  ];

  let selectedIdx = 0;
  let compareIdx = 1;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Search species
        <input id="animal-search" type="search" placeholder="e.g. whale, shrew, octopus, shark">
      </label>
      <label class="control">Group
        <select id="animal-group">
          <option>All</option><option>Mammal</option><option>Bird</option><option>Fish</option><option>Reptile</option><option>Invertebrate</option>
        </select>
      </label>
      <label class="control">Compare against
        <select id="animal-compare">${species.map((s, i) => `<option value="${i}" ${i === 1 ? "selected" : ""}>${s.name}</option>`).join("")}</select>
      </label>
      <button class="button button-primary" id="animal-complete" type="button" disabled>Finish Explorer</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="aha-callout" id="animal-spotlight" style="margin-top:0;margin-bottom:16px"></div>
      <div class="choice-grid" id="animal-list"></div>
    </div>
  `, {
    sourceKey: "biology",
    prompt: "Inspect at least 4 real species and compare their body mass, senses, and evolutionary trade-offs.",
    statusText: "1 / 4 species inspected"
  });

  const tracker = ctx.createTracker({ required: 4, label: "species inspected", buttonSelector: "#animal-complete" });
  tracker.hit(selectedIdx);

  function fmtMass(kg) {
    if (kg < 0.001) return `${(kg * 1e6).toFixed(1)} mg`;
    if (kg < 1) return `${(kg * 1000).toFixed(1)} g`;
    return `${kg.toLocaleString()} kg`;
  }

  function renderSpotlight() {
    const a = species[selectedIdx];
    const b = species[compareIdx];
    const ratio = a.massKg >= b.massKg ? a.massKg / b.massKg : b.massKg / a.massKg;
    const heavier = a.massKg >= b.massKg ? a.name : b.name;
    const lighter = a.massKg >= b.massKg ? b.name : a.name;
    document.querySelector("#animal-spotlight").innerHTML = `
      <p class="eyebrow">${a.group} · IUCN: ${a.status} · Typical lifespan ~${a.lifeYr} yrs</p>
      <p><strong>${a.name}</strong> (${fmtMass(a.massKg)}, ~${a.lenM} m) — <em>${a.sense}</em>.</p>
      <p style="margin-top:6px"><strong>Evolutionary trade-off:</strong> ${a.tradeoff}</p>
      <p style="margin-top:6px"><strong>Ecological role:</strong> ${a.role}</p>
      <p style="margin-top:8px;padding-top:8px;border-top:1px solid var(--line);color:var(--muted)">
        <strong>Comparison vs ${b.name}:</strong> ${heavier} outweighs ${lighter} by <strong>${ratio >= 100 ? Math.round(ratio).toLocaleString() : ratio.toFixed(1)}×</strong> (${fmtMass(a.massKg)} vs ${fmtMass(b.massKg)}).
      </p>`;
  }

  function renderList() {
    const term = document.querySelector("#animal-search").value.trim().toLowerCase();
    const grp = document.querySelector("#animal-group").value;
    const matches = species
      .map((s, idx) => ({ s, idx }))
      .filter(({ s }) => (!term || `${s.name} ${s.sense} ${s.role}`.toLowerCase().includes(term)) && (grp === "All" || s.group === grp));

    document.querySelector("#animal-list").innerHTML = matches.map(({ s, idx }) => `
      <button type="button" class="choice animal-choice ${idx === selectedIdx ? "selected" : ""}" data-idx="${idx}">
        <strong>${s.name}</strong>
        <span>${s.group} · ${fmtMass(s.massKg)}</span><br>
        <small>${s.status} · ~${s.lifeYr} yr lifespan</small>
      </button>`).join("") || `<div class="choice"><strong>No matching species</strong>Try clearing filters.</div>`;

    document.querySelectorAll(".animal-choice").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedIdx = +btn.dataset.idx;
        tracker.hit(selectedIdx);
        renderSpotlight();
        renderList();
      });
    });
  }

  document.querySelector("#animal-search").addEventListener("input", renderList);
  document.querySelector("#animal-group").addEventListener("change", renderList);
  document.querySelector("#animal-compare").addEventListener("change", e => {
    compareIdx = +e.target.value;
    tracker.hit(`cmp-${compareIdx}`);
    renderSpotlight();
  });
  document.querySelector("#animal-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  renderSpotlight();
  renderList();
}

function humanSizedAnimals(ctx) {
  const models = [
    { name: "Leafcutter ant", realLenM: 0.01, realMassKg: 0.00001, relLift: 20,
      physics: "Leg cross-section scales by k² while body weight explodes by k³ (~4.9 million×!). Its legs snap under its own weight, and passive tracheal air tubes suffocate internal tissues." },
    { name: "Flea", realLenM: 0.0025, realMassKg: 0.0000005, relLift: 100,
      physics: "A human-sized flea scales length by 680× (volume by 314 million×!). Muscle cross-section cannot keep up with mass, and without air drag protection a jump would shatter bones." },
    { name: "Etruscan shrew", realLenM: 0.04, realMassKg: 0.0018, relLift: 2,
      physics: "Scaling UP 42.5× drops surface-area-to-volume heat loss by 42.5× — so instead of starving every 2 hours at 1,200 bpm, a human-sized shrew's heart rate and calorie burn per kg plunge dramatically." },
    { name: "Cheetah", realLenM: 1.4, realMassKg: 52, relLift: 1.5,
      physics: "Already close to human mass (~1.2× linear scale), though shifting from 4-legged spinal spring to upright bipedal posture completely sacrifices gallop mechanics." },
    { name: "African elephant", realLenM: 6.5, realMassKg: 6000, relLift: 0.25,
      physics: "Shrinking DOWN to 1.7 m (k = 0.26) reduces weight to ~1/55th! Suddenly an elephant's thick pillar legs are massively overbuilt — its strength-to-weight ratio nearly quadruples, while it sheds heat ~3.8× faster." },
    { name: "Blue whale", realLenM: 28, realMassKg: 150000, relLift: 0.1,
      physics: "Shrinking from 28 m to 1.7 m reduces mass by ~4,460× (down to ~34 kg!). Yet surface area per kg jumps ~16× — a tiny human-sized whale in polar seas would freeze rapidly without huge metabolic increases." }
  ];

  let idx = 0;
  let customK = 10;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Choose species to scale to human height (1.7 m)
        <select id="human-animal">${models.map((m, i) => `<option value="${i}">${m.name} (${m.realLenM} m)</option>`).join("")}</select>
      </label>
      <label class="control">Interactive square-cube slider: Scale factor k = <span id="k-val">10×</span>
        <input id="k-range" type="range" min="0.2" max="100" step="0.2" value="10">
      </label>
      <button class="button button-primary" id="human-sized-finish" type="button" disabled>Finish Scaling Lab</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="meter-grid" id="human-meters"></div>
      <div class="aha-callout" id="human-callout"></div>
      <div class="feedback" id="k-demo" style="margin-top:14px"></div>
    </div>
  `, {
    sourceKey: "biology",
    prompt: "Inspect at least 3 animals at human size and test the Square-Cube multiplier slider.",
    statusText: "1 / 4 steps explored"
  });

  const tracker = ctx.createTracker({ required: 4, label: "steps explored", buttonSelector: "#human-sized-finish" });
  tracker.hit("0");

  function fmtKg(kg) {
    if (kg < 0.001) return `${(kg * 1e6).toFixed(1)} mg`;
    if (kg < 1) return `${(kg * 1000).toFixed(1)} g`;
    if (kg > 1e6) return `${(kg / 1000).toFixed(0)} tonnes`;
    return `${kg.toLocaleString(undefined, { maximumFractionDigits: 1 })} kg`;
  }

  function render() {
    const m = models[idx];
    const k = 1.7 / m.realLenM;
    const areaMult = k * k;
    const massMult = k * k * k;
    const scaledMass = m.realMassKg * massMult;
    const stressMult = k; // weight (k^3) / cross-section (k^2) = k

    document.querySelector("#human-meters").innerHTML = `
      <div class="meter"><strong>${fmtKg(m.realMassKg)}</strong>Actual ${m.name} mass<small>${m.realLenM} m natural length</small></div>
      <div class="meter"><strong>${k >= 1 ? `${k.toFixed(1)}×` : `${k.toFixed(2)}×`}</strong>Linear scale to 1.7 m<small>Surface area ×${areaMult >= 100 ? Math.round(areaMult).toLocaleString() : areaMult.toFixed(2)}</small></div>
      <div class="meter"><strong>${fmtKg(scaledMass)}</strong>Mass at 1.7 m (×k³)<small>Volume scales by ${massMult >= 100 ? Math.round(massMult).toLocaleString() : massMult.toFixed(2)}×</small></div>
      <div class="meter"><strong>${stressMult >= 1 ? `${stressMult.toFixed(1)}× more` : `${(1 / stressMult).toFixed(1)}× less`}</strong>Bone/leg stress<small>Relative strength scales as 1/k</small></div>`;

    document.querySelector("#human-callout").innerHTML = `
      <p class="eyebrow">Why geometry defeats simple scaling</p>
      <p>${m.physics}</p>`;

    document.querySelector("#k-val").textContent = `${customK}×`;
    document.querySelector("#k-demo").innerHTML = `<strong>General Square-Cube Calculator (k = ${customK}×):</strong> Multiplying any creature's height by <strong>${customK}×</strong> multiplies strength &amp; skin heat loss by <strong>${(customK * customK).toLocaleString(undefined, { maximumFractionDigits: 1 })}×</strong> (k²), while multiplying body weight by <strong>${(customK * customK * customK).toLocaleString(undefined, { maximumFractionDigits: 1 })}×</strong> (k³) — changing strength-to-weight ratio by <strong>${(1 / customK).toFixed(2)}×</strong>.`;
  }

  document.querySelector("#human-animal").addEventListener("change", e => {
    idx = +e.target.value;
    tracker.hit(`sp-${idx}`);
    render();
  });
  document.querySelector("#k-range").addEventListener("input", e => {
    customK = +e.target.value;
    tracker.hit("slider");
    render();
  });
  document.querySelector("#human-sized-finish").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function survivalSimulator(ctx) {
  const biomes = {
    Grassland: { k: 180, regrowth: 0.14, hunt: 0.018, note: "Open grass supports fast prey regrowth, though low cover exposes rabbits to foxes." },
    Forest: { k: 150, regrowth: 0.11, hunt: 0.012, note: "Trees and underbrush shelter prey, slowing capture rates and damping violent oscillations." },
    Tundra: { k: 100, regrowth: 0.075, hunt: 0.016, note: "Low primary productivity means lower carrying capacity and sharper boom-bust waves." },
    Wetland: { k: 210, regrowth: 0.16, hunt: 0.014, note: "Nutrient-rich wetland plants sustain dense populations when water stays stable." }
  };

  let running = false;
  let timer = null;
  let tick = 0;
  let preyPop = 80;
  let predPop = 12;
  let history = [];
  let mechNote = "Press Play to watch predator and prey populations respond to carrying capacity and hunting.";

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Biome (sets carrying capacity &amp; shelter)
        <select id="habitat">${Object.keys(biomes).map(b => `<option>${b}</option>`).join("")}</select>
      </label>
      <label class="control">Initial Rabbits (<span id="prey-init">80</span>)
        <input id="prey-count" type="range" min="20" max="180" value="80">
      </label>
      <label class="control">Initial Foxes (<span id="pred-init">12</span>)
        <input id="pred-count" type="range" min="2" max="35" value="12">
      </label>
    </div>
    <div class="experience-stage block-stage">
      <div class="canvas-wrap"><canvas id="eco-canvas"></canvas></div>
      <div class="meter-grid" id="eco-meters" style="margin-top:12px"></div>
      <div class="aha-callout" id="eco-feedback"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="eco-run" type="button">Play Simulation</button>
      <button class="button button-secondary" id="eco-drought" type="button">Trigger Drought (-35% vegetation)</button>
      <button class="button button-secondary" id="eco-wolf" type="button">Add 5 Foxes</button>
      <button class="button button-secondary" id="eco-reset" type="button">Reset</button>
      <button class="button button-primary" id="eco-complete" type="button" disabled>Finish Simulation</button>
    </div>
  `, {
    sourceKey: "biology",
    prompt: "Run the ecosystem for at least 30 ticks and test a biome switch or ecological shock (drought / predator surge).",
    statusText: "0 / 3 milestones",
    onReset() { clearInterval(timer); resetSim(); }
  });

  const tracker = ctx.createTracker({ required: 3, label: "milestones", buttonSelector: "#eco-complete" });
  const canvas = document.querySelector("#eco-canvas");
  const c2d = canvas.getContext("2d");
  let droughtPenalty = 1;

  function resetSim() {
    clearInterval(timer);
    running = false;
    document.querySelector("#eco-run").textContent = "Play Simulation";
    preyPop = +document.querySelector("#prey-count").value;
    predPop = +document.querySelector("#pred-count").value;
    tick = 0;
    droughtPenalty = 1;
    history = [{ prey: preyPop, pred: predPop }];
    mechNote = biomes[document.querySelector("#habitat").value].note;
    draw();
  }

  function step() {
    const b = biomes[document.querySelector("#habitat").value];
    const k = b.k * droughtPenalty;
    droughtPenalty = Math.min(1, droughtPenalty + 0.01);

    // Discrete logistic Lotka-Volterra step
    const prevPrey = preyPop;
    const prevPred = predPop;
    const dPrey = b.regrowth * preyPop * (1 - preyPop / k) - b.hunt * preyPop * predPop;
    const dPred = 0.0038 * preyPop * predPop - 0.11 * predPop;

    preyPop = Math.max(0, Math.min(k * 1.25, preyPop + dPrey));
    predPop = Math.max(0, Math.min(80, predPop + dPred));
    if (preyPop < 0.8) preyPop = 0;
    if (predPop < 0.8) predPop = 0;
    tick++;
    history.push({ prey: preyPop, pred: predPop });
    if (history.length > 90) history.shift();

    if (preyPop === 0) {
      mechNote = "Prey collapsed to zero — predators overhunted the habitat before prey could rebound. Try more shelter (Forest) or fewer starting foxes.";
      running = false;
      clearInterval(timer);
      document.querySelector("#eco-run").textContent = "Play Simulation";
    } else if (predPop === 0) {
      mechNote = "Predators starved out! Without predation, rabbits will now climb rapidly toward carrying capacity K until vegetation limits them.";
    } else if (preyPop < prevPrey && predPop > prevPred) {
      mechNote = "Predator surge phase: abundant rabbits fueled fox reproduction, and now rising predation is driving rabbit numbers downward.";
    } else if (preyPop > prevPrey && predPop < prevPred) {
      mechNote = "Recovery phase: scarce prey caused foxes to decline, easing pressure so rabbits are rebounding.";
    } else {
      mechNote = `Carrying capacity K ≈ ${Math.round(k)} rabbits sets the habitat's ceiling while predator-prey feedback generates lagging cycles.`;
    }

    if (tick >= 25) tracker.hit("sim25");
    if (tick >= 50) tracker.hit("sim50");
    draw();
  }

  function draw() {
    const w = canvas.clientWidth || 680;
    const h = 360;
    const dpr = devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);

    const styles = getComputedStyle(document.documentElement);
    const bg = styles.getPropertyValue("--surface").trim() || "#fff";
    const line = styles.getPropertyValue("--line").trim() || "#ccc";
    const muted = styles.getPropertyValue("--muted").trim() || "#666";
    const green = "#356b4a";
    const rust = "#b85d43";

    c2d.fillStyle = bg;
    c2d.fillRect(0, 0, w, h);

    // Split view: top half particle field, bottom half time-series chart
    const splitY = 175;
    c2d.strokeStyle = line;
    c2d.beginPath();
    c2d.moveTo(0, splitY);
    c2d.lineTo(w, splitY);
    c2d.stroke();

    // Draw representative dots in upper habitat box
    const preyDots = Math.min(180, Math.round(preyPop));
    const predDots = Math.min(60, Math.round(predPop));
    c2d.fillStyle = green;
    for (let i = 0; i < preyDots; i++) {
      const px = ((Math.sin(i * 12.9898 + tick * 0.13) * 43758.5453) % 1 + 1) % 1;
      const py = ((Math.cos(i * 78.233 + tick * 0.09) * 19341.123) % 1 + 1) % 1;
      c2d.fillRect(14 + px * (w - 28), 14 + py * (splitY - 28), 5, 5);
    }
    c2d.fillStyle = rust;
    for (let i = 0; i < predDots; i++) {
      const px = ((Math.sin(i * 45.164 + tick * 0.17) * 28411.31) % 1 + 1) % 1;
      const py = ((Math.cos(i * 19.712 + tick * 0.14) * 51234.77) % 1 + 1) % 1;
      c2d.beginPath();
      c2d.arc(14 + px * (w - 28), 14 + py * (splitY - 28), 5, 0, Math.PI * 2);
      c2d.fill();
    }

    // Draw population waves in bottom chart
    const chartTop = splitY + 26;
    const chartH = h - chartTop - 22;
    const maxPrey = 240;
    const maxPred = 60;

    c2d.fillStyle = muted;
    c2d.font = "12px sans-serif";
    c2d.fillText("Population wave over time (Green = Rabbits, Terracotta = Foxes ×4 scale)", 14, splitY + 17);

    if (history.length > 1) {
      const plotLine = (fn, color) => {
        c2d.strokeStyle = color;
        c2d.lineWidth = 2.4;
        c2d.beginPath();
        history.forEach((pt, idx) => {
          const x = 14 + (idx / Math.max(1, history.length - 1)) * (w - 28);
          const y = chartTop + chartH - Math.min(1, fn(pt)) * chartH;
          if (idx === 0) c2d.moveTo(x, y);
          else c2d.lineTo(x, y);
        });
        c2d.stroke();
      };
      plotLine(p => p.prey / maxPrey, green);
      plotLine(p => p.pred / maxPred, rust);
    }

    const kNow = Math.round(biomes[document.querySelector("#habitat").value].k * droughtPenalty);
    document.querySelector("#eco-meters").innerHTML = `
      <div class="meter"><strong>${tick}</strong>Steps elapsed</div>
      <div class="meter"><strong>${Math.round(preyPop)}</strong>Rabbits (prey)<small>Carrying capacity K ≈ ${kNow}</small></div>
      <div class="meter"><strong>${Math.round(predPop)}</strong>Foxes (predators)<small>Lag behind prey peaks</small></div>`;
    document.querySelector("#eco-feedback").innerHTML = `<p class="eyebrow">Ecological mechanism</p><p>${mechNote}</p>`;
  }

  document.querySelector("#prey-count").addEventListener("input", e => {
    document.querySelector("#prey-init").textContent = e.target.value;
    resetSim();
  });
  document.querySelector("#pred-count").addEventListener("input", e => {
    document.querySelector("#pred-init").textContent = e.target.value;
    resetSim();
  });
  document.querySelector("#habitat").addEventListener("change", e => {
    tracker.hit(`biome-${e.target.value}`);
    resetSim();
  });
  document.querySelector("#eco-run").addEventListener("click", e => {
    running = !running;
    if (running) {
      e.currentTarget.textContent = "Pause";
      tracker.hit("play");
      timer = setInterval(step, 140);
    } else {
      clearInterval(timer);
      e.currentTarget.textContent = "Resume";
    }
  });
  document.querySelector("#eco-drought").addEventListener("click", () => {
    droughtPenalty = 0.65;
    mechNote = "Drought shock! Vegetation capacity dropped 35% — notice how starving prey pulls predators down a few steps later.";
    tracker.hit("drought");
    draw();
  });
  document.querySelector("#eco-wolf").addEventListener("click", () => {
    predPop += 5;
    mechNote = "Added 5 foxes! Watch predation accelerate and test whether prey shelter can sustain the extra pressure.";
    tracker.hit("add-pred");
    draw();
  });
  document.querySelector("#eco-reset").addEventListener("click", resetSim);
  document.querySelector("#eco-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  resetSim();
}

function endangeredSpecies(ctx) {
  const species = [
    { name: "Iberian lynx", status: "Vulnerable (downlisted June 2024)", trend: "Recovering",
      pop: "648 mature / 2,000+ total (up from 62 in 2001)", ref: "IUCN Red List, June 2024",
      threat: "Past rabbit population crashes (myxomatosis/RHD) and highway collisions.",
      worked: "Cross-border EU/Spain/Portugal effort restored European rabbits, built wildlife highway underpasses, and reintroduced 400+ captive-bred lynx." },
    { name: "Mountain gorilla", status: "Endangered (downlisted from CR in 2018)", trend: "Recovering",
      pop: "~1,063–1,080 individuals", ref: "IUCN / IGCP (2018–2024 surveys)",
      threat: "Snare injury, human respiratory viruses, and tiny isolated forest patches.",
      worked: "Dedicated transboundary rangers, 'Gorilla Doctors' field veterinary teams, and eco-tourism revenue shared with surrounding villages." },
    { name: "Vaquita", status: "Critically Endangered", trend: "Urgent",
      pop: "~7–10 individuals minimum observed", ref: "IUCN / Acoustic & visual surveys (2023–2024)",
      threat: "Drowning as accidental bycatch in illegal gillnets set for totoaba fish.",
      worked: "Concrete anti-net hooks on the seafloor and acoustic monitoring show surviving females still calve — full gillnet removal remains the decisive missing link." },
    { name: "Amur leopard", status: "Critically Endangered", trend: "Recovering",
      pop: "~130 individuals (up from ~20–30 in early 2000s)", ref: "Land of the Leopard / IUCN monitoring",
      threat: "Prey depletion, habitat fragmentation, wildfires, and severe genetic inbreeding risk.",
      worked: "Creation of Land of the Leopard National Park in Russia linked with protected forest corridors into northeast China." },
    { name: "Sumatran orangutan", status: "Critically Endangered", trend: "Urgent",
      pop: "~13,846 est. in fragmented lowland forests", ref: "IUCN Red List (2017 assessment)",
      threat: "Deforestation for plantations/logging and slow 8-year intervals between births.",
      worked: "Protecting primary peat swamp forests, zero-deforestation supply chains, and canopy bridge corridors across roads." },
    { name: "Humpback whale", status: "Least Concern (global recovery)", trend: "Recovering",
      pop: "80,000+ globally (from <10,000 post-whaling)", ref: "IUCN / NOAA Fisheries",
      threat: "Historically industrial whaling (>90% wiped out); today ship strikes and rope entanglements.",
      worked: "1980s international commercial whaling moratorium allowed long-lived whales to breed uninterrupted across oceans." }
  ];

  let filter = "All";
  let active = 0;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Filter conservation outlook
        <select id="con-filter">
          <option value="All">All featured species (6)</option>
          <option value="Recovering">Conservation successes &amp; recoveries</option>
          <option value="Urgent">Urgent / Critical watch</option>
        </select>
      </label>
      <button class="button button-primary" id="endangered-complete" type="button" disabled>Finish Conservation Explorer</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="choice-grid" id="con-grid"></div>
      <div class="aha-callout" id="endangered-feedback" style="margin-top:16px"></div>
    </div>
  `, {
    sourceKey: "biology",
    prompt: "Explore at least 4 species profiles to compare threats, reference dates, and which conservation interventions actually worked.",
    statusText: "1 / 4 species explored"
  });

  const tracker = ctx.createTracker({ required: 4, label: "species explored", buttonSelector: "#endangered-complete" });
  tracker.hit(active);

  function render() {
    const rows = species.map((s, idx) => ({ s, idx })).filter(({ s }) => filter === "All" || s.trend === filter);
    document.querySelector("#con-grid").innerHTML = rows.map(({ s, idx }) => `
      <button type="button" class="choice endangered-choice ${idx === active ? "selected" : ""}" data-idx="${idx}">
        <span class="tag-pill ${s.trend === "Recovering" ? "" : "misconception"}">${s.trend}</span>
        <strong style="margin-top:8px">${s.name}</strong>
        <span>${s.status}</span><br>
        <small>${s.pop}</small>
      </button>`).join("");

    const cur = species[active];
    document.querySelector("#endangered-feedback").innerHTML = `
      <p class="eyebrow">${cur.name} · Reference: ${cur.ref}</p>
      <p><strong>Primary pressure:</strong> ${cur.threat}</p>
      <p style="margin-top:6px"><strong>What works / recovery evidence:</strong> ${cur.worked}</p>`;

    document.querySelectorAll(".endangered-choice").forEach(btn => {
      btn.addEventListener("click", () => {
        active = +btn.dataset.idx;
        tracker.hit(active);
        render();
      });
    });
  }

  document.querySelector("#con-filter").addEventListener("change", e => {
    filter = e.target.value;
    tracker.hit(`filter-${filter}`);
    render();
  });
  document.querySelector("#endangered-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function valueLife(ctx) {
  let plantShift = 0;
  let corridorDeploy = 0;

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="aha-callout" style="margin-top:0;margin-bottom:14px">
        <p class="eyebrow">Global Mammalian Biomass Census (Bar-On, Phillips &amp; Milo, PNAS 2018)</p>
        <p>By carbon weight, <strong>60%</strong> of all mammals on Earth are livestock, <strong>36%</strong> are humans, and only <strong>4%</strong> are all wild land and marine mammals combined.</p>
      </div>
      <div class="data-bar-list" id="biomass-bars">
        <div class="data-bar-row">
          <div class="data-bar-head"><strong>Livestock (cattle, pigs, sheep) — Estimated census biomass</strong><span>60%</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:60%;background:var(--accent)"></div></div>
        </div>
        <div class="data-bar-row">
          <div class="data-bar-head"><strong>Humans (~8.2 billion) — Census-based estimate</strong><span>36%</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:36%;background:var(--blue)"></div></div>
        </div>
        <div class="data-bar-row">
          <div class="data-bar-head"><strong>All wild mammals (whales, elephants, deer, mice, bats) — Ecological estimate</strong><span>4%</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:4%;background:var(--primary)"></div></div>
        </div>
      </div>

      <div class="choice-grid" style="margin-top:18px">
        <div class="choice">
          <strong>Animal agriculture &amp; habitat</strong>
          <span>~80B+ land animals/yr (FAO reported); ~77–80% of farm land feeds livestock yet provides ~18% of calories (OWID).</span>
        </div>
        <div class="choice">
          <strong>Fishing &amp; marine bycatch</strong>
          <span>~1–2+ trillion wild fish caught/yr (extrapolated from tonnage); selective gear &amp; turtle excluders cut bycatch 70–95%.</span>
        </div>
        <div class="choice">
          <strong>Roads &amp; fragmentation</strong>
          <span>Highways slice migration routes; wildlife overpasses + fencing cut collisions by 80–90% in corridors.</span>
        </div>
        <div class="choice">
          <strong>Rescue + Systemic change</strong>
          <span>Sanctuaries save individual lives right now; land-use &amp; policy shifts protect billions of wild habitats upstream.</span>
        </div>
      </div>

      <div class="controls" style="margin-top:18px">
        <label class="control">Global shift toward plant-rich diets (<span id="plant-out">0%</span>)
          <input id="plant-shift" type="range" min="0" max="50" step="5" value="0">
        </label>
        <label class="control">Highway wildlife corridors &amp; bycatch gear adoption (<span id="corr-out">0%</span>)
          <input id="corr-shift" type="range" min="0" max="100" step="10" value="0">
        </label>
      </div>
      <div class="meter-grid" id="impact-meters" style="margin-top:12px"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="life-complete" type="button" disabled>Complete Reflection</button>
    </div>
    <div class="feedback">Transparency note: this comparison separates reported FAO statistics from broad ecological extrapolations; it never assigns a monetary worth to an individual life.</div>
  `, {
    sourceKey: "biology",
    prompt: "Explore the biomass breakdown and adjust both levers to see how food systems and wildlife engineering relieve habitat pressure.",
    statusText: "0 / 2 levers tested"
  });

  const tracker = ctx.createTracker({ required: 2, label: "levers tested", buttonSelector: "#life-complete" });

  function render() {
    document.querySelector("#plant-out").textContent = `${plantShift}%`;
    document.querySelector("#corr-out").textContent = `${corridorDeploy}%`;
    // Current global agricultural land ~4.8B ha (~3.7B ha for livestock grazing + feed)
    const landFreedMha = Math.round(3700 * (plantShift / 100) * 0.75);
    const indiaRatio = (landFreedMha / 328.7).toFixed(1);
    const bycatchDrop = Math.round(corridorDeploy * 0.8);
    document.querySelector("#impact-meters").innerHTML = `
      <div class="meter"><strong>~${landFreedMha.toLocaleString()}M ha</strong>Potential farmland freed for rewilding<small>Roughly ${indiaRatio}× the area of India</small></div>
      <div class="meter"><strong>~-${bycatchDrop}%</strong>Modeled road &amp; bycatch collision drop<small>In equipped corridors &amp; fisheries</small></div>
      <div class="meter"><strong>${plantShift > 0 ? `${Math.round(80 * plantShift / 100)}B+` : "0"}</strong>Fewer farmed land animals/yr<small>Illustrative proportional scaling</small></div>`;
  }

  document.querySelector("#plant-shift").addEventListener("input", e => {
    plantShift = +e.target.value;
    tracker.hit("plant");
    render();
  });
  document.querySelector("#corr-shift").addEventListener("input", e => {
    corridorDeploy = +e.target.value;
    tracker.hit("corridor");
    render();
  });
  document.querySelector("#life-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

export const implementations = {
  "animal-kingdom": animalKingdom,
  "human-sized-animals": humanSizedAnimals,
  "survival-simulator": survivalSimulator,
  "endangered-species": endangeredSpecies,
  "value-of-a-life": valueLife
};
