import { randomBytes, timingSafeEqual } from "node:crypto";
import { OAuth2Client } from "google-auth-library";

import {
  createGoogleUser,
  findUserByEmail,
  findUserByGoogleId,
  linkGoogleAccount
} from "../models/userModel.js";

import { updateSession } from "./authController.js";

const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_CALLBACK_URL
);


function setFlash(req, type, message) {
  req.session.flashType = type;
  req.session.flashMessage = message;
}


function saveSession(req) {
  return new Promise((resolve, reject) => {
    req.session.save(error => {
      if (error) return reject(error);
      resolve();
    });
  });
}


// Start Google sign-in.
export async function startGoogleLogin(req, res, next) {
  try {
    if (!process.env.GOOGLE_CLIENT_ID ||
        !process.env.GOOGLE_CLIENT_SECRET ||
        !process.env.GOOGLE_CALLBACK_URL) {
      throw new Error("Google sign-in is not configured.");
    }

    if (req.session.userId) {
      return res.redirect("/dashboard");
    }

    const state = randomBytes(32).toString("hex");

    req.session.googleOAuthState = state;

    await saveSession(req);

    const authorizationUrl = googleClient.generateAuthUrl({
      access_type: "online",
      scope: ["openid", "email", "profile"],
      state,
      prompt: "select_account"
    });

    return res.redirect(authorizationUrl);

  } catch (error) {
    next(error);
  }
}


// Handle Google's authentication callback.
export async function handleGoogleCallback(req, res) {
  try {
    const returnedState = req.query.state;
    const savedState = req.session.googleOAuthState;

    // Remove the state immediately so it cannot be reused.
    delete req.session.googleOAuthState;

    await saveSession(req);

    if (
      typeof returnedState !== "string" ||
      typeof savedState !== "string" ||
      returnedState.length !== savedState.length ||
      !timingSafeEqual(
        Buffer.from(returnedState),
        Buffer.from(savedState)
      )
    ) {
      setFlash(req, "error", "Google sign-in could not be verified. Please try again.");
      return res.redirect("/login");
    }

    if (req.query.error || !req.query.code) {
      setFlash(req, "error", "Google sign-in was cancelled or unsuccessful.");
      return res.redirect("/login");
    }

    const { tokens } = await googleClient.getToken(
      String(req.query.code)
    );

    if (!tokens.id_token) {
      throw new Error("Google did not return a valid identity token.");
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const googleProfile = ticket.getPayload();

    if (
      !googleProfile ||
      !googleProfile.sub ||
      !googleProfile.email ||
      googleProfile.email_verified !== true
    ) {
      setFlash(req, "error", "Your Google account must have a verified email address.");
      return res.redirect("/login");
    }

    const googleId = googleProfile.sub;
    const email = googleProfile.email.trim().toLowerCase();
    const fullName = (
      googleProfile.name ||
      email.split("@")[0]
    ).trim();

    // First, look for an account already linked to this Google ID.
    let user = await findUserByGoogleId(googleId);

    if (!user) {
      // Check whether this email already belongs to a PeriFi account.
      const existingUser = await findUserByEmail(email);

      if (existingUser) {
        // Link only if the account is not linked to another Google ID.
        user = await linkGoogleAccount(
          existingUser.id,
          googleId
        );

        if (!user) {
          setFlash(
            req,
            "error",
            "This PeriFi account is already linked to another Google account."
          );

          return res.redirect("/login");
        }

      } else {
        // Create a new verified account and its wallets.
        user = await createGoogleUser(
          fullName,
          email,
          googleId
        );
      }
    }

    // Regenerate the session to prevent session fixation.
    await updateSession(req, {
      userId: user.id
    });

    setFlash(req, "success", "Welcome to PeriFi!");

    return res.redirect("/dashboard");

  } catch (error) {
    console.error("Google authentication error:", error);

    setFlash(
      req,
      "error",
      "We couldn't sign you in with Google. Please try again."
    );

    return res.redirect("/login");
  }
}