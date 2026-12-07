import handler from "./.open-next/worker.js";

// Public pages only. Shop, admin, and api routes always render fresh.
const CACHEABLE = [
  /^\/$/,
  /^\/destinations(\/|$)/,
  /^\/shillong-december-events-notes\/?$/,
  /^\/about\/?$/,
  /^\/editorial-policy\/?$/,
  /^\/image-credits\/?$/,
  /^\/sitemap\.xml$/,
  /^\/robots\.txt$/,
];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cacheable =
      request.method === "GET" &&
      !url.search &&
      CACHEABLE.some((pattern) => pattern.test(url.pathname));

    if (!cacheable) {
      return handler.fetch(request, env, ctx);
    }

    const cache = caches.default;
    const key = new Request(url.toString(), { method: "GET" });
    const hit = await cache.match(key);
    if (hit) {
      const response = new Response(hit.body, hit);
      response.headers.set("x-cloudpeak-cache", "HIT");
      return response;
    }

    const response = await handler.fetch(request, env, ctx);
    const type = response.headers.get("content-type") || "";
    if (response.status === 200 && (type.includes("text/html") || type.includes("xml"))) {
      const stored = new Response(response.clone().body, response);
      stored.headers.set("Cache-Control", "public, s-maxage=300, stale-while-revalidate=86400");
      stored.headers.delete("set-cookie");
      ctx.waitUntil(cache.put(key, stored));
    }
    const out = new Response(response.body, response);
    out.headers.set("x-cloudpeak-cache", "MISS");
    return out;
  },
};
