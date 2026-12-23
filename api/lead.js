export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const name = String(body.name || "").trim().slice(0, 140);
    const email = String(body.email || "").trim().slice(0, 180);
    const phone = String(body.phone || "").trim().slice(0, 60);

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ ok: false, error: "Please provide a valid name and email address." });
    }

    const payload = {
      source: "shavu_mvp_questionnaire",
      submittedAt: new Date().toISOString(),
      name,
      email,
      phone,
      intents: Array.isArray(body.intents) ? body.intents.slice(0, 8) : [],
      note: String(body.note || "").trim().slice(0, 1500),
      topMatch: body.topMatch || null,
      secondMatch: body.secondMatch || null,
      ruledOut: Array.isArray(body.ruledOut) ? body.ruledOut.slice(0, 4) : [],
      radarOutsideMvp: body.radarOutsideMvp || null,
      profileSummary: body.profileSummary || {},
      referredFrom: body.referredFrom || null
    };

    // Always visible in Vercel Function Logs for immediate founder follow-up
    console.log("SHAVU_LEAD_SUBMISSION", JSON.stringify(payload));

    // Optional zero-code webhook forwarding (Google Sheets Apps Script / Slack / Zapier / Make / CRM)
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } catch (webhookErr) {
        console.error("SHAVU_LEAD_WEBHOOK_ERROR", webhookErr?.message || webhookErr);
      }
    }

    return res.status(200).json({ ok: true, id: `shavu_${Date.now()}` });
  } catch (err) {
    console.error("SHAVU_LEAD_HANDLER_ERROR", err?.message || err);
    return res.status(500).json({ ok: false, error: "Unable to process request right now." });
  }
}
