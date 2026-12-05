function lifeInWeeks(ctx) {
  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Date of birth
        <input id="birth-date" type="date">
        <small>Used only on this page; the app does not save or send it.</small>
      </label>
      <label class="control">Illustrative lifespan lens
        <select id="lifespan">
          <option value="32">Year 1900 global average (32 yrs)</option>
          <option value="73">2024 global average (73 yrs)</option>
          <option value="80" selected>80 years (4,160 weeks)</option>
          <option value="90">90 years (4,680 weeks)</option>
          <option value="100">100 years (5,200 weeks)</option>
        </select>
      </label>
      <label class="control">Hours of sleep / night (<span id="sleep-out">8 h</span>)
        <input id="sleep-hours" type="range" min="5" max="10" step="0.5" value="8">
      </label>
      <button class="button button-primary" id="life-weeks-finish" type="button" disabled>Finish Life View</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="meter-grid" id="life-meters"></div>
      <div class="week-grid" id="week-grid" aria-label="Life in weeks grid"></div>
      <div class="aha-callout" id="life-aha"></div>
    </div>
    <div class="feedback">Educational reflection only: national life expectancy at birth is an age-0 average, not a forecast of any individual's actual lifespan.</div>
  `, {
    sourceKey: "human",
    prompt: "Compare different historical/global lifespan lenses or adjust your sleep hours to see how time allocates across weeks.",
    statusText: "1 / 3 lenses explored"
  });

  const tracker = ctx.createTracker({ required: 3, label: "lenses explored", buttonSelector: "#life-weeks-finish" });
  tracker.hit("init");

  function draw() {
    const val = document.querySelector("#birth-date").value;
    const dob = val ? new Date(val + "T00:00:00") : null;
    const years = +document.querySelector("#lifespan").value;
    const sleepH = +document.querySelector("#sleep-hours").value;
    document.querySelector("#sleep-out").textContent = `${sleepH} h`;

    const now = new Date();
    const days = dob ? Math.max(0, (now - dob) / 86400000) : null;
    const livedWeeks = days === null ? 0 : Math.floor(days / 7);
    const total = years * 52;
    const remaining = days === null ? null : Math.max(0, total - livedWeeks);
    const wakingRem = remaining === null ? null : Math.round(remaining * (1 - sleepH / 24));
    const sleepYears = (years * sleepH / 24).toFixed(1);

    document.querySelector("#life-meters").innerHTML = `
      <div class="meter"><strong>${days === null ? "—" : Math.floor(days / 365.25)}</strong>Years lived<small>${days === null ? "Enter a date to calculate" : `${Math.floor(days).toLocaleString()} days`}</small></div>
      <div class="meter"><strong>${days === null ? "—" : livedWeeks.toLocaleString()}</strong>Weeks lived<small>${days === null ? "Enter a date to calculate" : `${Math.min(100, (days / (years * 365.25)) * 100).toFixed(1)}% of ${years}-yr lens`}</small></div>
      <div class="meter"><strong>${remaining === null ? "—" : remaining.toLocaleString()}</strong>Illustrative remaining weeks<small>${wakingRem === null ? "Enter a date to estimate" : `~${wakingRem.toLocaleString()} waking-equivalent weeks`}</small></div>
      <div class="meter"><strong>${sleepYears} yrs</strong>Spent sleeping<small>At ${sleepH} h/night across ${years} yrs</small></div>`;

    document.querySelector("#week-grid").innerHTML = Array.from({ length: total }, (_, i) =>
      `<span class="week ${i < livedWeeks ? "lived" : ""}"></span>`
    ).join("");

    let insight = "";
    if (years === 32) {
      insight = "In 1900, global average life expectancy at birth was ~32 years — mostly because childhood infections killed so many before age 5. Sanitation, vaccines, and clean water more than doubled human longevity in just over a century.";
    } else if (years === 73) {
      insight = "The 2024 UN global average is 73.3 years (~3,812 weeks) — up from ~46 years in 1950. Notice how much of a single 80–90-year life is still concentrated inside those 52-column rows.";
    } else {
      insight = `At ${sleepH} hours of sleep per night, roughly ${sleepYears} years (~${Math.round(total * sleepH / 24).toLocaleString()} weeks) restore your brain and memory — leaving ~${Math.round(total * (1 - sleepH / 24)).toLocaleString()} waking-equivalent weeks in a ${years}-year span.`;
    }
    document.querySelector("#life-aha").innerHTML = `<p class="eyebrow">Perspective</p><p>${insight}</p>`;
  }

  document.querySelector("#birth-date").addEventListener("change", () => { tracker.hit("dob"); draw(); });
  document.querySelector("#lifespan").addEventListener("change", e => { tracker.hit(`span-${e.target.value}`); draw(); });
  document.querySelector("#sleep-hours").addEventListener("input", () => { tracker.hit("sleep"); draw(); });
  document.querySelector("#life-weeks-finish").addEventListener("click", e => ctx.complete(e.currentTarget));
  draw();
}

function everyoneLivedLikeYou(ctx) {
  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Diet pattern
        <select id="diet">
          <option value="1.5">Plant-based (~1.5 t CO₂e/yr)</option>
          <option value="2.2">Low-meat / flexitarian (~2.2 t)</option>
          <option value="3.3" selected>Global mixed (~3.3 t)</option>
          <option value="5.2">High beef &amp; dairy (~5.2 t)</option>
        </select>
      </label>
      <label class="control">Electricity grid mix (structural factor!)
        <select id="grid-mix">
          <option value="0.06">Clean hydro / solar / wind (~60g/kWh)</option>
          <option value="0.46" selected>World average grid (~460g/kWh)</option>
          <option value="0.82">Coal-heavy grid (~820g/kWh)</option>
        </select>
      </label>
      <label class="control">Car travel (<span id="car-out">20 km/day</span>)
        <input id="transport" type="range" min="0" max="100" value="20">
      </label>
      <label class="control">Flights per year
        <select id="flights">
          <option value="0">None (0 t)</option>
          <option value="0.8" selected>1–2 short flights (~0.8 t)</option>
          <option value="2.5">1 long-haul return (~2.5 t)</option>
          <option value="6.0">Frequent flyer (~6.0 t)</option>
        </select>
      </label>
    </div>
    <div class="experience-stage block-stage">
      <div class="meter-grid" id="footprint-meters"></div>
      <div class="aha-callout" id="footprint-feedback"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="footprint-complete" type="button" disabled>Complete Global Comparison</button>
    </div>
    <div class="feedback">System insight: Notice how changing your city's power grid alters your footprint automatically — proving climate solutions require infrastructure transitions alongside personal habits.</div>
  `, {
    sourceKey: "human",
    prompt: "Experiment with at least 3 diet, transport, or power-grid settings to compare personal vs systemic drivers.",
    statusText: "1 / 3 levers tested"
  });

  const tracker = ctx.createTracker({ required: 3, label: "levers tested", buttonSelector: "#footprint-complete" });
  tracker.hit("init");

  function draw() {
    const diet = +document.querySelector("#diet").value;
    const gridFactor = +document.querySelector("#grid-mix").value;
    const carKmDay = +document.querySelector("#transport").value;
    const flightT = +document.querySelector("#flights").value;
    document.querySelector("#car-out").textContent = `${carKmDay} km/day`;

    // Assume ~3,500 kWh household electricity/yr + ~0.8 t goods/services baseline + ~0.18 kg/km petrol car
    const elecT = 3.5 * gridFactor;
    const carT = carKmDay * 365 * 0.00018;
    const goodsT = 0.9;
    const personalT = diet + elecT + carT + flightT + goodsT;
    const globalScaleGt = (personalT * 8.2e9) / 1e9;
    const vsCurrent = globalScaleGt / 41.6;

    // Compare same person on clean grid vs coal grid
    const cleanAlt = personalT - elecT + 3.5 * 0.06;
    const coalAlt = personalT - elecT + 3.5 * 0.82;

    document.querySelector("#footprint-meters").innerHTML = `
      <div class="meter"><strong>~${personalT.toFixed(1)} t</strong>Your modeled CO₂e/year<small>World fossil avg ~4.7 t/person</small></div>
      <div class="meter"><strong>${globalScaleGt.toFixed(1)} Gt</strong>If 8.2B people lived identically<small>Current total ~41.6 Gt CO₂/yr</small></div>
      <div class="meter"><strong>${vsCurrent.toFixed(2)}×</strong>Ratio vs 2024 global emissions<small>${vsCurrent > 1 ? "Above current global output" : "Below current global output"}</small></div>
      <div class="meter"><strong>${(coalAlt - cleanAlt).toFixed(1)} t/yr</strong>Grid-only difference<small>Same lifestyle, coal vs clean grid</small></div>`;

    document.querySelector("#footprint-feedback").innerHTML = `
      <p class="eyebrow">Personal vs infrastructure</p>
      <p>With your exact diet, car, and flight settings, simply living on a <strong>clean solar/hydro grid</strong> instead of a coal grid changes your footprint by <strong>${(coalAlt - cleanAlt).toFixed(1)} tonnes/year</strong> automatically (${cleanAlt.toFixed(1)} t vs ${coalAlt.toFixed(1)} t). Meanwhile, diet (${diet.toFixed(1)} t) and flying (${flightT.toFixed(1)} t) are the largest individual levers.</p>`;
  }

  ["#diet", "#grid-mix", "#transport", "#flights"].forEach(sel => {
    document.querySelector(sel).addEventListener("input", () => { tracker.hit(sel); draw(); });
    document.querySelector(sel).addEventListener("change", () => { tracker.hit(sel); draw(); });
  });
  document.querySelector("#footprint-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  draw();
}

