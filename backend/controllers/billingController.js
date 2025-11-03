import Invoice from "../models/Invoice.js";
import Payment from "../models/Payment.js";
import Parent from "../models/Parent.js";
import { asyncHandler } from "../middleware/errorHandler.js";
import { generateMonthlyInvoice, generateCustomInvoice, calculateInvoiceTotals } from "../utils/invoiceGenerator.js";
import { sendInvoiceEmail, sendPaymentConfirmationEmail } from "../utils/sendEmail.js";

export const createInvoice = asyncHandler(async (req, res) => {
  const { parent, child, items, discount, notes, billingPeriod } = req.body;

  const totals = calculateInvoiceTotals(items, discount);

  const invoiceData = {
    parent,
    child,
    items: items.map((item) => ({
      ...item,
      amount: item.quantity * item.unitPrice,
    })),
    startDate: billingPeriod?.startDate || new Date(),
    endDate: billingPeriod?.endDate || new Date(),
    discount: discount || 0,
    notes,
  };

  const invoice = await generateCustomInvoice(invoiceData);
  await invoice.populate("parent child");

  res.status(201).json({
    message: "Invoice created successfully ✅",
    invoice,
  });
});

export const getAllInvoices = asyncHandler(async (req, res) => {
  const { status, parent } = req.query;
  const query = {};

  if (req.user.role === "parent") {
    const parentDoc = await Parent.findOne({ user: req.user._id });
    if (!parentDoc) {
      return res.status(404).json({ message: "Parent profile not found" });
    }
    query.parent = parentDoc._id;
  } else if (req.user.role === "employee") {
    return res.status(403).json({ message: "Access denied - employees cannot view invoices" });
  } else if (req.user.role === "admin") {
    if (status) query.status = status;
    if (parent) query.parent = parent;
  }

  const invoices = await Invoice.find(query)
    .populate("parent")
    .populate("child", "firstName lastName")
    .sort({ createdAt: -1 });

  res.json(invoices);
});

export const getInvoiceById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const invoice = await Invoice.findById(id)
    .populate("parent")
    .populate("child", "firstName lastName");

  if (!invoice) {
    return res.status(404).json({ message: "Invoice not found" });
  }

  if (req.user.role === "parent") {
    const parentDoc = await Parent.findOne({ user: req.user._id });
    if (!parentDoc || invoice.parent._id.toString() !== parentDoc._id.toString()) {
      return res.status(403).json({ message: "Access denied - not your invoice" });
    }
  } else if (req.user.role === "employee") {
    return res.status(403).json({ message: "Access denied - employees cannot view invoices" });
  }

  const payments = await Payment.find({ invoice: id }).sort({ paymentDate: -1 });

  res.json({ invoice, payments });
});

export const updateInvoice = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  if (updates.items) {
    const totals = calculateInvoiceTotals(updates.items, updates.discount || 0);
    updates.subtotal = totals.subtotal;
    updates.tax = totals.tax;
    updates.total = totals.total;
  }

  const invoice = await Invoice.findByIdAndUpdate(id, updates, { new: true })
    .populate("parent")
    .populate("child", "firstName lastName");

  if (!invoice) {
    return res.status(404).json({ message: "Invoice not found" });
  }

  res.json({
    message: "Invoice updated ✅",
    invoice,
  });
});

export const sendInvoice = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const invoice = await Invoice.findById(id).populate({
    path: "parent",
    populate: { path: "user" },
  });

  if (!invoice) {
    return res.status(404).json({ message: "Invoice not found" });
  }

  invoice.status = "sent";
  await invoice.save();

  await sendInvoiceEmail(invoice.parent, invoice);

  res.json({
    message: "Invoice sent successfully 📧",
    invoice,
  });
});

export const deleteInvoice = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const invoice = await Invoice.findById(id);

  if (!invoice) {
    return res.status(404).json({ message: "Invoice not found" });
  }

  if (invoice.status === "paid") {
    return res.status(400).json({ message: "Cannot delete paid invoice" });
  }

  await invoice.deleteOne();

  res.json({ message: "Invoice deleted 🗑️" });
});

export const recordPayment = asyncHandler(async (req, res) => {
  const { invoice, parent, amount, paymentMethod, transactionId, notes } = req.body;

  const invoiceDoc = await Invoice.findById(invoice);

  if (!invoiceDoc) {
    return res.status(404).json({ message: "Invoice not found" });
  }

  const payment = await Payment.create({
    invoice,
    parent,
    amount,
    paymentMethod,
    transactionId,
    notes,
    status: "completed",
  });

  const totalPaid = await Payment.aggregate([
    { $match: { invoice: invoiceDoc._id, status: "completed" } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  const paidAmount = totalPaid[0]?.total || 0;

  if (paidAmount >= invoiceDoc.total) {
    invoiceDoc.status = "paid";
    invoiceDoc.paidDate = new Date();
    await invoiceDoc.save();
  }

  await payment.populate("parent invoice");

  const parentDoc = await Parent.findById(parent).populate("user");
  if (parentDoc) {
    await sendPaymentConfirmationEmail(parentDoc, payment);
  }

  res.status(201).json({
    message: "Payment recorded successfully ✅",
    payment,
  });
});

export const getAllPayments = asyncHandler(async (req, res) => {
  const { parent, status } = req.query;
  const query = {};

  if (req.user.role === "parent") {
    const parentDoc = await Parent.findOne({ user: req.user._id });
    if (!parentDoc) {
      return res.status(404).json({ message: "Parent profile not found" });
    }
    query.parent = parentDoc._id;
  } else if (req.user.role === "employee") {
    return res.status(403).json({ message: "Access denied - employees cannot view payments" });
  } else if (req.user.role === "admin") {
    if (parent) query.parent = parent;
    if (status) query.status = status;
  }

  const payments = await Payment.find(query)
    .populate("parent")
    .populate("invoice")
    .sort({ paymentDate: -1 });

  res.json(payments);
});

export const getPaymentById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const payment = await Payment.findById(id)
    .populate("parent")
    .populate("invoice");

  if (!payment) {
    return res.status(404).json({ message: "Payment not found" });
  }

  if (req.user.role === "parent") {
    const parentDoc = await Parent.findOne({ user: req.user._id });
    if (!parentDoc || payment.parent._id.toString() !== parentDoc._id.toString()) {
      return res.status(403).json({ message: "Access denied - not your payment" });
    }
  } else if (req.user.role === "employee") {
    return res.status(403).json({ message: "Access denied - employees cannot view payments" });
  }

  res.json(payment);
});
