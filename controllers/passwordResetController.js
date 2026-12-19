
import bcrypt from "bcrypt";

import { findUserByEmail } from "../models/userModel.js";

import {
  createPasswordResetCode,
  getPasswordResetCooldown,
  completePasswordReset
} from "../models/passwordResetModel.js";

import { sendPasswordResetEmail } from "../services/emailService.js";

function setFlash(req, type, message) {
  req.session.flashType = type;
  req.session.flashMessage = message;
}

// Request a password-reset code.
export async function forgotPassword(req, res, next) {
  try {
    const email = req.body.email?.trim().toLowerCase();

    if (!email) {
      setFlash(req, "error", "Please enter your email address.");
      return res.redirect("/forgot-password");
    }

    const user = await findUserByEmail(email);

    if (user) {
      req.session.pendingPasswordResetUserId = user.id;

      const cooldown = await getPasswordResetCooldown(user.id);

      if (cooldown === 0) {
        const code = await createPasswordResetCode(user.id);

        await sendPasswordResetEmail(
          user.email,
          user.full_name,
          code
        );
      }
    }

    setFlash(
      req,
      "success",
      "If an account exists with that email, a reset code has been sent."
    );

    return res.redirect("/reset-password");

  } catch (error) {
    next(error);
  }
}

// Verify the code and save the new password.
export async function resetPassword(req, res, next) {
  try {
    const userId = req.session.pendingPasswordResetUserId;
    console.log("[RESET DEBUG] Pending reset user ID exists:", Boolean(userId));

    const code = req.body.code?.trim();
    const password = req.body.password;
    const confirmPassword = req.body.confirmPassword;

    if (!userId) {
      setFlash(req, "error", "Please request a password-reset code first.");
      return res.redirect("/forgot-password");
    }

    if (!/^\d{6}$/.test(code || "")) {
      setFlash(req, "error", "Enter your six-digit reset code.");
      return res.redirect("/reset-password");
    }

    if (!password || password.length < 8) {
      setFlash(req, "error", "Your new password must be at least 8 characters.");
      return res.redirect("/reset-password");
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
      setFlash(req, "error", "Your password is too long. Use up to 72 bytes.");
      return res.redirect("/reset-password");
    }

    if (password !== confirmPassword) {
      setFlash(req, "error", "Your passwords do not match.");
      return res.redirect("/reset-password");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await completePasswordReset(
      userId,
      code,
      passwordHash
    );

    console.log("[RESET DEBUG] Reset result:", result);

    if (result === "invalid") {
      setFlash(req, "error", "That reset code is incorrect.");
      return res.redirect("/reset-password");
    }

    if (result === "expired") {
      delete req.session.pendingPasswordResetUserId;

      setFlash(
        req,
        "error",
        "Your reset code has expired. Please request another one."
      );

      return res.redirect("/forgot-password");
    }

    if (result === "success") {
      delete req.session.pendingPasswordResetUserId;

      setFlash(
        req,
        "success",
        "Your password has been changed. You can now log in."
      );

      return res.redirect("/login");
    }

    setFlash(req, "error", "Something went wrong. Please try again.");
    return res.redirect("/forgot-password");

  } catch (error) {
    next(error);
  }
}
