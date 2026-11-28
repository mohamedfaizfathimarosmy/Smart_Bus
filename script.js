// =====================================================
// Smart Bus - Sample Sri Lanka Bus Route Data & Logic
// NOTE: All bus numbers, timings, and fares below are
// illustrative sample estimates for demo purposes only.
// =====================================================

const SAMPLE_ROUTES = [
  {
    busNumber: "Route 98 / SLTB-104",
    busType: "Normal Service",
    from: "Sammanthurai",
    to: "Kalmunai",
    stops: ["Sammanthurai", "Malwatta", "Sainthamaruthu", "Kalmunai"],
    estimatedTime: "20 - 25 mins (Est.)",
    estimatedFare: "LKR 60 - 80 (Est.)",
    sampleFrequency: "Every ~20 mins (Est.)"
  },
  {
    busNumber: "Route 98 / Exp-202",
    busType: "Semi-Luxury",
    from: "Kalmunai",
    to: "Sammanthurai",
    stops: ["Kalmunai", "Sainthamaruthu", "Malwatta", "Sammanthurai"],
    estimatedTime: "20 mins (Est.)",
    estimatedFare: "LKR 90 (Est.)",
    sampleFrequency: "Every ~30 mins (Est.)"
  },
  {
    busNumber: "Route 214 / SLTB-118",
    busType: "Normal Service",
    from: "Sammanthurai",
    to: "Ampara",
    stops: ["Sammanthurai", "Veeramunai", "Valathapiddy", "Ampara"],
    estimatedTime: "35 - 45 mins (Est.)",
    estimatedFare: "LKR 110 - 130 (Est.)",
    sampleFrequency: "Every ~30 mins (Est.)"
  },
  {
    busNumber: "Route 214 / Pvt-305",
    busType: "Normal Service",
    from: "Ampara",
    to: "Sammanthurai",
    stops: ["Ampara", "Valathapiddy", "Veeramunai", "Sammanthurai"],
    estimatedTime: "35 - 45 mins (Est.)",
    estimatedFare: "LKR 110 - 130 (Est.)",
    sampleFrequency: "Every ~30 mins (Est.)"
  },
  {
    busNumber: "Route 98 / SLTB-410",
    busType: "Normal Service",
    from: "Ampara",
    to: "Kalmunai",
    stops: ["Ampara", "Chavalakadai", "Sammanthurai Junction", "Kalmunai"],
    estimatedTime: "45 - 55 mins (Est.)",
    estimatedFare: "LKR 140 - 160 (Est.)",
    sampleFrequency: "Every ~25 mins (Est.)"
  },
  {
    busNumber: "Route 98 / AC-512",
    busType: "A/C Express",
    from: "Ampara",
    to: "Kalmunai",
    stops: ["Ampara", "Chavalakadai", "Kalmunai"],
    estimatedTime: "35 - 40 mins (Est.)",
    estimatedFare: "LKR 240 (Est.)",
    sampleFrequency: "Every ~1 hour (Est.)"
  },
  {
    busNumber: "Route 98 / SLTB-411",
    busType: "Normal Service",
    from: "Kalmunai",
    to: "Ampara",
    stops: ["Kalmunai", "Sammanthurai Junction", "Chavalakadai", "Ampara"],
    estimatedTime: "45 - 55 mins (Est.)",
    estimatedFare: "LKR 140 - 160 (Est.)",
    sampleFrequency: "Every ~25 mins (Est.)"
  },
  {
    busNumber: "Route 67 / SLTB-701",
    busType: "Normal Service",
    from: "Kalmunai",
    to: "Akkaraipattu",
    stops: ["Kalmunai", "Nintavur", "Addalaichenai", "Akkaraipattu"],
    estimatedTime: "30 - 40 mins (Est.)",
    estimatedFare: "LKR 100 - 120 (Est.)",
    sampleFrequency: "Every ~15 mins (Est.)"
  },
  {
    busNumber: "Route 67 / Pvt-720",
    busType: "Semi-Luxury",
    from: "Kalmunai",
    to: "Akkaraipattu",
    stops: ["Kalmunai", "Nintavur", "Akkaraipattu"],
    estimatedTime: "25 - 30 mins (Est.)",
    estimatedFare: "LKR 150 (Est.)",
    sampleFrequency: "Every ~40 mins (Est.)"
  },
  {
    busNumber: "Route 67 / SLTB-702",
    busType: "Normal Service",
    from: "Akkaraipattu",
    to: "Kalmunai",
    stops: ["Akkaraipattu", "Addalaichenai", "Nintavur", "Kalmunai"],
    estimatedTime: "30 - 40 mins (Est.)",
    estimatedFare: "LKR 100 - 120 (Est.)",
    sampleFrequency: "Every ~15 mins (Est.)"
  },
  {
    busNumber: "Route 218 / SLTB-808",
    busType: "Normal Service",
    from: "Ampara",
    to: "Akkaraipattu",
    stops: ["Ampara", "Irakkamam", "Addalaichenai", "Akkaraipattu"],
    estimatedTime: "50 - 60 mins (Est.)",
    estimatedFare: "LKR 160 - 180 (Est.)",
    sampleFrequency: "Every ~45 mins (Est.)"
  },
  {
    busNumber: "Route 218 / Pvt-812",
    busType: "Normal Service",
    from: "Akkaraipattu",
    to: "Ampara",
    stops: ["Akkaraipattu", "Addalaichenai", "Irakkamam", "Ampara"],
    estimatedTime: "50 - 60 mins (Est.)",
    estimatedFare: "LKR 160 - 180 (Est.)",
    sampleFrequency: "Every ~45 mins (Est.)"
  }
];

