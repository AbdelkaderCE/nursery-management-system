import express from "express";
import {
  createInvoice,
  getAllInvoices,
  getInvoiceById,
  updateInvoice,
  sendInvoice,
  deleteInvoice,
  recordPayment,
  getAllPayments,
  getPaymentById,
} from "../controllers/billingController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";
import { validateInvoice, validatePayment } from "../middleware/validation.js";

const router = express.Router();

router.post("/invoices", protect, adminOnly, validateInvoice, createInvoice);

router.get("/invoices", protect, getAllInvoices);

router.get("/invoices/:id", protect, getInvoiceById);

router.patch("/invoices/:id", protect, adminOnly, updateInvoice);

router.post("/invoices/:id/send", protect, adminOnly, sendInvoice);

router.delete("/invoices/:id", protect, adminOnly, deleteInvoice);

router.post("/payments", protect, adminOnly, validatePayment, recordPayment);

router.get("/payments", protect, getAllPayments);

router.get("/payments/:id", protect, getPaymentById);

export default router;
