
/* =========================================================
   PERIFI — FINANCIAL INTELLIGENCE
   Analytics, asset activity and transaction explorer
========================================================= */

const analyticsDataElement = document.getElementById("analyticsData");

const allTransactions = analyticsDataElement
  ? JSON.parse(analyticsDataElement.textContent || "[]")
  : [];

const rangeSelect = document.getElementById("analyticsRange");

const elements = {
  total: document.getElementById("totalActivity"),
  incoming: document.getElementById("incomingActivity"),
  outgoing: document.getElementById("outgoingActivity"),
  assets: document.getElementById("activeAssets"),
  chart: document.getElementById("activityChart"),
  assetTable: document.getElementById("assetActivityBody"),
  breakdown: document.getElementById("activityBreakdown"),
  insights: document.getElementById("analyticsInsights"),

  search: document.getElementById("transactionSearch"),
  typeFilter: document.getElementById("filterType"),
  assetFilter: document.getElementById("filterAsset"),
  networkFilter: document.getElementById("filterNetwork"),
  directionFilter: document.getElementById("filterDirection"),

  databaseBody: document.getElementById("transactionDatabaseBody"),
  recordCount: document.getElementById("databaseRecordCount"),
  pageSize: document.getElementById("databasePageSize"),
  pageInfo: document.getElementById("databasePageInfo"),
  previous: document.getElementById("databasePrevious"),
  next: document.getElementById("databaseNext"),
  clearFilters: document.getElementById("clearAnalyticsFilters"),
  exportButton: document.getElementById("exportAnalyticsCsv")
};

let currentDatabasePage = 1;
let expandedTransactionIds = new Set();

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => {
    const characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return characters[character];
  });
}

function getTransactionDirection(transaction) {
  const type = String(transaction.transaction_type || "").toLowerCase();
  const reference = String(transaction.reference || "").toUpperCase();

  if (type === "deposit") return "incoming";
  if (type === "withdrawal") return "outgoing";

  if (type === "transfer") {
    return reference.endsWith("-R") ? "incoming" : "outgoing";
  }

  if (reference.startsWith("PF-SAL-")) {
    return reference.endsWith("-U") ? "incoming" : "outgoing";
  }

  if (reference.startsWith("PF-SWP-")) {
    return reference.endsWith("-R") ? "incoming" : "outgoing";
  }

  if (type === "purchase") return "incoming";
  if (type === "sale") return "outgoing";

  return "other";
}

function getActivityType(transaction) {
  const reference = String(transaction.reference || "").toUpperCase();
  const type = String(transaction.transaction_type || "other").toLowerCase();

  if (reference.startsWith("PF-SWP-")) return "Swap";
  if (reference.startsWith("PF-SAL-")) return "Sale";

  const names = {
    deposit: "Deposit",
    withdrawal: "Withdrawal",
    transfer: "Transfer",
    purchase: "Purchase",
    sale: "Sale"
  };

  return names[type] || type.charAt(0).toUpperCase() + type.slice(1);
}

function getEventKey(transaction) {
  const reference = String(transaction.reference || "");

  if (!reference) {
    return `transaction-${transaction.id}`;
  }

  return reference.replace(/-(S|R|C|U)$/i, "");
}

function getAssetName(transaction) {
  const symbol = transaction.symbol || "Unknown";
  const network = transaction.network || "";

  return network ? `${symbol} · ${network}` : symbol;
}

function formatAmount(amount, decimalPlaces = 8) {
  const number = Number(amount || 0);

  return number.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: Math.min(Number(decimalPlaces) || 8, 8)
  });
}

function formatDate(dateValue, includeTime = false) {
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "Unknown date";

  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...(includeTime ? {
      hour: "2-digit",
      minute: "2-digit"
    } : {})
  });
}

/* ---------------------------------------------------------
   DATE RANGE
--------------------------------------------------------- */

function getFilteredTransactions() {
  const selectedRange = rangeSelect.value;

  if (selectedRange === "all") {
    return allTransactions;
  }

  const days = Number(selectedRange);
  const cutoff = new Date();

  cutoff.setDate(cutoff.getDate() - days);

  return allTransactions.filter(transaction => {
    const date = new Date(transaction.created_at);

    return !Number.isNaN(date.getTime()) && date >= cutoff;
  });
}

/* ---------------------------------------------------------
   SUMMARY
--------------------------------------------------------- */

