import "dotenv/config";
import express from "express";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";

import pool from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

import {
  getSavedAddresses,
  createSavedAddress,
  updateSavedAddress,
  deleteSavedAddress
} from "./models/savedAddressModel.js";

import {
  requireAuth,
  requireWallet
} from "./middleware/authMiddleware.js";
import { requireGuest } from "./middleware/guestMiddleware.js";

import {
  verifyEmailConnection,
  sendTransactionPinResetEmail
} from "./services/emailService.js";
import { showDashboard } from "./controllers/walletController.js";


import {
  showSettings,
  updateProfile,
  updateTheme,
  updateCurrency,
  updateDefaultWallet,
  updateHideBalances,
  updateNotifications,
  getActiveSessions,
  logoutSession,
  logoutOtherSessions,
  exportAccountData,
  deleteAccount
} from "./controllers/settingsController.js";

import { showAnalytics } from "./controllers/analyticsController.js";

import {
  requestPasswordChange,
  verifyPasswordChange
} from "./controllers/passwordChangeController.js";

import { showNotifications } from "./controllers/notificationController.js";



import { getBlockchainBalances } from "./services/blockchainService.js";

import {
  getMarketPrices,
  getCoinMarketChart
} from "./services/marketService.js";

import {
  createPortfolioSnapshotsTable,
  recordPortfolioSnapshots
} from "./services/portfolioSnapshotService.js";

import {
  findUserById,
  hasTransactionPin,
  createTransactionPin,
  changeTransactionPin,
  createTransactionPinResetCode,
  deleteTransactionPinReset,
  resetTransactionPinWithCode,
  verifyTransactionPin
} from "./models/userModel.js";


import {
  getUserWallets,
  depositToWallet,
  withdrawFromWallet,
  sellCryptoForUsd,
  swapCrypto,
  transferToWallet,
  getPendingIncomingTransfers,
  respondToIncomingTransfer,
  getOutgoingTransferStatus,
  getUserTransactions
} from "./models/walletModel.js";


import {
  cleanupExpiredPendingRegistrations
} from "./models/pendingRegistrationModel.js";
import {
  getUserNotifications,
  getUnreadNotificationCount,
  markNotificationAsRead,
  markAllNotificationsAsRead
} from "./models/notificationModel.js";

import { getCurrencyRates } from "./services/currencyService.js";

const app = express();
app.set("trust proxy", 1);
const port = process.env.PORT || 3000;


if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET is missing from your .env file.");
}

// Test database connection
async function testDatabase() {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Database test successful:", result.rows[0]);
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
}

testDatabase();

// Test email service
async function testEmailService() {
  try {
    await verifyEmailConnection();
    console.log("Email service connection successful!");
  } catch (error) {
    console.error("Email service connection failed:", error.message);
  }
}

testEmailService();

// Express configuration
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// PostgreSQL session storage
const PostgreSQLSessionStore = connectPgSimple(session);

app.use(
  session({
    store: new PostgreSQLSessionStore({
      pool,
      tableName: "user_sessions",
      createTableIfMissing: true
    }),
    name: "perifi.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000
    }
  })
);

// Flash messages
app.use((req, res, next) => {
  res.locals.flashMessage = req.session.flashMessage || null;
  res.locals.flashType = req.session.flashType || null;

  delete req.session.flashMessage;
  delete req.session.flashType;

  next();
});

// Authentication routes
app.use(authRoutes);

// Dashboard
app.get("/dashboard", requireAuth, showDashboard);
app.get("/analytics", requireAuth, requireWallet, showAnalytics);
app.get("/notifications", requireAuth, showNotifications);

// Account settings
app.get("/settings", requireAuth, showSettings);
app.get("/settings/export", requireAuth, exportAccountData);
app.post("/settings/profile", requireAuth, updateProfile);
app.post("/settings/theme", requireAuth, updateTheme);
app.post("/settings/currency", requireAuth, updateCurrency);
app.post("/settings/default-wallet", requireAuth, updateDefaultWallet);
app.post("/settings/hide-balances", requireAuth, updateHideBalances);
app.post("/settings/notifications", requireAuth, updateNotifications);
app.post("/settings/delete-account", requireAuth, deleteAccount);

// Account password change
app.post(
  "/api/security/request-password-change",
  requireAuth,
  requestPasswordChange
);

app.post(
  "/api/security/verify-password-change",
  requireAuth,
  verifyPasswordChange
);

// Active device sessions
app.get("/api/security/sessions", requireAuth, getActiveSessions);

app.delete(
  "/api/security/sessions/:sessionId",
  requireAuth,
  logoutSession
);

