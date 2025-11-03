import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    position: {
      type: String,
      required: true,
      enum: ["teacher", "assistant", "nurse", "administrator", "support"],
    },
    department: String,
    hireDate: {
      type: Date,
      required: true,
    },
    salary: Number,
    phone: {
      type: String,
      required: true,
    },
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
    },
    qualifications: [String],
    assignedGroups: [String],
    status: {
      type: String,
      enum: ["active", "on-leave", "terminated"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Employee", employeeSchema);
