// Replace this with your live backend API URL once ready
const API_BASE_URL = "https://YOUR-BACKEND-URL.com";

const MODULES = {
  churnshield: {
    title: "ChurnShield",
    desc: "Predict customer churn risk using Gradient Boosting (78.68% accuracy).",
    endpoint: "/predict/churn",
    tag: "Retention",
  },
  heartguard: {
    title: "HeartGuard",
    desc: "Assess cardiovascular risk across clinical metrics (86.89% accuracy).",
    endpoint: "/predict/heart",
    tag: "Health ML",
  },
  studyshield: {
    title: "StudyShield",
    desc: "Forecast academic outcomes with Random Forest (91.5% accuracy).",
    endpoint: "/predict/study",
    tag: "EdTech",
  },
  careershield: {
    title: "CareerShield",
    desc: "AI rule engine matching skills across 10 Nigerian career tracks.",
    endpoint: "/predict/career",
    tag: "Careers",
  },
  forexsense: {
    title: "ForexSense",
    desc: "Evaluate Smart Money Concepts trade setups (89% accuracy).",
    endpoint: "/predict/forex",
    tag: "Trading",
  },
  healthcheck: {
    title: "HealthCheck",
    desc: "General wellness screening powered by Random Forest (90.75% accuracy).",
    endpoint: "/predict/health",
    tag: "Wellness",
  },
};

const contentArea = document.getElementById("content-area");
const navButtons = document.querySelectorAll(".nav-btn");

function setActiveNav(key) {
  navButtons.forEach((btn) => {
    const active = btn.dataset.module === key;
    btn.className = active
      ? "nav-btn w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium bg-gray-800 text-white"
      : "nav-btn w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white";
  });
}

function renderOverview() {
  setActiveNav("overview");
  const cards = Object.entries(MODULES)
    .map(
      ([key, m]) => `
      <div onclick="renderModule('${key}')" class="cursor-pointer bg-card border border-gray-800 hover:border-brand rounded-xl p-5 transition">
        <span class="inline-block text-xs px-2 py-0.5 rounded bg-gray-900 text-brand mb-3">${m.tag}</span>
        <h3 class="text-lg font-semibold text-white">${m.title}</h3>
        <p class="text-sm text-gray-400 mt-2 leading-relaxed">${m.desc}</p>
        <div class="mt-4 text-xs font-medium text-brand">Open module →</div>
      </div>
    `
    )
    .join("");

  contentArea.innerHTML = `
    <header class="mb-8">
      <h2 class="text-3xl font-bold text-white">Welcome to Aegis AI</h2>
      <p class="text-gray-400 mt-2">Select a decision-intelligence module below to run a prediction.</p>
    </header>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      ${cards}
    </div>
  `;
}

function renderModule(key) {
  const m = MODULES[key];
  if (!m) return renderOverview();
  setActiveNav(key);

  contentArea.innerHTML = `
    <button onclick="renderOverview()" class="text-sm text-gray-400 hover:text-white mb-6 inline-block">← Back to Overview</button>
    <div class="bg-card border border-gray-800 rounded-xl p-6 max-w-2xl">
      <span class="inline-block text-xs px-2 py-0.5 rounded bg-gray-900 text-brand mb-3">${m.tag}</span>
      <h2 class="text-2xl font-bold text-white">${m.title}</h2>
      <p class="text-gray-400 text-sm mt-1">${m.desc}</p>

      <div class="mt-6 p-4 rounded-lg bg-gray-900 border border-gray-800 text-sm text-gray-300">
        Input form ready to wire to <code class="text-brand">${API_BASE_URL}${m.endpoint}</code>.
      </div>
    </div>
  `;
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mod = btn.dataset.module;
    if (mod === "overview") renderOverview();
    else renderModule(mod);
  });
});

renderOverview();
