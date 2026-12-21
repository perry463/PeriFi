import pool from "../config/db.js";
import bcrypt from "bcrypt";
import { createHmac } from "crypto";
import {
  updateUserProfile,
  findUserByEmail,
  findUserById,
  updateUserTheme,
  updateUserCurrency,
  findUserWallets,
  updateUserDefaultWallet,
  updateUserHideBalances,
  exportUserAccountData,
  findUserForPasswordChange,
  deleteUserAccount
} from "../models/userModel.js";

import {
  getNotificationPreferences,
  updateNotificationPreferences
} from "../models/notificationModel.js";

function setFlash(req, type, message) {
  req.session.flashType = type;
  req.session.flashMessage = message;
}



function createSessionPublicId(sessionId) {
  return createHmac("sha256", process.env.SESSION_SECRET)
    .update(sessionId)
    .digest("hex");
}

function getDeviceName(userAgent = "") {
  const ua = userAgent.toLowerCase();

  let browser = "Unknown browser";
  let operatingSystem = "Unknown OS";
  let deviceType = "Desktop";

  if (ua.includes("edg/")) browser = "Microsoft Edge";
  else if (ua.includes("opr/")) browser = "Opera";
  else if (ua.includes("chrome/")) browser = "Google Chrome";
  else if (ua.includes("firefox/")) browser = "Firefox";
  else if (ua.includes("safari/")) browser = "Safari";

  if (ua.includes("windows")) operatingSystem = "Windows";
  else if (ua.includes("android")) operatingSystem = "Android";
  else if (/iphone|ipad|ipod/.test(ua)) operatingSystem = "iOS";
  else if (ua.includes("mac os")) operatingSystem = "macOS";
  else if (ua.includes("linux")) operatingSystem = "Linux";

  if (/mobile|iphone|android/.test(ua)) {
    deviceType = "Mobile";
  } else if (/ipad|tablet/.test(ua)) {
    deviceType = "Tablet";
  }

  return {
    browser,
    operatingSystem,
    deviceType,
    name: `${browser} on ${operatingSystem}`
  };
}



// Display account settings.
export async function showSettings(req, res, next) {
  try {
    const userId = req.session.userId;

    const [currentUser, wallets, notificationPreferences] =
      await Promise.all([
        findUserById(userId),
        findUserWallets(userId),
        getNotificationPreferences(userId)
      ]);

    return res.render("settings/index", {
      currentUser,
      wallets,
      notificationPreferences
    });
  } catch (error) {
    next(error);
  }
}


// Update profile information.
export async function updateProfile(req, res, next) {
  try {
    const userId = req.session.userId;
    const fullName = req.body.fullName?.trim();

    if (!fullName) {
      setFlash(req, "error", "Please enter your full name.");
      return res.redirect("/settings");
    }

    if (fullName.length > 120) {
      setFlash(req, "error", "Your name cannot exceed 120 characters.");
      return res.redirect("/settings");
    }

    const currentUser = await findUserById(userId);

    if (!currentUser) {
      setFlash(req, "error", "Account not found.");
      return res.redirect("/login");
    }

    await updateUserProfile(userId, fullName, currentUser.email);

    setFlash(req, "success", "Your profile has been updated successfully.");

    return res.redirect("/settings");
  } catch (error) {
    next(error);
  }
}


// Update appearance theme.

// export async function updateTheme(req, res, next) {
//   const allowedReturnPaths = [
//     "/dashboard",
//     "/wallets",
//     "/transactions",
//     "/analytics",
//     "/markets",
//     "/settings"
//   ];

//   const returnTo = allowedReturnPaths.includes(req.body.returnTo)
//     ? req.body.returnTo
//     : "/settings";

//   try {
//     const userId = req.session.userId;
//     const theme = req.body.theme;

//     const allowedThemes = ["dark", "light", "system"];

//     if (!allowedThemes.includes(theme)) {
//       setFlash(req, "error", "Please select a valid theme.");
//       return res.redirect(returnTo);
//     }

//     await updateUserTheme(userId, theme);

//     setFlash(req, "success", "Your appearance preference has been saved.");

