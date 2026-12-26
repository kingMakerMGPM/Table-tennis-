// Runs only when no file matches the address.
const HOME = "/index.html.before-aaroha-2026-12-19.html";

// Lets the Home Screen icon open full screen on iPhone.
const APP_TAGS =
  '<meta name="apple-mobile-web-app-capable" content="yes">' +
  '<meta name="mobile-web-app-capable" content="yes">' +
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">' +
  '<meta name="apple-mobile-web-app-title" content="mytrippy">';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/index.html") {
      url.pathname = HOME;
      const page = await env.ASSETS.fetch(new Request(url, request));
      return new HTMLRewriter()
        .on("head", { element(el) { el.append(APP_TAGS, { html: true }); } })
        .on('meta[name="theme-color"]', { element(el) { el.setAttribute("content", "#0f1311"); } })
        .on("body", { element(el) { el.append('<script src="/theme.js"></script>', { html: true }); } })
        .transform(page);
    }
    return new Response("Not found", { status: 404 });
  }
};
