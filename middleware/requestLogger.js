// ============================================================
// Request Logger Middleware (Phase 3)
// Intercepts every incoming request and logs METHOD + path.
// ============================================================

function requestLogger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = requestLogger;
