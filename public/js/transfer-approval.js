
(() => {
  const modal = document.getElementById("incoming-transfer-modal");

  // This script is shared across pages, so safely stop if the partial
  // has not been included on the current page.
  if (!modal || modal.dataset.initialized === "true") return;

  modal.dataset.initialized = "true";

  const details = document.getElementById("incoming-transfer-details");
  const closeButton = document.getElementById("close-transfer-modal");
  const acceptButton = document.getElementById("accept-transfer-button");
  const rejectButton = document.getElementById("reject-transfer-button");

  if (!details || !closeButton || !acceptButton || !rejectButton) return;

  let pendingTransfers = [];
  let currentTransfer = null;
  let isProcessing = false;
  let isLoading = false;

  const dismissedTransfers = new Set();

  const STORAGE_KEY = "perifi-dismissed-incoming-transfers";

  function loadDismissedTransfers() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]");

      saved.forEach(reference => dismissedTransfers.add(reference));
    } catch (error) {
      console.warn("Could not restore dismissed transfers:", error);
    }
  }

  function saveDismissedTransfers() {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...dismissedTransfers])
      );
    } catch (error) {
      console.warn("Could not save dismissed transfers:", error);
    }
  }

  function formatTransferAmount(amount) {
    const number = Number(amount);

    if (!Number.isFinite(number)) {
      return escapeHTML(amount);
    }

    return number.toLocaleString("en-US", {
      maximumFractionDigits: 8
    });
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

  function showTransferModal(transfer) {
    if (!transfer) return;

    currentTransfer = transfer;

    details.innerHTML = `
      <div class="incoming-transfer-info">

        <div class="incoming-transfer-amount">
          ${formatTransferAmount(transfer.amount)}
          <small>${escapeHTML(transfer.symbol || "")}</small>
        </div>

        <div class="incoming-transfer-row">
          <span>From</span>
          <strong>${escapeHTML(transfer.sender_name || "PeriFi user")}</strong>
        </div>

        <div class="incoming-transfer-row">
          <span>Network</span>
          <strong>${escapeHTML(transfer.network || "Internal transfer")}</strong>
        </div>

        <div class="incoming-transfer-row">
          <span>Sender address</span>
          <strong>${escapeHTML(transfer.sender_address || "PeriFi account")}</strong>
        </div>

      </div>
    `;

    modal.classList.remove("hidden");
    document.body.classList.add("transfer-modal-open");
  }

  function hideTransferModal() {
    modal.classList.add("hidden");
    document.body.classList.remove("transfer-modal-open");
    currentTransfer = null;
  }

  function dismissCurrentTransfer() {
    if (!currentTransfer) return;

    dismissedTransfers.add(currentTransfer.transaction_reference);
    saveDismissedTransfers();

    hideTransferModal();

    // Check for another incoming transfer shortly after dismissal.
    setTimeout(loadPendingTransfers, 300);
  }

  async function loadPendingTransfers() {
    if (isLoading || isProcessing || currentTransfer) return;

    isLoading = true;

    try {
      const response = await fetch("/api/wallet/pending-transfers", {
        headers: {
          "Accept": "application/json"
        },
        credentials: "same-origin"
      });

      const data = await response.json();

      if (!response.ok || !data.success) return;

      pendingTransfers = Array.isArray(data.transfers)
        ? data.transfers
        : [];

      const nextTransfer = pendingTransfers.find(transfer => {
        const reference = transfer.transaction_reference;

        return reference && !dismissedTransfers.has(reference);
      });

      if (nextTransfer) {
        showTransferModal(nextTransfer);
      }

    } catch (error) {
      console.error("Could not load incoming transfers:", error);
    } finally {
      isLoading = false;
    }
  }

  function showTransferMessage(message, isError = false) {
    let toast = document.getElementById("toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.toggle("error", isError);
    toast.classList.add("show");

    clearTimeout(toast._transferToastTimer);

    toast._transferToastTimer = setTimeout(() => {
      toast.classList.remove("show", "error");
    }, 3500);
  }

  async function respondToTransfer(decision) {
    if (!currentTransfer || isProcessing) return;

    isProcessing = true;

    const transferReference = currentTransfer.transaction_reference;

    const originalAcceptText = acceptButton.textContent;
    const originalRejectText = rejectButton.textContent;

    acceptButton.disabled = true;
    rejectButton.disabled = true;

    if (decision === "accept") {
      acceptButton.textContent = "Processing...";
    } else {
      rejectButton.textContent = "Processing...";
    }

    try {
      const response = await fetch("/api/wallet/respond-to-transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        credentials: "same-origin",
        body: JSON.stringify({
          transactionReference: transferReference,
          decision
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not process this transfer.");
      }

      dismissedTransfers.add(transferReference);
      saveDismissedTransfers();

      hideTransferModal();

      showTransferMessage(
        decision === "accept"
          ? "Money received successfully!"
          : "Transfer declined."
      );

      // Refresh the current page so wallet balances and transaction
      // information reflect the completed transfer.
      setTimeout(() => {
        window.location.reload();
      }, 1000);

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

  closeButton.addEventListener("click", dismissCurrentTransfer);

  acceptButton.addEventListener("click", () => {
    respondToTransfer("accept");
  });

  rejectButton.addEventListener("click", () => {
    respondToTransfer("reject");
  });

  // Restore dismissals before checking for incoming transfers.
  loadDismissedTransfers();

  // Check immediately, then continue checking while PeriFi is open.
  loadPendingTransfers();

  setInterval(loadPendingTransfers, 10000);
})();