function renderSummary(transactions) {
  const eventKeys = new Set(transactions.map(getEventKey));

  const incoming = transactions.filter(transaction =>
    getTransactionDirection(transaction) === "incoming"
  );

  const outgoing = transactions.filter(transaction =>
    getTransactionDirection(transaction) === "outgoing"
  );

  const activeAssets = new Set(transactions.map(getAssetName));

  elements.total.textContent = eventKeys.size;
  elements.incoming.textContent = incoming.length;
  elements.outgoing.textContent = outgoing.length;
  elements.assets.textContent = activeAssets.size;
}

/* ---------------------------------------------------------
   ACTIVITY CHART
--------------------------------------------------------- */

function getDateKey(date, monthly) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");

  if (monthly) return `${year}-${month}`;

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDateLabel(key, monthly) {
  const date = monthly
    ? new Date(`${key}-01T00:00:00`)
    : new Date(`${key}T00:00:00`);

  return date.toLocaleDateString(undefined, {
    month: "short",
    ...(monthly ? { year: "2-digit" } : { day: "numeric" })
  });
}

function renderActivityChart(transactions) {
  if (!transactions.length) {
    elements.chart.innerHTML = `
      <div class="analytics-chart-empty-state">
        <i class="fa-solid fa-chart-line"></i>
        <p>No transaction events found for this period.</p>
        <small>Your asset activity will appear here when transactions are available.</small>
      </div>
    `;
    return;
  }

  const sorted = [...transactions].sort((a, b) =>
    new Date(a.created_at) - new Date(b.created_at)
  );

  const assetNames = [...new Set(sorted.map(getAssetName))];

  const left = 150;
  const right = 55;
  const top = 55;
  const laneHeight = 105;
  const bottom = 65;

  const width = Math.max(1200, sorted.length * 105 + left + right);
  const height = top + assetNames.length * laneHeight + bottom;

  const colors = {
    incoming: "#30c997",
    outgoing: "#ff5b6e",
    other: "#9299aa"
  };

  const trendColors = [
    "#30c997",
    "#a78bfa",
    "#38bdf8",
    "#f59e0b",
    "#f472b6",
    "#a3e635",
    "#fb7185",
    "#22d3ee"
  ];

  const assetPositions = {};
  const assetTransactions = {};

  assetNames.forEach((asset, index) => {
    assetPositions[asset] = top + index * laneHeight + 48;
    assetTransactions[asset] = [];
  });

  const firstDate = new Date(sorted[0].created_at);
  const lastDate = new Date(sorted[sorted.length - 1].created_at);

  const tickCount = Math.min(7, sorted.length);
  const chartRight = width - right;
  const usableWidth = chartRight - left;

  const ticks = [];

  for (let i = 0; i < tickCount; i++) {
    const index = tickCount === 1
      ? 0
      : Math.round(i * (sorted.length - 1) / (tickCount - 1));

    const transaction = sorted[index];

    const x = left +
      (index / Math.max(1, sorted.length - 1)) * usableWidth;

    ticks.push({
      x,
      label: formatDate(transaction.created_at)
    });
  }

  const gridLines = ticks.map(tick => `
    <line
      x1="${tick.x}"
      y1="${top - 15}"
      x2="${tick.x}"
      y2="${height - bottom + 5}"
      class="timeline-grid-line"
    />

    <text
      x="${tick.x}"
      y="${height - 25}"
      text-anchor="middle"
      class="timeline-axis-label"
    >${escapeHTML(tick.label)}</text>
  `).join("");

  const assetLanes = assetNames.map((asset, index) => {
    const y = assetPositions[asset];

    return `
      <line
        x1="${left}"
        y1="${y + 28}"
        x2="${chartRight}"
        y2="${y + 28}"
        class="timeline-lane-line"
      />

      <text
        x="12"
        y="${y - 5}"
        class="timeline-asset-label"
      >${escapeHTML(asset)}</text>

      <text
        x="12"
        y="${y + 13}"
        class="timeline-lane-number"
      >ASSET LANE ${String(index + 1).padStart(2, "0")}</text>
    `;
  }).join("");

  const eventPoints = sorted.map((transaction, index) => {
    const asset = getAssetName(transaction);

    const x = sorted.length === 1
      ? left + usableWidth / 2
      : left + (index / (sorted.length - 1)) * usableWidth;

    const point = {
      transaction,
      x,
      y: assetPositions[asset]
    };

    assetTransactions[asset].push(point);

    return point;
  });

  function getPatternValue(assetIndex, segmentIndex, pointIndex) {
    const seed =
      (assetIndex + 1) * 127.1 +
      (segmentIndex + 1) * 311.7 +
      (pointIndex + 1) * 74.7;

    const value = Math.sin(seed) * 43758.5453;

    return value - Math.floor(value);
  }

  function createSmoothPath(points) {
    if (points.length < 2) return "";

    let path = `M ${points[0].x} ${points[0].y}`;

    for (let i = 0; i < points.length - 1; i++) {
      const previous = points[i - 1] || points[i];
      const current = points[i];
      const next = points[i + 1];
      const following = points[i + 2] || next;

      const controlOneX =
        current.x + (next.x - previous.x) / 6;

      const controlOneY =
        current.y + (next.y - previous.y) / 6;

      const controlTwoX =
        next.x - (following.x - current.x) / 6;

      const controlTwoY =
        next.y - (following.y - current.y) / 6;

      path += `
        C ${controlOneX} ${controlOneY},
          ${controlTwoX} ${controlTwoY},
          ${next.x} ${next.y}
      `;
    }

    return path;
  }

  const trendLines = assetNames.map((asset, assetIndex) => {
    const points = assetTransactions[asset];

    if (points.length < 2) return "";

    const color = trendColors[assetIndex % trendColors.length];
    const trailPoints = [points[0]];

    for (let i = 0; i < points.length - 1; i++) {
      const start = points[i];
      const end = points[i + 1];
      const distance = end.x - start.x;

      const randomCount = getPatternValue(assetIndex, i, 0);
      const twistCount = 4 + Math.floor(randomCount * 3);

      for (let j = 1; j <= twistCount; j++) {
        const progress = j / (twistCount + 1);

        const horizontalVariation =
          (getPatternValue(assetIndex, i, j) - 0.5) *
          Math.min(18, distance * 0.035);

        const x = start.x +
          distance * progress +
          horizontalVariation;

        const verticalRandom =
          getPatternValue(assetIndex + 3, i + 7, j + 11);

        const y = top + 12 +
          verticalRandom * (height - top - bottom - 34);

        trailPoints.push({
          x: Math.max(start.x + 1, Math.min(end.x - 1, x)),
          y
        });
      }

      trailPoints.push(end);
    }

    const path = createSmoothPath(trailPoints);

    return `
      <g class="timeline-trend-series">
        <path
          d="${path}"
          class="timeline-trend-glow"
          stroke="${color}"
        />

        <path
          d="${path}"
          class="timeline-trend-line"
          stroke="${color}"
        />
      </g>
    `;
  }).join("");

  const events = eventPoints.map(point => {
    const transaction = point.transaction;
    const { x, y } = point;

    const direction = getTransactionDirection(transaction);
    const asset = getAssetName(transaction);
    const color = colors[direction] || colors.other;

    const amount = formatAmount(
      transaction.amount,
      transaction.decimal_places
    );

    const sign = direction === "incoming"
      ? "+"
      : direction === "outgoing"
        ? "−"
        : "";

    const label = `${sign}${amount} ${transaction.symbol || ""}`;

    const tooltip = [
      getActivityType(transaction),
      label,
      asset,
      formatDate(transaction.created_at, true),
      transaction.reference || "No reference"
    ].join(" | ");

    const originalIndex = sorted.indexOf(transaction);
    const labelY = originalIndex % 2 === 0 ? y - 23 : y + 52;

    return `
      <g
        class="timeline-event"
        tabindex="0"
        role="button"
        data-transaction-id="${escapeHTML(transaction.id)}"
        aria-label="Open transaction: ${escapeHTML(tooltip)}"
      >
        <title>${escapeHTML(tooltip)}</title>

        <line
          x1="${x}"
          y1="${y - 13}"
          x2="${x}"
          y2="${y + 13}"
          stroke="${color}"
          stroke-opacity=".4"
          stroke-width="1"
        />

        <circle
          cx="${x}"
          cy="${y}"
          r="12"
          fill="${color}"
          fill-opacity=".13"
          class="timeline-event-halo"
        />

        <circle
          cx="${x}"
          cy="${y}"
          r="5.5"
          fill="${color}"
          stroke="var(--bg-card)"
          stroke-width="2"
          class="timeline-event-dot"
        />

        <text
          x="${x}"
          y="${labelY}"
          text-anchor="middle"
          fill="${color}"
          class="timeline-event-label"
        >${escapeHTML(label)}</text>
      </g>
    `;
  }).join("");

  const trendLegend = assetNames.map((asset, index) => `
    <span class="timeline-trend-legend-item">
      <i style="--trend-color:${trendColors[index % trendColors.length]}"></i>
      ${escapeHTML(asset)}
    </span>
  `).join("");

  const dateRange = firstDate.toLocaleDateString() +
    " — " + lastDate.toLocaleDateString();

  elements.chart.innerHTML = `
    <div class="analytics-timeline-topline">
      <span class="timeline-topline-title">
        <i class="fa-solid fa-wave-square"></i>
        MULTI-ASSET TRANSACTION TRENDS
      </span>

      <span class="timeline-entry-count">
        <i class="fa-solid fa-database"></i>
        ${sorted.length} LEDGER ENTRIES
      </span>

      <span class="timeline-date-range">
        <i class="fa-regular fa-calendar"></i>
        ${escapeHTML(dateRange)}
      </span>
    </div>

    <div class="analytics-timeline-scroll">
      <svg
        class="analytics-timeline-svg"
        viewBox="0 0 ${width} ${height}"
        width="${width}"
        height="${height}"
        role="group"
        aria-label="Chronological transaction events grouped by asset. Focus or activate an event to open its transaction."
      >
        ${gridLines}
        ${assetLanes}
        ${trendLines}
        ${events}
      </svg>
    </div>

    <div class="analytics-trend-legend">
      ${trendLegend}
    </div>

    <div class="analytics-timeline-footer">
      <span>
        <i class="fa-solid fa-circle-info"></i>
        Select or hover over an event to inspect its details.
      </span>

      <span>
        <i class="fa-solid fa-arrow-right-arrow-left"></i>
        CHRONOLOGICAL ORDER
      </span>
    </div>
  `;

 
  /* -------------------------------------------------------
     CHART DRAG AND SWIPE NAVIGATION

     Mobile:
     - Uses native browser touch scrolling.
     - Allows smooth horizontal finger swiping.
     - Keeps normal vertical page scrolling.

     Desktop:
     - Supports click-and-drag with the mouse.
     - Preserves transaction event clicks.
  ------------------------------------------------------- */

  const chartScroll = elements.chart.querySelector(
    ".analytics-timeline-scroll"
  );

  if (!chartScroll) return;

  let pointerIsDown = false;
  let isDragging = false;
  let suppressNextClick = false;

  let activePointerId = null;
  let startX = 0;
  let startScrollLeft = 0;
  let clickResetTimer = null;

  chartScroll.addEventListener("pointerdown", event => {
    // Let mobile devices and pens use native scrolling.
    if (event.pointerType !== "mouse") return;

    if (event.button !== 0) return;

    pointerIsDown = true;
    isDragging = false;

    activePointerId = event.pointerId;
    startX = event.clientX;
    startScrollLeft = chartScroll.scrollLeft;
  });

  chartScroll.addEventListener("pointermove", event => {
    if (
      !pointerIsDown ||
      event.pointerId !== activePointerId
    ) {
      return;
    }

    const distanceX = event.clientX - startX;

    if (!isDragging && Math.abs(distanceX) > 5) {
      isDragging = true;
      suppressNextClick = true;

      chartScroll.classList.add("is-dragging");

      if (clickResetTimer) {
        clearTimeout(clickResetTimer);
      }

      chartScroll.setPointerCapture(event.pointerId);
    }

    if (isDragging) {
      chartScroll.scrollLeft = startScrollLeft - distanceX;
    }
  });

  function stopChartDragging(event) {
    if (
      activePointerId !== null &&
      event &&
      event.pointerId !== activePointerId
    ) {
      return;
    }

    pointerIsDown = false;
    activePointerId = null;

    chartScroll.classList.remove("is-dragging");

    if (isDragging) {
      isDragging = false;

      clickResetTimer = setTimeout(() => {
        suppressNextClick = false;
        clickResetTimer = null;
      }, 350);
    }
  }

  chartScroll.addEventListener("pointerup", stopChartDragging);
  chartScroll.addEventListener("pointercancel", stopChartDragging);
  chartScroll.addEventListener("lostpointercapture", stopChartDragging);

  chartScroll.addEventListener("click", event => {
    if (!suppressNextClick) return;

    event.preventDefault();
    event.stopPropagation();

    suppressNextClick = false;

    if (clickResetTimer) {
      clearTimeout(clickResetTimer);
      clickResetTimer = null;
    }
  }, true);


  chartScroll.addEventListener("pointerup", stopChartDragging);
  chartScroll.addEventListener("pointercancel", stopChartDragging);
  chartScroll.addEventListener("lostpointercapture", stopChartDragging);

  chartScroll.addEventListener("click", event => {
    if (!suppressNextClick) return;

    event.preventDefault();
    event.stopPropagation();

    suppressNextClick = false;

    if (clickResetTimer) {
      clearTimeout(clickResetTimer);
      clickResetTimer = null;
    }
  }, true);
}