//     return res.redirect(returnTo);
//   } catch (error) {
//     next(error);
//   }
// }

export async function updateTheme(req, res, next) {
  const returnTo = req.body.returnTo || "/dashboard";

  // Only allow safe internal page paths.
  const isSafeReturnPath =
    typeof returnTo === "string" &&
    returnTo.startsWith("/") &&
    !returnTo.startsWith("//") &&
    !returnTo.includes("\\") &&
    !returnTo.includes("\n");

  const allowedThemes = ["dark", "light", "system"];
  const theme = req.body.theme;

  const safeReturnTo = isSafeReturnPath ? returnTo : "/dashboard";

  try {
    const userId = req.session.userId;

    if (!allowedThemes.includes(theme)) {
      setFlash(req, "error", "Please select a valid theme.");
      return res.redirect(safeReturnTo);
    }

    await updateUserTheme(userId, theme);

    setFlash(req, "success", "Your appearance preference has been saved.");

    return res.redirect(safeReturnTo);
  } catch (error) {
    next(error);
  }
}


// Update display currency.
export async function updateCurrency(req, res, next) {
  try {
    const userId = req.session.userId;
    const currency = req.body.currency;

    await updateUserCurrency(userId, currency);

    setFlash(req, "success", "Your display currency has been saved.");

    return res.redirect("/settings");
  } catch (error) {
    if (error.message === "Invalid display currency.") {
      setFlash(req, "error", "Please select a valid currency.");
      return res.redirect("/settings");
    }

    next(error);
  }
}

// Update default wallet.
export async function updateDefaultWallet(req, res, next) {
  try {
    const userId = req.session.userId;
    const assetId = req.body.assetId;

    if (!assetId || !/^\d+$/.test(assetId)) {
      setFlash(req, "error", "Please select a valid wallet.");
      return res.redirect("/settings");
    }

    await updateUserDefaultWallet(userId, assetId);

    setFlash(req, "success", "Your default wallet has been updated.");

    return res.redirect("/settings");
  } catch (error) {
    if (error.message === "Invalid default wallet.") {
      setFlash(req, "error", "That wallet is not available on your account.");
      return res.redirect("/settings");
    }

    next(error);
  }
}

// Update wallet balance visibility.

export async function updateHideBalances(req, res, next) {
  try {
    const userId = req.session.userId;
    const hideBalances =
      req.body.hideBalances === true ||
      req.body.hideBalances === "true" ||
      req.body.hideBalances === "on";

    await updateUserHideBalances(userId, hideBalances);

    // AJAX requests receive JSON instead of a redirect.
    if (req.headers.accept?.includes("application/json")) {
      return res.json({
        success: true,
        hideBalances,
        message: hideBalances
          ? "Wallet balances hidden."
          : "Wallet balances visible."
      });
    }

    setFlash(
      req,
      "success",
      hideBalances
        ? "Your wallet balances are now hidden."
        : "Your wallet balances are now visible."
    );

    return res.redirect("/settings");
  } catch (error) {
    if (req.headers.accept?.includes("application/json")) {
      return res.status(500).json({
        success: false,
        message: "Could not update your balance visibility."
      });
    }

    next(error);
  }
}




// Get all active sessions belonging to the current user.
export async function getActiveSessions(req, res, next) {
  try {
    const userId = String(req.session.userId);

    const result = await pool.query(
      `SELECT sid, sess, expire
       FROM user_sessions
       WHERE sess->>'userId' = $1
       AND expire > NOW()
       ORDER BY expire DESC`,
      [userId]
    );

    const sessions = result.rows.map((row) => {
      const sessionData = row.sess || {};
      const deviceInfo = sessionData.deviceInfo || {};
      const userAgent = deviceInfo.userAgent || "";

      return {
        id: createSessionPublicId(row.sid),
        device: deviceInfo.name || getDeviceName(userAgent).name,
        browser: deviceInfo.browser || getDeviceName(userAgent).browser,
        operatingSystem:
          deviceInfo.operatingSystem ||
          getDeviceName(userAgent).operatingSystem,
        deviceType:
          deviceInfo.deviceType ||
          getDeviceName(userAgent).deviceType,
        createdAt: deviceInfo.createdAt || null,
        lastActivity: deviceInfo.lastActivity || null,
        isCurrent: row.sid === req.sessionID
      };
    });

    return res.json({
      success: true,
      sessions
    });

  } catch (error) {
    next(error);
  }
}


