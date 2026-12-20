import { findUserById } from "../models/userModel.js";

export async function requireGuest(req, res, next) {
  try {
    const userId = req.session.userId;

    // No logged-in session: allow access to the guest page.
    if (!userId) {
      return next();
    }

    // Verify the session against the database.
    const user = await findUserById(userId);

    // Invalid or unverified account: clear the session
    // and allow the guest page to load.
    if (!user || !user.email_verified) {
      return req.session.destroy((error) => {
        if (error) {
          return next(error);
        }

        res.clearCookie("perifi.sid", {
          path: "/"
        });

        return next();
      });
    }

    // Valid authenticated user: send them to the dashboard.
    res.locals.currentUser = user;

    return res.redirect("/dashboard");

  } catch (error) {
    return next(error);
  }
}