/* ---------------------------------------------------------
   ASSET ACTIVITY
--------------------------------------------------------- */

function renderAssetActivity(transactions) {
  const assets = {};

  transactions.forEach(transaction => {
    const name = getAssetName(transaction);
    const direction = getTransactionDirection(transaction);
    const amount = Number(transaction.amount || 0);

    if (!assets[name]) {
      assets[name] = {
        symbol: transaction.symbol || "Unknown",
        network: transaction.network || "",
        decimalPlaces: transaction.decimal_places,
        received: 0,
        sent: 0,
        entries: 0
      };
    }

    if (direction === "incoming") {
      assets[name].received += amount;
    }

    if (direction === "outgoing") {
      assets[name].sent += amount;
    }

    assets[name].entries++;
  });

  const rows = Object.values(assets).sort((a, b) =>
    b.entries - a.entries
  );

  if (!rows.length) {
    elements.assetTable.innerHTML = `
      <tr>
        <td colspan="4" class="analytics-empty">No asset activity found.</td>
      </tr>
    `;
    return;
  }

  elements.assetTable.innerHTML = rows.map(asset => `
    <tr>
      <td>
        <strong>${escapeHTML(asset.symbol)}</strong>
        <small>${escapeHTML(asset.network || "Wallet asset")}</small>
      </td>

      <td class="asset-received">
        ${formatAmount(asset.received, asset.decimalPlaces)}
      </td>

      <td class="asset-sent">
        ${formatAmount(asset.sent, asset.decimalPlaces)}
      </td>

      <td>${asset.entries}</td>
    </tr>
  `).join("");
}

