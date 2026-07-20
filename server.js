// ============================================================
// THE DATA HUB — RESTful API Server (modular architecture)
// Track B: Fullstack | Node.js + Express
// ============================================================

const express = require("express");
const requestLogger = require("./middleware/requestLogger");
const blogRoutes = require("./routes/blogRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// ------------------------------------------------------------
// Middleware
// ------------------------------------------------------------
app.use(express.json());
app.use(requestLogger); // Phase 3: logs every incoming request

// ------------------------------------------------------------
// Routes
// ------------------------------------------------------------
app.use("/api/blogs", blogRoutes); // Phase 1 & 2: Blog CRUD
app.use("/api/auth", authRoutes); // Phase 3: mock login/JWT

app.get("/", (req, res) => {
  res.status(200).json({
    service: "The Data Hub API",
    status: "online",
    endpoints: [
      "GET    /api/blogs",
      "GET    /api/blogs/:id",
      "POST   /api/blogs",
      "PUT    /api/blogs/:id",
      "DELETE /api/blogs/:id",
      "POST   /api/auth/login",
    ],
  });
});

// ------------------------------------------------------------
// Port Binding (Phase 1)
// Only listen on a port when this file is run directly
// (`npm start` / `node server.js`). On Vercel, this file is
// imported as a serverless function handler instead, so
// app.listen() must NOT run there — Vercel manages the request
// lifecycle itself.
// ------------------------------------------------------------
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 The Data Hub API is running on http://localhost:${PORT}`);
  });
}

module.exports = app;
