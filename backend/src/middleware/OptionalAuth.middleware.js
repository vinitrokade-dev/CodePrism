import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // No token — continue as guest
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      req.user = null;
      return next();
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select("-password");

    // Token valid but user deleted — still continue, just as guest
    req.user = user || null;
    next();

  } catch (error) {
    // Expired or invalid token — don't block, just treat as guest
    req.user = null;
    next();
  }
};

export default optionalAuth;