/* ---------------------------------------------------------
   ACTIVITY BREAKDOWN
--------------------------------------------------------- */

function renderBreakdown(transactions) {
  const activities = {};

  transactions.forEach(transaction => {
    activities[getEventKey(transaction)] = getActivityType(transaction);
  });

  const counts = {};

  Object.values(activities).forEach(type => {
    counts[type] = (counts[type] || 0) + 1;
  });

  const entries = Object.entries(counts).sort((a, b) =>
    b[1] - a[1]
  );

  if (!entries.length) {
    elements.breakdown.innerHTML =
      '<p class="analytics-empty">No activity breakdown available.</p>';
    return;
  }

  const total = Object.values(counts).reduce(
    (sum, count) => sum + count,
    0
  );

  elements.breakdown.innerHTML = entries.map(([type, count]) => {
    const percentage = total ? (count / total) * 100 : 0;

    return `
      <div class="analytics-breakdown-item">
        <div class="analytics-breakdown-label">
          <span>${escapeHTML(type)}</span>
          <strong>${count}</strong>
        </div>

        <div class="analytics-progress-track">
          <div
            class="analytics-progress-fill"
            style="width:${percentage}%"
          ></div>
        </div>
      </div>
    `;
  }).join("");
}

/* ---------------------------------------------------------
   INSIGHTS
--------------------------------------------------------- */

