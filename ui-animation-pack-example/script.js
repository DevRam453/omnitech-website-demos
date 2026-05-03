const effects = {
  decrypt: {
    title: "Decrypt Text",
    render: () => `<div class="decrypt-text" id="decryptText">MODERN UI</div>`,
    init: () => decrypt("MODERN UI"),
  },
  pressure: {
    title: "Text Pressure",
    render: () =>
      `<div class="pressure-text">${"PRESSURE".split("").map((letter, index) => `<span style="animation-delay:${index * 70}ms">${letter}</span>`).join("")}</div>`,
  },
  split: {
    title: "Split Reveal",
    render: () =>
      `<div class="split-text">${"OMNI MOTION".split("").map((letter, index) => `<span style="animation-delay:${index * 42}ms">${letter === " " ? "&nbsp;" : letter}</span>`).join("")}</div>`,
  },
  typewriter: {
    title: "Typewriter",
    render: () => `<div class="typewriter-text">Plug motion into your next project.</div>`,
  },
  gradient: {
    title: "Gradient Sweep",
    render: () => `<div class="gradient-text">ANIMATE EVERYTHING</div>`,
  },
  magnetic: {
    title: "Magnetic Button",
    render: () => `<button class="magnetic-button" id="magneticButton" type="button">Hover me</button>`,
    init: () => {
      const button = document.querySelector("#magneticButton");
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.32;
        button.style.setProperty("--mx", `${x}px`);
        button.style.setProperty("--my", `${y}px`);
      });
      button.addEventListener("mouseleave", () => {
        button.style.setProperty("--mx", "0px");
        button.style.setProperty("--my", "0px");
      });
    },
  },
  shine: {
    title: "Shine CTA",
    render: () => `<button class="shine-button" type="button">Buy OMNI Motion Kit</button>`,
  },
  cards: {
    title: "Hover Cards",
    render: () => `
      <div class="hover-stack">
        <article class="hover-demo-card"><h3>Reveal</h3><p>Lift and glow</p></article>
        <article class="hover-demo-card"><h3>Focus</h3><p>Soft tilt</p></article>
        <article class="hover-demo-card"><h3>Polish</h3><p>Micro motion</p></article>
      </div>
    `,
  },
  spotlight: {
    title: "Spotlight Card",
    render: () => `
      <article class="spotlight-card" id="spotlightCard">
        <span></span>
        <h3>Cursor spotlight</h3>
        <p>Move around this card to see the light track the interaction.</p>
      </article>
    `,
    init: () => {
      const card = document.querySelector("#spotlightCard");
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--y", `${event.clientY - rect.top}px`);
      });
    },
  },
  loader: {
    title: "Loaders",
    render: () => `
      <div class="loader-wrap">
        <div class="loader"></div>
        <div class="dots"><span></span><span></span><span></span></div>
      </div>
    `,
  },
  progress: {
    title: "Progress Ring",
    render: () => `
      <div class="ring-wrap">
        <svg class="progress-ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="48"></circle>
          <circle class="ring-progress" cx="60" cy="60" r="48"></circle>
        </svg>
        <strong>84%</strong>
      </div>
    `,
  },
  form: {
    title: "Form Focus",
    render: () => `
      <div class="form-demo">
        <label>Project email<input type="email" placeholder="client@omnitech.dev" /></label>
        <label>Launch date<input type="text" placeholder="Next Friday" /></label>
      </div>
    `,
  },
  aurora: {
    title: "Aurora Background",
    render: () => `<div class="aurora-demo"><span></span><span></span><span></span><strong>OMNI</strong></div>`,
  },
  counter: {
    title: "Counters",
    render: () => `
      <div class="counter-row">
        <article class="counter"><div><strong data-target="98">0</strong><span>% polished</span></div></article>
        <article class="counter"><div><strong data-target="24">0</strong><span>effects</span></div></article>
        <article class="counter"><div><strong data-target="7">0</strong><span>sections</span></div></article>
      </div>
    `,
    init: () => animateCounters(),
  },
};

const tabs = [...document.querySelectorAll(".effect-tab")];
const previewBox = document.querySelector("#previewBox");
const previewTitle = document.querySelector("#library-title");
const replayButton = document.querySelector("#replayButton");
const unlockForm = document.querySelector("#unlockForm");
const accessCode = document.querySelector("#accessCode");
const accessMessage = document.querySelector("#accessMessage");
const lockedLibrary = document.querySelector("#lockedLibrary");
const animationCatalog = document.querySelector("#animationCatalog");
const libraryFilters = [...document.querySelectorAll(".library-filter")];
const codeSample = document.querySelector("#codeSample code");
const copyCurrent = document.querySelector("#copyCurrent");
const snippetPreview = document.querySelector("#snippetPreview");
let activeEffect = "decrypt";
let activeCategory = "all";
let activeSnippet = "";
let activeMotionId = "";

