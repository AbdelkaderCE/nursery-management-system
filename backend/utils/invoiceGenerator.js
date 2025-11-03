import Invoice from "../models/Invoice.js";
import { generateInvoiceNumber } from "./helpers.js";

export const generateMonthlyInvoice = async (parent, child, items) => {
  const today = new Date();
  const startDate = new Date(today.getFullYear(), today.getMonth(), 1);
  const endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  
  const dueDate = new Date(endDate);
  dueDate.setDate(dueDate.getDate() + 15);
  
  const invoice = await Invoice.create({
    invoiceNumber: generateInvoiceNumber(),
    parent: parent._id,
    child: child._id,
    billingPeriod: {
      startDate,
      endDate,
    },
    items,
    subtotal,
    tax,
    total,
    dueDate,
    status: "draft",
  });
  
  return invoice;
};

export const generateCustomInvoice = async (data) => {
  const {
    parent,
    child,
    items,
    startDate,
    endDate,
    discount = 0,
    notes,
  } = data;
  
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax - discount;
  
  const dueDate = new Date(endDate);
  dueDate.setDate(dueDate.getDate() + 15);
  
  const invoice = await Invoice.create({
    invoiceNumber: generateInvoiceNumber(),
    parent,
    child,
    billingPeriod: {
      startDate,
      endDate,
    },
    items,
    subtotal,
    tax,
    discount,
    total,
    dueDate,
    status: "draft",
    notes,
  });
  
  return invoice;
};

export const calculateInvoiceTotals = (items, discount = 0) => {
  const subtotal = items.reduce((sum, item) => {
    return sum + (item.quantity * item.unitPrice);
  }, 0);
  
  const tax = subtotal * 0.08;
  const total = subtotal + tax - discount;
  
  return {
    subtotal,
    tax,
    discount,
    total,
  };
};

export const markInvoiceAsPaid = async (invoiceId, paymentDate = new Date()) => {
  const invoice = await Invoice.findByIdAndUpdate(
    invoiceId,
    {
      status: "paid",
      paidDate: paymentDate,
    },
    { new: true }
  );
  
  return invoice;
};

export const checkOverdueInvoices = async () => {
  const today = new Date();
  
  const overdueInvoices = await Invoice.updateMany(
    {
      status: "sent",
      dueDate: { $lt: today },
    },
    {
      status: "overdue",
    }
  );
  
  return overdueInvoices;
};
