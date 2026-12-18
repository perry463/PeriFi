
import bcrypt from "bcrypt";

import {
  createUser,
  findUserByEmail,
  findUserById
} from "../models/userModel.js";

import {
  createVerificationCode,
  verifyEmailCode,
  getVerificationCooldown,
  deleteVerificationCode
} from "../models/verificationModel.js";

import {
  createPendingRegistration,
  findPendingRegistrationById,
  findPendingRegistrationByEmail,
  cleanupExpiredPendingRegistrations
} from "../models/pendingRegistrationModel.js";

import {
  createPendingVerificationCode,
  verifyPendingEmailCode,
  getPendingVerificationCooldown,
  deletePendingVerificationCode
} from "../models/pendingVerificationModel.js";

import { sendVerificationEmail } from "../services/emailService.js";


function setFlash(req, type, message) {
  req.session.flashType = type;
  req.session.flashMessage = message;
}


function getDeviceInfo(req) {
  const userAgent = req.get("user-agent") || "";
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
    userAgent,
    browser,
    operatingSystem,
    deviceType,
    name: `${browser} on ${operatingSystem}`,
    createdAt: new Date().toISOString(),
    lastActivity: new Date().toISOString()
  };
}




export function updateSession(req, sessionData) {  return new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
      if (error) return reject(error);

      Object.assign(req.session, sessionData);

      // Record device details only for authenticated sessions.
      if (sessionData.userId) {
        req.session.deviceInfo = getDeviceInfo(req);
      }

      req.session.save((error) => {
        if (error) return reject(error);
        resolve();
      });
    });
  });
}




// REGISTER
export async function register(req, res) {
  try {
    const fullName = req.body.fullName?.trim();
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    if (!fullName || !email || !password) {
      setFlash(req, "error", "Please fill in all fields.");
      return res.redirect("/register");
    }

    if (fullName.length > 120) {
      setFlash(req, "error", "Your name cannot exceed 120 characters.");
      return res.redirect("/register");
    }

    if (email.length > 255) {
      setFlash(req, "error", "Your email address is too long.");
      return res.redirect("/register");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFlash(req, "error", "Please enter a valid email address.");
      return res.redirect("/register");
    }

    if (
      typeof password !== "string" ||
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      setFlash(
        req,
        "error",
        "Your password must be at least 8 characters and no more than 72 bytes."
      );
      return res.redirect("/register");
    }

    // Remove expired temporary registrations.
    await cleanupExpiredPendingRegistrations();

    // Only actual accounts should block registration.
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      setFlash(req, "error", "An account with this email already exists.");
      return res.redirect("/register");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    // Save the details temporarily, not in the users table.
    const registration = await createPendingRegistration(
      fullName,
      email,
      passwordHash
    );

    // Save the temporary registration ID in the session.
    await updateSession(req, {
      pendingRegistrationId: registration.id
    });

    const code = await createPendingVerificationCode(registration.id);

    try {
      await sendVerificationEmail(email, fullName, code);

      setFlash(
        req,
        "success",
        "Check your email for your verification code."
      );

    } catch (emailError) {
      console.error("Verification email failed:", emailError);

      // Allow an immediate resend if the email could not be sent.
      await deletePendingVerificationCode(registration.id);

      setFlash(
        req,
        "error",
        "We couldn't send your verification email. Please try requesting another code."
      );
    }

    return res.redirect("/verify-email");

  } catch (error) {
    console.error("Registration error:", error);

    setFlash(req, "error", "Something went wrong. Please try again.");

    return res.redirect("/register");
  }
}


// VERIFY EMAIL
export async function verifyEmail(req, res) {
  try {
    const registrationId = req.session.pendingRegistrationId;
    const legacyUserId = req.session.pendingVerificationUserId;
    const { code } = req.body;

    // New temporary-registration verification.
    if (registrationId) {
      const result = await verifyPendingEmailCode(registrationId, code);

      if (!result.success) {
        setFlash(req, "error", result.message);
        return res.redirect("/verify-email");
      }

      await updateSession(req, {
        userId: result.user.id
      });

      setFlash(req, "success", "Your email has been verified successfully!");

      return res.redirect("/dashboard");
    }

    // Support older unverified accounts.
    if (legacyUserId) {
      const result = await verifyEmailCode(legacyUserId, code);

      if (!result.success) {
        setFlash(req, "error", result.message);
        return res.redirect("/verify-email");
      }

      const user = await findUserById(legacyUserId);

      if (!user) {
        setFlash(req, "error", "Account not found. Please register again.");
        return res.redirect("/register");
      }

      await updateSession(req, {
        userId: user.id
      });

      setFlash(req, "success", "Your email has been verified successfully!");

      return res.redirect("/dashboard");
    }

    setFlash(req, "error", "Please register or log in again.");
    return res.redirect("/register");

  } catch (error) {
    console.error("Email verification error:", error);

    setFlash(req, "error", "Something went wrong. Please try again.");

    return res.redirect("/verify-email");
  }
}


