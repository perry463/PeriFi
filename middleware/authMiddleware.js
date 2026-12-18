
import { findUserById } from "../models/userModel.js";

export async function requireAuth(req, res, next) {
  try {
    const userId = req.session.userId;

    if (!userId) {
      return res.redirect("/login");
    }

    const user = await findUserById(userId);

    if (!user || !user.email_verified) {
      return req.session.destroy(() => {
        res.clearCookie("perifi.sid");
        res.redirect("/login");
      });
    }

    // Make the authenticated user available to other middleware and views.
    res.locals.currentUser = user;

    next();

  } catch (error) {
    next(error);
  }
}

export async function requireWallet(req, res, next) {
  try {
    // Reuse the user already loaded by requireAuth.
    // Only query the database if requireAuth hasn't loaded the user.
    const user =
      res.locals.currentUser ||
      await findUserById(req.session.userId);

    if (!user || !user.wallet_created) {
      if (req.originalUrl.startsWith("/api/")) {
        return res.status(403).json({
          success: false,
          code: "WALLET_REQUIRED",
          message: "You don't have a wallet yet. Create one to access this feature."
        });
      }

      return res.redirect("/dashboard?walletRequired=1");
    }

    res.locals.currentUser = user;

    next();

  } catch (error) {
    next(error);
  }
}