function renderInsights(transactions) {
  if (!transactions.length) {
    elements.insights.innerHTML =
      '<p class="analytics-empty">Complete some transactions to see your insights.</p>';
    return;
  }

  const assetCounts = {};
  const dateCounts = {};
  const swapEvents = new Set();

  transactions.forEach(transaction => {
    const asset = getAssetName(transaction);
    const date = new Date(transaction.created_at);

    assetCounts[asset] = (assetCounts[asset] || 0) + 1;

    if (!Number.isNaN(date.getTime())) {
      const dateKey = getDateKey(date, false);
      dateCounts[dateKey] = (dateCounts[dateKey] || 0) + 1;
    }

    if (getActivityType(transaction) === "Swap") {
      swapEvents.add(getEventKey(transaction));
    }
  });

  const mostUsedAsset = Object.entries(assetCounts)
    .sort((a, b) => b[1] - a[1])[0];

  const busiestDay = Object.entries(dateCounts)
    .sort((a, b) => b[1] - a[1])[0];

  const busiestDayLabel = busiestDay
    ? formatDateLabel(busiestDay[0], false)
    : "Unavailable";

  const busiestDayCount = busiestDay
    ? busiestDay[1]
    : 0;

  const eventCount = new Set(transactions.map(getEventKey)).size;

  elements.insights.innerHTML = `
    <div class="analytics-insight">
      <span>Most used asset</span>
      <strong>${escapeHTML(mostUsedAsset[0])}</strong>
      <small>${mostUsedAsset[1]} transaction entries</small>
    </div>

    <div class="analytics-insight">
      <span>Busiest day</span>
      <strong>${escapeHTML(busiestDayLabel)}</strong>
      <small>${busiestDayCount} transaction entries</small>
    </div>

    <div class="analytics-insight">
      <span>Average activity</span>
      <strong>${(
        eventCount / Math.max(1, Object.keys(dateCounts).length)
      ).toFixed(1)}</strong>
      <small>Activity events per active day</small>
    </div>

    <div class="analytics-insight">
      <span>Completed swaps</span>
      <strong>${swapEvents.size}</strong>
      <small>Swap events in this period</small>
    </div>
  `;
}

