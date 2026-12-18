
import { getSavedWallets } from "./wallet-engine.js";

const accountId = document.querySelector(
  'meta[name="perifi-account-id"]'
)?.content;

const walletContainer = document.getElementById(
  "saved-wallet-addresses"
);

const balanceContainer = document.getElementById(
  "blockchain-balances"
);

let currentAddresses = null;

function getAddress(value) {
  if (typeof value === "string") return value;
  return value?.address || "";
}

function createAddressCard(title, address, network) {
  const card = document.createElement("article");
  card.className = "wallet-address-card";

  const details = document.createElement("div");
  details.className = "wallet-address-details";

  const name = document.createElement("strong");
  name.textContent = title;

  const networkName = document.createElement("span");
  networkName.textContent = network;

  const addressText = document.createElement("p");
  addressText.className = "wallet-address-value";
  addressText.textContent = address;

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.textContent = "Copy";


copyButton.addEventListener("click", async () => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(address);
    } else {
      throw new Error("Clipboard API unavailable.");
    }

    copyButton.textContent = "Copied!";

  } catch (error) {
    try {
      const temporaryInput = document.createElement("textarea");

      temporaryInput.value = address;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "fixed";
      temporaryInput.style.left = "-9999px";
      temporaryInput.style.top = "0";
      temporaryInput.style.fontSize = "16px";

      document.body.appendChild(temporaryInput);

      temporaryInput.focus();
      temporaryInput.select();
      temporaryInput.setSelectionRange(0, address.length);

      const copied = document.execCommand("copy");

      temporaryInput.remove();

      if (!copied) {
        throw new Error("Copy failed.");
      }

      copyButton.textContent = "Copied!";

    } catch (fallbackError) {
      console.error("Address copy failed:", fallbackError);
      copyButton.textContent = "Copy failed";
      return;
    }
  }

  setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1800);
});
 

  details.append(name, networkName, addressText);
  card.append(details, copyButton);

  return card;
}

function createBalanceCard(title, result) {
  const card = document.createElement("article");
  card.className = "wallet-address-card";

  const details = document.createElement("div");
  details.className = "wallet-address-details";

  const name = document.createElement("strong");
  name.textContent = title;

  const amount = document.createElement("p");
  amount.className = "wallet-address-value";

  if (result.error) {
    amount.textContent = result.error;
  } else {
    amount.textContent =
      `${result.balance} ${result.symbol}`;
  }

  const network = document.createElement("span");
  network.textContent = result.network || "Test network";

  details.append(name, amount, network);
  card.appendChild(details);

  return card;
}

async function loadWalletAddresses() {
  if (!walletContainer) return;

  if (!accountId) {
    walletContainer.textContent =
      "Unable to identify your account.";
    return;
  }

  try {
    const wallets = await getSavedWallets(accountId);

    walletContainer.replaceChildren();

    if (!wallets || wallets.length === 0) {
      walletContainer.textContent =
        "No saved wallet was found in this browser.";
      return;
    }

    const wallet = wallets[0];
    const addresses = wallet.addresses || {};

    currentAddresses = {
      bitcoin: getAddress(addresses.bitcoin),
      ethereum: getAddress(addresses.ethereum),
      tron: getAddress(addresses.tron)
    };

    const group = document.createElement("div");
    group.className = "saved-wallet-group";

    const heading = document.createElement("h4");
    heading.textContent = "Wallet 1";

    group.appendChild(heading);

    if (currentAddresses.bitcoin) {
      group.appendChild(
        createAddressCard(
          "Bitcoin",
          currentAddresses.bitcoin,
          "Bitcoin testnet"
        )
      );
    }

    if (currentAddresses.ethereum) {
      group.appendChild(
        createAddressCard(
          "Ethereum / USDT",
          currentAddresses.ethereum,
          "Ethereum Sepolia"
        )
      );
    }

    if (currentAddresses.tron) {
      group.appendChild(
        createAddressCard(
          "TRON / USDT",
          currentAddresses.tron,
          "TRON testnet"
        )
      );
    }

    walletContainer.appendChild(group);

    await refreshBlockchainBalances();

  } catch (error) {
    console.error("Wallet loading error:", error);

    walletContainer.textContent =
      "Unable to load your saved wallet.";
  }
}

async function refreshBlockchainBalances() {
  if (!currentAddresses || !balanceContainer) return;

  balanceContainer.textContent =
    "Checking blockchain balances...";

  try {
    const response = await fetch("/api/wallet/balances", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        addresses: currentAddresses
      })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Unable to retrieve balances."
      );
    }

    balanceContainer.replaceChildren();

    const balances = data.balances;

    balanceContainer.append(
      createBalanceCard("Bitcoin", balances.bitcoin),
      createBalanceCard("Ethereum", balances.ethereum),
      createBalanceCard("TRON", balances.tron)
    );

    const updated = document.createElement("p");
    updated.className = "wallet-address-message";
    updated.textContent =
      `Last checked: ${new Date(data.updatedAt).toLocaleTimeString()}`;

    balanceContainer.appendChild(updated);

  } catch (error) {
    console.error("Balance refresh error:", error);

    balanceContainer.textContent =
      "Unable to retrieve blockchain balances. Check your connection and try again.";
  }
}

loadWalletAddresses();

setInterval(() => {
  refreshBlockchainBalances();
}, 30000);
