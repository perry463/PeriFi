
import express from "express";

import { requireGuest } from "../middleware/guestMiddleware.js";
import { findUserById } from "../models/userModel.js";
import { getVerificationCooldown } from "../models/verificationModel.js";
import {
  findPendingRegistrationById
} from "../models/pendingRegistrationModel.js";
import {
  startGoogleLogin,
  handleGoogleCallback
} from "../controllers/googleAuthController.js";

import {
  getPendingVerificationCooldown
} from "../models/pendingVerificationModel.js";
import {
  register,
  login,
  logout,
  verifyEmail,
  resendVerification
} from "../controllers/authController.js";

import {
  forgotPassword,
  resetPassword
} from "../controllers/passwordResetController.js";

const router = express.Router();

// Registration page.
router.get("/register", requireGuest, (req, res) => {
  res.render("auth/register");
});

// Google authentication.
router.get("/auth/google", startGoogleLogin);
router.get("/auth/google/callback", handleGoogleCallback);

// Login page.
router.get("/login", requireGuest, (req, res) => {
  res.render("auth/login");
});

// Forgot-password page.
router.get("/forgot-password", requireGuest, (req, res) => {
  res.render("auth/forgot-password");
});

// Reset-password page.
router.get("/reset-password", requireGuest, (req, res) => {
  res.render("auth/reset-password");
});

// Email verification page.

router.get("/verify-email", async (req, res, next) => {
  try {
    const registrationId = req.session.pendingRegistrationId;
    const legacyUserId = req.session.pendingVerificationUserId;

    // New temporary-registration verification.
    if (registrationId) {
      const registration = await findPendingRegistrationById(registrationId);

      if (!registration) {
        delete req.session.pendingRegistrationId;

        return req.session.save((error) => {
          if (error) return next(error);
         res.redirect("/register");
        });
      }

      const cooldownSeconds =
        await getPendingVerificationCooldown(registrationId);

      return res.render("auth/verify-email", {
        cooldownSeconds
      });
    }

    // Support older unverified accounts.
    if (legacyUserId) {
      const user = await findUserById(legacyUserId);

      if (!user) {
        delete req.session.pendingVerificationUserId;

        return req.session.save((error) => {
          if (error) return next(error);
          res.redirect("/register");
        });
      }

      if (user.email_verified) {
        delete req.session.pendingVerificationUserId;

        return req.session.save((error) => {
          if (error) return next(error);
          res.redirect("/login");
        });
      }

      const cooldownSeconds = await getVerificationCooldown(user.id);

      return res.render("auth/verify-email", {
        cooldownSeconds
      });
    }

    return res.redirect("/register");

  } catch (error) {
    next(error);
  }
});


// Authentication actions.
router.post("/register", register);
router.post("/login", login);
router.post("/verify-email", verifyEmail);
router.post("/resend-verification", resendVerification);
router.post("/logout", logout);

// Password-reset actions.
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

export default router;
