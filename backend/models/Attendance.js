import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    child: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Child",
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    checkInTime: {
      type: Date,
      required: true,
    },
    checkOutTime: Date,
    checkInBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    checkOutBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["present", "absent", "late", "half-day"],
      default: "present",
    },
    notes: String,
  },
  { timestamps: true }
);

attendanceSchema.index({ child: 1, date: 1 });

export default mongoose.model("Attendance", attendanceSchema);
