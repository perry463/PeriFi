import pool from "../config/db.js";
import bcrypt from "bcrypt";

import {
  findUserForPasswordChange
} from "../models/userModel.js";

import {
  createPasswordChangeCode,
  completePasswordChange,
  deletePasswordChangeCode
} from "../models/passwordChangeModel.js";

import {
  sendPasswordChangeCodeEmail,
  sendPasswordChangedEmail
} from "../services/emailService.js";

function sendError(res, status, message) {
  return res.status(status).json({
    success: false,
    message
  });
}

// Request a verification code for changing the account password.
export async function requestPasswordChange(req, res) {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;
    const userId = req.session.userId;

    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string" ||
      typeof confirmPassword !== "string"
    ) {
      return sendError(res, 400, "Please complete all password fields.");
    }

    if (newPassword.length < 8) {
      return sendError(res, 400, "Your new password must be at least 8 characters.");
    }

    if (Buffer.byteLength(newPassword, "utf8") > 72) {
      return sendError(res, 400, "Your new password is too long. Use up to 72 bytes.");
    }

    if (newPassword !== confirmPassword) {
      return sendError(res, 400, "Your new passwords do not match.");
    }

    const user = await findUserForPasswordChange(userId);

    if (!user) {
      return sendError(res, 404, "Your account could not be found.");
    }

    if (!user.email_verified) {
      return sendError(res, 403, "Please verify your email address before changing your password.");
    }

    const currentPasswordIsValid = await bcrypt.compare(
      currentPassword,
      user.password_hash
    );

    if (!currentPasswordIsValid) {
      return sendError(res, 401, "Your current password is incorrect.");
    }

    const isSamePassword = await bcrypt.compare(
      newPassword,
      user.password_hash
    );

    if (isSamePassword) {
      return sendError(res, 400, "Your new password must be different from your current password.");
    }

    const pendingPasswordHash = await bcrypt.hash(newPassword, 12);

    const request = await createPasswordChangeCode(
      userId,
      pendingPasswordHash
    );

    try {
      await sendPasswordChangeCodeEmail(
        request.email,
        request.fullName,
        request.code
      );
    } catch (emailError) {
      await deletePasswordChangeCode(userId);
      throw emailError;
    }

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      message: "A verification code has been sent to your registered email."
    });

  } catch (error) {
    console.error("Password change request error:", error);

    if (error.message === "Please wait before requesting another code.") {
      return sendError(res, 429, error.message);
    }

    if (error.message === "A verified email address is required.") {
      return sendError(res, 403, error.message);
    }

    return sendError(res, 500, "Unable to send your password verification code. Please try again.");
  }
}

// Verify the email code and complete the password change.
export async function verifyPasswordChange(req, res) {
  try {
    const { code } = req.body;

    if (typeof code !== "string" || !/^\d{6}$/.test(code.trim())) {
      return sendError(res, 400, "Enter your six-digit verification code.");
    }

    const userId = req.session.userId;

    const result = await completePasswordChange(
      userId,
      code.trim()
    );

    if (!result.success) {
      const messages = {
        missing: "No active password change request. Please start again.",
        expired: "Your verification code has expired. Please request another one.",
        locked: "Too many incorrect attempts. Please request a new code.",
        invalid: `Incorrect verification code. ${result.attemptsRemaining} attempts remaining.`
      };

      return sendError(res, 400, messages[result.reason] || "Unable to verify your code.");
    }

    // Keep this session active and sign out the user's other sessions.
    await pool.query(
      `DELETE FROM user_sessions
       WHERE sess->>'userId' = $1
         AND sid <> $2`,
      [String(userId), req.sessionID]
    );

    // Notify the user after the password has been successfully changed.
    try {
      const user = await findUserForPasswordChange(userId);

      if (user) {
        await sendPasswordChangedEmail(user.email, user.full_name);
      }
    } catch (emailError) {
      console.error("Password changed notification email error:", emailError);
    }

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      message: "Your password has been changed successfully. Other active sessions have been signed out."
    });

  } catch (error) {
    console.error("Password change verification error:", error);

    return sendError(res, 500, "Unable to complete your password change. Please try again.");
  }
}