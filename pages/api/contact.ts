import type { NextApiRequest, NextApiResponse } from "next";

type ResponseData = { message: string };

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Light per-instance rate limit: 5 messages per IP per 10 minutes.
const RATE_LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function clientIp(req: NextApiRequest): string {
  const fwd = req.headers["x-forwarded-for"];
  const first = Array.isArray(fwd) ? fwd[0] : fwd;
  return first?.split(",")[0].trim() || req.socket.remoteAddress || "unknown";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string
  );
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};

  // Honeypot: real visitors never see or fill this field. Bots do.
  if (str(body.website)) {
    return res.status(200).json({ message: "Thanks! I'll get back to you soon." });
  }

  const name = str(body.name);
  const email = str(body.email);
  const subject = str(body.subject).replace(/[\r\n]+/g, " ");
  const message = str(body.message);

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: "Please fill in all fields." });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    subject.length > LIMITS.subject ||
    message.length > LIMITS.message
  ) {
    return res.status(400).json({ message: "Your message is too long. Please shorten it." });
  }
  if (rateLimited(clientIp(req))) {
    return res.status(429).json({ message: "Too many messages. Please try again later." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio contact <onboarding@resend.dev>";

  if (!apiKey || !to) {
    // Fail loudly instead of pretending the message was sent.
    console.error("Contact form not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
    return res.status(500).json({ message: "Message could not be sent." });
  }

  const html = `
    <h2>New enquiry from muiezarif.com</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>What they're building:</strong> ${escapeHtml(subject)}</p>
    <p><strong>Message:</strong></p>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;
  const text = `New enquiry from muiezarif.com\n\nName: ${name}\nEmail: ${email}\nWhat they're building: ${subject}\n\n${message}`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New enquiry: ${subject}`,
        html,
        text,
      }),
    });

    if (!response.ok) {
      console.error("Resend error:", response.status, await response.text());
      return res.status(502).json({ message: "Message could not be sent." });
    }

    return res.status(200).json({ message: "Thanks! I'll get back to you within one working day." });
  } catch (error) {
    console.error("Error sending contact email:", error);
    return res.status(500).json({ message: "Message could not be sent." });
  }
}