const categoryNames = [
  "Text",
  "Buttons",
  "Cards",
  "Loaders",
  "Navigation",
  "Scroll",
  "Forms",
  "Media",
  "Dashboards",
  "Backgrounds",
];

const effectNames = {
  Text: ["Decrypt Text", "Split Reveal", "Text Pressure", "Blur In", "Typewriter", "Gradient Sweep", "Letter Flip", "Wave Text", "Scramble Reveal", "Word Stagger"],
  Buttons: ["Magnetic Button", "Shine CTA", "Ripple Click", "Elastic Press", "Glow Pulse", "Icon Slide", "Border Draw", "Liquid Fill", "Arrow Nudge", "Sticky Hover"],
  Cards: ["Tilt Card", "Spotlight Card", "Lift Reveal", "Glow Border", "Expand Card", "Stack Shift", "Flip Preview", "Depth Hover", "Image Peel", "Soft Float"],
  Loaders: ["Orbit Loader", "Dot Bounce", "Progress Bar", "Skeleton Pulse", "Ring Spin", "Wave Loader", "Step Loader", "Page Fade", "Blob Loader", "Typing Dots"],
  Navigation: ["Active Pill", "Underline Trail", "Tab Slider", "Menu Reveal", "Mobile Drawer", "Breadcrumb Fade", "Nav Glow", "Icon Morph", "Dropdown Motion", "Sticky Shrink"],
  Scroll: ["Fade Up", "Stagger Grid", "Parallax Panel", "Timeline Reveal", "Number Rise", "Image Wipe", "Section Snap", "Scale In", "Side Reveal", "Sticky Story"],
  Forms: ["Floating Label", "Focus Glow", "Success Check", "Error Shake", "Toggle Slide", "Range Fill", "Stepper Motion", "Input Clear", "Password Reveal", "Submit Loader"],
  Media: ["Image Mask", "Gallery Lift", "Video Glow", "Product Spin", "Zoom Reveal", "Caption Slide", "Before After", "Thumbnail Trail", "Poster Fade", "Media Scrub"],
  Dashboards: ["Metric Counter", "Chart Bars", "Progress Ring", "Data Pulse", "Table Reveal", "Stat Spark", "KPI Glow", "Loading Row", "Filter Motion", "Empty State"],
  Backgrounds: ["Gradient Mesh", "Floating Chips", "Grid Drift", "Spotlight Cursor", "Noise Layer", "Soft Beam", "Particle Field", "Aurora Motion", "Radial Pulse", "Glass Sweep"],
};

const animationLibrary = categoryNames.flatMap((category) =>
  effectNames[category].map((name, index) => ({
    id: `${category.toLowerCase()}-${index + 1}`,
    category,
    name,
    number: categoryNames.indexOf(category) * 10 + index + 1,
    snippet: buildSnippet(name, category),
  })),
);

function decrypt(finalText, selector = "#decryptText") {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
  const target = document.querySelector(selector);
  if (!target) return;
  let frame = 0;
  const interval = setInterval(() => {
    target.textContent = finalText
      .split("")
      .map((letter, index) => {
        if (letter === " ") return " ";
        if (index < frame / 3) return finalText[index];
        return letters[Math.floor(Math.random() * letters.length)];
      })
      .join("");
    frame += 1;
    if (frame > finalText.length * 3 + 8) {
      target.textContent = finalText;
      clearInterval(interval);
    }
  }, 42);
}