/* =========================================================
   TRANSACTION DATABASE EXPLORER
========================================================= */

/* ---------------------------------------------------------
   BUILD FILTER OPTIONS
--------------------------------------------------------- */

function populateDatabaseFilters() {
  const types = [...new Set(
    allTransactions.map(getActivityType)
  )].sort();

  const assets = [...new Set(
    allTransactions.map(transaction => transaction.symbol || "Unknown")
  )].sort();

  const networks = [...new Set(
    allTransactions.map(transaction => transaction.network || "Internal")
  )].sort();

  elements.typeFilter.innerHTML =
    '<option value="">All transaction types</option>' +
    types.map(type =>
      `<option value="${escapeHTML(type)}">${escapeHTML(type)}</option>`
    ).join("");

  elements.assetFilter.innerHTML =
    '<option value="">All assets</option>' +
    assets.map(asset =>
      `<option value="${escapeHTML(asset)}">${escapeHTML(asset)}</option>`
    ).join("");

  elements.networkFilter.innerHTML =
    '<option value="">All networks</option>' +
    networks.map(network =>
      `<option value="${escapeHTML(network)}">${escapeHTML(network)}</option>`
    ).join("");
}

/* ---------------------------------------------------------
   FILTER DATABASE RECORDS
--------------------------------------------------------- */

function getDatabaseTransactions() {
  const search = elements.search.value.trim().toLowerCase();
  const selectedType = elements.typeFilter.value;
  const selectedAsset = elements.assetFilter.value;
  const selectedNetwork = elements.networkFilter.value;
  const selectedDirection = elements.directionFilter.value;

  return getFilteredTransactions().filter(transaction => {
    const type = getActivityType(transaction);
    const direction = getTransactionDirection(transaction);

    const searchableText = [
      transaction.id,
      transaction.reference,
      transaction.description,
      transaction.symbol,
      transaction.asset_name,
      transaction.network,
      transaction.transaction_type
    ].join(" ").toLowerCase();

    if (search && !searchableText.includes(search)) return false;
    if (selectedType && type !== selectedType) return false;

    if (
      selectedAsset &&
      transaction.symbol !== selectedAsset
    ) return false;

    const network = transaction.network || "Internal";

    if (selectedNetwork && network !== selectedNetwork) return false;
    if (selectedDirection && direction !== selectedDirection) return false;

    return true;
  });
}

/* ---------------------------------------------------------
   EXPANDED RECORD DETAILS
--------------------------------------------------------- */

