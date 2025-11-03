// roleMiddleware.js

export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied ❌ — Admins only" });
  }
};

export const employeeOnly = (req, res, next) => {
  if (req.user && req.user.role === "employee") {
    next();
  } else {
    res.status(403).json({ message: "Access denied ❌ — Employees only" });
  }
};

export const parentOnly = (req, res, next) => {
  if (req.user && req.user.role === "parent") {
    next();
  } else {
    res.status(403).json({ message: "Access denied ❌ — Parents only" });
  }
};
