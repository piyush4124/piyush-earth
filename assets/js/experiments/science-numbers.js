function scaleEverything(ctx) {
  const scales = [
    { name: "Proton", meters: 1e-15, label: "10⁻¹⁵ m (1 femtometre)", force: "Strong nuclear force",
      note: "Holds quarks together ~10³⁸× stronger than gravity." },
    { name: "Hydrogen atom", meters: 1e-10, label: "10⁻¹⁰ m (1 ångström)", force: "Quantum electromagnetism",
      note: "99.9999999% empty space between the proton and electron cloud." },
    { name: "DNA helix width", meters: 2e-9, label: "2 × 10⁻⁹ m (2 nm)", force: "Hydrogen bonds & covalent chemistry",
      note: "Stores ~3 billion base pairs inside a 6-micrometre cell nucleus." },
    { name: "Typical virus", meters: 1e-7, label: "10⁻⁷ m (100 nm)", force: "Brownian thermal buffeting",
      note: "Smaller than visible light wavelengths (~400–700 nm), requiring electron beams to image." },
    { name: "Human red blood cell", meters: 8e-6, label: "8 × 10⁻⁶ m (8 µm)", force: "Fluid viscosity & membrane tension",
      note: "Squeezes single-file through microscopic capillaries; ~25 trillion circulate in you." },
    { name: "Worker ant", meters: 8e-3, label: "8 mm", force: "Surface tension & exoskeleton geometry",
      note: "Air drag makes terminal fall speed harmless; water droplets stick like glue." },
    { name: "Human", meters: 1.7, label: "1.7 m", force: "Gravity balanced against bone/muscle",
      note: "Logarithmically near the middle between an atom and a mountain!" },
    { name: "Mount Everest", meters: 8849, label: "8.85 km", force: "Tectonic uplift vs crustal gravity",
      note: "Rock strength prevents mountains on Earth from growing much taller than ~10 km before sagging." },
    { name: "Earth", meters: 1.274e7, label: "12,742 km", force: "Self-gravity pulls rock spherical",
      note: "10 million times wider than a human — yet tiny next to the Sun." },
    { name: "The Sun", meters: 1.39e9, label: "1.39 million km", force: "Gravity vs nuclear fusion pressure",
      note: "Could hold ~1.3 million Earths by volume." },
    { name: "Milky Way Galaxy", meters: 9.5e20, label: "~100,000 light-years (10²¹ m)", force: "Gravity + invisible dark matter halo",
      note: "Spins once every ~230 million years; ~100–400 billion stars." },
    { name: "Laniakea Supercluster", meters: 5e24, label: "~520 million light-years (5×10²⁴ m)", force: "Cosmic expansion vs gravity",
      note: "Contains ~100,000 galaxies flowing along filaments of the cosmic web." }
  ];

  let idxA = 6;
  let idxB = 1;

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="scale-stage" id="all-scale"></div>
      <div class="controls" style="margin-top:16px">
        <label class="control">Object A (Focus on ruler)
          <input id="all-range" type="range" min="0" max="${scales.length - 1}" value="${idxA}">
        </label>
        <label class="control">Compare against Object B
          <select id="scale-b">${scales.map((s, i) => `<option value="${i}" ${i === idxB ? "selected" : ""}>${s.name} (${s.label})</option>`).join("")}</select>
        </label>
        <button class="button button-primary" id="scale-all-complete" type="button" disabled>Finish Scale Explorer</button>
      </div>
      <div class="aha-callout" id="scale-ratio-box"></div>
    </div>
  `, {
    sourceKey: "science",
    prompt: "Slide Object A across at least 5 logarithmic rungs and compare it against Object B.",
    statusText: "1 / 5 scales explored"
  });

  const tracker = ctx.createTracker({ required: 5, label: "scales explored", buttonSelector: "#scale-all-complete" });
  tracker.hit(idxA);

  function fmtPower(ratio) {
    if (ratio < 1000) return `${ratio.toFixed(1)}×`;
    const exp = Math.floor(Math.log10(ratio));
    const mant = ratio / Math.pow(10, exp);
    return `${mant.toFixed(1)} × 10^${exp}×`;
  }

  function render() {
    const a = scales[idxA];
    const b = scales[idxB];
    const larger = a.meters >= b.meters ? a : b;
    const smaller = a.meters >= b.meters ? b : a;
    const ratio = larger.meters / smaller.meters;
    const expDiff = Math.abs(Math.log10(a.meters) - Math.log10(b.meters)).toFixed(1);
    const ring = 40 + idxA * 24;

    document.querySelector("#all-scale").innerHTML = `
      <div class="scale-visual">
        <div class="scale-ring" style="width:${ring}px;height:${ring}px">
          <div class="scale-core" style="width:${Math.max(8, ring * 0.28)}px;height:${Math.max(8, ring * 0.28)}px"></div>
        </div>
      </div>
      <div class="scale-readout">
        <span class="tag-pill mechanism">${a.force}</span>
        <h2>${a.name}</h2>
        <div class="scale-measure">${a.label}</div>
        <p>${a.note}</p>
      </div>`;

    document.querySelector("#scale-ratio-box").innerHTML = `
      <p class="eyebrow">Logarithmic ratio (${expDiff} orders of magnitude apart)</p>
      <p><strong>${larger.name}</strong> is roughly <strong>${fmtPower(ratio)}</strong> larger in linear width than <strong>${smaller.name}</strong>. Every 1-step jump on a base-10 log scale multiplies size tenfold.</p>`;
  }

  document.querySelector("#all-range").addEventListener("input", e => {
    idxA = +e.target.value;
    tracker.hit(idxA);
    render();
  });
  document.querySelector("#scale-b").addEventListener("change", e => {
    idxB = +e.target.value;
    tracker.hit(`b-${idxB}`);
    render();
  });
  document.querySelector("#scale-all-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function howMuch(ctx) {
  const tiers = [
    {
      title: "1 Thousand (10³)",
      seconds: "16 minutes 40 seconds",
      water: "1,000 L = 1 cubic metre (about 5 bathtubs)",
      stack: "11 cm stack of $1 bills (pocket height)",
      insight: "Our brains handle thousands intuitively — a school, a small town, a 15-minute song playlist."
    },
    {
      title: "1 Million (10⁶)",
      seconds: "11.6 days",
      water: "1,000,000 L = 0.4 Olympic pools",
      stack: "110 metres high (a 30-story skyscraper of $1 bills)",
      insight: "1,000× larger than a thousand. Counting 1 number per second nonstop takes a week and a half."
    },
    {
      title: "1 Billion (10⁹)",
      seconds: "31.7 years",
      water: "1,000,000,000 L = 400 Olympic pools",
      stack: "110 kilometres high (past the Kármán line into space!)",
      insight: "Because 'million' and 'billion' differ by one letter, minds lump them together — yet 11.6 days vs 31.7 years is an entire human generation."
    },
    {
      title: "1 Trillion (10¹²)",
      seconds: "31,688 years",
      water: "1 km³ = 400,000 Olympic pools",
      stack: "110,000 km (~29% of the way to the Moon!)",
      insight: "31,688 years ago, woolly mammoths walked Europe and Ice Age artists painted cave walls. Yet global economies talk about trillions casually."
    }
  ];

  let active = 0;

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="choice-grid">
        ${tiers.map((t, i) => `
          <button type="button" class="choice quantity-choice ${i === 0 ? "selected" : ""}" data-i="${i}">
            <strong>${t.title}</strong>
            <span>${t.seconds}</span><br>
            <small>${t.water}</small>
          </button>`).join("")}
      </div>
      <div class="meter-grid" id="qty-meters" style="margin-top:16px"></div>
      <div class="aha-callout" id="quantity-feedback"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="quantity-complete" type="button" disabled>Complete Scale Translations</button>
    </div>
  `, {
    sourceKey: "science",
    prompt: "Inspect all 4 magnitude tiers (Thousand, Million, Billion, Trillion) to feel why 1,000× steps fool human intuition.",
    statusText: "1 / 4 tiers inspected"
  });

  const tracker = ctx.createTracker({ required: 4, label: "tiers inspected", buttonSelector: "#quantity-complete" });
  tracker.hit(0);

  function render() {
    const t = tiers[active];
    document.querySelectorAll(".quantity-choice").forEach((b, i) => b.classList.toggle("selected", i === active));
    document.querySelector("#qty-meters").innerHTML = `
      <div class="meter"><strong>${t.seconds}</strong>In seconds<small>At 1 tick per second</small></div>
      <div class="meter"><strong>${t.water.split(" = ")[1]}</strong>In water volume<small>2.5M L per Olympic pool</small></div>
      <div class="meter"><strong>${t.stack.split(" (")[0]}</strong>$1 bill stack height<small>${t.stack.includes("(") ? t.stack.split("(")[1].replace(")", "") : ""}</small></div>`;
    document.querySelector("#quantity-feedback").innerHTML = `<p class="eyebrow">${t.title}</p><p>${t.insight}</p>`;
  }

  document.querySelectorAll(".quantity-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      active = +btn.dataset.i;
      tracker.hit(active);
      render();
    });
  });
  document.querySelector("#quantity-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function guessNumber(ctx) {
  const bank = [
    { q: "How old is planet Earth (in millions of years)?", unit: "million years", domain: "Geology", answer: 4540,
      fmt: "4,540 million (4.54 billion) years",
      why: "Radiometric lead-isotope dating of the oldest meteorites and lunar samples pins Solar System formation to ~4.54 ± 0.05 billion years.",
      compare: "If Earth's history were 1 day, all of recorded human civilization fits in the final 0.1 seconds." },
    { q: "What is the average Earth–Moon distance (in km)?", unit: "km", domain: "Astronomy", answer: 384400,
      fmt: "384,400 km average",
      why: "Apollo laser retroreflectors still on the Moon measure this distance to millimetre accuracy — revealing the Moon spirals away by ~3.8 cm every year!",
      compare: "All seven other planets in the Solar System could line up side-by-side in the space between Earth and Moon." },
    { q: "How many people live on Earth right now (in billions)?", unit: "billion people", domain: "Demographics", answer: 8.2,
      fmt: "~8.2 billion (UN WPP 2024)",
      why: "World population doubled from 4 billion in 1974 to 8 billion in 2022, yet slowing fertility rates suggest a peak near ~10.3 billion in the 2080s.",
      compare: "Roughly 7% of all Homo sapiens who have ever lived (~117 billion) are alive today." },
    { q: "How deep is the Mariana Trench's Challenger Deep (in metres)?", unit: "metres", domain: "Oceanography", answer: 10935,
      fmt: "~10,935 metres (~10.9 km)",
      why: "Where the Pacific tectonic plate subducts beneath the Mariana plate, crushing water pressure reaches ~1,086 bars — over 1,000× sea-level air pressure.",
      compare: "Mount Everest (8,849 m) dropped inside would still sit over 2 kilometres underwater." },
    { q: "How many human cells are in an average 70-kg adult body (in trillions)?", unit: "trillion cells", domain: "Biology", answer: 30,
      fmt: "~30 trillion human cells (Sender et al., 2016)",
      why: "Around 84% (~25 trillion) are tiny red blood cells; bacteria in the gut add another ~38 trillion (~1.3:1, overturning the 10:1 myth).",
      compare: "30 trillion is roughly 300× the number of stars in a typical 100-billion-star estimate for the Milky Way." },
    { q: "How many minutes does sunlight take to travel from the Sun to Earth?", unit: "minutes", domain: "Physics", answer: 8.3,
      fmt: "~8.33 minutes (8 min 20 sec)",
      why: "Light moves at 299,792.458 km/s across ~149.6 million km. Even light cannot cross our own Solar System instantly.",
      compare: "Radio signals to Voyager 1 take over 22 hours each way." },
    { q: "What percentage of mammalian biomass on Earth is WILD mammals?", unit: "%", domain: "Ecology", answer: 4,
      fmt: "~4% (Bar-On et al., PNAS 2018)",
      why: "Livestock account for ~60% and humans ~36% of global mammalian carbon biomass, leaving just ~4% for every wild whale, elephant, deer, and bat.",
      compare: "Domesticated pigs alone roughly equal the biomass of all wild marine mammals combined." },
    { q: "How many people in a random room give a >50% chance two share a birthday?", unit: "people", domain: "Probability", answer: 23,
      fmt: "23 people (50.7% probability)",
      why: "23 people form 253 distinct pairs to compare! Human brains mistakenly count only matches with *their own* birthday.",
      compare: "By 57 people, shared-birthday odds exceed 99%." },
    { q: "What is Earth's global average life expectancy at birth in 2024 (in years)?", unit: "years", domain: "Public Health", answer: 73.3,
      fmt: "73.3 years (UN WPP 2024)",
      why: "Sanitation, vaccines, antibiotics, and nutrition more than doubled the ~32-year global average of 1900.",
      compare: "Every decade since 1950 added ~2–3 years to human lifespan globally." },
    { q: "How many tonnes of fossil CO₂ did humanity emit in 2024 (in billions)?", unit: "billion tonnes", domain: "Climate", answer: 37.4,
      fmt: "~37.4 billion tonnes fossil CO₂ (41.6 Gt total with land-use)",
      why: "That equals ~1,186 tonnes every single second (~4.7 tonnes per global citizen on average).",
      compare: "The remaining 1.5°C budget (~130 Gt from 2025) lasts only ~3–4 years at current rates." }
  ];

  // Shuffle order once per load
  const order = [...bank].sort(() => Math.random() - 0.5);
  let qIdx = 0;
  let answeredCount = 0;
  let totalXpEarned = 0;
  let locked = false;

  ctx.shell(`
    <section class="game-instructions">
      <p class="eyebrow" id="g-domain"></p>
      <h2 id="g-question"></h2>
      <p>Enter your best estimate in <strong id="g-unit"></strong>. Log-scale scoring rewards order-of-magnitude intuition!</p>
    </section>
    <div class="answer-area">
      <label for="guess-input" id="g-label">Your estimate</label>
      <input id="guess-input" type="number" step="any" min="0" inputmode="decimal" placeholder="Enter a number">
      <button class="button button-primary" id="guess-submit" type="button" disabled>Check Estimate</button>
    </div>
    <div class="game-feedback" id="guess-feedback" aria-live="polite" hidden></div>
    <div class="controls" style="justify-content:center">
      <button class="button button-secondary" id="guess-next-q" type="button" hidden>Next Question →</button>
      <button class="button button-primary" id="guess-finish" type="button" disabled>Finish 3-Question Round</button>
    </div>
  `, {
    sourceKey: "science",
    prompt: "Submit estimates for at least 3 scientific questions to calibrate your quantitative intuition.",
    statusText: "0 / 3 questions answered"
  });

  const tracker = ctx.createTracker({ required: 3, label: "questions answered", buttonSelector: "#guess-finish" });
  const input = document.querySelector("#guess-input");
  const submitBtn = document.querySelector("#guess-submit");
  const nextBtn = document.querySelector("#guess-next-q");
  const fb = document.querySelector("#guess-feedback");

  function loadQuestion() {
    locked = false;
    const item = order[qIdx % order.length];
    document.querySelector("#g-domain").textContent = `${item.domain} · Question ${qIdx + 1}`;
    document.querySelector("#g-question").textContent = item.q;
    document.querySelector("#g-unit").textContent = item.unit;
    document.querySelector("#g-label").textContent = `Your estimate (${item.unit})`;
    input.value = "";
    input.disabled = false;
    submitBtn.disabled = true;
    nextBtn.hidden = true;
    fb.hidden = true;
    input.focus();
  }

  input.addEventListener("input", () => {
    submitBtn.disabled = locked || input.value.trim() === "" || Number(input.value) <= 0;
  });
  input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !submitBtn.disabled) { e.preventDefault(); submitBtn.click(); }
  });

  submitBtn.addEventListener("click", () => {
    if (locked) return;
    locked = true;
    submitBtn.disabled = true;
    input.disabled = true;

    const item = order[qIdx % order.length];
    const guess = Number(input.value);
    const ratio = Math.max(guess, item.answer) / Math.min(guess, item.answer);
    // Order-of-magnitude friendly accuracy: 100% if exact, ~70% if 2x off, ~35% if 5x off, 0% if >10x off
    const logErr = Math.abs(Math.log10(guess / item.answer));
    const accuracy = Math.max(0, Math.min(100, 100 * (1 - logErr)));
    const exactMatch = Math.abs(guess - item.answer) / item.answer < 0.005;

    let bonus = 0;
    if (answeredCount < 5) {
      bonus = Math.max(5, Math.round(20 * (accuracy / 100)));
      totalXpEarned += bonus;
      ctx.awardXp(bonus, "Estimation accuracy");
    }
    if (exactMatch) {
      const prog = ctx.loadProgress();
      prog.records.exactGuess = true;
      ctx.saveProgress(prog);
    }

    answeredCount++;
    tracker.hit(qIdx);

    fb.hidden = false;
    fb.innerHTML = `
      <strong>${exactMatch ? "Spot on!" : accuracy >= 75 ? "Sharp intuition!" : accuracy >= 45 ? "In the ballpark" : "Surprising scale!"}</strong>
      <p>Your guess: <strong>${guess.toLocaleString()} ${item.unit}</strong> · Scale accuracy: <strong>${accuracy.toFixed(0)}%</strong> (${ratio.toFixed(2)}× from reference) ${bonus ? `· +${bonus} XP` : ""}</p>
      <p><strong>Reference answer:</strong> ${item.fmt}</p>
      <p><strong>Why it happens:</strong> ${item.why}</p>
      <p><strong>Put in perspective:</strong> ${item.compare}</p>`;

    nextBtn.hidden = false;
  });

  nextBtn.addEventListener("click", () => {
    qIdx++;
    loadQuestion();
  });
  document.querySelector("#guess-finish").addEventListener("click", e => ctx.complete(e.currentTarget));
  loadQuestion();
}

