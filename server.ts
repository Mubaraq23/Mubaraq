import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "healthy", 
      system: "SIMRS RS SUWITI A-Native",
      healing: "active",
      timestamp: new Date().toISOString()
    });
  });

  // Example of a self-healing monitor endpoint
  app.get("/api/stats", (req, res) => {
    res.json({
      cpu: Math.random() * 20 + 10,
      memory: Math.random() * 30 + 40,
      uptime: process.uptime(),
      requests: Math.floor(Math.random() * 1000)
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 SIMRS Enterprise Server running on http://localhost:${PORT}`);
  });
}

startServer();
