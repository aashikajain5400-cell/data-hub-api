// ============================================================
// Auth Controller
// Mock login endpoint that returns a JWT-shaped token (Phase 3).
//
// NOTE: This token is base64url-encoded JSON, NOT cryptographically
// signed. Swap in the `jsonwebtoken` package + a real secret before
// this ever handles real credentials.
// ============================================================

exports.login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "username and password are required",
    });
  }

  const header = Buffer.from(JSON.stringify({ alg: "mock", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      iat: Date.now(),
      exp: Date.now() + 1000 * 60 * 60, // 1 hour
    })
  ).toString("base64url");
  const mockSignature = Buffer.from("mock-signature-not-secure").toString("base64url");

  const mockToken = `${header}.${payload}.${mockSignature}`;

  res.status(200).json({
    success: true,
    message: "Login successful (mock)",
    token: mockToken,
  });
};
