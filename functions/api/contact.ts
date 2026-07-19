// Cloudflare Pages Function — handles POST /api/contact
// Env vars required (set in Cloudflare Pages dashboard, never hardcoded):
//   TURNSTILE_SECRET_KEY   — Cloudflare Turnstile secret key
//   CONTACT_EMAIL_API_KEY  — API key for the email delivery provider
//   CONTACT_EMAIL_TO       — destination inbox for contact form submissions

interface Env {
  TURNSTILE_SECRET_KEY: string;
  CONTACT_EMAIL_API_KEY: string;
  CONTACT_EMAIL_TO: string;
}

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  "cf-turnstile-response"?: string;
}

async function verifyTurnstile(token: string, secret: string, ip: string | null) {
  const body = new URLSearchParams();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  const data = (await res.json()) as { success: boolean };
  return data.success;
}

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}) => {
  const { request, env } = context;

  let payload: ContactPayload;
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: "Invalid request body." }), { status: 400 });
  }

  const { name, email, message } = payload;
  const turnstileToken = payload["cf-turnstile-response"];

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ message: "All fields are required." }), { status: 400 });
  }

  if (env.TURNSTILE_SECRET_KEY) {
    if (!turnstileToken) {
      return new Response(JSON.stringify({ message: "Please complete the verification challenge." }), { status: 400 });
    }
    const ip = request.headers.get("CF-Connecting-IP");
    const verified = await verifyTurnstile(turnstileToken, env.TURNSTILE_SECRET_KEY, ip);
    if (!verified) {
      return new Response(JSON.stringify({ message: "Verification failed. Please try again." }), { status: 400 });
    }
  }

  // Send email via provider (Resend/Postmark/etc). Kept generic so the
  // user can drop in their preferred provider without changing the form.
  if (env.CONTACT_EMAIL_API_KEY && env.CONTACT_EMAIL_TO) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.CONTACT_EMAIL_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "whommohit.com <contact@whommohit.com>",
          to: env.CONTACT_EMAIL_TO,
          reply_to: email,
          subject: `New contact form message from ${name}`,
          text: message,
        }),
      });
    } catch {
      return new Response(JSON.stringify({ message: "Message received, but email delivery failed. Please try again later." }), { status: 502 });
    }
  }

  return new Response(JSON.stringify({ message: "Message sent." }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