app.post(
  "/api/security/sessions/logout-others",
  requireAuth,
  logoutOtherSessions
);
// Get all saved addresses
app.get("/api/saved-addresses", requireAuth, async (req, res) => {
  try {
    const addresses = await getSavedAddresses(req.session.userId);

    return res.json({
      success: true,
      addresses
    });

  } catch (error) {
    console.error("Load saved addresses error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load saved addresses."
    });
  }
});


// Save a new address
app.post("/api/saved-addresses", requireAuth, async (req, res) => {
  try {
    const {
      label,
      walletAddress,
      assetSymbol,
      network
    } = req.body;

    if (
      typeof label !== "string" ||
      typeof walletAddress !== "string" ||
      typeof assetSymbol !== "string" ||
      typeof network !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all address fields."
      });
    }

    const cleanLabel = label.trim();
    const cleanAddress = walletAddress.trim();
    const cleanSymbol = assetSymbol.trim().toUpperCase();
    const cleanNetwork = network.trim();

    if (
      !cleanLabel ||
      !cleanAddress ||
      !cleanSymbol ||
      !cleanNetwork ||
      cleanLabel.length > 100 ||
      cleanAddress.length > 255 ||
      cleanSymbol.length > 20 ||
      cleanNetwork.length > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid wallet address details."
      });
    }

    const address = await createSavedAddress(
      req.session.userId,
      cleanLabel,
      cleanAddress,
      cleanSymbol,
      cleanNetwork
    );

    return res.status(201).json({
      success: true,
      message: "Wallet address saved successfully.",
      address
    });

  } catch (error) {
    console.error("Save wallet address error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save wallet address."
    });
  }
});


// Update a saved address
app.put("/api/saved-addresses/:id", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      label,
      walletAddress,
      assetSymbol,
      network
    } = req.body;

    if (!/^[1-9]\d*$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid saved address."
      });
    }

    if (
      typeof label !== "string" ||
      typeof walletAddress !== "string" ||
      typeof assetSymbol !== "string" ||
      typeof network !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all address fields."
      });
    }

    const cleanLabel = label.trim();
    const cleanAddress = walletAddress.trim();
    const cleanSymbol = assetSymbol.trim().toUpperCase();
    const cleanNetwork = network.trim();

    if (
      !cleanLabel ||
      !cleanAddress ||
      !cleanSymbol ||
      !cleanNetwork ||
      cleanLabel.length > 100 ||
      cleanAddress.length > 255 ||
      cleanSymbol.length > 20 ||
      cleanNetwork.length > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid wallet address details."
      });
    }

    const address = await updateSavedAddress(
      id,
      req.session.userId,
      cleanLabel,
      cleanAddress,
      cleanSymbol,
      cleanNetwork
    );

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Saved address not found."
      });
    }

    return res.json({
      success: true,
      message: "Saved address updated successfully.",
      address
    });

  } catch (error) {
    console.error("Update saved address error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update saved address."
    });
  }
});


// Delete a saved address
app.delete("/api/saved-addresses/:id", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid saved address."
      });
    }

    const address = await deleteSavedAddress(
      id,
      req.session.userId
    );

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Saved address not found."
      });
    }

    return res.json({
      success: true,
      message: "Saved address deleted successfully."
    });

  } catch (error) {
    console.error("Delete saved address error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete saved address."
    });
  }
});

// Check transaction PIN status
app.get("/api/security/pin-status", requireAuth, async (req, res) => {
  try {
    const hasPin = await hasTransactionPin(req.session.userId);

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      hasPin
    });

  } catch (error) {
    console.error("PIN status error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to check transaction PIN status."
    });
  }
});

// Create transaction PIN
app.post("/api/security/set-pin", requireAuth, async (req, res) => {
  try {
    const { pin, confirmPin } = req.body;

    if (
      typeof pin !== "string" ||
      typeof confirmPin !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter and confirm your PIN."
      });
    }

    if (pin !== confirmPin) {
      return res.status(400).json({
        success: false,
        message: "Your PINs do not match."
      });
    }

    await createTransactionPin(req.session.userId, pin);

    res.set("Cache-Control", "no-store");

    return res.status(201).json({
      success: true,
      message: "Your transaction PIN has been created successfully."
    });

  } catch (error) {
    console.error("PIN setup error:", error);

    const validationErrors = [
      "PIN must contain exactly 6 digits.",
      "A transaction PIN already exists or user was not found."
    ];

    if (validationErrors.includes(error.message)) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create your transaction PIN."
    });
  }
});

