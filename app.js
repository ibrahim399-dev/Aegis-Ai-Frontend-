const DEFAULT_API_URL = "https://YOUR-BACKEND-URL.com";

const MODULES = {
  churnshield: {
    title: "ChurnShield",
    tag: "Retention",
    endpoint: "/predict/churn",
    desc: "Predict customer churn risk (Gradient Boosting).",
    samplePayload: { tenure: 12, monthly_charges: 70.5, contract: "Month-to-month" },
  },
  heartguard: {
    title: "HeartGuard",
    tag: "Health ML",
    endpoint: "/predict/heart",
    desc: "Cardiovascular risk screening from clinical inputs.",
    samplePayload: { age: 52, trestbps: 130, chol: 220 },
  },
  studyshield: {
    title: "StudyShield",
    tag: "EdTech",
    endpoint: "/predict/study",
    desc: "Forecast academic outcomes (Random Forest).",
    samplePayload: { study_hours: 18, attendance_pct: 85, past_score: 72 },
  },
  careershield: {
    title: "CareerShield",
    tag: "Careers",
    endpoint: "/predict/career",
    desc: "Rule-engine matching across Nigerian career tracks.",
    samplePayload: { skills: ["python", "sql"], interest: "data" },
  },
  forexsense: {
    title: "ForexSense",
    tag: "Trading",
    endpoint: "/predict/forex",
    desc: "Evaluate Smart Money Concepts trade setups.",
    samplePayload: { pair: "EURUSD", session: "London", rr: 3.0 },
  },
  healthcheck: {
    title: "HealthCheck",
    tag: "Wellness",
    endpoint: "/predict/health",
    desc: "General wellness screening (Random Forest).",
    samplePayload: { sleep_hours: 7, stress_level: 4, activity_days: 3 },
  },
};

const STORAGE_KEY = "aegis_api_base_url";
const contentArea = document.getElementById("content-area");
const statusEl = document.getElementById("api-status");
const navButtons = document.querySelectorAll(".nav-btn");

function getApiUrl() {
  return (localStorage.getItem(STORAGE_KEY) || DEFAULT_API_URL).replace(/\/+$/, "");
}

function updateStatusLabel() {
  const url = getApiUrl();
  if (!statusEl) return;
  const configured = url && !url.includes("YOUR-BACKEND-URL");
  statusEl.textContent = configured ? "Connected (ready)" : "Set API URL";
  statusEl.className = configured ? "text-emerald-400" : "text-yellow-400";
}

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
  updateStatusLabel();
  const currentUrl = getApiUrl();

  const cards = Object.entries(MODULES)
    .map(
      ([key, m]) => `
      <div onclick="renderModule('${key}')" class="cursor-pointer bg-card border border-gray-800 hover:border-brand rounded-xl p-5 transition">
        <span class="inline-block text-xs px-2 py-0.5 rounded bg-gray-900 text-brand mb-3">${m.tag}</span>
        <h3 class="text-lg font-semibold text-white">${m.title}</h3>
        <p class="text-sm text-gray-400 mt-2 leading-relaxed">${m.desc}</p>
        <div class="mt-4 text-xs font-medium text-brand">Open module →</div>
      </div>`
    )
    .join("");

  contentArea.innerHTML = `
    <header class="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 class="text-3xl font-bold text-white">Aegis AI Frontend</h2>
        <p class="text-gray-400 mt-1">Standalone UI — no Streamlit session locks.</p>
      </div>
      <div class="flex gap-2 w-full md:w-auto">
        <input id="api-url-input" type="url" value="${currentUrl}" placeholder="https://your-api.onrender.com"
          class="flex-1 md:w-72 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white" />
        <button id="save-api-btn" class="px-4 py-2 rounded-lg bg-brand text-gray-950 font-semibold text-sm">Save API</button>
      </div>
    </header>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">${cards}</div>
  `;

  document.getElementById("save-api-btn").addEventListener("click", () => {
    const val = document.getElementById("api-url-input").value.trim();
    if (val) localStorage.setItem(STORAGE_KEY, val);
    else localStorage.removeItem(STORAGE_KEY);
    updateStatusLabel();
  });
}
<!-- Replace the raw JSON textarea with this friendly form -->
<form id="churn-form" style="display: flex; flex-direction: column; gap: 12px; max-width: 400px;">
  <label>
    How many months have they been a customer?
    <input type="number" id="tenure" value="12" min="0" required />
  </label>

  <label>
    Monthly bill amount ($)
    <input type="number" id="monthly_charges" value="70.5" step="0.01" required />
  </label>

  <label>
    Contract type
    <select id="contract">
      <option value="Month-to-month">Month-to-month</option>
      <option value="One year">One year</option>
      <option value="Two year">Two year</option>
    </select>
  </label>

  <button type="submit">Check Churn Risk</button>
</form>

<div id="result"></div>



  contentArea.innerHTML = `
    <button onclick="renderOverview()" class="text-sm text-gray-400 hover:text-white mb-5 inline-block">← Back to Overview</button>
    <div class="bg-card border border-gray-800 rounded-xl p-6 max-w-2xl">
      <span class="inline-block text-xs px-2 py-0.5 rounded bg-gray-900 text-brand mb-3">${m.tag}</span>
      <h2 class="text-2xl font-bold text-white">${m.title}</h2>
      <p class="text-gray-400 text-sm mt-1">${m.desc}</p>
      <p class="text-xs text-gray-500 mt-2">Endpoint: <code class="text-brand">${getApiUrl()}${m.endpoint}</code></p>

      <label class="block text-xs text-gray-400 mt-5 mb-1.5">Request JSON (edit to match your backend schema)</label>
      <textarea id="payload-input" rows="6" class="w-full bg-gray-950 border border-gray-700 rounded-lg p-3 text-xs font-mono text-gray-100">${JSON.stringify(m.samplePayload, null, 2)}</textarea>

      <button id="run-btn" class="mt-4 px-5 py-2.5 rounded-lg bg-brand text-gray-950 font-semibold text-sm">Run Prediction</button>
      <pre id="result-box" class="mt-4 p-4 rounded-lg bg-gray-950 border border-gray-800 text-xs font-mono text-gray-300 overflow-x-auto">Waiting for input...</pre>
    </div>
  `;

  document.getElementById("run-btn").addEventListener("click", async () => {
    const resultBox = document.getElementById("result-box");
    const baseUrl = getApiUrl();
    let parsed;
    try {
      parsed = JSON.parse(document.getElementById("payload-input").value);
    } catch {
      resultBox.textContent = "Invalid JSON in request box.";
      return;
    }

    resultBox.textContent = "Calling backend...";
    try {
      const res = await fetch(`${baseUrl}${m.endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });
      const text = await res.text();
      resultBox.textContent = `HTTP ${res.status}\n${text}`;
    } catch (err) {
      resultBox.textContent = `Request failed (check API URL / CORS): ${err.message}`;
    }
  });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mod = btn.dataset.module;
    if (mod === "overview") renderOverview();
    else renderModule(mod);
  });
});

renderOverview();
document.getElementById('churn-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const payload = {
    tenure: Number(document.getElementById('tenure').value),
    monthly_charges: Number(document.getElementById('monthly_charges').value),
    contract: document.getElementById('contract').value
  };

  try {
    const res = await fetch('https://your-real-backend-url/predict/churn', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    document.getElementById('result').innerText = `Result: ${data.prediction}`;
  } catch (err) {
    document.getElementById('result').innerText = "Unable to get a prediction right now. Please try again.";
  }
});