function buildSnippet(name, category) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const templates = {
    Text: `<!-- ${name} | ${category} -->\n<h2 class="${slug}">OMNI Motion</h2>\n\n<style>\n.${slug} {\n  display: inline-block;\n  background: linear-gradient(90deg, #52e8ff, #ff4fd8, #80ffb2);\n  background-size: 240%;\n  color: transparent;\n  -webkit-background-clip: text;\n  background-clip: text;\n  animation: ${slug}-sweep 2200ms linear infinite;\n}\n\n@keyframes ${slug}-sweep {\n  to { background-position: 240% center; }\n}\n</style>`,
    Buttons: `<!-- ${name} | ${category} -->\n<button class="${slug}">Launch now</button>\n\n<style>\n.${slug} {\n  position: relative;\n  overflow: hidden;\n  border: 0;\n  border-radius: 12px;\n  padding: 14px 22px;\n  background: linear-gradient(135deg, #8c5cff, #ff4fd8);\n  color: white;\n  font-weight: 800;\n  transition: transform 180ms ease, box-shadow 180ms ease;\n}\n\n.${slug}:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 18px 38px rgba(140, 92, 255, .32);\n}\n</style>`,
    Cards: `<!-- ${name} | ${category} -->\n<article class="${slug}"><h3>Feature card</h3><p>Hover to reveal depth.</p></article>\n\n<style>\n.${slug} {\n  border: 1px solid rgba(255,255,255,.12);\n  border-radius: 14px;\n  padding: 22px;\n  background: rgba(255,255,255,.06);\n  transition: transform 200ms ease, border-color 200ms ease;\n}\n\n.${slug}:hover {\n  transform: translateY(-8px) rotateX(4deg);\n  border-color: #52e8ff;\n}\n</style>`,
    Loaders: `<!-- ${name} | ${category} -->\n<div class="${slug}"></div>\n\n<style>\n.${slug} {\n  width: 54px;\n  aspect-ratio: 1;\n  border: 6px solid rgba(255,255,255,.14);\n  border-top-color: #52e8ff;\n  border-radius: 50%;\n  animation: ${slug}-spin 800ms linear infinite;\n}\n\n@keyframes ${slug}-spin {\n  to { transform: rotate(360deg); }\n}\n</style>`,
    Navigation: `<!-- ${name} | ${category} -->\n<nav class="${slug}"><a class="active">Home</a><a>Work</a><a>Contact</a></nav>\n\n<style>\n.${slug} a {\n  display: inline-block;\n  padding: 10px 14px;\n  border-radius: 999px;\n  color: #a8a0be;\n  transition: color 160ms ease, background 160ms ease;\n}\n\n.${slug} a:hover,\n.${slug} .active {\n  color: white;\n  background: rgba(82,232,255,.16);\n}\n</style>`,
    Scroll: `<!-- ${name} | ${category} -->\n<section class="${slug}">Scroll reveal content</section>\n\n<style>\n.${slug} {\n  opacity: 0;\n  transform: translateY(24px);\n  animation: ${slug}-enter 700ms cubic-bezier(.2,.8,.2,1) forwards;\n}\n\n@keyframes ${slug}-enter {\n  to { opacity: 1; transform: translateY(0); }\n}\n</style>`,
    Forms: `<!-- ${name} | ${category} -->\n<label class="${slug}">Email<input placeholder="you@example.com" /></label>\n\n<style>\n.${slug} input {\n  border: 1px solid rgba(255,255,255,.14);\n  border-radius: 10px;\n  padding: 14px;\n  transition: border-color 160ms ease, box-shadow 160ms ease;\n}\n\n.${slug} input:focus {\n  border-color: #52e8ff;\n  box-shadow: 0 0 0 4px rgba(82,232,255,.14);\n  outline: none;\n}\n</style>`,
    Media: `<!-- ${name} | ${category} -->\n<div class="${slug}"><img src="image.jpg" alt="" /></div>\n\n<style>\n.${slug} {\n  overflow: hidden;\n  border-radius: 16px;\n}\n\n.${slug} img {\n  width: 100%;\n  display: block;\n  transition: transform 450ms ease, filter 450ms ease;\n}\n\n.${slug}:hover img {\n  transform: scale(1.08);\n  filter: saturate(1.2);\n}\n</style>`,
    Dashboards: `<!-- ${name} | ${category} -->\n<div class="${slug}"><strong>84%</strong><span>Complete</span></div>\n\n<style>\n.${slug} strong {\n  display: block;\n  font-size: 3rem;\n  animation: ${slug}-pop 520ms cubic-bezier(.2,.8,.2,1) both;\n}\n\n@keyframes ${slug}-pop {\n  from { opacity: 0; transform: scale(.82); }\n  to { opacity: 1; transform: scale(1); }\n}\n</style>`,
    Backgrounds: `<!-- ${name} | ${category} -->\n<div class="${slug}"></div>\n\n<style>\n.${slug} {\n  min-height: 260px;\n  background: radial-gradient(circle at 20% 20%, #52e8ff, transparent 28%), radial-gradient(circle at 80% 70%, #ff4fd8, transparent 30%), #070711;\n  animation: ${slug}-drift 5s ease-in-out infinite alternate;\n}\n\n@keyframes ${slug}-drift {\n  to { filter: hue-rotate(28deg); transform: scale(1.02); }\n}\n</style>`,
  };
  return templates[category];
}