// Change transaction PIN
app.post("/api/security/change-pin", requireAuth, async (req, res) => {
  try {
    const { currentPin, newPin, confirmPin } = req.body;

    if (
      typeof currentPin !== "string" ||
      typeof newPin !== "string" ||
      typeof confirmPin !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all PIN fields."
      });
    }

    if (newPin !== confirmPin) {
      return res.status(400).json({
        success: false,
        message: "Your new PINs do not match."
      });
    }

    const result = await changeTransactionPin(
      req.session.userId,
      currentPin,
      newPin
    );

    if (result.locked) {
      return res.status(423).json({
        success: false,
        locked: true,
        message: "Your PIN is locked. Please try again in 15 minutes."
      });
    }

    if (!result.success) {
      return res.status(400).json({
        success: false,
        attemptsRemaining: result.attemptsRemaining,
        message: `Incorrect current PIN. ${result.attemptsRemaining} attempts remaining.`
      });
    }

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      message: "Your transaction PIN has been changed successfully."
    });

  } catch (error) {
    console.error("PIN change error:", error);

    const validationErrors = [
      "Both PINs must contain exactly 6 digits.",
      "Your new PIN must be different from your current PIN.",
      "Transaction PIN has not been set.",
      "Unable to verify your current PIN."
    ];

    if (validationErrors.includes(error.message)) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to change your transaction PIN."
    });
  }
});


// Request a transaction PIN reset code.
app.post("/api/security/request-pin-reset", requireAuth, async (req, res) => {
  try {
    const reset = await createTransactionPinResetCode(req.session.userId);

    try {
      await sendTransactionPinResetEmail(
        reset.email,
        reset.fullName,
        reset.code
      );
    } catch (emailError) {
      // Remove the unused code if email delivery fails.
      await deleteTransactionPinReset(req.session.userId);
      throw emailError;
    }

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      message: "A verification code has been sent to your registered email."
    });

  } catch (error) {
    console.error("PIN reset email error:", error);

    if (error.message === "Please wait before requesting another code.") {
      return res.status(429).json({
        success: false,
        message: error.message
      });
    }

    if (error.message === "A verified email address is required.") {
      return res.status(403).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to send your PIN reset code. Please try again."
    });
  }
});


// Verify the email code and reset the transaction PIN.
app.post("/api/security/reset-pin", requireAuth, async (req, res) => {
  try {
    const { code, newPin, confirmPin } = req.body;

    if (
      typeof code !== "string" ||
      typeof newPin !== "string" ||
      typeof confirmPin !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all fields."
      });
    }

    if (!/^\d{6}$/.test(newPin)) {
      return res.status(400).json({
        success: false,
        message: "Your new PIN must contain exactly 6 digits."
      });
    }

    if (newPin !== confirmPin) {
      return res.status(400).json({
        success: false,
        message: "Your new PINs do not match."
      });
    }

    const result = await resetTransactionPinWithCode(
      req.session.userId,
      code,
      newPin
    );

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.set("Cache-Control", "no-store");

    return res.json(result);

  } catch (error) {
    console.error("PIN reset error:", error);

    if (
      error.message === "Enter a valid 6-digit verification code." ||
      error.message === "Your new PIN must contain exactly 6 digits."
    ) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to reset your transaction PIN."
    });
  }
});


app.post("/api/wallet/complete-setup", requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `UPDATE users
       SET wallet_created = TRUE
       WHERE id = $1
         AND EXISTS (
           SELECT 1
           FROM wallets w
           JOIN assets a ON a.id = w.asset_id
           WHERE w.user_id = $1
             AND a.is_active = TRUE
         )
       RETURNING id`,
      [req.session.userId]
    );

    if (result.rowCount === 0) {
      return res.status(409).json({
        success: false,
        message: "Your wallets could not be found. Please try again."
      });
    }

    return res.json({ success: true });

  } catch (error) {
    console.error("Wallet setup error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to complete wallet setup."
    });
  }
});

// Create wallet
app.get("/wallet/create", requireAuth, (req, res) => {
  res.render("wallet/create", {
    accountId: req.session.userId
  });
});

// My wallets
app.get("/wallets", requireAuth, requireWallet, async (req, res) => {
  try {
    const [currentUser, currencyRates, marketPrices] = await Promise.all([
      findUserById(req.session.userId),
      getCurrencyRates(),
      getMarketPrices()
    ]);

    const displayCurrency = currentUser?.display_currency || "USD";
    const exchangeRate = currencyRates[displayCurrency];

    if (!exchangeRate) {
      throw new Error("Selected currency exchange rate unavailable.");
    }

    res.render("wallet/index", {
      accountId: req.session.userId,
      currentUser,
      displayCurrency,
      exchangeRate,
      marketPrices
    });

  } catch (error) {
    console.error("Wallets page loading error:", error);
    res.status(500).send("Unable to load your wallets.");
  }
});

