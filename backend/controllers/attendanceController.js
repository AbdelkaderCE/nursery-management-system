import Attendance from "../models/Attendance.js";
import Child from "../models/Child.js";
import { asyncHandler } from "../middleware/errorHandler.js";

export const checkIn = asyncHandler(async (req, res) => {
  const { child, checkInTime, notes } = req.body;

  const childExists = await Child.findById(child);
  if (!childExists) {
    return res.status(404).json({ message: "Child not found" });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const existingAttendance = await Attendance.findOne({
    child,
    date: { $gte: today },
  });

  if (existingAttendance) {
    return res.status(400).json({ message: "Child already checked in today" });
  }

  const attendance = await Attendance.create({
    child,
    date: new Date(),
    checkInTime: checkInTime || new Date(),
    checkInBy: req.user._id,
    status: "present",
    notes,
  });

  await attendance.populate("child", "firstName lastName");

  res.status(201).json({
    message: "Child checked in successfully ✅",
    attendance,
  });
});

export const checkOut = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { checkOutTime, notes } = req.body;

  const attendance = await Attendance.findById(id);

  if (!attendance) {
    return res.status(404).json({ message: "Attendance record not found" });
  }

  if (attendance.checkOutTime) {
    return res.status(400).json({ message: "Child already checked out" });
  }

  attendance.checkOutTime = checkOutTime || new Date();
  attendance.checkOutBy = req.user._id;
  if (notes) attendance.notes = notes;

  await attendance.save();
  await attendance.populate("child", "firstName lastName");

  res.json({
    message: "Child checked out successfully ✅",
    attendance,
  });
});

export const getTodayAttendance = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const attendance = await Attendance.find({
    date: { $gte: today },
  })
    .populate("child", "firstName lastName group")
    .populate("checkInBy", "firstName lastName")
    .populate("checkOutBy", "firstName lastName")
    .sort({ checkInTime: -1 });

  res.json(attendance);
});

export const getAttendanceByChild = asyncHandler(async (req, res) => {
  const { childId } = req.params;
  const { startDate, endDate } = req.query;

  const query = { child: childId };

  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  const attendance = await Attendance.find(query)
    .populate("checkInBy", "firstName lastName")
    .populate("checkOutBy", "firstName lastName")
    .sort({ date: -1 });

  res.json(attendance);
});

export const getAttendanceByDate = asyncHandler(async (req, res) => {
  const { date } = req.params;
  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);

  const nextDay = new Date(targetDate);
  nextDay.setDate(nextDay.getDate() + 1);

  const attendance = await Attendance.find({
    date: { $gte: targetDate, $lt: nextDay },
  })
    .populate("child", "firstName lastName group")
    .populate("checkInBy", "firstName lastName")
    .populate("checkOutBy", "firstName lastName")
    .sort({ checkInTime: -1 });

  res.json(attendance);
});

export const updateAttendance = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;

  const attendance = await Attendance.findByIdAndUpdate(
    id,
    { status, notes },
    { new: true }
  ).populate("child", "firstName lastName");

  if (!attendance) {
    return res.status(404).json({ message: "Attendance record not found" });
  }

  res.json({
    message: "Attendance updated ✅",
    attendance,
  });
});

export const deleteAttendance = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const attendance = await Attendance.findByIdAndDelete(id);

  if (!attendance) {
    return res.status(404).json({ message: "Attendance record not found" });
  }

  res.json({ message: "Attendance record deleted 🗑️" });
});
