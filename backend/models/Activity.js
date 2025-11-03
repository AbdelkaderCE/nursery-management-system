import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    child: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Child",
      required: true,
    },
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    activityType: {
      type: String,
      required: true,
      enum: [
        "meal",
        "nap",
        "diaper-change",
        "learning",
        "play",
        "outdoor",
        "medication",
        "incident",
        "milestone",
        "other",
      ],
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    time: {
      type: Date,
      required: true,
      default: Date.now,
    },
    duration: Number,
    photos: [String],
    notes: String,
    tags: [String],
  },
  { timestamps: true }
);

activitySchema.index({ child: 1, time: -1 });
activitySchema.index({ employee: 1, time: -1 });

export default mongoose.model("Activity", activitySchema);