// Saved wallet addresses
app.get("/wallet/saved-addresses", requireAuth, requireWallet, async (req, res) => {
  try {
    const [currentUser, addresses] = await Promise.all([
      findUserById(req.session.userId),
      getSavedAddresses(req.session.userId)
    ]);

    if (!currentUser) {
      return res.redirect("/login");
    }

    res.render("wallet/saved-addresses", {
      accountId: req.session.userId,
      currentUser,
      addresses
    });

  } catch (error) {
    console.error("Saved addresses page error:", error);
    res.status(500).send("Unable to load saved addresses.");
  }
});

// Transactions
app.get("/transactions", requireAuth, requireWallet, async (req, res) => {
  try {
    const transactions = await getUserTransactions(req.session.userId);

    res.render("transactions/index", {
      accountId: req.session.userId,
      transactions
    });

  } catch (error) {
    console.error("Transactions page error:", error);
    res.status(500).send("Unable to load transactions.");
  }
});

// Notifications
app.get("/api/notifications", requireAuth, async (req, res) => {
  try {
    const [notifications, unreadCount] = await Promise.all([
      getUserNotifications(req.session.userId),
      getUnreadNotificationCount(req.session.userId)
    ]);

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      notifications,
      unreadCount
    });
  } catch (error) {
    console.error("Notifications loading error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load notifications."
    });
  }
});

app.post("/api/notifications/:id/read", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid notification."
      });
    }

    const notification = await markNotificationAsRead(
      id,
      req.session.userId
    );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found."
      });
    }

    return res.json({
      success: true,
      notification
    });
  } catch (error) {
    console.error("Mark notification as read error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update notification."
    });
  }
});

app.post("/api/notifications/read-all", requireAuth, async (req, res) => {
  try {
    const updatedCount = await markAllNotificationsAsRead(
      req.session.userId
    );

    return res.json({
      success: true,
      updatedCount
    });

  } catch (error) {
    console.error("Mark all notifications as read error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update notifications."
    });
  }
});


// Wallet details
app.get("/wallet/details", requireAuth, requireWallet, (req, res) => {
  res.render("wallet/details", {
    accountId: req.session.userId
  });
});

// Receive crypto
app.get(
  ["/wallet/receive", "/wallet/recieve"],
  requireAuth,
  requireWallet,
  (req, res) => {
    res.render("wallet/recieve", {
      accountId: req.session.userId
    });
  }
);

// Send crypto
app.get("/wallet/send", requireAuth, requireWallet, (req, res) => {
  res.render("wallet/send", {
    accountId: req.session.userId
  });
});

// Buy crypto

app.get("/wallet/buy", requireAuth, requireWallet, async (req, res) => {
  try {
    const currentUser = await findUserById(req.session.userId);

    if (!currentUser) {
      return res.redirect("/login");
    }

    res.render("wallet/buy", {
      accountId: req.session.userId,
      currentUser
    });

  } catch (error) {
    console.error("Buy page error:", error);
    res.status(500).send("Unable to load Buy page.");
  }
});

// Sell crypto
app.get("/wallet/sell", requireAuth, requireWallet, async (req, res) => {
  try {
    const currentUser = await findUserById(req.session.userId);

    if (!currentUser) {
      return res.redirect("/login");
    }

    res.render("wallet/sell", {
      accountId: req.session.userId,
      currentUser
    });

  } catch (error) {
    console.error("Sell page error:", error);
    res.status(500).send("Unable to load Sell page.");
  }
});

app.get("/wallet/swap", requireAuth, requireWallet, async (req, res) => {
  try {
    const currentUser = await findUserById(req.session.userId);

    if (!currentUser) {
      return res.redirect("/login");
    }

    res.render("wallet/swap", {
      accountId: req.session.userId,
      currentUser
    });

  } catch (error) {
    console.error("Swap page error:", error);
    res.status(500).send("Unable to load Swap page.");
  }
});


app.get("/wallet/withdraw", requireAuth, requireWallet, async (req, res) => {
  try {
    const currentUser = await findUserById(req.session.userId);

    if (!currentUser) {
      return res.redirect("/login");
    }

    res.render("wallet/withdraw", {
      accountId: req.session.userId,
      currentUser
    });

  } catch (error) {
    console.error("Withdraw page error:", error);
    res.status(500).send("Unable to load Withdraw page.");
  }
});


// Read blockchain balances
app.post("/api/wallet/balances", requireAuth, requireWallet, async (req, res) => {
  try {
    // Always retrieve addresses from the logged-in user's database wallets.
    // Never trust addresses supplied by the browser.
    const wallets = await getUserWallets(req.session.userId);

    const addresses = {};

    for (const wallet of wallets) {
      const network = String(wallet.network || "").toLowerCase();

      if (network.includes("bitcoin")) {
        addresses.bitcoin = wallet.wallet_address;
      } else if (network.includes("ethereum")) {
        addresses.ethereum = wallet.wallet_address;
      } else if (network.includes("tron")) {
        addresses.tron = wallet.wallet_address;
      }
    }

    if (Object.keys(addresses).length === 0) {
      return res.status(404).json({
        success: false,
        message: "No active wallet addresses were found."
      });
    }

    const result = await getBlockchainBalances(addresses);

    res.set("Cache-Control", "no-store");

    return res.json(result);

  } catch (error) {
    console.error("Blockchain balance route error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to retrieve wallet balances."
    });
  }
});

