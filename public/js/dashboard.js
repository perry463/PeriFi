
const chartCanvas = document.getElementById("portfolioChart");
const chartContext = chartCanvas
  ? chartCanvas.getContext("2d")
  : null;

const chartFilters = document.querySelectorAll(".chart-filter");

let chartPoints = [];
let selectedRange = "1D";
let chartAnimation = null;

let lastMovement = 0;
let marketDirection = 0;
let directionDuration = 0;
let randomSeed = 1;

const chartRanges = {
  "1D": {
    count: 42,
    volatility: 0.85,
    drift: 0.025,
    speed: 1400,
    seed: 137
  },
  "1W": {
    count: 48,
    volatility: 1.05,
    drift: 0.035,
    speed: 1700,
    seed: 251
  },
  "1M": {
    count: 54,
    volatility: 1.15,
    drift: 0.045,
    speed: 2100,
    seed: 389
  },
  "1Y": {
    count: 60,
    volatility: 1.25,
    drift: 0.055,
    speed: 2500,
    seed: 521
  },
  "ALL": {
    count: 72,
    volatility: 1.35,
    drift: 0.065,
    speed: 2900,
    seed: 683
  }
};

// Consistent random generator
function randomValue() {
  randomSeed = (randomSeed * 16807) % 2147483647;

  return (randomSeed - 1) / 2147483646;
}

// Generate realistic-looking illustrative market history
function createChartPoints(range) {
  const settings = chartRanges[range];

  randomSeed = settings.seed;

  const points = [];

  let price = 100;
  let momentum = 0;
  let direction = 0;
  let directionDuration = 0;

  for (let i = 0; i < settings.count; i++) {

    if (directionDuration <= 0) {
      direction = (randomValue() - 0.5) * 0.55;
      directionDuration = 5 + Math.floor(randomValue() * 10);
    }

    directionDuration--;

    const noise =
      (randomValue() + randomValue() + randomValue() - 1.5) *
      settings.volatility *
      2;

    const occasionalMovement =
      randomValue() > 0.985
        ? (randomValue() - 0.5) * settings.volatility * 4
        : 0;

    const movement =
      noise +
      direction +
      momentum * 0.2 +
      settings.drift +
      occasionalMovement;

    momentum = movement;
    price += movement;

    points.push(price);
  }

  return points;
}

