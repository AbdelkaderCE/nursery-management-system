import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    invoice: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Invoice",
      required: true,
    },
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parent",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      required: true,
      enum: ["cash", "credit-card", "debit-card", "bank-transfer", "check"],
    },
    transactionId: String,
    paymentDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "completed",
    },
    notes: String,
    receiptUrl: String,
  },
  { timestamps: true }
);

paymentSchema.index({ parent: 1, paymentDate: -1 });
paymentSchema.index({ invoice: 1 });

export default mongoose.model("Payment", paymentSchema);
