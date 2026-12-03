const jwt = require("jsonwebtoken");
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    // Step 1 Check Header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied, No token found",
      });
    }
    // Step 2 Token Exist

    const token = authHeader.split(" ")[1];
    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // attacted user info to req
    req.user = decoded;

    // continue next ()
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Access denied, No token found",
    });
  }
};

module.exports = authMiddleware;