// Draw the portfolio chart
function drawChart() {
  if (!chartCanvas || !chartContext || chartPoints.length < 2) return;

  const rect = chartCanvas.getBoundingClientRect();

  if (!rect.width || !rect.height) return;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  chartCanvas.width = Math.round(rect.width * pixelRatio);
  chartCanvas.height = Math.round(rect.height * pixelRatio);

  chartContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const width = rect.width;
  const height = rect.height;

  chartContext.clearRect(0, 0, width, height);

  const padding = {
    top: 22,
    bottom: 22,
    left: 8,
    right: 8
  };

  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const minimum = Math.min(...chartPoints);
  const maximum = Math.max(...chartPoints);

  const valueRange = maximum - minimum || 1;

  // Give the chart some breathing room
  const chartMinimum = minimum - valueRange * 0.17;
  const chartMaximum = maximum + valueRange * 0.17;
  const displayRange = chartMaximum - chartMinimum || 1;

  const coordinates = chartPoints.map((value, index) => ({
    x: padding.left +
      (index / (chartPoints.length - 1)) * chartWidth,

    y: padding.top +
      chartHeight -
      ((value - chartMinimum) / displayRange) * chartHeight
  }));

  const lastPoint = coordinates[coordinates.length - 1];

  // Subtle horizontal grid
  chartContext.beginPath();
  chartContext.strokeStyle = "rgba(150, 150, 150, 0.10)";
  chartContext.lineWidth = 1;

  for (let i = 0; i <= 3; i++) {
    const y = padding.top + (chartHeight / 3) * i;

    chartContext.moveTo(padding.left, y);
    chartContext.lineTo(width - padding.right, y);
  }

  chartContext.stroke();

  // Build a smooth line path
  function createLinePath() {
    chartContext.beginPath();

    chartContext.moveTo(
      coordinates[0].x,
      coordinates[0].y
    );

    for (let i = 1; i < coordinates.length; i++) {
      const previous = coordinates[i - 1];
      const current = coordinates[i];

      const middleX = (previous.x + current.x) / 2;
      const middleY = (previous.y + current.y) / 2;

      chartContext.quadraticCurveTo(
        previous.x,
        previous.y,
        middleX,
        middleY
      );
    }

    chartContext.lineTo(lastPoint.x, lastPoint.y);
  }

  // Gradient fill
  createLinePath();

  chartContext.lineTo(lastPoint.x, height - padding.bottom);
  chartContext.lineTo(
    coordinates[0].x,
    height - padding.bottom
  );

  chartContext.closePath();

  const areaGradient = chartContext.createLinearGradient(
    0,
    padding.top,
    0,
    height - padding.bottom
  );

  areaGradient.addColorStop(0, "rgba(139, 92, 246, 0.20)");
  areaGradient.addColorStop(0.65, "rgba(139, 92, 246, 0.055)");
  areaGradient.addColorStop(1, "rgba(139, 92, 246, 0)");

  chartContext.fillStyle = areaGradient;
  chartContext.fill();

  // Main line
  createLinePath();

  chartContext.strokeStyle = "#A78BFA";
  chartContext.lineWidth = 2.2;
  chartContext.lineJoin = "round";
  chartContext.lineCap = "round";

  chartContext.stroke();

  // Latest price marker
  chartContext.beginPath();
  chartContext.arc(
    lastPoint.x,
    lastPoint.y,
    3.5,
    0,
    Math.PI * 2
  );

  chartContext.fillStyle = "#C4B5FD";
  chartContext.fill();

  chartContext.beginPath();
  chartContext.arc(
    lastPoint.x,
    lastPoint.y,
    7,
    0,
    Math.PI * 2
  );

  chartContext.strokeStyle = "rgba(167, 139, 250, 0.28)";
  chartContext.lineWidth = 1.5;
  chartContext.stroke();
}

// Gentle continuation of the chart
function animateChart() {
  const settings = chartRanges[selectedRange];

  if (!settings || chartPoints.length < 2) return;

  if (chartAnimation) {
    clearInterval(chartAnimation);
  }

  chartAnimation = setInterval(() => {
    const previous = chartPoints[chartPoints.length - 1];

    if (directionDuration <= 0) {
      marketDirection = (Math.random() - 0.5) *
        settings.volatility * 0.45;

      directionDuration = 6 + Math.floor(Math.random() * 10);
    }

    directionDuration--;

    const noise =
      (Math.random() + Math.random() + Math.random() - 1.5) *
      settings.volatility *
      1.6;

    const momentum = lastMovement * 0.16;

    const occasionalMovement =
      Math.random() > 0.985
        ? (Math.random() - 0.5) * settings.volatility * 3
        : 0;

    const movement =
      noise +
      marketDirection +
      momentum +
      settings.drift * 0.3 +
      occasionalMovement;

    lastMovement = movement;

    chartPoints.push(previous + movement);
    chartPoints.shift();

    drawChart();

  }, settings.speed);
}

// Update chart timeframe
function updateChart(range = selectedRange) {
  if (!chartCanvas || !chartContext) return;

  selectedRange = range;

  lastMovement = 0;
  marketDirection = 0;
  directionDuration = 0;

  if (chartAnimation) {
    clearInterval(chartAnimation);
    chartAnimation = null;
  }

  chartPoints = createChartPoints(selectedRange);

  drawChart();
  animateChart();
}

// Timeframe buttons
chartFilters.forEach(button => {
  button.addEventListener("click", () => {
    const range = button.dataset.range;

    if (!chartRanges[range]) return;

    chartFilters.forEach(filter => {
      filter.classList.remove("active");
    });

    button.classList.add("active");

    updateChart(range);
  });
});