function madeOf(ctx) {
  const levels = [
    { name: "1. Atoms (~7 × 10²⁷)", metric: "7 octillion atoms",
      summary: "Hydrogen (~62% by atom count), Oxygen (~24%), Carbon (~12%), Nitrogen (~1.1%).",
      aha: "Every carbon, oxygen, and iron atom in your body was forged inside dying stars billions of years before Earth existed — and atoms are 99.9999999% empty space!" },
    { name: "2. Elements (~96% in just 4)", metric: "65% O · 18% C · 10% H · 3% N (by mass)",
      summary: "Plus calcium (~1.5% in bones), phosphorus (~1% in DNA/ATP), potassium, sulfur, sodium, chlorine, magnesium, and ~4 grams of iron.",
      aha: "About 4 grams of iron — roughly the weight of a single small nail — carries oxygen inside every heartbeat through your hemoglobin." },
    { name: "3. Molecules & Daily ATP", metric: "~60% water · ~50g ATP recycled 800×/day",
      summary: "Water fills cells and blood; proteins, lipids, and carbohydrates build membranes and machinery.",
      aha: "You manufacture and recycle roughly your entire body weight in ATP energy molecules every 24 hours without gaining a gram." },
    { name: "4. Human Cells (~30 Trillion)", metric: "~3.0 × 10¹³ cells (Sender et al., 2016)",
      summary: "About 84% of all human cells by count (~25 trillion) are tiny red blood cells, which have zero DNA.",
      aha: "By weight, muscle and fat cells dominate; by count, red blood cells and platelets make up nearly 90% of your cellular census." },
    { name: "5. Microbiome (~38 Trillion)", metric: "~1.3 : 1 bacteria-to-human ratio",
      summary: "Mostly harmless and helpful microbes inside your colon, weighing just ~0.2 kg total.",
      aha: "Myth busted: classic textbooks claimed bacteria outnumber human cells 10:1! A careful 2016 PLOS Biology recalculation showed it's roughly a 1:1 tie (~1.3:1)." },
    { name: "6. Organs & Neural Web", metric: "78–79 organs · ~86 billion brain neurons",
      summary: "Your ~1.35 kg brain uses ~20% of resting oxygen and connects via ~100 trillion synapses.",
      aha: "If you uncoiled the DNA across your ~3–5 trillion nucleated cells end-to-end, it would stretch billions of kilometres across the Solar System." }
  ];

  let idx = 0;

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="controls" style="margin-top:0;margin-bottom:14px">
        ${levels.map((l, i) => `<button type="button" class="filter-chip level-pill ${i === 0 ? "active" : ""}" data-i="${i}">${l.name.split(" (")[0]}</button>`).join("")}
      </div>
      <div id="body-stage"></div>
    </div>
    <div class="controls">
      <button class="button button-secondary" id="body-prev" type="button">← Previous Layer</button>
      <button class="button button-secondary" id="body-next" type="button">Next Layer →</button>
      <button class="button button-primary" id="body-complete" type="button" disabled>Complete Body Tour</button>
    </div>
  `, {
    sourceKey: "human",
    prompt: "Explore all 6 biological layers — from star-forged atoms to your microbiome and 86 billion neurons.",
    statusText: "1 / 6 layers explored"
  });

  const tracker = ctx.createTracker({ required: 6, label: "layers explored", buttonSelector: "#body-complete" });
  tracker.hit(idx);

  function render() {
    const lv = levels[idx];
    document.querySelectorAll(".level-pill").forEach((p, i) => p.classList.toggle("active", i === idx));
    document.querySelector("#body-stage").innerHTML = `
      <div class="meter-grid" style="margin-bottom:14px">
        <div class="meter"><strong>${lv.name}</strong>${lv.metric}</div>
      </div>
      <div class="feedback" style="margin-top:0"><strong>Composition &amp; function:</strong> ${lv.summary}</div>
      <div class="aha-callout"><p class="eyebrow">Surprising biology</p><p>${lv.aha}</p></div>`;
  }

  const go = next => {
    idx = (next + levels.length) % levels.length;
    tracker.hit(idx);
    render();
  };

  document.querySelectorAll(".level-pill").forEach(btn => btn.addEventListener("click", () => go(+btn.dataset.i)));
  document.querySelector("#body-prev").addEventListener("click", () => go(idx - 1));
  document.querySelector("#body-next").addEventListener("click", () => go(idx + 1));
  document.querySelector("#body-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

function timeGoes(ctx) {
  const activities = [
    { name: "Sleep", def: 8, color: "var(--blue)" },
    { name: "Work / Study", def: 8, color: "var(--primary)" },
    { name: "Meals & Care", def: 2, color: "var(--accent)" },
    { name: "Commute / Travel", def: 1, color: "var(--muted)" },
    { name: "Exercise & Outdoors", def: 1, color: "#5c8d67" },
    { name: "Learning / Creating", def: 1.5, color: "#726a95" },
    { name: "Screens / Leisure", def: 2.5, color: "#b86a4d" }
  ];

  ctx.shell(`
    <div class="experience-stage block-stage">
      <div class="choice-grid" id="time-sliders">
        ${activities.map((a, i) => `
          <label class="choice">
            <strong>${a.name}</strong>
            <input class="time-input" data-i="${i}" type="range" min="0" max="14" step="0.5" value="${a.def}">
            <span class="time-value" id="tv-${i}">${a.def} h/day</span>
          </label>`).join("")}
      </div>
      <div class="meter-grid" id="time-meters" style="margin-top:14px"></div>
      <div class="aha-callout" id="time-aha"></div>
    </div>
    <div class="controls">
      <button class="button button-primary" id="time-complete" type="button" disabled>Complete 24-Hour Budget</button>
    </div>
  `, {
    sourceKey: "human",
    prompt: "Adjust at least 3 daily activities and balance your total to 24 hours to see 50-year compounding totals.",
    statusText: "0 / 3 adjustments"
  });

  const tracker = ctx.createTracker({ required: 3, label: "adjustments", buttonSelector: "#time-complete" });

  function draw() {
    const vals = [...document.querySelectorAll(".time-input")].map(x => +x.value);
    const total = vals.reduce((a, b) => a + b, 0);
    vals.forEach((v, i) => {
      document.querySelector(`#tv-${i}`).textContent = `${v} h/day · ${(v * 365.25).toFixed(0)} h/yr`;
    });

    const learnH = vals[5];
    const screenH = vals[6];
    const exH = vals[4];
    const balanced = Math.abs(total - 24) <= 0.5;
    const fiftyYrLearnDays = Math.round((learnH * 365.25 * 50) / 24);
    const fiftyYrScreenYrs = ((screenH * 365.25 * 50) / 8766).toFixed(1);

    document.querySelector("#time-meters").innerHTML = `
      <div class="meter"><strong>${total.toFixed(1)} / 24 h</strong>Allocated daily<small>${total > 24 ? `${(total - 24).toFixed(1)} h over budget!` : total < 24 ? `${(24 - total).toFixed(1)} h unallocated` : "Balanced 24-hour day"}</small></div>
      <div class="meter"><strong>${Math.round(exH * 365.25)} h/yr</strong>Exercise total<small>${exH >= 0.5 ? "Meets WHO 150 min/wk guide" : "Below 30 min/day"}</small></div>
      <div class="meter"><strong>${fiftyYrLearnDays.toLocaleString()} full days</strong>50-yr Learning &amp; Craft<small>At ${learnH} h/day (~${(learnH * 365.25).toFixed(0)} h/yr)</small></div>
      <div class="meter"><strong>${fiftyYrScreenYrs} years</strong>50-yr Screens / Leisure<small>Full 24-hour year equivalents</small></div>`;

    document.querySelector("#time-aha").innerHTML = `
      <p class="eyebrow">Compounding insight</p>
      <p>${balanced
        ? `Even shifting just <strong>30 minutes a day</strong> adds <strong>182.5 hours/year</strong> — over 50 years, that single half-hour swap creates <strong>9,125 hours</strong> (over 1 full year of round-the-clock days!).`
        : `Notice that 24 hours is strictly zero-sum: you are currently ${total > 24 ? `<strong>${(total - 24).toFixed(1)} hours over</strong>` : `<strong>${(24 - total).toFixed(1)} hours under</strong>`} 24 hours. Adjusting one slider forces a real trade-off elsewhere.`}</p>`;
  }

  document.querySelectorAll(".time-input").forEach(inp => {
    inp.addEventListener("input", () => {
      tracker.hit(`slider-${inp.dataset.i}`);
      draw();
    });
  });
  document.querySelector("#time-complete").addEventListener("click", e => ctx.complete(e.currentTarget));
  draw();
}

