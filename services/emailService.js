
import "dotenv/config";
import nodemailer from "nodemailer";

// Connect to Gmail using our App Password.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Escape user-provided text before inserting it into HTML.
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character];
  });
}

// Send an email verification code.
export async function sendVerificationEmail(email, fullName, code) {
  return transporter.sendMail({
    from: `"PeriFi" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify your PeriFi account",

    text: `Hello ${fullName},

Welcome to PeriFi!

Your email verification code is: ${code}

This code expires in 10 minutes.

If you did not create a PeriFi account, you can ignore this email.`,

    html: `
      <div style="background: #10111B; padding: 40px 20px; font-family: Arial, sans-serif;">
        <div style="max-width: 500px; margin: auto; background: #191B2B; padding: 35px; border-radius: 12px; color: #F5F5FA;">
          <h1 style="color: #A78BFA; text-align: center;">PeriFi</h1>
          <h2>Hello ${escapeHtml(fullName)},</h2>
          <p>Welcome to PeriFi! We're happy to have you.</p>
          <p>Use the verification code below to confirm your email address:</p>
          <div style="background: #25273A; padding: 20px; text-align: center; border-radius: 8px; margin: 25px 0;">
            <h1 style="letter-spacing: 8px; color: #A78BFA; margin: 0;">${escapeHtml(code)}</h1>
          </div>
          <p>This code expires in <strong>10 minutes</strong>.</p>
          <p style="color: #A0A0B5; font-size: 13px;">If you did not create a PeriFi account, you can ignore this email.</p>
          <hr style="border: 0; border-top: 1px solid #33354A; margin: 25px 0;">
          <p style="color: #A0A0B5; text-align: center; font-size: 12px;">
            © ${new Date().getFullYear()} PeriFi. All rights reserved.
          </p>
        </div>
      </div>
    `
  });
}

// Send a password-reset code.
export async function sendPasswordResetEmail(email, fullName, code) {
  return transporter.sendMail({
    from: `"PeriFi" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Reset your PeriFi password",

    text: `Hello ${fullName},

We received a request to reset your PeriFi password.

Your password-reset code is: ${code}

This code expires in 10 minutes.

If you did not request this, you can ignore this email. Your password will remain unchanged.`,

    html: `
      <div style="background: #10111B; padding: 40px 20px; font-family: Arial, sans-serif;">
        <div style="max-width: 500px; margin: auto; background: #191B2B; padding: 35px; border-radius: 12px; color: #F5F5FA;">
          <h1 style="color: #A78BFA; text-align: center;">PeriFi</h1>
          <h2>Hello ${escapeHtml(fullName)},</h2>
          <p>We received a request to reset your PeriFi password.</p>
          <p>Enter this code to continue:</p>
          <div style="background: #25273A; padding: 20px; text-align: center; border-radius: 8px; margin: 25px 0;">
            <h1 style="letter-spacing: 8px; color: #A78BFA; margin: 0;">${escapeHtml(code)}</h1>
          </div>
          <p>This code expires in <strong>10 minutes</strong>.</p>
          <p style="color: #A0A0B5; font-size: 13px;">
            If you did not request a password reset, ignore this email. Your password will remain unchanged.
          </p>
          <hr style="border: 0; border-top: 1px solid #33354A; margin: 25px 0;">
          <p style="color: #A0A0B5; text-align: center; font-size: 12px;">
            © ${new Date().getFullYear()} PeriFi. All rights reserved.
          </p>
        </div>
      </div>
    `
  });
}

export async function verifyEmailConnection() {
  return transporter.verify();
}

