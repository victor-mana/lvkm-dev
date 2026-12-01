import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json({ error: "Direct submission is not configured yet." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot field: ignore automated submissions quietly.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const processNote = clean(body.process, 4000);

  if (!name || !email || !EMAIL_RE.test(email) || !processNote) {
    return NextResponse.json({ error: "Please provide your name, a valid work email, and the process." }, { status: 400 });
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const authHeader = process.env.CONTACT_WEBHOOK_AUTH?.trim();
  if (authHeader) {
    headers.Authorization = authHeader;
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        source: "lvkm.dev",
        submittedAt: new Date().toISOString(),
        name,
        email,
        company,
        process: processNote,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!upstream.ok) {
      return NextResponse.json({ error: "Could not deliver your note right now. Please try again later." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not deliver your note right now. Please try again later." }, { status: 502 });
  }
}
