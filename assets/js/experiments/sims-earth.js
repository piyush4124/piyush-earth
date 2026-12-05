function lastHuman(ctx) {
  const stages = [
    {
      time: "1 Week",
      infra: "Grid stabilizers trip within hours; city water pressure fades; subway sump pumps stop, flooding underground rail lines.",
      life: "Indoor pets and intensive farm animals face acute danger; urban birds and foxes explore silent streets.",
      confidence: "High certainty: electrical grid physics and groundwater pumping are well documented."
    },
    {
      time: "1 Year",
      infra: "Freezing winters crack asphalt; weeds pry open sidewalks; unmaintained cooling ponds at nuclear sites stabilize or evaporate depending on design.",
      life: "Feral pigs, goats, dogs, and adaptable wildlife expand rapidly; specialized livestock breeds struggle without veterinary care.",
      confidence: "Moderate certainty: Chernobyl & abandoned towns provide direct real-world evidence."
    },
    {
      time: "25 Years",
      infra: "Glass skyscraper windows fail under storms and seal decay; interiors flood and mold; unmaintained suspension bridge cables begin corroding.",
      life: "Pioneer birches, pines, and vines shade streets; wolves, deer, and raptors colonize former downtown corridors.",
      confidence: "Moderate certainty: urban abandonment studies and forest succession plots confirm rapid canopy return."
    },
    {
      time: "100 Years",
      infra: "Many steel skyscrapers collapse as rust expands inside wet beams; wooden suburbs vanish in humid climates; concrete dams remain largely intact.",
      life: "Novel ecosystems blend native species with hardy global travelers (rats, starlings, introduced trees) — never quite identical to pre-human wilderness.",
      confidence: "Speculative in species winners; well grounded in steel/timber corrosion rates."
    },
    {
      time: "1,000 Years",
      infra: "Most modern cities become forested hills; massive stone monuments, Hoover-scale concrete arches, and desert ruins stay recognizable.",
      life: "Ocean fish stocks rebound; atmospheric CO₂ slowly begins drawing down into deep ocean sediments.",
      confidence: "Broadly modeled: ocean mixing timescales are well constrained, regional ecosystems remain uncertain."
    },
    {
      time: "100,000 Years",
      infra: "Surface skylines are buried or eroded; yet geologists would still spot a razor-sharp 'Anthropocene' band of microplastics, aluminum alloys, and isotopes.",
      life: "Biodiversity recovers in numbers over deep time, though lost species never return and fossil carbon warmth fades gradually.",
      confidence: "Long-term carbon-cycle models (~10–100 kyr recovery); biological evolution trajectories are inherently open."
    }
  ];

  let idx = 0;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Post-human horizon (<span id="lh-label">1 Week</span>)
        <input id="posthuman-range" type="range" min="0" max="${stages.length - 1}" value="0">
      </label>
      <button class="button button-primary" id="posthuman-complete" type="button" disabled>Complete Timeline</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="choice-grid" id="posthuman-stage"></div>
    </div>
  `, {
    sourceKey: "earth",
    prompt: "Slide across at least 4 horizons from Week 1 to 100,000 Years to compare material decay, ecological succession, and certainty.",
    statusText: "1 / 4 horizons explored"
  });

  const tracker = ctx.createTracker({ required: 4, label: "horizons explored", buttonSelector: "#posthuman-complete" });
  tracker.hit(0);

  function render() {
    const s = stages[idx];
    document.querySelector("#lh-label").textContent = s.time;
    document.querySelector("#posthuman-stage").innerHTML = `
      <div class="choice"><span class="tag-pill">Infrastructure &amp; Physics</span><strong style="margin-top:8px">${s.time}</strong><span>${s.infra}</span></div>
      <div class="choice"><span class="tag-pill mechanism">Biosphere &amp; Life</span><strong style="margin-top:8px">Ecological response</strong><span>${s.life}</span></div>
      <div class="choice"><span class="tag-pill perspective">Scientific Confidence</span><strong style="margin-top:8px">How well we know</strong><span>${s.confidence}</span></div>`;
  }

  document.querySelector("#posthuman-range").addEventListener("input", e => {
    idx = +e.target.value;
    tracker.hit(idx);
    render();
  });
  document.querySelector("#posthuman-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function buildEcosystem(ctx) {
  const organisms = [
    { id: "grass", name: "Prairie Grasses", role: "Producer", energy: 1000, note: "Captures sunlight (~1–2% efficiency) to anchor the base." },
    { id: "oak", name: "Oak & Shrub Canopy", role: "Producer", energy: 800, note: "Adds structural shelter, deep roots, and acorn pulses." },
    { id: "rabbit", name: "Rabbits", role: "Herbivore", energy: 95, note: "Converts plant cellulose into fast-breeding prey biomass (~10% efficiency)." },
    { id: "pollinator", name: "Wild Bees & Insects", role: "Herbivore", energy: 60, note: "Pollinates flowering plants while feeding birds and frogs." },
    { id: "fox", name: "Red Foxes", role: "Predator", energy: 10, note: "Prevents rabbits from stripping all seedlings (trophic balance)." },
    { id: "hawk", name: "Hawks", role: "Predator", energy: 7, note: "Aerial ambush keeps grazers alert and moving." },
    { id: "fungi", name: "Mycorrhizal Fungi", role: "Decomposer", energy: 250, note: "Recycles dead wood and trades soil phosphorus for plant sugars." },
    { id: "beetles", name: "Dung Beetles & Worms", role: "Decomposer", energy: 150, note: "Aerates soil and returns nitrogen rapidly to plant roots." }
  ];

  const selected = new Set(["grass", "rabbit", "fungi"]);
  let testCount = 0;

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="choice-grid" id="eco-builder-grid">
        ${organisms.map(o => `
          <button type="button" class="choice eco-org ${selected.has(o.id) ? "selected" : ""}" data-id="${o.id}">
            <span class="tag-pill ${o.role === "Predator" ? "misconception" : o.role === "Decomposer" ? "perspective" : ""}">${o.role}</span>
            <strong style="margin-top:8px">${o.name}</strong>
            <small>${o.note}</small>
          </button>`).join("")}
      </div>
      <div class="meter-grid" id="ecosystem-result" style="margin-top:16px"></div>
      <div class="aha-callout" id="ecosystem-diagnosis"></div>
    </div>
    <div class="controls">
      <button class="button button-secondary" id="eco-shock-btn" type="button">Test Drought Shock</button>
      <button class="button button-primary" id="ecosystem-complete" type="button" disabled>Finish Food Web</button>
    </div>
  `, {
    sourceKey: "biology",
    prompt: "Assemble at least 3 different combinations (including all 4 trophic roles) and test a Drought Shock.",
    statusText: "0 / 3 tests completed"
  });

  const tracker = ctx.createTracker({ required: 3, label: "tests completed", buttonSelector: "#ecosystem-complete" });
  let shocked = false;

  function evaluate() {
    const active = organisms.filter(o => selected.has(o.id));
    const prod = active.filter(o => o.role === "Producer").length;
    const herb = active.filter(o => o.role === "Herbivore").length;
    const pred = active.filter(o => o.role === "Predator").length;
    const decomp = active.filter(o => o.role === "Decomposer").length;

    let stability = 0;
    let diagnosis = "";

    if (prod === 0) {
      stability = 5;
      diagnosis = "Collapse risk: Without primary producers converting sunlight into sugars, herbivores, predators, and decomposers run out of energy immediately.";
    } else if (decomp === 0) {
      stability = 35;
      diagnosis = "Nutrient lockup: Plants capture sunlight, yet without decomposers (fungi, worms, beetles), dead leaves pile up and soils run out of nitrogen and phosphorus!";
    } else if (herb > 0 && pred === 0) {
      stability = 52;
      diagnosis = "Unchecked grazing: With herbivores and zero predators, rabbits/insects multiply until they overgraze plants (boom-and-bust overshoot).";
    } else if (pred > 0 && herb === 0) {
      stability = 30;
      diagnosis = "Missing middle link: Predators have no herbivores to transfer plant calories up the 10% energy pyramid.";
    } else {
      const diversityBonus = Math.min(20, active.length * 2.5);
      const shockPenalty = shocked ? (prod >= 2 && decomp >= 2 ? 8 : 24) : 0;
      stability = Math.max(15, Math.min(98, Math.round(75 + diversityBonus - shockPenalty)));
      diagnosis = shocked
        ? (prod >= 2 ? "Drought buffer active! Because you included multiple producers and decomposers, one resilient plant species cushions the shock ('ecological insurance')." : "Single-producer vulnerability: A drought hit your sole plant species hard. Adding a second producer builds resilience.")
        : "Balanced four-tier web! Producers capture solar energy (~1–2%), herbivores transfer ~10% up to predators, predators regulate grazing, and decomposers close the nutrient loop.";
    }

    document.querySelector("#ecosystem-result").innerHTML = `
      <div class="meter"><strong>${active.length} / 8</strong>Species selected<small>${prod}P · ${herb}H · ${pred}C · ${decomp}D</small></div>
      <div class="meter"><strong>${stability}%</strong>Modeled stability<small>${shocked ? "Under drought test" : "Normal rainfall"}</small></div>
      <div class="meter"><strong>${prod && herb && pred && decomp ? "Complete Loop" : "Missing Role"}</strong>Trophic architecture<small>10% energy rule applies</small></div>`;
    document.querySelector("#ecosystem-diagnosis").innerHTML = `<p class="eyebrow">Food-web diagnosis</p><p>${diagnosis}</p>`;
  }

  document.querySelectorAll(".eco-org").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (selected.has(id)) selected.delete(id); else selected.add(id);
      btn.classList.toggle("selected", selected.has(id));
      shocked = false;
      testCount++;
      tracker.hit(`cfg-${testCount}`);
      evaluate();
    });
  });

  document.querySelector("#eco-shock-btn").addEventListener("click", () => {
    shocked = !shocked;
    tracker.hit("shock");
    evaluate();
  });

  document.querySelector("#ecosystem-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  evaluate();
}