// Read PeriFi wallet balances
app.get("/api/wallet/balances", requireAuth, requireWallet, async (req, res) => {
  try {
    const wallets = await getUserWallets(req.session.userId);

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      wallets
    });

  } catch (error) {
    console.error("Wallet balance route error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve wallet balances."
    });
  }
});


// Get historical portfolio values.
app.get(
  "/api/wallet/portfolio-history",
  requireAuth,
  requireWallet,
  async (req, res) => {
    try {
      const userId = req.session.userId;

      // Only allow supported chart periods.
      const allowedPeriods = {
        "1D": 1,
        "7D": 7,
        "30D": 30,
        "1Y": 365
      };

      const period = String(req.query.period || "1D").toUpperCase();
      const days = allowedPeriods[period];

      if (!days) {
        return res.status(400).json({
          success: false,
          message: "Invalid portfolio history period."
        });
      }

      const result = await pool.query(
        `
          SELECT
            snapshot_hour,
            total_value_usd
          FROM portfolio_snapshots
          WHERE user_id = $1
            AND snapshot_hour >= NOW() - ($2 * INTERVAL '1 day')
          ORDER BY snapshot_hour ASC
        `,
        [userId, days]
      );

      const history = result.rows.map(snapshot => ({
        timestamp: snapshot.snapshot_hour,
        value: Number(snapshot.total_value_usd)
      }));

      return res.json({
        success: true,
        period,
        count: history.length,
        history
      });

    } catch (error) {
      console.error("Portfolio history error:", error);

      return res.status(500).json({
        success: false,
        message: "Could not load portfolio history."
      });
    }
  }
);

// Deposit into a PeriFi wallet

app.post("/api/wallet/deposit", requireAuth, requireWallet, async (req, res) => {
  try {
    const { walletId, amount, paymentMethod, pin } = req.body;

    if (
      walletId === undefined ||
      !/^[1-9]\d*$/.test(String(walletId))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid wallet."
      });
    }

    if (typeof amount !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid amount."
      });
    }

    if (typeof pin !== "string" || !/^\d{6}$/.test(pin)) {
      return res.status(400).json({
        success: false,
        message: "Enter your 6-digit Transaction PIN."
      });
    }

    // Verify the Transaction PIN first.
    const pinResult = await verifyTransactionPin(
      req.session.userId,
      pin
    );

    if (pinResult.locked) {
      return res.status(423).json({
        success: false,
        locked: true,
        message: "Your Transaction PIN is locked. Try again in 15 minutes."
      });
    }

    if (!pinResult.valid) {
      return res.status(401).json({
        success: false,
        message: `Incorrect PIN. ${pinResult.attemptsRemaining} attempts remaining.`
      });
    }

    // Only deposit after successful PIN verification.
    const result = await depositToWallet(
      req.session.userId,
      walletId,
      amount,
      paymentMethod
    );

    res.set("Cache-Control", "no-store");

    return res.status(201).json({
      success: true,
      message: "Your PeriFi deposit was successful.",
      deposit: result
    });

  } catch (error) {
    console.error("Wallet deposit error:", error);

    const validationErrors = [
      "Invalid deposit method.",
      "Enter a valid deposit amount.",
      "Deposit amount must be greater than zero.",
      "Wallet not found.",
      "Transaction PIN has not been set."
    ];

    if (
      validationErrors.includes(error.message) ||
      error.message.startsWith("This wallet supports")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to process your deposit."
    });
  }
});

app.post("/api/wallet/withdraw", requireAuth, requireWallet, async (req, res) => {
  try {
    const { walletId, amount, pin } = req.body;

    if (
      walletId === undefined ||
      !/^[1-9]\d*$/.test(String(walletId))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid USD wallet."
      });
    }

    if (typeof amount !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid withdrawal amount."
      });
    }

    if (typeof pin !== "string" || !/^\d{6}$/.test(pin)) {
      return res.status(400).json({
        success: false,
        message: "Enter your 6-digit Transaction PIN."
      });
    }

    // Verify the Transaction PIN first.
    const pinResult = await verifyTransactionPin(
      req.session.userId,
      pin
    );

    if (pinResult.locked) {
      return res.status(423).json({
        success: false,
        locked: true,
        message: "Your Transaction PIN is locked. Try again in 15 minutes."
      });
    }

    if (!pinResult.valid) {
      return res.status(401).json({
        success: false,
        message: `Incorrect PIN. ${pinResult.attemptsRemaining} attempts remaining.`
      });
    }

    // Withdraw only after successful PIN verification.
    const result = await withdrawFromWallet(
      req.session.userId,
      walletId,
      amount
    );

    res.set("Cache-Control", "no-store");

    return res.status(201).json({
      success: true,
      message: "Your PeriFi withdrawal was successful.",
      withdrawal: result
    });

  } catch (error) {
    console.error("Wallet withdrawal error:", error);

    const validationErrors = [
      "Enter a valid withdrawal amount.",
      "Withdrawal amount must be greater than zero.",
      "USD wallet not found.",
      "Insufficient available USD balance.",
      "Transaction PIN has not been set."
    ];

    if (
      validationErrors.includes(error.message) ||
      error.message.startsWith("This wallet supports")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to process your withdrawal."
    });
  }
});