function animateCounters() {
  document.querySelectorAll("[data-target]").forEach((counter) => {
    const target = Number(counter.dataset.target);
    let value = 0;
    const step = Math.max(1, Math.ceil(target / 34));
    const interval = setInterval(() => {
      value = Math.min(target, value + step);
      counter.textContent = value;
      if (value >= target) clearInterval(interval);
    }, 28);
  });
}

function renderEffect(effectName) {
  activeEffect = effectName;
  const effect = effects[effectName];
  previewTitle.textContent = effect.title;
  previewBox.innerHTML = effect.render();
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.effect === effectName));
  if (effect.init) effect.init();
}

function renderCatalog() {
  const visible = animationLibrary.filter((item) => activeCategory === "all" || item.category === activeCategory);
  animationCatalog.innerHTML = visible
    .map(
      (item) => `
        <button class="catalog-item ${activeMotionId === item.id ? "active" : ""}" type="button" data-id="${item.id}">
          <span class="motion-number">${String(item.number).padStart(3, "0")}</span>
          <strong>${item.name}</strong>
          <span>${item.category}</span>
        </button>
      `,
    )
    .join("");

  document.querySelectorAll(".catalog-item").forEach((item) => {
    item.addEventListener("click", () => {
      const selected = animationLibrary.find((animation) => animation.id === item.dataset.id);
      selectMotion(selected);
    });
  });
}

function selectMotion(selected) {
  activeMotionId = selected.id;
  activeSnippet = selected.snippet;
  codeSample.textContent = selected.snippet;
  snippetPreview.innerHTML = renderMotionPreview(selected);
  renderCatalog();
  initialiseMotionPreview(selected);
}

function renderMotionPreview(item) {
  const title = `<div class="preview-label"><span>${String(item.number).padStart(3, "0")}</span><strong>${item.name}</strong><em>${item.category}</em></div>`;
  const variant = (item.number - 1) % 10;
  const slug = item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const previews = {
    Text: `${title}<div class="motion-preview text-preview text-v${variant} ${slug}">${renderTextPreview(item.name, variant)}</div>`,
    Buttons: `${title}<div class="motion-preview button-preview button-v${variant}"><button type="button">${item.name}</button></div>`,
    Cards: `${title}<article class="motion-preview card-preview card-v${variant}"><span></span><h4>${item.name}</h4><p>${cardPreviewCopy(variant)}</p></article>`,
    Loaders: `${title}<div class="motion-preview loader-preview loader-v${variant}">${renderLoaderPreview(variant)}</div>`,
    Navigation: `${title}<div class="motion-preview nav-preview nav-v${variant}"><span>Home</span><span class="active">Library</span><span>Docs</span><span>Access</span></div>`,
    Scroll: `${title}<div class="motion-preview scroll-preview scroll-v${variant}">${renderScrollPreview(variant)}</div>`,
    Forms: `${title}<div class="motion-preview form-preview form-v${variant}">${renderFormPreview(variant)}</div>`,
    Media: `${title}<div class="motion-preview media-preview media-v${variant}"><span>${item.name}</span></div>`,
    Dashboards: `${title}<div class="motion-preview dashboard-preview dashboard-v${variant}">${renderDashboardPreview(item.name, variant)}</div>`,
    Backgrounds: `${title}<div class="motion-preview bg-preview bg-v${variant}"><span></span><span></span><span></span><strong>${item.name}</strong></div>`,
  };
  return previews[item.category];
}

function renderTextPreview(name, variant) {
  if (variant === 0) return `<span id="catalogDecrypt">OMNI MOTION</span>`;
  if (variant === 1) return "SPLIT".split("").map((letter, index) => `<span style="animation-delay:${index * 70}ms">${letter}</span>`).join("");
  if (variant === 2) return "PRESSURE".split("").map((letter, index) => `<span style="animation-delay:${index * 60}ms">${letter}</span>`).join("");
  if (variant === 4) return `<span>Typewriter motion for launch pages.</span>`;
  if (variant === 7) return "WAVE TEXT".split("").map((letter, index) => `<span style="animation-delay:${index * 80}ms">${letter === " " ? "&nbsp;" : letter}</span>`).join("");
  if (variant === 9) return `<span><em>Word</em><em>Stagger</em><em>Reveal</em></span>`;
  return `<span>${name}</span>`;
}

