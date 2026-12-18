/**
 * Enquiry form handler. Emails the Sisdial team through Resend.
 * Env: RESEND_API_KEY, CONTACT_TO (comma-separated, defaults to sales@sisdial.com), CONTACT_FROM (a sender on a domain verified in Resend).
 */
const TOPICS = new Set(["Vehicle ads", "Backpack billboards", "Franchise", "Influencer / partner", "Other services", "Support"]);
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000, LIMIT = 5;

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter(t => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, max) : "");
const html = (s: string) => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return Response.json({ error: "Please send the form again." }, { status: 400 }); }

  // Bots fill the hidden field; pretend it worked.
  if (clean(body.company_website, 200)) return Response.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return Response.json({ error: "Too many messages. Please call or WhatsApp us instead." }, { status: 429 });

  const name = clean(body.name, 100), phone = clean(body.phone, 20), email = clean(body.email, 200), city = clean(body.city, 80);
  const topic = TOPICS.has(clean(body.topic, 40)) ? clean(body.topic, 40) : "Other services";
  const message = clean(body.message, 2000);
  if (!name) return Response.json({ error: "Please add your name." }, { status: 400 });
  if (!/^[0-9+ ()-]{8,20}$/.test(phone)) return Response.json({ error: "Please add a valid phone number." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "Please check your email address." }, { status: 400 });

  const key = process.env.RESEND_API_KEY, from = process.env.CONTACT_FROM;
  const to = (process.env.CONTACT_TO || "sales@sisdial.com").split(",").map(s => s.trim()).filter(Boolean);
  if (!key || !from) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM is not set; enquiry not sent.");
    return Response.json({ error: "Our form is not connected yet. Please call +91 799 5333 291 or email sales@sisdial.com." }, { status: 503 });
  }

  const rows: [string, string][] = [["Name", name], ["Phone", phone], ["Email", email || "-"], ["City", city || "-"], ["Topic", topic], ["Message", message || "-"]];
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to, subject: `Website enquiry: ${topic} · ${name}${city ? `, ${city}` : ""}`,
      ...(email ? { reply_to: email } : {}),
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top"><b>${k}</b></td><td style="white-space:pre-wrap">${html(v)}</td></tr>`).join("")}</table>`,
    }),
  });
  if (!res.ok) {
    console.error("Contact form: Resend returned", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "We couldn't send your message. Please call +91 799 5333 291." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
