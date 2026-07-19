// Cloudflare Pages Function — handles POST /api/newsletter
// Env var required: NEWSLETTER_API_KEY (e.g. Buttondown or Mailchimp API key)

interface Env {
  NEWSLETTER_API_KEY: string;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;

  let payload: { email?: string };
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: "Invalid request." }), { status: 400 });
  }

  if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return new Response(JSON.stringify({ message: "A valid email is required." }), { status: 400 });
  }

  if (!env.NEWSLETTER_API_KEY) {
    return new Response(JSON.stringify({ message: "Newsletter isn't configured yet." }), { status: 503 });
  }

  try {
    await fetch("https://api.buttondown.email/v1/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Token ${env.NEWSLETTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: payload.email }),
    });
  } catch {
    return new Response(JSON.stringify({ message: "Signup failed. Please try again." }), { status: 502 });
  }

  return new Response(JSON.stringify({ message: "Subscribed." }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