// DOM Elements
const searchForm = document.getElementById("route-search-form");
const startSelect = document.getElementById("start-location");
const endSelect = document.getElementById("end-location");
const swapBtn = document.getElementById("swap-btn");
const resetBtn = document.getElementById("reset-btn");
const resultsHeader = document.getElementById("results-header");
const resultsTitle = document.getElementById("results-title");
const resultsCount = document.getElementById("results-count");
const resultsContainer = document.getElementById("results-container");
const quickChips = document.querySelectorAll(".quick-chip");

// Render the initial welcome state
function renderInitialState() {
  resultsHeader.classList.add("hidden");
  resultsContainer.innerHTML = `
    <div class="empty-state">
      <div class="empty-icon" aria-hidden="true">🗺️</div>
      <h3>Ready to Search</h3>
      <p>
        Choose a <strong>Starting Point</strong> and <strong>Destination</strong> above, then click
        <strong>Search Bus Route</strong> to view available sample buses.
      </p>
    </div>
  `;
}

// Render a friendly message (validation warning or no-route message)
function renderMessage(title, text, isError = false) {
  resultsHeader.classList.add("hidden");
  const cardClass = isError ? "message-card error-card" : "message-card";
  const icon = isError ? "⚠️" : "🚫";

  resultsContainer.innerHTML = `
    <div class="${cardClass}">
      <div class="message-icon" aria-hidden="true">${icon}</div>
      <h3>${title}</h3>
      <p>${text}</p>
    </div>
  `;
}

// Build HTML for each matching route card
function createRouteCard(route) {
  const stopsHtml = route.stops
    .map((stop, index) => {
      const arrow =
        index < route.stops.length - 1
          ? '<li class="stop-arrow" aria-hidden="true">→</li>'
          : "";
      return `<li class="stop-pill">${stop}</li>${arrow}`;
    })
    .join("");

  return `
    <article class="route-card">
      <div class="route-card-top">
        <div>
          <h4 class="route-path">${route.from} → ${route.to}</h4>
        </div>
        <div class="bus-badge-group">
          <span class="bus-number">${route.busNumber}</span>
          <span class="bus-type">${route.busType}</span>
        </div>
      </div>

      <div class="route-metrics">
        <div class="metric-item">
          <span class="metric-label">Estimated Travel Time</span>
          <span class="metric-value">${route.estimatedTime}</span>
        </div>
        <div class="metric-item">
          <span class="metric-label">Estimated Fare</span>
          <span class="metric-value">${route.estimatedFare}</span>
        </div>
        <div class="metric-item">
          <span class="metric-label">Sample Frequency</span>
          <span class="metric-value">${route.sampleFrequency}</span>
        </div>
      </div>

      <div class="stops-section">
        <span class="stops-label">Sample Stops Along Route:</span>
        <ul class="stops-list">
          ${stopsHtml}
        </ul>
      </div>

      <p class="card-estimate-note">
        * Illustrative estimate only — actual bus numbers, timings, and fares may vary.
      </p>
    </article>
  `;
}

// Search and display matching bus routes
function searchRoutes() {
  const start = startSelect.value;
  const end = endSelect.value;

  if (!start || !end) {
    renderMessage(
      "Please Select Both Locations",
      "Choose both a Starting Point and a Destination before searching.",
      true
    );
    return;
  }

  if (start === end) {
    renderMessage(
      "Same Location Selected",
      "Starting Point and Destination cannot be the same. Please select two different towns.",
      true
    );
    return;
  }

  const matches = SAMPLE_ROUTES.filter(
    (route) => route.from === start && route.to === end
  );

  if (matches.length === 0) {
    renderMessage(
      "No Bus Route Available",
      `Sorry, no direct bus route is available from <strong>${start}</strong> to <strong>${end}</strong> in our sample data. Try swapping locations or connecting via <strong>Kalmunai</strong> or <strong>Ampara</strong>.`,
      false
    );
    return;
  }

  resultsTitle.textContent = `Sample Routes: ${start} to ${end}`;
  resultsCount.textContent = `${matches.length} ${matches.length === 1 ? "route" : "routes"} found`;
  resultsHeader.classList.remove("hidden");
  resultsContainer.innerHTML = matches.map(createRouteCard).join("");
}

// Event: Form Submit (Search Bus Route button)
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchRoutes();
});

// Event: Swap Locations button
swapBtn.addEventListener("click", () => {
  const temp = startSelect.value;
  startSelect.value = endSelect.value;
  endSelect.value = temp;

  // Automatically refresh results if both dropdowns now have values
  if (startSelect.value && endSelect.value) {
    searchRoutes();
  }
});

// Event: Clear Selection button
resetBtn.addEventListener("click", () => {
  startSelect.value = "";
  endSelect.value = "";
  renderInitialState();
});

// Event: Quick sample route shortcut buttons
quickChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    startSelect.value = chip.dataset.start;
    endSelect.value = chip.dataset.end;
    searchRoutes();
  });
});

