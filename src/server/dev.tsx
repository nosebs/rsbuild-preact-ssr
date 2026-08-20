import express from "express";
import { createRsbuild, logger, mergeRsbuildConfig } from "@rsbuild/core";

import rsbuildConfig from "../../rsbuild.config";
import { locationStub } from "preact-iso/prerender";

async function initRsbuild() {
  const rsbuild = await createRsbuild({
    rsbuildConfig: mergeRsbuildConfig(rsbuildConfig, {
      server: {
        middlewareMode: true,
      },
    }),
  });
  return rsbuild.createDevServer();
}

async function startDevServer() {
  const app = express();
  const rsbuild = await initRsbuild();
  const { environments } = rsbuild;

  app.get("/", async (req, res, next) => {
    try {
      const bundle = await environments.node.loadBundle("index");
      const template = await environments.web.getTransformedHtml("index");
      locationStub(req.url)
      const { html } = await bundle.render(req.url); // await + pass url
      const page = template.replace("<!--app-content-->", html);
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(page);
    } catch (err) {
      logger.error("SSR failed.");
      logger.error(err);
      next(err);
    }
  });
  app.use(rsbuild.middlewares);

  const server = app.listen(rsbuild.port, async () => {
    await rsbuild.afterListen();
  });
  rsbuild.connectWebSocket({ server });
}

startDevServer();
