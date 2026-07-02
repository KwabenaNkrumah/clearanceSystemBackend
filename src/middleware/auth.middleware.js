const jwt = require("jsonwebtoken");
const { verifyToken } = require("../utils/jwt");

function authenticate(req, res, next) {
  try {
    //Get Authorizaton header
    const authHeader = req.headers.authorization;

    //Check if header exists
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }

    //Header format: Bearer <token>
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Invalid token format.",
      });
    }
    // Verify token
    const decoded = verifyToken(token);
    console.log("Verify");
    //Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid ot expired token.",
    });
  }
}

module.exports = authenticate;
