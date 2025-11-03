import { asyncHandler } from "../middleware/errorHandler.js";
import {
  generateAttendanceReport,
  generateActivityReport,
  generateFinancialReport,
  generateChildReport,
  generateDashboardStats,
} from "../utils/generateReports.js";
import { getDateRange } from "../utils/helpers.js";

export const getAttendanceReport = asyncHandler(async (req, res) => {
  const { startDate, endDate, period } = req.query;

  let start, end;

  if (period) {
    const range = getDateRange(period);
    start = range.startDate;
    end = range.endDate;
  } else {
    start = startDate ? new Date(startDate) : new Date(new Date().setDate(new Date().getDate() - 30));
    end = endDate ? new Date(endDate) : new Date();
  }

  const report = await generateAttendanceReport(start, end);

  res.json(report);
});

export const getActivityReport = asyncHandler(async (req, res) => {
  const { startDate, endDate, period, childId } = req.query;

  let start, end;

  if (period) {
    const range = getDateRange(period);
    start = range.startDate;
    end = range.endDate;
  } else {
    start = startDate ? new Date(startDate) : new Date(new Date().setDate(new Date().getDate() - 30));
    end = endDate ? new Date(endDate) : new Date();
  }

  const report = await generateActivityReport(start, end, childId || null);

  res.json(report);
});

export const getFinancialReport = asyncHandler(async (req, res) => {
  const { startDate, endDate, period } = req.query;

  let start, end;

  if (period) {
    const range = getDateRange(period);
    start = range.startDate;
    end = range.endDate;
  } else {
    start = startDate ? new Date(startDate) : new Date(new Date().setDate(new Date().getDate() - 30));
    end = endDate ? new Date(endDate) : new Date();
  }

  const report = await generateFinancialReport(start, end);

  res.json(report);
});

export const getChildReport = asyncHandler(async (req, res) => {
  const { childId } = req.params;

  if (!childId) {
    return res.status(400).json({ message: "Child ID is required" });
  }

  const report = await generateChildReport(childId);

  res.json(report);
});

export const getDashboardStats = asyncHandler(async (req, res) => {
  const stats = await generateDashboardStats();

  res.json(stats);
});

export const getCustomReport = asyncHandler(async (req, res) => {
  const { reportType, startDate, endDate, filters } = req.body;

  let report;

  const start = new Date(startDate);
  const end = new Date(endDate);

  switch (reportType) {
    case "attendance":
      report = await generateAttendanceReport(start, end);
      break;
    case "activity":
      report = await generateActivityReport(start, end, filters?.childId);
      break;
    case "financial":
      report = await generateFinancialReport(start, end);
      break;
    default:
      return res.status(400).json({ message: "Invalid report type" });
  }

  res.json(report);
});