app.post("/api/wallet/sell", requireAuth, requireWallet, async (req, res) => {
  try {
    const { walletId, amount, pin } = req.body;

    if (
      walletId === undefined ||
      !/^[1-9]\d*$/.test(String(walletId))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid crypto wallet."
      });
    }

    if (typeof amount !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid sale amount."
      });
    }

    if (typeof pin !== "string" || !/^\d{6}$/.test(pin)) {
      return res.status(400).json({
        success: false,
        message: "Enter your 6-digit Transaction PIN."
      });
    }

    // Verify the Transaction PIN.
    const pinResult = await verifyTransactionPin(
      req.session.userId,
      pin
    );

    if (pinResult.locked) {
      return res.status(423).json({
        success: false,
        locked: true,
        message: "Your Transaction PIN is locked. Try again in 15 minutes."
      });
    }

    if (!pinResult.valid) {
      return res.status(401).json({
        success: false,
        message: `Incorrect PIN. ${pinResult.attemptsRemaining} attempts remaining.`
      });
    }

    // Fetch current market prices on the server.
    const marketPrices = await getMarketPrices();

    if (!marketPrices.length) {
      return res.status(503).json({
        success: false,
        message: "Market prices are currently unavailable. Please try again."
      });
    }

    // Confirm the selected wallet's asset and obtain its market price.
    const wallets = await getUserWallets(req.session.userId);

    const selectedWallet = wallets.find(
      wallet => String(wallet.id) === String(walletId)
    );

    if (!selectedWallet || selectedWallet.symbol === "USD") {
      return res.status(400).json({
        success: false,
        message: "Crypto wallet not found."
      });
    }

    const coin = marketPrices.find(
      marketCoin =>
        marketCoin.symbol.toUpperCase() ===
        selectedWallet.symbol.toUpperCase()
    );

    if (!coin || !Number.isFinite(Number(coin.price)) || Number(coin.price) <= 0) {
      return res.status(503).json({
        success: false,
        message: `A selling price for ${selectedWallet.symbol} is currently unavailable.`
      });
    }

    // Process the sale using the server's market price.
    const result = await sellCryptoForUsd(
      req.session.userId,
      walletId,
      amount,
      coin.price
    );

    res.set("Cache-Control", "no-store");

    return res.status(201).json({
      success: true,
      message: "Your crypto sale was successful.",
      sale: result
    });

  } catch (error) {
    console.error("Crypto sale error:", error);

    const validationErrors = [
      "Enter a valid sale amount.",
      "Sale amount must be greater than zero.",
      "Unable to retrieve a valid market price.",
      "Sale amount is too small to process.",
      "Crypto wallet not found.",
      "USD wallet not found.",
      "Insufficient available crypto balance.",
      "Transaction PIN has not been set."
    ];

    if (
      validationErrors.includes(error.message) ||
      error.message.startsWith("This wallet supports")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to process your crypto sale."
    });
  }
});


