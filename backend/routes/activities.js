import express from "express";
import {
  logActivity,
  getAllActivities,
  getActivityById,
  getActivitiesByChild,
  getMyActivities,
  updateActivity,
  deleteActivity,
  getActivityTypes,
} from "../controllers/activityController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly, employeeOnly } from "../middleware/roleMiddleware.js";
import { validateActivity } from "../middleware/validation.js";

const router = express.Router();

router.post("/", protect, employeeOnly, validateActivity, logActivity);

router.get("/", protect, getAllActivities);

router.get("/types", protect, getActivityTypes);

router.get("/my-activities", protect, employeeOnly, getMyActivities);

router.get("/child/:childId", protect, getActivitiesByChild);

router.get("/:id", protect, getActivityById);

router.patch("/:id", protect, updateActivity);

router.delete("/:id", protect, deleteActivity);

export default router;
