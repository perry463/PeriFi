const modal = document.getElementById("incoming-transfer-modal");
const details = document.getElementById("incoming-transfer-details");

const closeButton = document.getElementById("close-transfer-modal");
const acceptButton = document.getElementById("accept-transfer-button");
const rejectButton = document.getElementById("reject-transfer-button");

let pendingTransfers = [];
let currentTransfer = null;
let isProcessing = false;

const dismissedTransfers = new Set();


function formatTransferAmount(amount) {
  const amountString = String(amount ?? "0");

  if (!/^\d+(\.\d+)?$/.test(amountString)) {
    return amountString;
  }

  const [integerPart, decimalPart] = amountString.split(".");

  const formattedInteger = integerPart.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );

  const formattedDecimal = (decimalPart || "").replace(/0+$/, "");

  return formattedDecimal
    ? `${formattedInteger}.${formattedDecimal}`
    : formattedInteger;
}

function showTransferModal(transfer) {
  currentTransfer = transfer;

  details.innerHTML = `
    <div class="incoming-transfer-info">
      <div class="incoming-transfer-amount">
        ${formatTransferAmount(transfer.amount)}
        <small>${escapeHTML(transfer.symbol)}</small>
      </div>

      <div class="incoming-transfer-row">
        <span>From</span>
        <strong>${escapeHTML(transfer.sender_name || "PeriFi user")}</strong>
      </div>

      <div class="incoming-transfer-row">
        <span>Network</span>
        <strong>${escapeHTML(transfer.network)}</strong>
      </div>

      <div class="incoming-transfer-row">
        <span>Sender address</span>
        <strong>${escapeHTML(transfer.sender_address)}</strong>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
}

function hideTransferModal() {
  modal.classList.add("hidden");
  currentTransfer = null;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

async function loadPendingTransfers() {
  try {
    const response = await fetch("/api/wallet/pending-transfers");

    const data = await response.json();

    if (!response.ok || !data.success) {
      return;
    }

    pendingTransfers = data.transfers || [];

    if (currentTransfer || pendingTransfers.length === 0) {
      return;
    }

    const nextTransfer = pendingTransfers.find(
      transfer => !dismissedTransfers.has(transfer.transaction_reference)
    );

    if (nextTransfer) {
      showTransferModal(nextTransfer);
    }

  } catch (error) {
    console.error("Could not load incoming transfers:", error);
  }
}

async function respondToTransfer(decision) {
  if (!currentTransfer || isProcessing) return;

  isProcessing = true;

  acceptButton.disabled = true;
  rejectButton.disabled = true;

  const originalAcceptText = acceptButton.textContent;
  const originalRejectText = rejectButton.textContent;

  if (decision === "accept") {
    acceptButton.textContent = "Processing...";
  } else {
    rejectButton.textContent = "Processing...";
  }

  try {
    const response = await fetch("/api/wallet/respond-to-transfer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        transactionReference: currentTransfer.transaction_reference,
        decision
      })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Could not process transfer.");
    }

    const processedReference = currentTransfer.transaction_reference;

    dismissedTransfers.add(processedReference);

    hideTransferModal();

    showTransferMessage(
      decision === "accept"
        ? "Transfer accepted successfully."
        : "Transfer rejected."
    );

    setTimeout(() => {
      window.location.reload();
    }, 1200);

  } catch (error) {
    showTransferMessage(error.message, true);

  } finally {
    isProcessing = false;

    acceptButton.disabled = false;
    rejectButton.disabled = false;

    acceptButton.textContent = originalAcceptText;
    rejectButton.textContent = originalRejectText;
  }
}

function showTransferMessage(message, isError = false) {
  const toast = document.getElementById("toast");

  if (toast) {
    toast.textContent = message;
    toast.classList.add("show");

    if (isError) {
      toast.classList.add("error");
    } else {
      toast.classList.remove("error");
    }

    setTimeout(() => {
      toast.classList.remove("show", "error");
    }, 3500);

    return;
  }

  console.log(message);
}

closeButton.addEventListener("click", () => {
  if (currentTransfer) {
    dismissedTransfers.add(currentTransfer.transaction_reference);
  }

  hideTransferModal();
});

acceptButton.addEventListener("click", () => {
  respondToTransfer("accept");
});

rejectButton.addEventListener("click", () => {
  respondToTransfer("reject");
});

// Check immediately when the dashboard loads.
loadPendingTransfers();

// Check again every 10 seconds while the dashboard is open.
setInterval(loadPendingTransfers, 10000);