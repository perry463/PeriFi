
import { getUserAnalyticsTransactions } from "../models/walletModel.js";
import { findUserById } from "../models/userModel.js";

export async function showAnalytics(req, res) {
  try {
    const userId = req.session.userId;

    const [transactions, currentUser] = await Promise.all([
      getUserAnalyticsTransactions(userId),
      findUserById(userId)
    ]);

    res.render("analytics/index", {
      currentUser,
      analyticsTransactions: transactions,
      displayCurrency: currentUser.display_currency || "USD"
    });
  } catch (error) {
    console.error("Analytics page error:", error);
    req.flash("error", "Unable to load your analytics right now.");
    res.redirect("/dashboard");
  }
}
