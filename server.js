require("dotenv").config();

const path = require("path");
const express = require("express");
const { sendContactEmail, verifyMailer } = require("./lib/mailer");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true, status: "healthy" });
});

app.post("/api/contact", async (req, res) => {
  try {
    const info = await sendContactEmail(req.body);
    if (info && info.sent) {
      console.log(`[SUCCESS] Email sent to ${info.to} from ${req.body?.email || "unknown"} (id: ${info.messageId})`);
    }
    return res.status(200).json({ ok: true, message: "Email sent successfully." });
  } catch (err) {
    console.error("[ERROR] Failed to send email:", err.message);
    const status = err.statusCode || 500;
    return res.status(status).json({
      ok: false,
      error: err.message || "Failed to send email."
    });
  }
});

if (require.main === module) {
  app.listen(PORT, async () => {
    console.log(`[SUCCESS] Portfolio server running at http://localhost:${PORT}`);
    try {
      const user = await verifyMailer();
      console.log(`[SUCCESS] Gmail Nodemailer ready (${user})`);
    } catch (err) {
      console.warn(`[WARN] Gmail Nodemailer not ready: ${err.message}`);
    }
  });
}

module.exports = app;