// Initial chart
if (chartCanvas && chartContext) {
  const activeFilter = document.querySelector(".chart-filter.active");

  if (activeFilter && chartRanges[activeFilter.dataset.range]) {
    selectedRange = activeFilter.dataset.range;
  }

  updateChart();
} else {
  console.error("Portfolio chart canvas or 2D context not found.");
}

// Redraw on resize
window.addEventListener("resize", drawChart);

// Dashboard wallet balance visibility
const dashboardBalanceToggle = document.getElementById(
  "toggleDashboardBalances"
);

let dashboardBalancesHidden =
  dashboardBalanceToggle?.getAttribute("aria-pressed") === "true";

function updateDashboardBalanceButton() {
  if (!dashboardBalanceToggle) return;

  const icon = dashboardBalanceToggle.querySelector("i");

  if (icon) {
    icon.className = dashboardBalancesHidden
      ? "fas fa-eye-slash"
      : "fas fa-eye";
  }

  dashboardBalanceToggle.setAttribute(
    "aria-label",
    dashboardBalancesHidden
      ? "Show wallet balances"
      : "Hide wallet balances"
  );

  dashboardBalanceToggle.setAttribute(
    "aria-pressed",
    String(dashboardBalancesHidden)
  );
}

dashboardBalanceToggle?.addEventListener("click", async () => {
  const previousValue = dashboardBalancesHidden;
  const newValue = !previousValue;

  dashboardBalanceToggle.disabled = true;

  try {
    const response = await fetch("/settings/hide-balances", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        hideBalances: newValue
      })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "Could not save balance visibility."
      );
    }

    // Save succeeded. Reload so every dashboard balance
    // is rendered using the newly saved database preference.
    window.location.reload();

  } catch (error) {
    dashboardBalancesHidden = previousValue;
    updateDashboardBalanceButton();

    console.error("Dashboard balance visibility error:", error);

    dashboardBalanceToggle.disabled = false;
    dashboardBalanceToggle.title =
      error.message || "Could not save balance visibility.";
  }
});

updateDashboardBalanceButton();

const marketSection = document.querySelector(".market-section");

const marketCurrencySymbol =
  marketSection?.dataset.currencySymbol || "$";

const marketExchangeRate =
  Number(marketSection?.dataset.exchangeRate) || 1;

// Format market prices
function formatPrice(price) {
  return Number(price).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6
  });
}

// Update market prices on the dashboard
function displayMarketPrices(coins) {
  const marketRows = document.querySelectorAll(".market-row");

  marketRows.forEach(row => {
    const symbolElement = row.querySelector(".market-coin-name small");
    const priceElement = row.querySelector(".market-coin-value strong");
    const changeElement = row.querySelector(".market-coin-value span");

    if (!symbolElement || !priceElement || !changeElement) return;

    const symbol = symbolElement.textContent.trim().toUpperCase();
    const coin = coins.find(item => item.symbol === symbol);

    if (!coin) return;

    const convertedPrice = Number(coin.price) * marketExchangeRate;

priceElement.textContent =
  `${marketCurrencySymbol}${formatPrice(convertedPrice)}`;

    const change = Number(coin.change24h);

    changeElement.classList.remove("positive", "negative");

    if (coin.change24h !== null && Number.isFinite(change)) {
      changeElement.textContent =
        `${change > 0 ? "+" : ""}${change.toFixed(2)}%`;

      changeElement.classList.add(
        change >= 0 ? "positive" : "negative"
      );
    } else {
      changeElement.textContent = "Change unavailable";
    }
  });
}

// Update market connection status
function updateMarketStatus(message) {
  const footer = document.querySelector(".market-footer");

  if (!footer) return;

  let statusText = footer.querySelector(".market-status-text");

  if (!statusText) {
    footer.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent = "";
      }
    });

    statusText = document.createElement("span");
    statusText.className = "market-status-text";

    footer.appendChild(statusText);
  }

  statusText.textContent = message;
}

