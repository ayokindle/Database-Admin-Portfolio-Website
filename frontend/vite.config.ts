import { createServer, defineConfig, type Plugin, type ViteDevServer } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

const alias = { "@": path.resolve(__dirname, "./src") };

/**
 * Public address of the site, used for the link preview image.
 * Vercel sets VERCEL_PROJECT_PRODUCTION_URL to the project's main domain;
 * set SITE_URL to override it.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : "")).replace(/\/$/, "");

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Renders the page into index.html, so its text is there before any JavaScript runs. */
function prerender(): Plugin {
  async function render(server: ViteDevServer) {
    const { render } = await server.ssrLoadModule("/src/prerender.tsx");
    const { site } = await server.ssrLoadModule("/src/content.ts");
    return { body: render() as string, site: site as { title: string; description: string } };
  }

  return {
    name: "prerender",
    transformIndexHtml: {
      order: "pre",
      async handler(html, ctx) {
        let server = ctx.server;
        if (!server) {
          server = await createServer({
            configFile: false,
            root: __dirname,
            resolve: { alias },
            server: { middlewareMode: true, hmr: false, ws: false, watch: null },
            optimizeDeps: { noDiscovery: true },
            appType: "custom",
            logLevel: "error",
          });
        }
        try {
          const { body, site } = await render(server);
          const title = escape(site.title);
          const description = escape(site.description);
          const head = [
            `<title>${title}</title>`,
            `<meta name="description" content="${description}" />`,
            `<meta property="og:type" content="website" />`,
            `<meta property="og:title" content="${title}" />`,
            `<meta property="og:description" content="${description}" />`,
            `<meta property="og:image" content="${siteUrl}/og.png" />`,
            `<meta property="og:image:width" content="1200" />`,
            `<meta property="og:image:height" content="630" />`,
            `<meta property="og:image:alt" content="${title}" />`,
            `<meta name="twitter:card" content="summary_large_image" />`,
            ...(siteUrl
              ? [
                  `<meta property="og:url" content="${siteUrl}/" />`,
                  `<link rel="canonical" href="${siteUrl}/" />`,
                ]
              : []),
          ].join("\n    ");
          return html.replace("<!--head-->", () => head).replace("<!--app-->", () => body);
        } finally {
          if (!ctx.server) await server.close();
        }
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerender()],
  resolve: { alias },
  worker: { format: "es" },
  // Prepared up front, so opening SQL mode doesn't reload the page in development.
  optimizeDeps: { include: ["sql.js"] },
});
