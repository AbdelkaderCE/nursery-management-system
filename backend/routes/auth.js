import express from "express";
import { register, login } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly, employeeOnly, parentOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// ✅ Profile route (just authenticated)
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Access granted ✅",
    user: req.user,
  });
});

// ✅ Admin-only route
router.get("/admin/data", protect, adminOnly, (req, res) => {
  res.json({ message: "Welcome, Admin 🧠", user: req.user });
});

// ✅ Employee-only route
router.get("/employee/data", protect, employeeOnly, (req, res) => {
  res.json({ message: "Welcome, Employee 👷‍♂️", user: req.user });
});

// ✅ Parent-only route
router.get("/parent/data", protect, parentOnly, (req, res) => {
  res.json({ message: "Welcome, Parent 👨‍👩‍👧", user: req.user });
});

export default router;