app.post("/api/wallet/swap", requireAuth,requireWallet, async (req, res) => {
  try {
    const {
      fromWalletId,
      toWalletId,
      amount,
      pin
    } = req.body;

    if (
      fromWalletId === undefined ||
      !/^[1-9]\d*$/.test(String(fromWalletId)) ||
      toWalletId === undefined ||
      !/^[1-9]\d*$/.test(String(toWalletId)) ||
      String(fromWalletId) === String(toWalletId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select two valid, different wallets."
      });
    }

    if (typeof amount !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid swap amount."
      });
    }

    if (typeof pin !== "string" || !/^\d{6}$/.test(pin)) {
      return res.status(400).json({
        success: false,
        message: "Enter your 6-digit Transaction PIN."
      });
    }

    // Verify the Transaction PIN.
    const pinResult = await verifyTransactionPin(
      req.session.userId,
      pin
    );

    if (pinResult.locked) {
      return res.status(423).json({
        success: false,
        locked: true,
        message: "Your Transaction PIN is locked. Try again in 15 minutes."
      });
    }

    if (!pinResult.valid) {
      return res.status(401).json({
        success: false,
        message: `Incorrect PIN. ${pinResult.attemptsRemaining} attempts remaining.`
      });
    }

    // Fetch current market prices on the server.
    const marketPrices = await getMarketPrices();

    if (!marketPrices.length) {
      return res.status(503).json({
        success: false,
        message: "Market prices are currently unavailable. Please try again."
      });
    }

    // Confirm both wallets belong to the logged-in user.
    const wallets = await getUserWallets(req.session.userId);

    const fromWallet = wallets.find(
      wallet => String(wallet.id) === String(fromWalletId)
    );

    const toWallet = wallets.find(
      wallet => String(wallet.id) === String(toWalletId)
    );

    if (!fromWallet || !toWallet) {
      return res.status(400).json({
        success: false,
        message: "One or both selected wallets could not be found."
      });
    }

    if (
      fromWallet.symbol === "USD" ||
      toWallet.symbol === "USD" ||
      fromWallet.symbol === toWallet.symbol
    ) {
      return res.status(400).json({
        success: false,
        message: "Select two different crypto wallets to swap."
      });
    }

    // Find the market prices for both cryptocurrencies.
    const fromCoin = marketPrices.find(
      coin =>
        coin.symbol.toUpperCase() === fromWallet.symbol.toUpperCase()
    );

    const toCoin = marketPrices.find(
      coin =>
        coin.symbol.toUpperCase() === toWallet.symbol.toUpperCase()
    );

    if (
      !fromCoin ||
      !toCoin ||
      !Number.isFinite(Number(fromCoin.price)) ||
      Number(fromCoin.price) <= 0 ||
      !Number.isFinite(Number(toCoin.price)) ||
      Number(toCoin.price) <= 0
    ) {
      return res.status(503).json({
        success: false,
        message: "Market prices for the selected cryptocurrencies are unavailable."
      });
    }

    // Process the swap using server-side market prices.
    const result = await swapCrypto(
      req.session.userId,
      fromWalletId,
      toWalletId,
      amount,
      fromCoin.price,
      toCoin.price
    );

    res.set("Cache-Control", "no-store");

    return res.status(201).json({
      success: true,
      message: "Your crypto swap was successful.",
      swap: result
    });

  } catch (error) {
    console.error("Crypto swap error:", error);

    const validationErrors = [
      "Enter a valid swap amount.",
      "Swap amount is too small to process.",
      "Unable to retrieve valid market prices.",
      "Select two different wallets to swap.",
      "Select two crypto wallets to swap.",
      "Select two different cryptocurrencies to swap.",
      "One or both selected wallets could not be found.",
      "Insufficient available balance for this swap.",
      "Transaction PIN has not been set."
    ];

    if (
      validationErrors.includes(error.message) ||
      error.message.startsWith("This wallet supports")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to process your crypto swap."
    });
  }
});


// Transfer between PeriFi wallets.
app.post("/api/wallet/transfer", requireAuth, requireWallet, async (req, res) => {
  try {
    const {
      walletId,
      recipientAddress,
      amount,
      pin
    } = req.body;

    if (
      walletId === undefined ||
      !/^[1-9]\d*$/.test(String(walletId))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid wallet."
      });
    }

    if (
      typeof recipientAddress !== "string" ||
      !recipientAddress.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter the recipient's wallet address."
      });
    }

    if (typeof amount !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid amount."
      });
    }

    if (typeof pin !== "string" || !/^\d{6}$/.test(pin)) {
      return res.status(400).json({
        success: false,
        message: "Enter your 6-digit Transaction PIN."
      });
    }

    // Verify the sender's Transaction PIN.
    const pinResult = await verifyTransactionPin(
      req.session.userId,
      pin
    );

    if (pinResult.locked) {
      return res.status(423).json({
        success: false,
        locked: true,
        message: "Your Transaction PIN is locked. Try again in 15 minutes."
      });
    }

    if (!pinResult.valid) {
      return res.status(401).json({
        success: false,
        message: `Incorrect PIN. ${pinResult.attemptsRemaining} attempts remaining.`
      });
    }

    const result = await transferToWallet(
      req.session.userId,
      walletId,
      recipientAddress.trim(),
      amount
    );

    res.set("Cache-Control", "no-store");

    return res.status(201).json({
     success: true,
     message: "Transfer request submitted. Waiting for recipient approval.",
     transfer: result
    });

  } catch (error) {
    console.error("Wallet transfer error:", error);

    const validationErrors = [
      "Enter a valid transfer amount.",
      "Transfer amount must be greater than zero.",
      "Enter a valid recipient wallet address.",
      "Wallet not found.",
      "No matching PeriFi wallet was found for this address and network.",
      "You cannot send funds to your own wallet.",
      "Insufficient wallet balance.",
      "Transaction PIN has not been set."
    ];

    if (
      validationErrors.includes(error.message) ||
      error.message.startsWith("This wallet supports")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to complete your transfer."
    });
  }
});

