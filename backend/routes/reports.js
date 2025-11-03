import express from "express";
import {
  getAttendanceReport,
  getActivityReport,
  getFinancialReport,
  getChildReport,
  getDashboardStats,
  getCustomReport,
} from "../controllers/reportController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly, employeeOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/dashboard", protect, getDashboardStats);

router.get("/attendance", protect, getAttendanceReport);

router.get("/activities", protect, getActivityReport);

router.get("/financial", protect, adminOnly, getFinancialReport);

router.get("/child/:childId", protect, getChildReport);

router.post("/custom", protect, adminOnly, getCustomReport);

export default router;
