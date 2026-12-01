const { sendContactEmail } = require("../lib/mailer");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    let body = req.body;
    if (typeof body === "string") {
      body = JSON.parse(body || "{}");
    }

    const info = await sendContactEmail(body);
    if (info && info.sent) {
      console.log(`[SUCCESS] Email sent to ${info.to} from ${body?.email || "unknown"} (id: ${info.messageId})`);
    }
    return res.status(200).json({ ok: true, message: "Email sent successfully." });
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({
      ok: false,
      error: err.message || "Failed to send email."
    });
  }
};
