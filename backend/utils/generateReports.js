import Attendance from "../models/Attendance.js";
import Activity from "../models/Activity.js";
import Invoice from "../models/Invoice.js";
import Payment from "../models/Payment.js";
import Child from "../models/Child.js";
import User from "../models/User.js";

export const generateAttendanceReport = async (startDate, endDate) => {
  const attendanceRecords = await Attendance.find({
    date: { $gte: startDate, $lte: endDate },
  })
    .populate("child", "firstName lastName")
    .sort({ date: -1 });
  
  const totalDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
  const totalChildren = await Child.countDocuments({ status: "active" });
  const presentCount = attendanceRecords.filter(a => a.status === "present").length;
  const absentCount = attendanceRecords.filter(a => a.status === "absent").length;
  const lateCount = attendanceRecords.filter(a => a.status === "late").length;
  
  const attendanceRate = totalDays > 0 && totalChildren > 0
    ? ((presentCount / (totalDays * totalChildren)) * 100).toFixed(2)
    : 0;
  
  return {
    period: { startDate, endDate },
    summary: {
      totalDays,
      totalChildren,
      totalRecords: attendanceRecords.length,
      presentCount,
      absentCount,
      lateCount,
      attendanceRate: `${attendanceRate}%`,
    },
    records: attendanceRecords,
  };
};

export const generateActivityReport = async (startDate, endDate, childId = null) => {
  const query = {
    time: { $gte: startDate, $lte: endDate },
  };
  
  if (childId) {
    query.child = childId;
  }
  
  const activities = await Activity.find(query)
    .populate("child", "firstName lastName")
    .populate("employee", "firstName lastName")
    .sort({ time: -1 });
  
  const activityTypeCount = activities.reduce((acc, activity) => {
    acc[activity.activityType] = (acc[activity.activityType] || 0) + 1;
    return acc;
  }, {});
  
  return {
    period: { startDate, endDate },
    summary: {
      totalActivities: activities.length,
      activityTypeCount,
    },
    activities,
  };
};

export const generateFinancialReport = async (startDate, endDate) => {
  const invoices = await Invoice.find({
    createdAt: { $gte: startDate, $lte: endDate },
  })
    .populate("parent")
    .populate("child", "firstName lastName");
  
  const payments = await Payment.find({
    paymentDate: { $gte: startDate, $lte: endDate },
    status: "completed",
  })
    .populate("parent")
    .populate("invoice");
  
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const totalPaid = payments.reduce((sum, pay) => sum + pay.amount, 0);
  const totalOutstanding = invoices
    .filter(inv => inv.status !== "paid" && inv.status !== "cancelled")
    .reduce((sum, inv) => sum + inv.total, 0);
  
  const invoicesByStatus = invoices.reduce((acc, inv) => {
    acc[inv.status] = (acc[inv.status] || 0) + 1;
    return acc;
  }, {});
  
  const paymentsByMethod = payments.reduce((acc, pay) => {
    acc[pay.paymentMethod] = (acc[pay.paymentMethod] || 0) + 1;
    return acc;
  }, {});
  
  return {
    period: { startDate, endDate },
    summary: {
      totalInvoices: invoices.length,
      totalPayments: payments.length,
      totalInvoiced: totalInvoiced.toFixed(2),
      totalPaid: totalPaid.toFixed(2),
      totalOutstanding: totalOutstanding.toFixed(2),
      invoicesByStatus,
      paymentsByMethod,
    },
    invoices,
    payments,
  };
};

export const generateChildReport = async (childId) => {
  const child = await Child.findById(childId)
    .populate("parent", "firstName lastName email")
    .populate("assignedEmployee", "firstName lastName");
  
  if (!child) {
    throw new Error("Child not found");
  }
  
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const attendanceRecords = await Attendance.find({
    child: childId,
    date: { $gte: thirtyDaysAgo },
  }).sort({ date: -1 });
  
  const activities = await Activity.find({
    child: childId,
    time: { $gte: thirtyDaysAgo },
  })
    .populate("employee", "firstName lastName")
    .sort({ time: -1 })
    .limit(20);
  
  const invoices = await Invoice.find({ child: childId })
    .sort({ createdAt: -1 })
    .limit(5);
  
  return {
    child,
    attendance: {
      last30Days: attendanceRecords.length,
      records: attendanceRecords,
    },
    recentActivities: activities,
    recentInvoices: invoices,
  };
};

export const generateDashboardStats = async () => {
  const totalChildren = await Child.countDocuments({ status: "active" });
  const totalParents = await User.countDocuments({ role: "parent" });
  const totalEmployees = await User.countDocuments({ role: "employee" });
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const todayAttendance = await Attendance.countDocuments({
    date: { $gte: today },
    status: "present",
  });
  
  const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const monthlyRevenue = await Payment.aggregate([
    {
      $match: {
        paymentDate: { $gte: thisMonth },
        status: "completed",
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$amount" },
      },
    },
  ]);
  
  const pendingInvoices = await Invoice.countDocuments({
    status: { $in: ["sent", "overdue"] },
  });
  
  return {
    totalChildren,
    totalParents,
    totalEmployees,
    todayAttendance,
    monthlyRevenue: monthlyRevenue[0]?.total || 0,
    pendingInvoices,
  };
};