function renderLoaderPreview(variant) {
  if (variant === 0) return "";
  if (variant === 4) return "";
  if (variant === 2) return `<div class="load-bar"><span></span></div>`;
  if (variant === 3) return `<div class="skeleton"><span></span><span></span><span></span></div>`;
  if (variant === 5) return `<div class="wave-loader"><span></span><span></span><span></span><span></span><span></span></div>`;
  if (variant === 6) return `<div class="step-loader"><span></span><span></span><span></span><span></span></div>`;
  if (variant === 8) return `<div class="blob-loader"></div>`;
  return `<span></span><span></span><span></span>`;
}

function renderScrollPreview(variant) {
  if (variant === 3) return `<div class="timeline-dot"></div><span></span><span></span><span></span>`;
  if (variant === 5) return `<div class="wipe-panel"></div>`;
  if (variant === 6) return `<div class="snap-panel">Snap</div><div class="snap-panel">Scroll</div>`;
  return `<span></span><span></span><span></span>`;
}

function renderFormPreview(variant) {
  if (variant === 2) return `<div class="success-check"></div><p>Success state</p>`;
  if (variant === 3) return `<label>Email<input class="error-field" value="Fix this" /></label>`;
  if (variant === 4) return `<button class="toggle-demo" type="button"><span></span></button>`;
  if (variant === 5) return `<input type="range" value="72" />`;
  if (variant === 6) return `<div class="stepper-demo"><button>-</button><strong>3</strong><button>+</button></div>`;
  if (variant === 8) return `<label>Password<input type="password" value="omnimotion" /></label>`;
  if (variant === 9) return `<button class="submit-loader" type="button"><span></span>Submitting</button>`;
  return `<label>${variant === 0 ? "Floating Label" : "Project email"}<input placeholder="client@omnitech.dev" /></label>`;
}

function renderDashboardPreview(name, variant) {
  if (variant === 1) return `<div class="chart-mini"><span></span><span></span><span></span><span></span></div>`;
  if (variant === 2) return `<div class="ring-mini"><span></span><strong>76%</strong></div>`;
  if (variant === 4) return `<div class="table-mini"><span></span><span></span><span></span></div>`;
  if (variant === 8) return `<div class="filter-mini"><span>All</span><span class="active">Active</span><span>Done</span></div>`;
  if (variant === 9) return `<div class="empty-mini">No data yet</div>`;
  return `<strong>84%</strong><span>${name}</span><div></div>`;
}

function cardPreviewCopy(variant) {
  return [
    "Tilt the panel for depth.",
    "Move over the card for a spotlight.",
    "Hover to lift the content.",
    "Border glow follows the card.",
    "Expands like a premium feature card.",
    "Stack motion for grouped cards.",
    "Flip-style product preview.",
    "Depth hover for portfolios.",
    "Image peel interaction.",
    "Soft floating card motion.",
  ][variant];
}

function initialiseMotionPreview(item) {
  if (item.category === "Text" && (item.number - 1) % 10 === 0) {
    decrypt("OMNI MOTION", "#catalogDecrypt");
  }
  if (item.category === "Dashboards") {
    const metric = snippetPreview.querySelector(".mini-dashboard-effect strong");
    let value = 0;
    const interval = setInterval(() => {
      value = Math.min(84, value + 4);
      metric.textContent = `${value}%`;
      if (value >= 84) clearInterval(interval);
    }, 26);
  }
  if (item.category === "Cards" && (item.number - 1) % 10 === 1) {
    const card = snippetPreview.querySelector(".card-v1");
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--y", `${event.clientY - rect.top}px`);
    });
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => renderEffect(tab.dataset.effect));
});

replayButton.addEventListener("click", () => renderEffect(activeEffect));

libraryFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    activeCategory = filter.dataset.category;
    libraryFilters.forEach((item) => item.classList.toggle("active", item === filter));
    renderCatalog();
  });
});

unlockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (accessCode.value.trim().toUpperCase() !== "OMNI100") {
    accessMessage.textContent = "That demo code did not unlock the package. Try OMNI100.";
    return;
  }

  lockedLibrary.classList.remove("locked");
  accessMessage.textContent = "Package unlocked. Buyers can now browse effects and copy snippets.";
  const first = animationLibrary[0];
  selectMotion(first);
});

copyCurrent.addEventListener("click", async () => {
  if (!activeSnippet) {
    accessMessage.textContent = "Unlock the library and select an animation first.";
    return;
  }

  try {
    await navigator.clipboard.writeText(activeSnippet);
    accessMessage.textContent = "Snippet copied to clipboard.";
  } catch (error) {
    accessMessage.textContent = "Snippet is visible below and ready to copy.";
  }
});

renderEffect(activeEffect);
renderCatalog();
