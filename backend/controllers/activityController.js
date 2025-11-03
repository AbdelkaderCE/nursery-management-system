import Activity from "../models/Activity.js";
import Child from "../models/Child.js";
import Parent from "../models/Parent.js";
import { asyncHandler } from "../middleware/errorHandler.js";
import { sendActivityNotification } from "../utils/sendEmail.js";

export const logActivity = asyncHandler(async (req, res) => {
  const {
    child,
    activityType,
    title,
    description,
    time,
    duration,
    photos,
    notes,
    tags,
  } = req.body;

  const childExists = await Child.findById(child);
  if (!childExists) {
    return res.status(404).json({ message: "Child not found" });
  }

  const activity = await Activity.create({
    child,
    employee: req.user._id,
    activityType,
    title,
    description,
    time: time || new Date(),
    duration,
    photos: photos || [],
    notes,
    tags: tags || [],
  });

  await activity.populate([
    { path: "child", select: "firstName lastName" },
    { path: "employee", select: "firstName lastName" },
  ]);

  const parent = await Parent.findOne({ children: child }).populate("user");
  if (parent) {
    await sendActivityNotification(parent, childExists, activity);
  }

  res.status(201).json({
    message: "Activity logged successfully ✅",
    activity,
  });
});

export const getAllActivities = asyncHandler(async (req, res) => {
  const { child, employee, activityType, startDate, endDate, page = 1, limit = 20 } = req.query;
  const query = {};

  if (child) query.child = child;
  if (employee) query.employee = employee;
  if (activityType) query.activityType = activityType;

  if (startDate || endDate) {
    query.time = {};
    if (startDate) query.time.$gte = new Date(startDate);
    if (endDate) query.time.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;

  const [activities, total] = await Promise.all([
    Activity.find(query)
      .populate("child", "firstName lastName group")
      .populate("employee", "firstName lastName")
      .sort({ time: -1 })
      .skip(skip)
      .limit(parseInt(limit)),
    Activity.countDocuments(query),
  ]);

  res.json({
    activities,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit),
    },
  });
});

export const getActivityById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const activity = await Activity.findById(id)
    .populate("child", "firstName lastName group")
    .populate("employee", "firstName lastName");

  if (!activity) {
    return res.status(404).json({ message: "Activity not found" });
  }

  res.json(activity);
});

export const getActivitiesByChild = asyncHandler(async (req, res) => {
  const { childId } = req.params;
  const { startDate, endDate, activityType, page = 1, limit = 20 } = req.query;

  const query = { child: childId };

  if (activityType) query.activityType = activityType;

  if (startDate || endDate) {
    query.time = {};
    if (startDate) query.time.$gte = new Date(startDate);
    if (endDate) query.time.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;

  const [activities, total] = await Promise.all([
    Activity.find(query)
      .populate("employee", "firstName lastName")
      .sort({ time: -1 })
      .skip(skip)
      .limit(parseInt(limit)),
    Activity.countDocuments(query),
  ]);

  res.json({
    activities,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit),
    },
  });
});

export const getMyActivities = asyncHandler(async (req, res) => {
  const { startDate, endDate, page = 1, limit = 20 } = req.query;

  const query = { employee: req.user._id };

  if (startDate || endDate) {
    query.time = {};
    if (startDate) query.time.$gte = new Date(startDate);
    if (endDate) query.time.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;

  const [activities, total] = await Promise.all([
    Activity.find(query)
      .populate("child", "firstName lastName group")
      .sort({ time: -1 })
      .skip(skip)
      .limit(parseInt(limit)),
    Activity.countDocuments(query),
  ]);

  res.json({
    activities,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit),
    },
  });
});

export const updateActivity = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const activity = await Activity.findById(id);

  if (!activity) {
    return res.status(404).json({ message: "Activity not found" });
  }

  if (req.user.role === "employee" && activity.employee.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized - you can only update your own activities" });
  }

  if (req.user.role === "parent") {
    return res.status(403).json({ message: "Not authorized - parents cannot update activities" });
  }

  Object.assign(activity, updates);
  await activity.save();

  await activity.populate([
    { path: "child", select: "firstName lastName" },
    { path: "employee", select: "firstName lastName" },
  ]);

  res.json({
    message: "Activity updated ✅",
    activity,
  });
});

export const deleteActivity = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const activity = await Activity.findById(id);

  if (!activity) {
    return res.status(404).json({ message: "Activity not found" });
  }

  if (req.user.role === "employee" && activity.employee.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized - you can only delete your own activities" });
  }

  if (req.user.role === "parent") {
    return res.status(403).json({ message: "Not authorized - parents cannot delete activities" });
  }

  await activity.deleteOne();

  res.json({ message: "Activity deleted 🗑️" });
});

export const getActivityTypes = asyncHandler(async (req, res) => {
  const types = [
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
  ];

  res.json(types);
});