function whatIf(ctx) {
  const scenarios = [
    {
      title: "What if the Moon vanished?",
      immediate: "Nights turn dramatically darker; ocean tides drop by ~2/3 — yet the Sun still generates ~1/3-strength tides twice daily.",
      longTerm: "Over millions of years, Earth's 23.4° axial tilt could wobble wildly between ~0° and >45° without the Moon's gravitational stabilizer, triggering extreme ice ages and heat belts.",
      uncertain: "Precise ecological adaptation of coastal intertidal species and nocturnal hunters."
    },
    {
      title: "What if Earth suddenly stopped spinning?",
      immediate: "Inertia keeps atmosphere, oceans, and unanchored objects moving eastward at up to ~1,670 km/h at the equator — catastrophic global winds and tsunamis.",
      longTerm: "Without centrifugal equatorial bulge (~21 km), oceans migrate poleward into two massive polar seas separated by a single equatorial mega-continent; a day would equal one full year (6 months daylight, 6 months night).",
      uncertain: "How magnetic core convection would shift (a non-rotating core likely loses Earth's protective magnetic shield)."
    },
    {
      title: "What if the Sun became a same-mass black hole?",
      immediate: "Zero change to Earth's orbit! Gravity depends solely on mass and distance — Earth wouldn't get 'sucked in'. After 8 min 20 sec, the sky goes dark.",
      longTerm: "Photosynthesis halts within days; average global surface temperatures drop below 0°C within weeks and ~-70°C within a year; oceans freeze on top while liquid water persists beneath insulating ice for billions of years.",
      uncertain: "Whether deep hydrothermal vent ecosystems could support isolated biospheres indefinitely."
    },
    {
      title: "What if all land ice melted?",
      immediate: "Global mean sea level climbs ~65–66 metres (Antarctica ~58 m + Greenland ~7.4 m + glaciers ~0.4 m), inundating coastal megacities and low river deltas worldwide.",
      longTerm: "Releasing weight off Greenland and Antarctica causes bedrock underneath to slowly rebound upward ('isostatic rebound') while losing polar ice reflects less sunlight and warms Earth further.",
      uncertain: "Complete melting requires centuries to millennia even under extreme warming — regional coastal height varies due to ocean gravity shifts."
    },
    {
      title: "What if atmospheric oxygen doubled to 42%?",
      immediate: "Combustion speeds accelerate dramatically: even damp green forests would ignite from ordinary lightning strikes, creating vast global firestorms.",
      longTerm: "Insects (limited by passive tracheal oxygen diffusion) could evolve noticeably larger body sizes — echoing the ~30–35% O2 Carboniferous era of giant dragonflies.",
      uncertain: "Net long-term impact on human lung oxidative stress and cloud/aerosol chemistry."
    },
    {
      title: "What if humanity disappeared tomorrow?",
      immediate: "Automated power grids trip offline within hours; urban sump pumps fail, flooding subways within days; urban air pollutants drop sharply within 72 hours.",
      longTerm: "Glass-and-steel skyscrapers rust and collapse within ~100–300 years, while stone monuments, plastics, and elevated CO2 linger for tens of millennia in geological strata.",
      uncertain: "Which domesticated species adapt and how invasive plants reshape novel ecosystems."
    }
  ];

  let active = 0;

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="choice-grid" id="scenario-options">
        ${scenarios.map((s, i) => `
          <button type="button" class="choice scenario-choice ${i === 0 ? "selected" : ""}" data-i="${i}">
            <strong>${s.title}</strong>
            <small>Inspect immediate physics vs long-term consequences</small>
          </button>`).join("")}
      </div>
      <div class="choice-grid" id="scenario-detail" style="margin-top:16px"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="scenario-complete" type="button" disabled>Complete Thought Experiments</button>
    </div>
  `, {
    sourceKey: "science",
    prompt: "Explore at least 4 scenarios to separate certain physics from long-term ecological speculation.",
    statusText: "1 / 4 scenarios explored"
  });

  const tracker = ctx.createTracker({ required: 4, label: "scenarios explored", buttonSelector: "#scenario-complete" });
  tracker.hit(0);

  function render() {
    const s = scenarios[active];
    document.querySelectorAll(".scenario-choice").forEach((b, i) => b.classList.toggle("selected", i === active));
    document.querySelector("#scenario-detail").innerHTML = `
      <div class="choice"><span class="tag-pill">Immediate (minutes–days)</span><strong style="margin-top:8px">Physical laws first</strong><span>${s.immediate}</span></div>
      <div class="choice"><span class="tag-pill mechanism">Long-term (years–millennia)</span><strong style="margin-top:8px">Cascading systems</strong><span>${s.longTerm}</span></div>
      <div class="choice"><span class="tag-pill perspective">Uncertain / Speculative</span><strong style="margin-top:8px">Open edge</strong><span>${s.uncertain}</span></div>`;
  }

  document.querySelectorAll(".scenario-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      active = +btn.dataset.i;
      tracker.hit(active);
      render();
    });
  });
  document.querySelector("#scenario-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function infinitePlayground(ctx) {
  let toy = "Mandelbrot";
  let timer = null;

  // Mandelbrot state
  let mCenter = { x: -0.6, y: 0 };
  let mScale = 3.1;
  let mIter = 48;

  // Conway Game of Life state
  const cols = 60, rows = 36;
  let grid = Array.from({ length: rows }, () => Array(cols).fill(0));
  let lifeRunning = false;
  let lifeGen = 0;

  // Dice / CLT state
  let diceCount = 3;
  let hist = {};

  // Henon chaos state
  let henonA = 1.4;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Mathematical toy
        <select id="toy-select">
          <option value="Mandelbrot">Mandelbrot Set (Click canvas to zoom!)</option>
          <option value="Conway">Conway's Game of Life (Interactive automaton)</option>
          <option value="CLT">Central Limit Theorem (Dice → Bell Curve)</option>
          <option value="Chaos">Hénon Strange Attractor (Deterministic chaos)</option>
        </select>
      </label>
      <div id="toy-subcontrols" style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"></div>
      <button class="button button-primary" id="toy-complete" type="button" disabled>Complete Math Lab</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="canvas-wrap"><canvas id="toy-canvas"></canvas></div>
      <div class="aha-callout" id="toy-feedback" style="margin-top:14px"></div>
    </div>
  `, {
    sourceKey: "science",
    prompt: "Interact with at least 3 mathematical toys (zoom the Mandelbrot boundary, run Conway's Life, test dice sums, or tune Chaos).",
    statusText: "1 / 3 toys explored",
    onReset() { clearInterval(timer); location.reload(); }
  });

  const tracker = ctx.createTracker({ required: 3, label: "toys explored", buttonSelector: "#toy-complete" });
  tracker.hit("Mandelbrot");

  const canvas = document.querySelector("#toy-canvas");
  const c2d = canvas.getContext("2d");

  function seedConway(pattern = "random") {
    lifeGen = 0;
    grid = Array.from({ length: rows }, () => Array(cols).fill(0));
    if (pattern === "glider") {
      // Gosper glider gun-like cluster + classic gliders
      const pts = [[5,5],[6,6],[6,7],[5,7],[4,7], [15,12],[16,12],[17,12],[16,11],[17,13], [28,20],[28,21],[29,20],[29,21],[30,22],[30,23],[31,22],[31,23]];
      pts.forEach(([r, c]) => { if (grid[r] && grid[r][c] !== undefined) grid[r][c] = 1; });
      for (let r = 8; r < 26; r++) for (let c = 38; c < 52; c++) if (Math.random() < 0.35) grid[r][c] = 1;
    } else {
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) grid[r][c] = Math.random() < 0.28 ? 1 : 0;
    }
  }

  function stepConway() {
    const next = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let n = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            n += grid[(r + dr + rows) % rows][(c + dc + cols) % cols];
          }
        }
        next[r][c] = grid[r][c] ? (n === 2 || n === 3 ? 1 : 0) : (n === 3 ? 1 : 0);
      }
    }
    grid = next;
    lifeGen++;
  }

  function renderSubcontrols() {
    const box = document.querySelector("#toy-subcontrols");
    if (toy === "Mandelbrot") {
      box.innerHTML = `<button class="button button-secondary" id="m-reset" type="button">Reset Zoom</button><button class="button button-secondary" id="m-deep" type="button">Boost Detail (${mIter} iters)</button>`;
      document.querySelector("#m-reset").addEventListener("click", () => { mCenter = { x: -0.6, y: 0 }; mScale = 3.1; mIter = 48; draw(); });
      document.querySelector("#m-deep").addEventListener("click", () => { mIter = Math.min(180, mIter + 32); tracker.hit("m-deep"); draw(); });
    } else if (toy === "Conway") {
      box.innerHTML = `<button class="button button-secondary" id="c-play" type="button">${lifeRunning ? "Pause" : "Play"}</button><button class="button button-secondary" id="c-step" type="button">Step +1</button><button class="button button-secondary" id="c-rand" type="button">Randomize</button>`;
      document.querySelector("#c-play").addEventListener("click", e => {
        lifeRunning = !lifeRunning;
        e.currentTarget.textContent = lifeRunning ? "Pause" : "Play";
        tracker.hit("c-play");
        if (lifeRunning) timer = setInterval(() => { stepConway(); draw(); }, 110);
        else clearInterval(timer);
      });
      document.querySelector("#c-step").addEventListener("click", () => { stepConway(); tracker.hit("c-step"); draw(); });
      document.querySelector("#c-rand").addEventListener("click", () => { seedConway("random"); draw(); });
    } else if (toy === "CLT") {
      box.innerHTML = `<label class="control" style="min-width:120px">Dice/trial<select id="clt-dice"><option value="1" ${diceCount === 1 ? "selected" : ""}>1 die (Flat!)</option><option value="2" ${diceCount === 2 ? "selected" : ""}>2 dice (Triangle)</option><option value="4" ${diceCount === 4 ? "selected" : ""}>4 dice (Bell!)</option></select></label><button class="button button-secondary" id="clt-roll" type="button">Roll +500 Trials</button>`;
      document.querySelector("#clt-dice").addEventListener("change", e => { diceCount = +e.target.value; hist = {}; rollClt(200); tracker.hit("clt-d"); draw(); });
      document.querySelector("#clt-roll").addEventListener("click", () => { rollClt(500); tracker.hit("clt-r"); draw(); });
    } else {
      box.innerHTML = `<label class="control" style="min-width:170px">Chaos parameter a = ${henonA.toFixed(2)}<input id="henon-a" type="range" min="0.8" max="1.42" step="0.02" value="${henonA}"></label>`;
      document.querySelector("#henon-a").addEventListener("input", e => { henonA = +e.target.value; tracker.hit("chaos-a"); draw(); });
    }
  }

  function rollClt(n) {
    for (let i = 0; i < n; i++) {
      let s = 0;
      for (let d = 0; d < diceCount; d++) s += Math.floor(Math.random() * 6) + 1;
      hist[s] = (hist[s] || 0) + 1;
    }
  }

  function draw() {
    const w = canvas.clientWidth || 680;
    const h = 380;
    const dpr = devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    const styles = getComputedStyle(document.documentElement);
    const bg = styles.getPropertyValue("--surface").trim() || "#fff";
    const ink = styles.getPropertyValue("--ink").trim() || "#222";
    const primary = styles.getPropertyValue("--primary").trim() || "#356b4a";
    c2d.fillStyle = bg;
    c2d.fillRect(0, 0, w, h);

    if (toy === "Mandelbrot") {
      const stepPx = 2;
      const aspect = h / w;
      for (let px = 0; px < w; px += stepPx) {
        for (let py = 0; py < h; py += stepPx) {
          const x0 = mCenter.x + (px / w - 0.5) * mScale;
          const y0 = mCenter.y + (py / h - 0.5) * mScale * aspect;
          let x = 0, y = 0, n = 0;
          while (x * x + y * y <= 4 && n < mIter) {
            const xt = x * x - y * y + x0;
            y = 2 * x * y + y0;
            x = xt;
            n++;
          }
          c2d.fillStyle = n === mIter ? "#171b17" : `hsl(${130 + n * 7} 48% ${22 + (n / mIter) * 58}%)`;
          c2d.fillRect(px, py, stepPx, stepPx);
        }
      }
      document.querySelector("#toy-feedback").innerHTML = `<p class="eyebrow">Mandelbrot Set · z → z² + c</p><p>Click anywhere on the boundary to zoom 2.5× deeper! Current zoom: <strong>${(3.1 / mScale).toFixed(1)}×</strong> (${mIter} iterations). Every swirl hides endless self-similar complexity.</p>`;
    } else if (toy === "Conway") {
      const cw = w / cols, ch = h / rows;
      let alive = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r][c]) {
            alive++;
            c2d.fillStyle = primary;
            c2d.fillRect(c * cw + 1, r * ch + 1, Math.max(2, cw - 2), Math.max(2, ch - 2));
          }
        }
      }
      document.querySelector("#toy-feedback").innerHTML = `<p class="eyebrow">Conway's Game of Life · Generation ${lifeGen}</p><p><strong>${alive} living cells.</strong> Click cells to draw or press Play. Only 4 local neighbor rules (<2 dies, 2–3 lives, >3 dies, 3 births) generate traveling gliders and oscillators.</p>`;
    } else if (toy === "CLT") {
      const minS = diceCount, maxS = diceCount * 6;
      const keys = [];
      for (let s = minS; s <= maxS; s++) keys.push(s);
      const maxC = Math.max(1, ...keys.map(k => hist[k] || 0));
      const total = keys.reduce((a, k) => a + (hist[k] || 0), 0);
      const bw = (w - 40) / keys.length;
      keys.forEach((k, i) => {
        const val = hist[k] || 0;
        const bh = (val / maxC) * (h - 60);
        c2d.fillStyle = primary;
        c2d.fillRect(20 + i * bw + 2, h - 30 - bh, Math.max(4, bw - 4), bh);
        c2d.fillStyle = ink;
        c2d.font = "11px sans-serif";
        c2d.fillText(String(k), 20 + i * bw + bw * 0.3, h - 12);
      });
      document.querySelector("#toy-feedback").innerHTML = `<p class="eyebrow">Central Limit Theorem · ${total.toLocaleString()} rolls of ${diceCount} ${diceCount === 1 ? "die" : "dice"}</p><p>${diceCount === 1 ? "With 1 die, every outcome is equally likely (flat uniform bar chart)." : `Summing ${diceCount} independent dice makes middle totals overwhelmingly common — watch the Gaussian bell curve emerge!`}</p>`;
    } else {
      let x = 0.1, y = 0.1;
      c2d.fillStyle = primary;
      for (let i = 0; i < 6500; i++) {
        const nx = 1 - henonA * x * x + y;
        const ny = 0.3 * x;
        x = nx; y = ny;
        if (!Number.isFinite(x) || Math.abs(x) > 5) { x = 0.1; y = 0.1; continue; }
        if (i > 40) c2d.fillRect(w / 2 + x * (w * 0.28), h / 2 - y * (h * 0.65), 1.6, 1.6);
      }
      document.querySelector("#toy-feedback").innerHTML = `<p class="eyebrow">Hénon Attractor · a = ${henonA.toFixed(2)}, b = 0.30</p><p>${henonA < 1.08 ? "At lower a, points settle into clean repeating orbits." : "At a ≈ 1.4, deterministic equations trace an intricate chaotic ribbon — predictable step-by-step, unpredictable far ahead!"}</p>`;
    }
  }

  canvas.addEventListener("click", e => {
    const rect = canvas.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    if (toy === "Mandelbrot") {
      const aspect = rect.height / rect.width;
      mCenter.x += (rx - 0.5) * mScale;
      mCenter.y += (ry - 0.5) * mScale * aspect;
      mScale /= 2.5;
      tracker.hit("m-zoom");
      draw();
    } else if (toy === "Conway") {
      const c = Math.floor(rx * cols);
      const r = Math.floor(ry * rows);
      if (grid[r] && grid[r][c] !== undefined) {
        grid[r][c] = grid[r][c] ? 0 : 1;
        tracker.hit("c-draw");
        draw();
      }
    }
  });

  document.querySelector("#toy-select").addEventListener("change", e => {
    clearInterval(timer);
    lifeRunning = false;
    toy = e.target.value;
    tracker.hit(toy);
    if (toy === "Conway" && lifeGen === 0) seedConway("glider");
    if (toy === "CLT" && Object.keys(hist).length === 0) rollClt(500);
    renderSubcontrols();
    draw();
  });

  document.querySelector("#toy-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  seedConway("glider");
  renderSubcontrols();
  draw();
}

export const implementations = {
  "scale-of-everything": scaleEverything,
  "how-much-is-that": howMuch,
  "guess-the-number": guessNumber,
  "what-if": whatIf,
  "infinite-playground": infinitePlayground
};