// Send a transaction PIN reset code.
export async function sendTransactionPinResetEmail(email, fullName, code) {
  return transporter.sendMail({
    from: `"PeriFi" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Reset your PeriFi Transaction PIN",

    text: `Hello ${fullName},

We received a request to reset your PeriFi Transaction PIN.

Your verification code is: ${code}

This code expires in 10 minutes.

If you did not request this, please ignore this email. Your transaction PIN will remain unchanged.`,

    html: `
      <div style="background: #10111B; padding: 40px 20px; font-family: Arial, sans-serif;">
        <div style="max-width: 500px; margin: auto; background: #191B2B; padding: 35px; border-radius: 12px; color: #F5F5FA;">
          <h1 style="color: #A78BFA; text-align: center;">PeriFi</h1>
          <h2>Hello ${escapeHtml(fullName)},</h2>
          <p>We received a request to reset your transaction PIN.</p>
          <p>Use the verification code below to continue:</p>

          <div style="background: #25273A; padding: 20px; text-align: center; border-radius: 8px; margin: 25px 0;">
            <h1 style="letter-spacing: 8px; color: #A78BFA; margin: 0;">${escapeHtml(code)}</h1>
          </div>

          <p>This code expires in <strong>10 minutes</strong>.</p>

          <p style="color: #A0A0B5; font-size: 13px;">
            If you did not request this, ignore this email. Your transaction PIN will remain unchanged.
          </p>

          <hr style="border: 0; border-top: 1px solid #33354A; margin: 25px 0;">

          <p style="color: #A0A0B5; text-align: center; font-size: 12px;">
            © ${new Date().getFullYear()} PeriFi. All rights reserved.
          </p>
        </div>
      </div>
    `
  });
}

// Send a verification code for changing the account password.
export async function sendPasswordChangeCodeEmail(email, fullName, code) {
  return transporter.sendMail({
    from: `"PeriFi" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify your PeriFi password change",

    text: `Hello ${fullName},

We received a request to change your PeriFi account password.

Your verification code is: ${code}

This code expires in 10 minutes.

If you did not request this change, do not share this code with anyone. Your password will not change unless this code is successfully verified.`,

    html: `
      <div style="background: #10111B; padding: 40px 20px; font-family: Arial, sans-serif;">
        <div style="max-width: 500px; margin: auto; background: #191B2B; padding: 35px; border-radius: 12px; color: #F5F5FA;">
          <h1 style="color: #A78BFA; text-align: center;">PeriFi</h1>
          <h2>Hello ${escapeHtml(fullName)},</h2>
          <p>We received a request to change your PeriFi account password.</p>
          <p>Enter this verification code to confirm the change:</p>

          <div style="background: #25273A; padding: 20px; text-align: center; border-radius: 8px; margin: 25px 0;">
            <h1 style="letter-spacing: 8px; color: #A78BFA; margin: 0;">${escapeHtml(code)}</h1>
          </div>

          <p>This code expires in <strong>10 minutes</strong>.</p>

          <p style="color: #A0A0B5; font-size: 13px;">
            If you did not request this change, do not share this code. Your password will remain unchanged unless the code is verified.
          </p>

          <hr style="border: 0; border-top: 1px solid #33354A; margin: 25px 0;">

          <p style="color: #A0A0B5; text-align: center; font-size: 12px;">
            © ${new Date().getFullYear()} PeriFi. All rights reserved.
          </p>
        </div>
      </div>
    `
  });
}

// Notify the user after their account password has been changed.
export async function sendPasswordChangedEmail(email, fullName) {
  return transporter.sendMail({
    from: `"PeriFi" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your PeriFi password has been changed",

    text: `Hello ${fullName},

Your PeriFi account password was successfully changed.

If you made this change, no further action is needed.

If you did not authorize this change, please secure your account immediately and contact PeriFi support through the official support channel.

For your security, this email does not contain your password.

© ${new Date().getFullYear()} PeriFi.`,

    html: `
      <div style="background: #10111B; padding: 40px 20px; font-family: Arial, sans-serif;">
        <div style="max-width: 500px; margin: auto; background: #191B2B; padding: 35px; border-radius: 12px; color: #F5F5FA;">
          <h1 style="color: #A78BFA; text-align: center;">PeriFi</h1>
          <h2>Hello ${escapeHtml(fullName)},</h2>

          <div style="background: #25273A; padding: 18px; border-radius: 8px; text-align: center; margin: 25px 0;">
            <h2 style="color: #A78BFA; margin: 0;">Password Changed</h2>
          </div>

          <p>Your PeriFi account password was successfully changed.</p>
          <p>If you made this change, no further action is needed.</p>

          <p style="color: #F5A5A5; font-size: 14px;">
            <strong>Didn't make this change?</strong>
            Secure your account immediately and contact PeriFi support through the official support channel.
          </p>

          <p style="color: #A0A0B5; font-size: 13px;">
            For your security, this email does not contain your password.
          </p>

          <hr style="border: 0; border-top: 1px solid #33354A; margin: 25px 0;">

          <p style="color: #A0A0B5; text-align: center; font-size: 12px;">
            © ${new Date().getFullYear()} PeriFi. All rights reserved.
          </p>
        </div>
      </div>
    `
  });
}
