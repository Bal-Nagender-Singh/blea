const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json("No token");
  }

  // ✅ Handle "Bearer token"
  if (token.startsWith("Bearer ")) {
    token = token.split(" ")[1];
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Attach user info (id + role)
    req.user = decoded;

    next();
  } catch (err) {
    res.status(401).json("Invalid token");
  }
};