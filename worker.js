// Runs only when no file matches the address.
const HOME = "/index.html.before-aaroha-2026-12-19.html";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/index.html") {
      url.pathname = HOME;
      const page = await env.ASSETS.fetch(new Request(url, request));
      return new HTMLRewriter()
        .on("body", { element(el) { el.append('<script src="/theme.js"></script>', { html: true }); } })
        .transform(page);
    }
    return new Response("Not found", { status: 404 });
  }
};