function renderExpandedDetails(transaction) {
  return `
    <tr class="analytics-expanded-row">
      <td colspan="8">
        <div class="analytics-expanded-content">

          <div>
            <span>Database record ID</span>
            <strong>#${escapeHTML(transaction.id)}</strong>
          </div>

          <div>
            <span>Wallet ID</span>
            <strong>${escapeHTML(transaction.wallet_id)}</strong>
          </div>

          <div>
            <span>Full reference</span>
            <strong>${escapeHTML(transaction.reference || "Not available")}</strong>
          </div>

          <div>
            <span>Asset network</span>
            <strong>${escapeHTML(transaction.network || "Internal")}</strong>
          </div>

          <div>
            <span>Asset name</span>
            <strong>${escapeHTML(transaction.asset_name || transaction.symbol || "Unknown")}</strong>
          </div>

          <div>
            <span>Created</span>
            <strong>${escapeHTML(formatDate(transaction.created_at, true))}</strong>
          </div>

          <div class="expanded-description">
            <span>Description</span>
            <strong>${escapeHTML(transaction.description || "No description available.")}</strong>
          </div>

        </div>
      </td>
    </tr>
  `;
}

/* ---------------------------------------------------------
   RENDER DATABASE
--------------------------------------------------------- */

function renderDatabase() {
  const transactions = getDatabaseTransactions();

  elements.recordCount.textContent = transactions.length;

  const pageSize = Number(elements.pageSize.value);
  const totalPages = Math.max(1, Math.ceil(transactions.length / pageSize));

  currentDatabasePage = Math.min(currentDatabasePage, totalPages);

  const start = (currentDatabasePage - 1) * pageSize;
  const pageTransactions = transactions.slice(start, start + pageSize);

  elements.pageInfo.textContent =
    `Page ${currentDatabasePage} of ${totalPages}`;

  elements.previous.disabled = currentDatabasePage <= 1;
  elements.next.disabled = currentDatabasePage >= totalPages;

  if (!pageTransactions.length) {
    elements.databaseBody.innerHTML = `
      <tr>
        <td colspan="8" class="analytics-empty">
          No matching transaction records found.
        </td>
      </tr>
    `;
    return;
  }

  elements.databaseBody.innerHTML = pageTransactions.map(transaction => {
    const direction = getTransactionDirection(transaction);
    const type = getActivityType(transaction);
    const isExpanded = expandedTransactionIds.has(String(transaction.id));

    return `
      <tr
        class="analytics-database-row"
        id="analytics-transaction-${escapeHTML(transaction.id)}"
      >
        <td>
          <span class="database-date">
            ${escapeHTML(formatDate(transaction.created_at))}
          </span>
          <small>${escapeHTML(formatDate(transaction.created_at, true))}</small>
        </td>

        <td>
          <span class="database-type">${escapeHTML(type)}</span>
          <small>Record #${escapeHTML(transaction.id)}</small>
        </td>

        <td>
          <span class="database-reference">
            ${escapeHTML(transaction.reference || "No reference")}
          </span>
        </td>

        <td>
          <strong>${escapeHTML(transaction.symbol || "Unknown")}</strong>
          <small>${escapeHTML(transaction.network || "Internal")}</small>
        </td>

        <td>
          <strong class="database-amount">
            ${formatAmount(transaction.amount, transaction.decimal_places)}
          </strong>
        </td>

        <td>
          <span class="database-direction ${direction}">
            ${escapeHTML(direction)}
          </span>
        </td>

        <td>
          <span class="database-status">
            ${escapeHTML(transaction.status || "Unknown")}
          </span>
        </td>

        <td>
          <button
            type="button"
            class="database-details-button"
            data-expand-transaction="${escapeHTML(transaction.id)}"
            aria-expanded="${isExpanded}"
          >
            <i class="fa-solid fa-chevron-${isExpanded ? "up" : "down"}"></i>
          </button>
        </td>
      </tr>

      ${isExpanded ? renderExpandedDetails(transaction) : ""}
    `;
  }).join("");
}

/* ---------------------------------------------------------
   OPEN TRANSACTION FROM ANALYTICS CHART
--------------------------------------------------------- */

