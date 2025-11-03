import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema(
  {
    child: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Child",
      required: true,
    },
    bloodType: String,
    allergies: [
      {
        allergen: String,
        severity: {
          type: String,
          enum: ["mild", "moderate", "severe"],
        },
        reaction: String,
      },
    ],
    medications: [
      {
        name: String,
        dosage: String,
        frequency: String,
        prescribedBy: String,
        startDate: Date,
        endDate: Date,
      },
    ],
    vaccinations: [
      {
        name: String,
        date: Date,
        nextDue: Date,
      },
    ],
    conditions: [
      {
        name: String,
        diagnosedDate: Date,
        notes: String,
      },
    ],
    emergencyProcedures: String,
    doctorInfo: {
      name: String,
      phone: String,
      address: String,
    },
    insuranceInfo: {
      provider: String,
      policyNumber: String,
      groupNumber: String,
    },
    lastCheckup: Date,
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("MedicalRecord", medicalRecordSchema);
