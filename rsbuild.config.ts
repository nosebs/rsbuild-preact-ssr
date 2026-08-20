import { defineConfig } from "@rsbuild/core";
import { pluginPreact } from "@rsbuild/plugin-preact";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginPreact()],
  environments: {
    web: {
      source: {
        entry: {
          index: "./src/client/index.tsx",
        },
      },
      output: {
        target: "web",
      },
      html: {
        template: "./index.html",
      },
    },
    node: {
      source: {
        entry: {
          index: "./src/server/render.tsx",
        },
      },
      output: {
        target: "node",
        distPath: {
          root: "dist/server",
        },
      },
    },
  },
});