function birthLocation(ctx) {
  // UNDP HDR 2023-2024 (2022 baseline) + World Bank/ITU 2022-2023 Internet Users % + Approximate World Bank GDP PPP
  const countries = [
    { name: "Japan", life: 84.7, school: 12.7, internet: 87.0, popShare: 1.5, note: "Highest longevity globally; strong public health and aging population." },
    { name: "Norway", life: 83.3, school: 13.1, internet: 99.0, popShare: 0.07, note: "Near-universal connectivity and strong social safety nets; tiny share (~0.07%) of world births." },
    { name: "United States", life: 79.3, school: 13.9, internet: 93.1, popShare: 4.1, note: "High average schooling and wealth, yet huge county-level life expectancy gaps (>15 yrs)." },
    { name: "Germany", life: 81.0, school: 14.3, internet: 92.5, popShare: 1.0, note: "Strong vocational & university attainment; high regional infrastructure consistency." },
    { name: "South Korea", life: 84.0, school: 12.6, internet: 97.4, popShare: 0.6, note: "Transformed from low-income in the 1950s to top global longevity and connectivity in two generations." },
    { name: "Brazil", life: 73.4, school: 8.3, internet: 84.5, popShare: 2.6, note: "Middle-income giant with rapid digital adoption and sharp regional inequality." },
    { name: "China", life: 78.6, school: 8.1, internet: 76.4, popShare: 17.2, note: "Rapid life expectancy gains from ~44 yrs in 1960 to nearly 79 yrs today." },
    { name: "India", life: 67.7, school: 6.6, internet: 56.0, popShare: 17.8, note: "World's largest population; massive mobile internet growth alongside steep state-by-state variation." },
    { name: "Kenya", life: 62.1, school: 7.7, internet: 40.8, popShare: 0.7, note: "Young median age (~20) and leading mobile-money innovation across East Africa." },
    { name: "Nigeria", life: 53.6, school: 7.2, internet: 39.2, popShare: 2.8, note: "Fast-growing youth population; healthcare and electricity access remain uneven between cities and rural areas." }
  ];

  let idxA = 0;
  let idxB = 7;

  ctx.shell(`
    <div class="controls" style="margin-top:0;margin-bottom:14px">
      <label class="control">Country A
        <select id="country-a">${countries.map((c, i) => `<option value="${i}" ${i === idxA ? "selected" : ""}>${c.name}</option>`).join("")}</select>
      </label>
      <label class="control">Country B
        <select id="country-b">${countries.map((c, i) => `<option value="${i}" ${i === idxB ? "selected" : ""}>${c.name}</option>`).join("")}</select>
      </label>
      <button class="button button-secondary" id="birth-spin" type="button">Spin Birth Lottery (Weighted)</button>
      <button class="button button-primary" id="country-finish" type="button" disabled>Finish Comparison</button>
    </div>
    <div class="experience-stage block-stage">
      <div class="meter-grid" id="country-grid"></div>
      <div class="aha-callout" id="country-aha"></div>
    </div>
    <div class="feedback">Sources: UNDP Human Development Report 2023–2024 (2022 baselines) &amp; World Bank/ITU Internet Users (2022–2023). National averages conceal wide differences within every country and never predict an individual's ability.</div>
  `, {
    sourceKey: "human",
    prompt: "Compare at least 3 country pairs or spin the weighted Birth Lottery to see how birthplace shifts life baselines.",
    statusText: "1 / 3 comparisons"
  });

  const tracker = ctx.createTracker({ required: 3, label: "comparisons", buttonSelector: "#country-finish" });
  tracker.hit("init");

  function render() {
    const a = countries[idxA];
    const b = countries[idxB];
    const lifeDiff = Math.abs(a.life - b.life).toFixed(1);
    const schoolDiff = Math.abs(a.school - b.school).toFixed(1);

    document.querySelector("#country-grid").innerHTML = `
      <div class="meter"><strong>${a.life} vs ${b.life} yrs</strong>Life expectancy at birth<small>${lifeDiff} year gap (UNDP HDR)</small></div>
      <div class="meter"><strong>${a.school} vs ${b.school} yrs</strong>Mean adult schooling<small>${schoolDiff} year gap (UNDP HDR)</small></div>
      <div class="meter"><strong>${a.internet}% vs ${b.internet}%</strong>Population online<small>World Bank / ITU 2022–2023</small></div>
      <div class="meter"><strong>${a.popShare}% vs ${b.popShare}%</strong>Share of world population<small>Approximate global weight</small></div>`;

    document.querySelector("#country-aha").innerHTML = `
      <p class="eyebrow">Context &amp; within-country nuance</p>
      <p><strong>${a.name}:</strong> ${a.note}</p>
      <p style="margin-top:6px"><strong>${b.name}:</strong> ${b.note}</p>`;
  }

  document.querySelector("#country-a").addEventListener("change", e => {
    idxA = +e.target.value;
    tracker.hit(`a-${idxA}-${idxB}`);
    render();
  });
  document.querySelector("#country-b").addEventListener("change", e => {
    idxB = +e.target.value;
    tracker.hit(`b-${idxA}-${idxB}`);
    render();
  });
  document.querySelector("#birth-spin").addEventListener("click", () => {
    const totalW = countries.reduce((s, c) => s + c.popShare, 0);
    let r = Math.random() * totalW;
    let pick = 0;
    for (let i = 0; i < countries.length; i++) {
      r -= countries[i].popShare;
      if (r <= 0) { pick = i; break; }
    }
    idxB = pick;
    document.querySelector("#country-b").value = idxB;
    tracker.hit(`spin-${idxB}`);
    render();
  });
  document.querySelector("#country-finish").addEventListener("click", e => ctx.complete(e.currentTarget));
  render();
}

export const implementations = {
  "life-in-weeks": lifeInWeeks,
  "everyone-lived-like-you": everyoneLivedLikeYou,
  "you-are-made-of": madeOf,
  "where-time-goes": timeGoes,
  "birth-location": birthLocation
};
