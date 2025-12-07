import { createApp } from "./app";
import { serveStatic } from "./static";
import { createServer } from "http";


// Re-defining log for local usage, as it was part of this file
function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

const app = createApp();
const httpServer = createServer(app);

(async () => {
  // Error handler
  app.use((err: any, _req: any, res: any, _next: any) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // Setup Vite or Static
  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  const port = parseInt(process.env.PORT || "5001", 10);
  const listenOptions: any = {
    port,
    host: "0.0.0.0",
  };

  httpServer.listen(listenOptions, () => {
    log(`serving on port ${port}`);
  });
})();
