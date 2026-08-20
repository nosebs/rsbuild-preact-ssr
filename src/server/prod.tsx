// src/server/prod.ts
import path from "node:path";
import fs from "node:fs";
import { locationStub } from "preact-iso/prerender";

const WEB_DIST = path.resolve(import.meta.dir, "../../dist");
const template = fs.readFileSync(path.join(WEB_DIST, "index.html"), "utf-8");

const { render } = await import("../../dist/server");

Bun.serve({
  port: process.env.PORT || 3000,

  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      const filePath = path.join(WEB_DIST, url.pathname);
      const file = Bun.file(filePath);

      if (await file.exists()) {
        return new Response(file);
      }
    }

    try {
      locationStub(req.url);
      const { html, status } = await render(url.pathname);
      const page = template.replace("<!--app-content-->", html);

      return new Response(page, {
        status,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    } catch (err) {
      console.error("SSR failed.", err);
      return new Response("Internal Server Error", {
        status: 500,
      });
    }
  },
});

console.log(
  `Production server running at http://localhost:${process.env.PORT || 3000}`,
);