// RESEND VERIFICATION
export async function resendVerification(req, res) {
  try {
    const registrationId = req.session.pendingRegistrationId;
    const legacyUserId = req.session.pendingVerificationUserId;

    // New temporary-registration verification.
    if (registrationId) {
      const registration = await findPendingRegistrationById(registrationId);

      if (!registration) {
        delete req.session.pendingRegistrationId;

        setFlash(
          req,
          "error",
          "Your registration has expired. Please register again."
        );

        return res.redirect("/register");
      }

      const cooldown = await getPendingVerificationCooldown(registrationId);

      if (cooldown > 0) {
        setFlash(
          req,
          "error",
          `Please wait ${cooldown} seconds before requesting another code.`
        );

        return res.redirect("/verify-email");
      }

      const code = await createPendingVerificationCode(registrationId);

      try {
        await sendVerificationEmail(
          registration.email,
          registration.full_name,
          code
        );
      } catch (emailError) {
        await deletePendingVerificationCode(registrationId);
        throw emailError;
      }

      setFlash(
        req,
        "success",
        "A new verification code has been sent to your email."
      );

      return res.redirect("/verify-email");
    }

    // Support older unverified accounts.
    if (legacyUserId) {
      const user = await findUserById(legacyUserId);

      if (!user) {
        delete req.session.pendingVerificationUserId;

        setFlash(req, "error", "Account not found. Please register again.");
        return res.redirect("/register");
      }

      if (user.email_verified) {
        delete req.session.pendingVerificationUserId;

        setFlash(req, "error", "Your email is already verified. Please log in.");
        return res.redirect("/login");
      }

      const cooldown = await getVerificationCooldown(user.id);

      if (cooldown > 0) {
        setFlash(
          req,
          "error",
          `Please wait ${cooldown} seconds before requesting another code.`
        );

        return res.redirect("/verify-email");
      }

      const code = await createVerificationCode(user.id);

      try {
        await sendVerificationEmail(user.email, user.full_name, code);
      } catch (emailError) {
        await deleteVerificationCode(user.id);
        throw emailError;
      }

      setFlash(
        req,
        "success",
        "A new verification code has been sent to your email."
      );

      return res.redirect("/verify-email");
    }

    setFlash(req, "error", "Please register or log in again.");
    return res.redirect("/register");

  } catch (error) {
    console.error("Resend verification error:", error);

    setFlash(
      req,
      "error",
      "We couldn't send a new code. Please try again."
    );

    return res.redirect("/verify-email");
  }
}


// LOGIN
export async function login(req, res) {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    if (!email || !password) {
      setFlash(req, "error", "Please enter your email and password.");
      return res.redirect("/login");
    }

    const user = await findUserByEmail(email);

    // Existing actual account.
    if (user) {
      const passwordMatches = await bcrypt.compare(
        password,
        user.password_hash
      );

      if (!passwordMatches) {
        setFlash(req, "error", "Invalid email or password.");
        return res.redirect("/login");
      }

      // Older unverified accounts.
      if (!user.email_verified) {
        await updateSession(req, {
          pendingVerificationUserId: user.id
        });

        const cooldown = await getVerificationCooldown(user.id);

        if (cooldown > 0) {
          setFlash(
            req,
            "error",
            `Please wait ${cooldown} seconds before requesting another code.`
          );

          return res.redirect("/verify-email");
        }

        try {
          const code = await createVerificationCode(user.id);

          await sendVerificationEmail(
            user.email,
            user.full_name,
            code
          );

          setFlash(
            req,
            "success",
            "Please verify your email. We've sent you a new code."
          );

        } catch (emailError) {
          console.error("Verification email failed:", emailError);

          setFlash(
            req,
            "error",
            "Your email is not verified. We couldn't send a new code. Please try again."
          );
        }

        return res.redirect("/verify-email");
      }

      await updateSession(req, {
        userId: user.id
      });

      setFlash(req, "success", "Welcome back!");

      return res.redirect("/dashboard");
    }

    // No actual account? Check for a temporary registration.
    const registration = await findPendingRegistrationByEmail(email);

    if (!registration) {
      setFlash(req, "error", "Invalid email or password.");
      return res.redirect("/login");
    }

    const passwordMatches = await bcrypt.compare(
      password,
      registration.password_hash
    );

    if (!passwordMatches) {
      setFlash(req, "error", "Invalid email or password.");
      return res.redirect("/login");
    }

    await updateSession(req, {
      pendingRegistrationId: registration.id
    });

    const cooldown = await getPendingVerificationCooldown(registration.id);

    if (cooldown > 0) {
      setFlash(
        req,
        "success",
        "Your registration is waiting for email verification. Please check your inbox."
      );

      return res.redirect("/verify-email");
    }

    try {
      const code = await createPendingVerificationCode(registration.id);

      await sendVerificationEmail(
        registration.email,
        registration.full_name,
        code
      );

      setFlash(
        req,
        "success",
        "Your registration is waiting for verification. We've sent you a new code."
      );

    } catch (emailError) {
      console.error("Verification email failed:", emailError);

      await deletePendingVerificationCode(registration.id);

      setFlash(
        req,
        "error",
        "We couldn't send a verification code. Please try again."
      );
    }

    return res.redirect("/verify-email");

  } catch (error) {
    console.error("Login error:", error);

    setFlash(req, "error", "Something went wrong. Please try again.");

    return res.redirect("/login");
  }
}


// LOGOUT
export function logout(req, res, next) {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie("perifi.sid");

    return res.redirect("/login?loggedOut=true");
  });
}
