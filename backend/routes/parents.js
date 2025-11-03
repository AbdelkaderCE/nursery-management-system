import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";
import {
  getAllParents,
  getParentById,
  updateParent,
  deleteParent,
} from "../controllers/parentController.js";

const router = express.Router();

router.get("/", protect, adminOnly, getAllParents);
router.get("/:id", protect, adminOnly, getParentById);
router.put("/:id", protect, adminOnly, updateParent);
router.delete("/:id", protect, adminOnly, deleteParent);

export default router;
