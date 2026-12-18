
import { findUserById } from "../models/userModel.js";

export async function requireGuest(req, res, next) {
  try {
    const userId = req.session.userId;

    if (!userId) {
      return next();
    }

    const user = await findUserById(userId);

    if (!user) {
      return req.session.destroy(() => {
        res.redirect("/login");
      });
    }

    if (!user.email_verified) {
      return req.session.destroy(() => {
        res.redirect("/login");
      });
    }

    return res.redirect("/dashboard");

  } catch (error) {
    next(error);
  }
}
