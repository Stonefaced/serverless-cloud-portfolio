const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Ignore favicon and any non-root requests so browsers don't double-count
    if (url.pathname !== "/") {
      return new Response(null, { status: 204 });
    }

    // 2. Handle browser CORS preflight requests
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // 3. Read the current count from Cloudflare KV (defaults to 0 if not set yet)
    const rawCount = await env.VISITOR_KV.get("views");
    let views = rawCount ? parseInt(rawCount, 10) : 0;

    // 4. Increment only on POST (from index.html) or GET / (when testing in browser)
    if (request.method === "POST" || request.method === "GET") {
      views += 1;
      await env.VISITOR_KV.put("views", String(views));
    }

    // 5. Return the updated count as JSON
    return new Response(JSON.stringify({ views }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...CORS_HEADERS,
      },
    });
  },
};