// Get incoming transfers waiting for recipient approval.
app.get("/api/wallet/pending-transfers", requireAuth,requireWallet, async (req, res) => {
  try {
    const transfers = await getPendingIncomingTransfers(
      req.session.userId
    );

    res.json({
      success: true,
      transfers
    });

  } catch (error) {
    console.error("Pending transfers error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load pending transfers."
    });
  }
});


// Accept or reject an incoming transfer.
app.post("/api/wallet/respond-to-transfer", requireAuth, requireWallet, async (req, res) => {
  try {
    const { transactionReference, decision } = req.body;

    if (
      typeof transactionReference !== "string" ||
      !transactionReference.trim() ||
      transactionReference.length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid transaction reference is required."
      });
    }

    if (!["accept", "reject"].includes(decision)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transfer decision."
      });
    }

    const result = await respondToIncomingTransfer(
      req.session.userId,
      transactionReference.trim(),
      decision
    );

    return res.json({
      success: true,
      message:
        decision === "accept"
          ? "Transfer approved successfully."
          : "Transfer rejected successfully.",
      transfer: result
    });

  } catch (error) {
    console.error("Transfer response error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Could not process this transfer."
    });
  }
});

// Check the status of an outgoing transfer.
app.get("/api/wallet/transfer-status", requireAuth, requireWallet, async (req, res) => {
  try {
    const { reference } = req.query;

    if (
      typeof reference !== "string" ||
      !/^PF-TRF-[a-f0-9-]+-S$/i.test(reference) ||
      reference.length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid transfer reference."
      });
    }

    const transfer = await getOutgoingTransferStatus(
      req.session.userId,
      reference
    );

    return res.json({
      success: true,
      transfer
    });

  } catch (error) {
    console.error("Transfer status error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Could not check transfer status."
    });
  }
});





// Markets page
app.get("/markets", requireAuth, async (req, res) => {
  try {
    const [marketPrices, currentUser, currencyRates] = await Promise.all([
      getMarketPrices(),
      findUserById(req.session.userId),
      getCurrencyRates()
    ]);

    const displayCurrency = currentUser?.display_currency || "USD";
    const exchangeRate = currencyRates[displayCurrency];

    if (!exchangeRate) {
      throw new Error("Selected currency exchange rate unavailable.");
    }

    res.render("markets/index", {
      marketPrices,
      currentUser,
      displayCurrency,
      exchangeRate
    });

  } catch (error) {
    console.error("Markets page loading error:", error);
    res.status(500).send("Unable to load the markets page.");
  }
});

// Historical market chart data
app.get("/api/market-chart", requireAuth, async (req, res) => {
  try {
    const { coin, days = "1" } = req.query;

    const chartData = await getCoinMarketChart(coin, days);

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      chartData
    });

  } catch (error) {
    console.error("Market chart route error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to retrieve market prices."
    });
  }
});

// Market prices
app.get("/api/market-prices", requireAuth, async (req, res) => {
  try {
    const marketPrices = await getMarketPrices();

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      marketPrices
    });

  } catch (error) {
    console.error("Market API route error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve market prices."
    });
  }
});

// Homepage
app.get("/", requireGuest, (req, res) => {
  res.render("index");
});

// Clean up expired pending registrations.
async function runPendingRegistrationCleanup() {
  try {
    const deleted = await cleanupExpiredPendingRegistrations();

    if (deleted > 0) {
      console.log(`Cleaned up ${deleted} expired pending registration(s).`);
    }
  } catch (error) {
    console.error("Pending registration cleanup failed:", error);
  }
}

// Run once when the server starts.
runPendingRegistrationCleanup();

// Then repeat every hour.
setInterval(runPendingRegistrationCleanup, 60 * 60 * 1000).unref();

// Start portfolio history tracking.
async function startPortfolioSnapshotTracking() {
  try {
    await createPortfolioSnapshotsTable();

    // Record an initial portfolio snapshot.
    await recordPortfolioSnapshots();

    // Record portfolio values every hour.
    setInterval(() => {
      recordPortfolioSnapshots().catch(error => {
        console.error("Portfolio snapshot error:", error);
      });
    }, 60 * 60 * 1000).unref();

  } catch (error) {
    console.error(
      "Portfolio snapshot tracking failed:",
      error
    );
  }
}

startPortfolioSnapshotTracking();

// Start server
// export default app;
app.listen(port, ()=> {console.log(`Server successfully running!`)})