function openTransactionFromChart(transactionId) {
  const targetId = String(transactionId);

  let transactions = getDatabaseTransactions();

  let transactionIndex = transactions.findIndex(transaction =>
    String(transaction.id) === targetId
  );

  if (transactionIndex === -1) {
    elements.search.value = "";
    elements.typeFilter.value = "";
    elements.assetFilter.value = "";
    elements.networkFilter.value = "";
    elements.directionFilter.value = "";

    rangeSelect.value = "all";

    transactions = getDatabaseTransactions();

    transactionIndex = transactions.findIndex(transaction =>
      String(transaction.id) === targetId
    );
  }

  if (transactionIndex === -1) return;

  const pageSize = Number(elements.pageSize.value);

  currentDatabasePage = Math.floor(
    transactionIndex / pageSize
  ) + 1;

  expandedTransactionIds.clear();
  expandedTransactionIds.add(targetId);

  renderDatabase();

  requestAnimationFrame(() => {
    const row = document.getElementById(
      `analytics-transaction-${targetId}`
    );

    if (!row) return;

    row.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    row.classList.remove("analytics-transaction-selected");

    void row.offsetWidth;

    row.classList.add("analytics-transaction-selected");

    setTimeout(() => {
      row.classList.remove("analytics-transaction-selected");
    }, 3500);
  });
}

/* ---------------------------------------------------------
   CSV EXPORT
--------------------------------------------------------- */

function csvEscape(value) {
  const text = String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}

function exportDatabaseCsv() {
  const transactions = getDatabaseTransactions();

  if (!transactions.length) return;

  const headers = [
    "Database ID",
    "Date",
    "Transaction Type",
    "Reference",
    "Asset",
    "Network",
    "Amount",
    "Direction",
    "Status",
    "Description"
  ];

  const rows = transactions.map(transaction => [
    transaction.id,
    transaction.created_at,
    getActivityType(transaction),
    transaction.reference,
    transaction.symbol,
    transaction.network,
    transaction.amount,
    getTransactionDirection(transaction),
    transaction.status,
    transaction.description
  ]);

  const csvContent = [
    headers.map(csvEscape).join(","),
    ...rows.map(row => row.map(csvEscape).join(","))
  ].join("\r\n");

  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "perifi-transaction-analytics.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

/* ---------------------------------------------------------
   EVENT LISTENERS
--------------------------------------------------------- */

function resetDatabasePage() {
  currentDatabasePage = 1;
  expandedTransactionIds.clear();
  renderDatabase();
}

[
  elements.search,
  elements.typeFilter,
  elements.assetFilter,
  elements.networkFilter,
  elements.directionFilter
].forEach(element => {
  element.addEventListener("input", resetDatabasePage);
  element.addEventListener("change", resetDatabasePage);
});

elements.pageSize.addEventListener("change", resetDatabasePage);

elements.previous.addEventListener("click", () => {
  if (currentDatabasePage > 1) {
    currentDatabasePage--;
    renderDatabase();
  }
});

elements.next.addEventListener("click", () => {
  currentDatabasePage++;
  renderDatabase();
});

elements.databaseBody.addEventListener("click", event => {
  const button = event.target.closest("[data-expand-transaction]");

  if (!button) return;

  const transactionId = String(button.dataset.expandTransaction);

  if (expandedTransactionIds.has(transactionId)) {
    expandedTransactionIds.delete(transactionId);
  } else {
    expandedTransactionIds.add(transactionId);
  }

  renderDatabase();
});

elements.clearFilters.addEventListener("click", () => {
  elements.search.value = "";
  elements.typeFilter.value = "";
  elements.assetFilter.value = "";
  elements.networkFilter.value = "";
  elements.directionFilter.value = "";

  rangeSelect.value = "all";

  resetDatabasePage();
  updateAnalytics();
});

elements.exportButton.addEventListener("click", exportDatabaseCsv);

elements.chart.addEventListener("click", event => {
  const chartEvent = event.target.closest(
    ".timeline-event[data-transaction-id]"
  );

  if (!chartEvent) return;

  openTransactionFromChart(
    chartEvent.dataset.transactionId
  );
});

elements.chart.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;

  const chartEvent = event.target.closest(
    ".timeline-event[data-transaction-id]"
  );

  if (!chartEvent) return;

  event.preventDefault();

  openTransactionFromChart(
    chartEvent.dataset.transactionId
  );
});

/* ---------------------------------------------------------
   MAIN UPDATE
--------------------------------------------------------- */

function updateAnalytics() {
  const transactions = getFilteredTransactions();

  renderSummary(transactions);
  renderActivityChart(transactions);
  renderAssetActivity(transactions);
  renderBreakdown(transactions);
  renderInsights(transactions);

  currentDatabasePage = 1;
  expandedTransactionIds.clear();

  renderDatabase();
}

/* ---------------------------------------------------------
   INITIALIZE
--------------------------------------------------------- */

rangeSelect.addEventListener("change", updateAnalytics);

populateDatabaseFilters();
updateAnalytics();
