import express from "express";
import {
  addChild,
  getChildren,
  getMyChildren,
  updateChild,
  deleteChild,
} from "../controllers/childController.js";
import { protect } from "../middleware/authMiddleware.js";
import {
  adminOnly,
  employeeOnly,
  parentOnly,
} from "../middleware/roleMiddleware.js";

const router = express.Router();

// Admin + Employee
router.post("/", protect, adminOnly, addChild);
router.get("/", protect, employeeOnly, getChildren);

// Parent
router.get("/my", protect, parentOnly, getMyChildren);

// Update/Delete (Admin only)
router.put("/:id", protect, adminOnly, updateChild);
router.delete("/:id", protect, adminOnly, deleteChild);

export default router;
