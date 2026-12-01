const nodemailer = require("nodemailer");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createGmailTransporter() {
  const gmailUser = (process.env.GMAIL_USER || "wimalarathnasammani@gmail.com").trim();
  const appPassword = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");

  if (!appPassword) {
    const err = new Error(
      "Email service is not configured yet. Set GMAIL_APP_PASSWORD in .env (local) or Vercel Environment Variables."
    );
    err.statusCode = 500;
    throw err;
  }

  return {
    gmailUser,
    transporter: nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: appPassword
      }
    })
  };
}

/**
 * Verifies the Gmail SMTP connection and credentials on startup.
 */
async function verifyMailer() {
  const { gmailUser, transporter } = createGmailTransporter();
  await transporter.verify();
  return gmailUser;
}

/**
 * Validates contact form fields and sends an email via Gmail + Nodemailer.
 * Throws an error with `.statusCode` when input validation or config fails.
 */
async function sendContactEmail(payload) {
  const { name, email, subject, message, _honey } = payload || {};

  if (_honey) {
    return { skipped: true };
  }

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanSubject = typeof subject === "string" ? subject.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
    const err = new Error("Please complete all required fields.");
    err.statusCode = 400;
    throw err;
  }

  if (!EMAIL_REGEX.test(cleanEmail)) {
    const err = new Error("Please enter a valid email address.");
    err.statusCode = 400;
    throw err;
  }

  if (cleanMessage.length > 5000 || cleanSubject.length > 200 || cleanName.length > 120) {
    const err = new Error("Input exceeds maximum allowed length.");
    err.statusCode = 400;
    throw err;
  }

  const { gmailUser, transporter } = createGmailTransporter();

  const info = await transporter.sendMail({
    from: `"Portfolio Contact" <${gmailUser}>`,
    to: gmailUser,
    replyTo: `"${cleanName}" <${cleanEmail}>`,
    subject: `[Portfolio] ${cleanSubject}`,
    text: [
      `New message from your portfolio website`,
      ``,
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Subject: ${cleanSubject}`,
      ``,
      `Message:`,
      cleanMessage
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f3d1e6; border-radius: 14px; background: #fffafc;">
        <h2 style="margin-top: 0; color: #db2777;">New Portfolio Contact Message</h2>
        <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(cleanEmail)}">${escapeHtml(cleanEmail)}</a></p>
        <p style="margin: 6px 0;"><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>
        <hr style="border: none; border-top: 1px solid #f3d1e6; margin: 16px 0;" />
        <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
        <p style="white-space: pre-wrap; margin: 0; color: #334155; line-height: 1.6;">${escapeHtml(cleanMessage)}</p>
      </div>
    `
  });

  return { sent: true, messageId: info.messageId, to: gmailUser };
}

module.exports = { sendContactEmail, verifyMailer };
