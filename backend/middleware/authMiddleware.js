import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token;

  // ✅ 1. Check if there’s an Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // ✅ 2. Extract token
      token = req.headers.authorization.split(" ")[1];

      // ✅ 3. Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // ✅ 4. Get user from DB and attach to req.user
      req.user = await User.findById(decoded.id).select("-password");

      next(); // continue
    } catch (error) {
      console.error("❌ Auth error:", error.message);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token provided" });
  }
};
