import express from "express";
import {
  checkIn,
  checkOut,
  getTodayAttendance,
  getAttendanceByChild,
  getAttendanceByDate,
  updateAttendance,
  deleteAttendance,
} from "../controllers/attendanceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly, employeeOnly } from "../middleware/roleMiddleware.js";
import { validateAttendance } from "../middleware/validation.js";

const router = express.Router();

router.post("/check-in", protect, employeeOnly, validateAttendance, checkIn);

router.patch("/:id/check-out", protect, employeeOnly, checkOut);

router.get("/today", protect, getTodayAttendance);

router.get("/child/:childId", protect, getAttendanceByChild);

router.get("/date/:date", protect, getAttendanceByDate);

router.patch("/:id", protect, employeeOnly, updateAttendance);

router.delete("/:id", protect, adminOnly, deleteAttendance);

export default router;
