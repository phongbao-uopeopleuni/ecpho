import express from "express";
import { createServer as createHttpServer } from "node:http";
import path from "node:path";
import { redirects } from "./vercel.json";
import { redirectSource } from "./src/utils/redirectSource";

export const app = express();

for (const { source, destination, statusCode } of redirects) {
  app.get(redirectSource(source), (req, res) => {
    const [target, anchor] = destination.split("#");
    const query = req.originalUrl.slice(req.path.length);
    res.redirect(statusCode, target + query + (anchor ? "#" + anchor : ""));
  });
}

async function startServer() {
  const production = process.env.NODE_ENV === "production";
  const host = production ? (process.env.HOST ?? "0.0.0.0") : "127.0.0.1";
  const server = createHttpServer(app);
  if (!production) {
    const { createServer } = await import("vite");
    // Share the loopback listener so HMR cannot open a separate network port.
    const vite = await createServer({
      server: { middlewareMode: true, host, hmr: process.env.DISABLE_HMR === "true" ? false : { server } },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const dist = typeof __dirname === "string" ? __dirname : path.resolve("dist");
    app.use((req, res, next) => {
      const clean = req.path.replace(/\/+$/, "").replace(/\.html$/, "").replace(/^\/index$/, "");
      if (req.path !== (clean || "/") && /^(\/[a-z0-9-]+)*$/.test(clean)) {
        return res.redirect(308, (clean || "/") + req.originalUrl.slice(req.path.length));
      }
      next();
    });
    // /blog is both a page and a directory of posts.
    app.get("/blog", (_req, res) => res.sendFile("blog.html", { root: dist }));
    app.use(express.static(dist, { extensions: ["html"], redirect: false }));
    app.use((_req, res) => res.status(404).sendFile("404.html", { root: dist }));
    if (typeof require !== "undefined" && require.main !== module) return;
  }

  const port = Number(process.env.PORT ?? 3000);
  server.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}`);
  });
}

startServer();