// Sign out one selected device.
export async function logoutSession(req, res, next) {
  try {
    const userId = String(req.session.userId);
    const publicSessionId = req.params.sessionId;

    const result = await pool.query(
      `SELECT sid
       FROM user_sessions
       WHERE sess->>'userId' = $1
       AND expire > NOW()`,
      [userId]
    );

    const selectedSession = result.rows.find(
      (row) =>
        createSessionPublicId(row.sid) === publicSessionId
    );

    if (!selectedSession) {
      return res.status(404).json({
        success: false,
        message: "Session not found."
      });
    }

    if (selectedSession.sid === req.sessionID) {
      return res.status(400).json({
        success: false,
        message: "You cannot sign out your current session here."
      });
    }

    await pool.query(
      `DELETE FROM user_sessions
       WHERE sid = $1
       AND sess->>'userId' = $2`,
      [selectedSession.sid, userId]
    );

    return res.json({
      success: true,
      message: "Device signed out successfully."
    });

  } catch (error) {
    next(error);
  }
}


// Sign out every other device.
export async function logoutOtherSessions(req, res, next) {
  try {
    const userId = String(req.session.userId);

    const result = await pool.query(
      `DELETE FROM user_sessions
       WHERE sess->>'userId' = $1
       AND sid <> $2
       AND expire > NOW()`,
      [userId, req.sessionID]
    );

    return res.json({
      success: true,
      signedOutCount: result.rowCount,
      message: "All other devices have been signed out."
    });

  } catch (error) {
    next(error);
  }
}

// Update notification preferences.
export async function updateNotifications(req, res, next) {
  try {
    const userId = req.session.userId;

    const preferences = {
      depositNotifications: req.body.depositNotifications === "on",
      withdrawalNotifications: req.body.withdrawalNotifications === "on",
      transactionNotifications: req.body.transactionNotifications === "on",
      securityNotifications: req.body.securityNotifications === "on",
      priceNotifications: req.body.priceNotifications === "on"
    };

    await updateNotificationPreferences(userId, preferences);

    setFlash(req, "success", "Notification preferences saved successfully.");

    return res.redirect("/settings");
  } catch (error) {
    next(error);
  }
}


 // Export the current user's account data.
export async function exportAccountData(req, res, next) {
  try {
    const userId = req.session.userId;

    const accountData = await exportUserAccountData(userId);

    const fileName = `perifi-account-data-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;

    res.setHeader("Content-Type", "application/json; charset=utf-8");

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${fileName}"`
    );

    res.setHeader("Cache-Control", "no-store");

    return res.status(200).json(accountData);

  } catch (error) {
    next(error);
  }
}


// Permanently delete the current user's account.
export async function deleteAccount(req, res, next) {
  try {
    const userId = req.session.userId;
    const password = req.body.password;
    const confirmation = req.body.confirmation;

    if (!password || confirmation !== "DELETE") {
      req.session.flashType = "error";
      req.session.flashMessage =
        'Enter your password and type DELETE to confirm account closure.';

      return res.redirect("/settings#account-management");
    }

    const user = await findUserForPasswordChange(userId);

    if (!user) {
      return res.status(404).send("Account not found.");
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      req.session.flashType = "error";
      req.session.flashMessage = "Incorrect password. Your account was not deleted.";

      return res.redirect("/settings#account-management");
    }

    await deleteUserAccount(userId);

    // Destroy the current session after successful deletion.
    req.session.destroy(error => {
      if (error) {
        return next(error);
      }

      res.clearCookie("perifi.sid");

      return res.redirect("/login?accountDeleted=true");
    });

  } catch (error) {
    if (
      error.message.includes("remaining wallet balances")
    ) {
      req.session.flashType = "error";
      req.session.flashMessage = error.message;

      return res.redirect("/settings#account-management");
    }

    next(error);
  }
}