// Fetch fresh market prices
async function refreshMarketPrices() {
  try {
    const response = await fetch("/api/market-prices", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Unable to fetch market prices.");
    }

    const data = await response.json();

    if (!data.success || !Array.isArray(data.marketPrices)) {
      throw new Error("Invalid market data received.");
    }

    if (data.marketPrices.length === 0) {
      updateMarketStatus("Market data currently unavailable");
      return;
    }

    displayMarketPrices(data.marketPrices);

    const updatedAt = new Date().toLocaleTimeString();

    updateMarketStatus(`Live market data · Updated ${updatedAt}`);

  } catch (error) {
    console.error("Market refresh error:", error);

    updateMarketStatus("Market connection interrupted · Retrying...");
  }
}


// Load market prices immediately.
refreshMarketPrices();

// Refresh market prices every 30 seconds.
setInterval(refreshMarketPrices, 30000);

// Redraw chart when the window changes size.
window.addEventListener("resize", drawChart);

// Wallet creation required modal
const walletRequiredModal = document.getElementById(
  "wallet-required-modal"
);

const cancelWalletRequired = document.getElementById(
  "cancel-wallet-required"
);

const createWalletRequired = document.getElementById(
  "create-wallet-required"
);

// Show modal when a wallet feature requires wallet setup
if (
  walletRequiredModal &&
  new URLSearchParams(window.location.search).get("walletRequired") === "1"
) {
  walletRequiredModal.classList.remove("hidden");
}

// Cancel and return to dashboard
cancelWalletRequired?.addEventListener("click", () => {
  walletRequiredModal?.classList.add("hidden");
  window.history.replaceState({}, "", "/dashboard");
});

// Create wallet
createWalletRequired?.addEventListener("click", () => {
  window.location.href = "/wallet/create";
});


// Close dropdown when clicking outside
document.addEventListener("click", event => {
  if (
    notificationBell &&
    notificationDropdown &&
    !event.target.closest(".notification-wrapper")
  ) {
    notificationDropdown.classList.add("hidden");
  }
});

// Load notifications
async function loadNotifications() {
  if (!notificationList) return;

  try {
    const response = await fetch("/api/notifications", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Unable to load notifications.");
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message);
    }

    // Update unread count
    const unreadCount = Number(data.unreadCount) || 0;

    notificationCount.textContent =
      unreadCount > 99 ? "99+" : unreadCount;

    notificationCount.classList.toggle("hidden", unreadCount === 0);

    notificationUnreadText.textContent =
      `${unreadCount} unread`;

    // Display notifications
    if (data.notifications.length === 0) {
      notificationList.innerHTML = `
        <p class="notification-empty">
          You're all caught up. No notifications yet.
        </p>
      `;

      return;
    }

    notificationList.innerHTML = data.notifications.map(notification => `
      <div class="notification-item ${notification.is_read ? "" : "unread"}"
           data-notification-id="${notification.id}">

        <div class="notification-item-content">
          <strong>${escapeNotificationText(notification.title)}</strong>
          <p>${escapeNotificationText(notification.message)}</p>
          <small>${new Date(notification.created_at).toLocaleString()}</small>
        </div>

      </div>
    `).join("");

  } catch (error) {
    console.error("Notification loading error:", error);
  }
}

// Safely display notification text
function escapeNotificationText(value) {
  const element = document.createElement("div");
  element.textContent = value ?? "";
  return element.innerHTML;
}

// Initial notification loading
loadNotifications();

// Mark notification as read when clicked
notificationList?.addEventListener("click", async event => {
  const notificationItem = event.target.closest(".notification-item");

  if (!notificationItem) return;

  const notificationId = notificationItem.dataset.notificationId;

  if (!notificationId || !notificationItem.classList.contains("unread")) {
    return;
  }

  try {
    const response = await fetch(
      `/api/notifications/${notificationId}/read`,
      {
        method: "POST"
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Unable to mark notification as read.");
    }

    await loadNotifications();

  } catch (error) {
    console.error("Mark notification as read error:", error);
  }
});

