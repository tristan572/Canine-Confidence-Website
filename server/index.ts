import express, { type Request, Response, NextFunction } from "express";
import fs from "fs";
import path from "path";
import { registerRoutes } from "./routes";
import { requireAdminAuth } from "./adminAuth";
import { registerSeoMiddleware } from "./seo";
import { RENAMED_ASSETS } from "./renamed-assets";

function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}

function serveStatic(app: express.Express) {
  const distPath = path.resolve(import.meta.dirname, "public");

  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // index: false — otherwise express.static serves index.html for "/" itself,
  // bypassing the per-route meta injection below.
  app.use(express.static(distPath, { index: false }));

  // Serves index.html for client-side routes, with per-route title/description/
  // canonical/JSON-LD injected server-side (react-helmet-async does not take
  // effect in the production build, so every route was shipping homepage meta).
  registerSeoMiddleware(app, distPath);
}

const app = express();

// Repeat visitors get upgraded to https even if the apex-domain redirect
// (configured outside this app, at the DNS/registrar level) is ever insecure.
app.use((req, res, next) => {
  res.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Permanent redirects for old or mistyped URLs, applied before routes and
// static files so both development and production behave the same.
// - /products (the old shop page) now lives at /services.
// - Trailing slashes are normalised: /contact/ -> /contact (query preserved).
// Only GET/HEAD are redirected so form POSTs are never turned into GETs, and
// /api/* is left alone.
app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const { path: pathname } = req;
  if (pathname.startsWith("/api/")) return next();

  const queryIndex = req.originalUrl.indexOf("?");
  const query = queryIndex === -1 ? "" : req.originalUrl.slice(queryIndex);
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;

  if (trimmed === "/products") {
    return res.redirect(301, `/services${query}`);
  }
  if (trimmed !== pathname) {
    return res.redirect(301, `${trimmed}${query}`);
  }
  next();
});

// The admin page has no client-side login; gate it at the server so the
// management UI and its data aren't reachable by an unauthenticated visitor.
app.use("/admin", requireAdminAuth);

// Old image URLs point to their renamed files.
app.use('/attached_assets', (req, res, next) => {
  const renamed = RENAMED_ASSETS[req.baseUrl + req.path];
  if (renamed) return res.redirect(301, renamed);
  next();
});

// Serve attached assets with cache headers for 1 year
app.use('/attached_assets', express.static('attached_assets', {
  maxAge: '1y',
  etag: false,
  lastModified: false
}));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (process.env.NODE_ENV === "development") {
    const { setupVite } = await import("./vite-dev");
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on port 5000 in production: Railway routes traffic to
  // 5000, and honouring Railway's own PORT variable breaks the site (see
  // 009b30a "Restore Railway production port"). This serves both the API and
  // the client. DEV_PORT is a local-development-only override, because macOS
  // AirPlay Receiver also listens on 5000.
  const devPort =
    process.env.NODE_ENV === "development" ? Number(process.env.DEV_PORT) : NaN;
  const port = Number.isInteger(devPort) && devPort > 0 ? devPort : 5000;
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: process.platform !== "darwin",
  }, () => {
    log(`serving on port ${port}`);
  });
})();
