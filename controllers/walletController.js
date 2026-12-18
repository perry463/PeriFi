import {
  getUserWallets,
  getUserTotalBalance,
  getUserTransactions,
  getUserAnalyticsTransactions
} from "../models/walletModel.js";

import { getMarketPrices } from "../services/marketService.js";
import { findUserById } from "../models/userModel.js";
import { getCurrencyRates } from "../services/currencyService.js";

export async function showDashboard(req, res) {
  try {
    const userId = req.session.userId;

    const [
      wallets,
      totalBalance,
      transactions,
      analyticsTransactions,
      marketPrices,
      currencyRates,
      currentUser
    ] = await Promise.all([
      getUserWallets(userId),
      getUserTotalBalance(userId),
      getUserTransactions(userId, 5),
      getUserAnalyticsTransactions(userId),
      getMarketPrices(),
      getCurrencyRates(),
      findUserById(userId)
    ]);

    // Get the user's saved display currency.
    const displayCurrency = currentUser?.display_currency || "USD";
    const exchangeRate = currencyRates[displayCurrency];

    if (!exchangeRate) {
      throw new Error("Selected currency exchange rate unavailable.");
    }

    // Calculate the USD and selected-currency value of each wallet.
    const valuedWallets = wallets.map(wallet => {
      const balance = Number(wallet.balance);

      const coinPrice = wallet.symbol === "USD"
        ? 1
        : marketPrices.find(
            coin => coin.symbol === wallet.symbol
          )?.price;

      const usdValue = coinPrice !== undefined
        ? balance * Number(coinPrice)
        : null;

      return {
        ...wallet,
        usdPrice: coinPrice !== undefined ? Number(coinPrice) : null,
        usdValue,
        displayValue: usdValue !== null
          ? usdValue * exchangeRate
          : null
      };
    });

    // Separate crypto wallets from the USD cash wallet.
    const cryptoWallets = valuedWallets.filter(
      wallet => wallet.symbol !== "USD"
    );

    const cryptoTotal = cryptoWallets.reduce(
      (total, wallet) => total + (wallet.usdValue ?? 0),
      0
    );

    const portfolioTotal = Number(totalBalance) + cryptoTotal;

    // Check whether every crypto wallet has a market price.
    const portfolioValueComplete = cryptoWallets.every(
      wallet => wallet.usdValue !== null
    );


const allocationColors = [
  "#8b5cf6",
  "#22c55e",
  "#38bdf8",
  "#f59e0b",
  "#ec4899",
  "#14b8a6"
];

const allocationWallets = valuedWallets
  .filter(wallet => wallet.usdValue !== null && wallet.usdValue > 0)
  .map((wallet, index) => ({
    label: wallet.name || `${wallet.symbol} ${wallet.network || ""}`.trim(),
    symbol: wallet.symbol,
    network: wallet.network,
    balance: Number(wallet.balance),
    displayValue: Number(wallet.displayValue),
    percentage: 0,
    color: allocationColors[index % allocationColors.length]
  }));

const allocationTotal = allocationWallets.reduce(
  (total, wallet) => total + wallet.displayValue,
  0
);

allocationWallets.forEach(wallet => {
  wallet.percentage = allocationTotal > 0
    ? (wallet.displayValue / allocationTotal) * 100
    : 0;
});

let allocationPosition = 0;

const allocationGradient = allocationWallets.length > 0
  ? `conic-gradient(${allocationWallets.map(wallet => {
      const start = allocationPosition;
      allocationPosition += wallet.percentage;
      return `${wallet.color} ${start}% ${allocationPosition}%`;
    }).join(", ")})`
  : "conic-gradient(var(--wallet-border) 0% 100%)";

const allocationHasUnpricedAssets = cryptoWallets.some(
  wallet => wallet.usdValue === null
);

    // Convert transaction amounts into the selected display currency.
const getTransactionDisplayValue = transaction => {
  const price = transaction.symbol === "USD"
    ? 1
    : marketPrices.find(
        coin => coin.symbol === transaction.symbol
      )?.price;

  if (price === undefined) {
    return 0;
  }

  return (
    Number(transaction.amount) *
    Number(price) *
    exchangeRate
  );
};

// Prepare analytics totals.
const analytics = {
  deposits: 0,
  withdrawals: 0,
  transfersSent: 0,
  transfersReceived: 0,
  tradingVolume: 0
};

analyticsTransactions.forEach(transaction => {
  const reference = String(transaction.reference || "");
  const value = getTransactionDisplayValue(transaction);

  switch (transaction.transaction_type) {
    case "deposit":
      analytics.deposits += value;
      break;

    case "withdrawal":
      analytics.withdrawals += value;
      break;

    case "transfer":
      if (reference.endsWith("-S")) {
        analytics.transfersSent += value;
      } else if (reference.endsWith("-R")) {
        analytics.transfersReceived += value;
      }
      break;

    case "sale":
      // Count only the outgoing side of a sale or swap.
      if (
        reference.startsWith("PF-SAL-") &&
        reference.endsWith("-C")
      ) {
        analytics.tradingVolume += value;
      } else if (
        reference.startsWith("PF-SWP-") &&
        reference.endsWith("-S")
      ) {
        analytics.tradingVolume += value;
      }
      break;
  }
});

    res.render("dashboard/index", {
      wallets: valuedWallets,
      totalBalance,
      transactions,
      marketPrices,
      portfolioTotal,
      portfolioValueComplete,
      analytics,
      displayCurrency,
      exchangeRate,
      allocationWallets,
      allocationTotal,
      allocationGradient,
      allocationHasUnpricedAssets,
      convertedCashBalance: Number(totalBalance) * exchangeRate,
      convertedPortfolioTotal: portfolioTotal * exchangeRate
    });

  } catch (error) {
    console.error("Dashboard loading error:", error);
    res.status(500).send("Unable to load your wallet dashboard.");
  }
}