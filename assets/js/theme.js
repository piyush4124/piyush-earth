import { loadProgress, saveProgress } from "./storage.js";

function icon(mode) {
  return mode === "dark"
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 15.2A8.7 8.7 0 0 1 8.8 4a9 9 0 1 0 11.2 11.2Z"/></svg>'
    : '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>';
}

export function effectiveTheme(mode) {
  if (mode === "system") return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  return mode;
}

export function initNavigation() {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".main-nav");
  if (!header || !nav) return;

  let toggle = header.querySelector(".nav-toggle");
  if (!toggle) {
    toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nav-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    toggle.textContent = "Menu";
    header.insertBefore(toggle, nav);
  }

  if (!toggle.dataset.navReady) {
    toggle.dataset.navReady = "true";
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.addEventListener("click", event => {
      if (event.target.closest("a") && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }
}

export function initTheme() {
  initNavigation();
  const progress = loadProgress();
  const mode = ["light", "dark", "system"].includes(progress.themeMode)
    ? progress.themeMode
    : (progress.theme === "dark" ? "dark" : "light");

  const apply = () => {
    const effective = effectiveTheme(mode);
    document.documentElement.dataset.theme = effective;
    document.querySelectorAll("#theme-toggle").forEach(button => {
      button.innerHTML = `${icon(effective)}<span>Theme</span>`;
      button.setAttribute("aria-label", `Theme: ${effective === "dark" ? "dark" : "light"} mode`);
      button.setAttribute("title", "Choose appearance");
    });
    document.querySelectorAll(".theme-current").forEach(node => {
      node.textContent = effective === "dark" ? "Dark" : "Light";
    });
  };

  apply();
  const button = document.querySelector("#theme-toggle");
  if (!button || button.dataset.themeReady) return;
  button.dataset.themeReady = "true";
  button.classList.add("theme-control");
  const wrapper = document.createElement("div");
  wrapper.className = "theme-popover";
  wrapper.hidden = true;
  wrapper.innerHTML = `
    <p>Appearance</p>
    ${["light", "dark", "system"].map(option => `
      <button type="button" class="theme-option" data-theme-option="${option}">
        <span>${option === "light" ? "Light" : option === "dark" ? "Dark" : "System"}</span>
        ${mode === option ? '<span class="theme-check">Current</span>' : ""}
      </button>`).join("")}`;
  button.parentElement.insertBefore(wrapper, button.nextElementSibling);

  button.addEventListener("click", event => {
    event.stopPropagation();
    wrapper.hidden = !wrapper.hidden;
    button.setAttribute("aria-expanded", String(!wrapper.hidden));
  });
  wrapper.addEventListener("click", event => {
    const option = event.target.closest("[data-theme-option]");
    if (!option) return;
    progress.themeMode = option.dataset.themeOption;
    progress.theme = effectiveTheme(progress.themeMode);
    saveProgress(progress);
    location.reload();
  });
  document.addEventListener("click", event => {
    if (!wrapper.contains(event.target) && event.target !== button) {
      wrapper.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }
  });
  if (mode === "system") matchMedia("(prefers-color-scheme: dark)").addEventListener("change", apply);
}