function animalOlympics(ctx) {
  const events = [
    {
      event: "1. Fastest Land Acceleration & Top Sprint",
      options: ["Cheetah", "Greyhound", "Pronghorn antelope"],
      winner: 0,
      result: "Cheetah (~93–105 km/h burst, 0–100 in ~3 sec)",
      why: "Flexible spine acts like a coiled spring and semi-retractable claws grip like track spikes — though it can sustain that sprint for under 30 seconds before recovery."
    },
    {
      event: "2. Hot-Weather Marathon Endurance (35+ km in Sun)",
      options: ["Thoroughbred horse", "Trained human", "Cheetah"],
      winner: 1,
      result: "Trained human (perspiration beats panting!)",
      why: "Most quadrupeds cool by panting, which locks breathing to stride speed. Humans dump heat continuously through 2–4 million sweat glands across nearly hairless skin."
    },
    {
      event: "3. Greatest Relative Strength (Load ÷ Body Weight)",
      options: ["African elephant", "Gorilla", "Taurus dung beetle"],
      winner: 2,
      result: "Taurus dung beetle (~1,141× its own body weight!)",
      why: "By the square-cube law, muscle area scales as L² while mass scales as L³. At millimetre scale, insects get a colossal strength-to-weight advantage impossible at large size."
    },
    {
      event: "4. Relative Vertical Jump (Height ÷ Body Length)",
      options: ["Kangaroo", "Flea", "Impala"],
      winner: 1,
      result: "Flea (>100× body length via elastic resilin catapult)",
      why: "Fleas pre-load springy resilin protein pads slowly with leg muscles, then unlatch them in under a millisecond — generating accelerations over 100 g!"
    },
    {
      event: "5. Longest Annual Migration",
      options: ["Monarch butterfly", "Arctic tern", "Humpback whale"],
      winner: 1,
      result: "Arctic tern (~70,000–90,000 km pole-to-pole every year)",
      why: "Weighing only ~100 grams, Arctic terns ride global oceanic wind belts between Arctic summer and Antarctic summer — logging ~2.4 million km in a lifetime."
    }
  ];

  const picked = {};

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div id="olympic-events" style="display:grid;gap:14px"></div>
    </div>
    <div class="controls">
      <div class="meter" style="min-width:180px"><strong id="olympic-score">0 / 5</strong>Predictions made</div>
      <button class="button button-primary" id="olympic-complete" type="button" disabled>Finish Animal Olympics</button>
    </div>
  `, {
    sourceKey: "biology",
    prompt: "Predict the winner in all 5 biological events BEFORE seeing the physics and evolutionary reveal.",
    statusText: "0 / 5 events predicted"
  });

  const tracker = ctx.createTracker({ required: 5, label: "events predicted", buttonSelector: "#olympic-complete" });

  function render() {
    let correct = 0;
    const totalPicked = Object.keys(picked).length;
    document.querySelector("#olympic-events").innerHTML = events.map((ev, ei) => {
      const choice = picked[ei];
      const answered = choice !== undefined;
      if (answered && choice === ev.winner) correct++;
      return `
        <div class="choice" style="cursor:default">
          <strong>${ev.event}</strong>
          <div class="controls" style="margin-top:8px">
            ${ev.options.map((opt, oi) => `
              <button type="button" class="button ${answered ? (oi === ev.winner ? "button-primary" : oi === choice ? "button-secondary" : "button-secondary") : "button-secondary"} olympic-opt" data-ei="${ei}" data-oi="${oi}" ${answered ? "disabled" : ""}>
                ${opt} ${answered && oi === ev.winner ? "✓" : ""}
              </button>`).join("")}
          </div>
          ${answered ? `
            <div class="aha-callout" style="margin-top:10px">
              <p class="eyebrow">${choice === ev.winner ? "Correct prediction!" : "Surprising biology!"} · ${ev.result}</p>
              <p>${ev.why}</p>
            </div>` : ""}
        </div>`;
    }).join("");

    document.querySelector("#olympic-score").textContent = `${totalPicked} / 5 (${correct} correct)`;

    document.querySelectorAll(".olympic-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const ei = +btn.dataset.ei;
        if (picked[ei] !== undefined) return;
        picked[ei] = +btn.dataset.oi;
        tracker.hit(ei);
        render();
      });
    });
  }

  document.querySelector("#olympic-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function dayWithoutHumans(ctx) {
  const climates = {
    Temperate: "Moderate rain & winter freeze-thaw cycles crack pavement steadily; birches and weeds sprout in gutters within months.",
    Tropical: "Heat, heavy monsoon rain, and aggressive vines swallow abandoned streets and roofs far faster than dry zones.",
    Arid: "Dry air preserves paint, signs, and concrete for decades, while windblown sand drifts into ground floors."
  };

  const stages = [
    { t: "Hour 1", infra: "Traffic signals flash or go dark as automated substations lose frequency balance; highway noise drops instantly.", nature: "Acoustic quiet returns; urban birds sing at lower pitches without engine roar." },
    { t: "Hour 12", infra: "Most regional power grids have tripped offline automatically; streetlights stay dark at dusk across continents.", nature: "Nocturnal wildlife (foxes, owls, raccoons, deer) ventures farther down silent avenues." },
    { t: "Day 1", infra: "Subway and basement sump pumps stop; municipal tap pressure drains out of elevated water towers.", nature: "Indoor pets and climate-controlled livestock depend urgently on open shelter/water." },
    { t: "Day 7", infra: "Back-up diesel generators at hospitals and telecom towers run dry; short-lived air pollutants like NO₂ drop 30–60%.", nature: "Skies clear visibly (echoing 2020 lockdown satellite drops); stray dogs and cats form mobile packs." },
    { t: "Month 1", infra: "Standing water breeds insects in pools and gutters; unheated pipes and cooling systems begin slow decay.", nature: "Pioneering dandelions and grasses split sidewalk seams." },
    { t: "Year 1", infra: "Winter frost widens potholes and cracks facades; roof drains clog, turning flat roofs into tiny wetlands.", nature: "Herbivore numbers surge along highway corridors without collisions." }
  ];

  let stepIdx = 0;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Timestamp
        <select id="humanfree-time">${stages.map((s, i) => `<option value="${i}">${s.t}</option>`).join("")}</select>
      </label>
      <label class="control">City climate context
        <select id="humanfree-climate">${Object.keys(climates).map(c => `<option>${c}</option>`).join("")}</select>
      </label>
      <button class="button button-primary" id="humanfree-complete" type="button" disabled>Complete Scenario</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="choice-grid" id="humanfree-result"></div>
      <div class="aha-callout" id="climate-note" style="margin-top:14px"></div>
    </div>
  `, {
    sourceKey: "earth",
    prompt: "Explore at least 4 timestamps and switch city climates to see how fast infrastructure vs wildlife responds.",
    statusText: "1 / 4 steps explored"
  });

  const tracker = ctx.createTracker({ required: 4, label: "steps explored", buttonSelector: "#humanfree-complete" });
  tracker.hit("0");

  function render() {
    const s = stages[stepIdx];
    const clim = document.querySelector("#humanfree-climate").value;
    document.querySelector("#humanfree-result").innerHTML = `
      <div class="choice"><span class="tag-pill">Infrastructure · ${s.t}</span><strong style="margin-top:8px">Built systems</strong><span>${s.infra}</span></div>
      <div class="choice"><span class="tag-pill mechanism">Living World · ${s.t}</span><strong style="margin-top:8px">Animals &amp; air</strong><span>${s.nature}</span></div>`;
    document.querySelector("#climate-note").innerHTML = `<p class="eyebrow">${clim} biome modifier</p><p>${climates[clim]}</p>`;
  }

  document.querySelector("#humanfree-time").addEventListener("change", e => {
    stepIdx = +e.target.value;
    tracker.hit(`t-${stepIdx}`);
    render();
  });
  document.querySelector("#humanfree-climate").addEventListener("change", e => {
    tracker.hit(`c-${e.target.value}`);
    render();
  });
  document.querySelector("#humanfree-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function counterLife(ctx) {
  // UN WPP 2024 historical & medium-variant milestone snapshots
  const snapshots = [
    { year: 1950, popB: 2.53, growthPct: 1.75, tfr: 4.86, lifeExp: 46.4, birthsM: 92, deathsM: 49, note: "High birth rates (~4.9 children/woman) alongside falling mortality start rapid mid-century population expansion." },
    { year: 1965, popB: 3.33, growthPct: 2.08, tfr: 5.02, lifeExp: 54.0, birthsM: 118, deathsM: 49, note: "Peak global percentage growth rate (~2.1%/yr in the early 1960s) before fertility begins falling sharply." },
    { year: 1990, popB: 5.33, growthPct: 1.73, tfr: 3.31, lifeExp: 63.9, birthsM: 138, deathsM: 50, note: "Fertility drops dramatically across East Asia and Latin America as child survival and schooling spread." },
    { year: 2024, popB: 8.16, growthPct: 0.84, tfr: 2.25, lifeExp: 73.3, birthsM: 132, deathsM: 63, note: "Growth rate is less than half its 1960s peak! Two-thirds of people live in countries below replacement fertility (2.1)." },
    { year: 2050, popB: 9.66, growthPct: 0.42, tfr: 2.05, lifeExp: 77.2, birthsM: 129, deathsM: 88, note: "Global aging pushes annual deaths closer to annual births; Sub-Saharan Africa accounts for most remaining growth." },
    { year: 2084, popB: 10.29, growthPct: 0.0, tfr: 1.88, lifeExp: 80.5, birthsM: 118, deathsM: 118, note: "Projected global peak (~10.3 billion) in UN WPP 2024 medium variant, as deaths match births worldwide." },
    { year: 2100, popB: 10.18, growthPct: -0.12, tfr: 1.84, lifeExp: 81.8, birthsM: 110, deathsM: 122, note: "Gentle projected global population decline (~10.2B) with an older, longer-lived world population." }
  ];

  let idx = 3;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">UN Demographic Milestone Year (<span id="pop-yr">2024</span>)
        <input id="pop-slider" type="range" min="0" max="${snapshots.length - 1}" value="3">
      </label>
      <button class="button button-primary" id="life-counter-complete" type="button" disabled>Finish Demographic View</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="meter-grid" id="pop-meters"></div>
      <div class="aha-callout" id="pop-note" style="margin-top:14px"></div>
    </div>
    <div class="feedback">Data basis: UN World Population Prospects 2024 estimates &amp; medium-variant projections. Smooth counters interpolate annual demographic models, not real-time headcounts.</div>
  `, {
    sourceKey: "human",
    prompt: "Slide across at least 4 historical and projected years (1950–2100) to see how demographic transition works.",
    statusText: "1 / 4 eras explored"
  });

  const tracker = ctx.createTracker({ required: 4, label: "eras explored", buttonSelector: "#life-counter-complete" });
  tracker.hit(idx);

  function render() {
    const s = snapshots[idx];
    document.querySelector("#pop-yr").textContent = s.year;
    document.querySelector("#pop-meters").innerHTML = `
      <div class="meter"><strong>${s.popB.toFixed(2)} B</strong>World population<small>${s.year <= 2024 ? "UN estimate" : "UN medium projection"}</small></div>
      <div class="meter"><strong>${s.growthPct > 0 ? "+" : ""}${s.growthPct.toFixed(2)}%/yr</strong>Annual growth rate<small>${s.year === 1965 ? "Near all-time peak!" : "Peaked ~1962–63"}</small></div>
      <div class="meter"><strong>${s.tfr.toFixed(2)}</strong>Births per woman (TFR)<small>Replacement ≈ 2.1</small></div>
      <div class="meter"><strong>${s.lifeExp.toFixed(1)} yrs</strong>Global life expectancy<small>${s.birthsM}M births vs ${s.deathsM}M deaths/yr</small></div>`;
    document.querySelector("#pop-note").innerHTML = `<p class="eyebrow">Demographic transition · ${s.year}</p><p>${s.note}</p>`;
  }

  document.querySelector("#pop-slider").addEventListener("input", e => {
    idx = +e.target.value;
    tracker.hit(idx);
    render();
  });
  document.querySelector("#life-counter-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

export const implementations = {
  "the-last-human": lastHuman,
  "build-your-own-ecosystem": buildEcosystem,
  "animal-olympics": animalOlympics,
  "a-day-without-humans": dayWithoutHumans,
  "counter-of-life": counterLife
};
