# SHAVU — Israel Neighborhood Match Guide (Lean MVP)

**SHAVU** is Israel's first neutral buyer-advisory service orchestrating a seamless real estate experience from start to finish. This lean MVP focuses purely on **SHAVU's adaptive conversational neighborhood guide**, matching prospective Olim and buyers to their top 1–2 Israeli micro-neighborhoods with a shareable **SHAVU Match Card** and an honest breakdown of **why other popular hubs weren't chosen**.

**Live Site:** [shavu-ashy-ten.vercel.app](https://shavu-ashy-ten.vercel.app)

---

## What's Live in This MVP

- **Adaptive 7–9 Question Conversational Flow:** Starts with household chapter, kids' ages/needs, timeline, work rhythm (including US/UK remote hours vs. local commute vs. retiree weekly life), Shabbat & street feel (zero assumptions), Anglo cushion vs. Hebrew balance, practical dealbreakers (in-unit *Mamad*, car-free transit, flat/elevators, pets, humidity, Green Line), a dynamically generated **Honest Trade-Off** tiebreaker, and realistic comfort ranges last.
- **20 Micro-Neighborhoods Across 4 Launch Hubs:** Jerusalem (6), Beit Shemesh (5), Modi'in (4), and Tel Aviv (5) — plus honest outside-launch callouts (Ra'anana, Haifa, Rehovot, Efrat, Netanya) when warranted.
- **Shareable SHAVU Match Card:** Editorial photograph, Top 1–2 matches, personalized *"Why Chosen"*, *"The Honest Catch"*, *"Why Other Popular Hubs Weren't Chosen"*, 1-tap **WhatsApp / Social / Referral Link** sharing (`?m=...&r=...`), and client-side **1080×1350 PNG card download**.
- **Neutral Buyer-Advisory Contact Capture:** Built-in low-pressure advisor & Pilot Trip contact form routed to `/api/lead` (logs immediately to Vercel Function Logs and optionally forwards to `process.env.LEAD_WEBHOOK_URL`).

## Backups & Full v2 Platform Archive

The complete previous SHAVU v2 multi-step platform (Neighborhood Explorer, Rent vs. Buy Calculator, Property Inspection/BYO Audit, Specialist Team, and CRM Deal Room) is preserved cleanly in Git:

- **Git Tag:** `v2-full-platform-backup`
- **Git Branch:** `backup/v2-full-platform`
- Earlier snapshots: `v2-pre-hybrid-backup` and `v1-legacy-backup`

## Project Structure

- `index.html` — Self-contained lean questionnaire MVP (HTML, Bauhaus-minimalist CSS design system, embedded real Israel photography, adaptive routing engine, 3-tier scoring model, PNG Match Card renderer, and advisor lead form).
- `api/lead.js` — Lightweight Vercel Serverless Function for advisor contact submissions (`LEAD_WEBHOOK_URL` optional).
- `vercel.json` — Vercel static + clean URL configuration.
- `GEMINI.md` — Always-on workspace & SHAVU brand standards.
