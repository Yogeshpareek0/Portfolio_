import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/validation";

export const runtime = "nodejs";

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(req: Request) {
  let body: Partial<ContactPayload> & { website?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (body.website) return NextResponse.json({ ok: true });

  const payload: ContactPayload = {
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    subject: String(body.subject ?? ""),
    message: String(body.message ?? ""),
  };

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please check the form fields.", fields: errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  // Email isn't configured: tell the client so it can use the mailto fallback.
  if (!apiKey || !to) {
    return NextResponse.json({ error: "Email service is not configured.", fallback: true }, { status: 503 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email.trim(),
        subject: `[Portfolio] ${payload.subject.trim()}`.replace(/[\r\n]+/g, " "),
        html: `
          <div style="font-family:system-ui,sans-serif;line-height:1.6">
            <h2 style="margin:0 0 12px">New portfolio message</h2>
            <p><strong>Name:</strong> ${escapeHtml(payload.name.trim())}</p>
            <p><strong>Email:</strong> ${escapeHtml(payload.email.trim())}</p>
            <p><strong>Subject:</strong> ${escapeHtml(payload.subject.trim())}</p>
            <hr />
            <p style="white-space:pre-wrap">${escapeHtml(payload.message.trim())}</p>
          </div>`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 502 });
  }
}
