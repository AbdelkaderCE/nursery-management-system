import mongoose from "mongoose";

const childSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ["male", "female"], required: true },
    group: { type: String }, // e.g. “Baby”, “Toddler”, “Preschool”
    allergies: { type: String },
    medicalNotes: { type: String },

    // 🔗 references
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // parent account
      required: true,
    },
    assignedEmployee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // educator/employee
    },

    status: {
      type: String,
      enum: ["active", "pending", "finished"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Child", childSchema);
