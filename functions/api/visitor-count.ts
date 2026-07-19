// Cloudflare Pages Function — GET /api/visitor-count
// Requires a KV namespace binding named VISITOR_COUNTS in wrangler.toml / Pages settings.
// Privacy-friendly: increments a single counter, no cookies, no IP storage.

interface Env {
  VISITOR_COUNTS: KVNamespace;
}

export const onRequestGet = async (context: { env: Env }) => {
  const { env } = context;

  if (!env.VISITOR_COUNTS) {
    return new Response(JSON.stringify({ count: null }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const key = "total-visits";
  const current = parseInt((await env.VISITOR_COUNTS.get(key)) ?? "0", 10);
  const next = current + 1;
  await env.VISITOR_COUNTS.put(key, String(next));

  return new Response(JSON.stringify({ count: next }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
