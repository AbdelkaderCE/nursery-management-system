import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import childRoutes from "./routes/children.js";
import parentRoutes from "./routes/parents.js";
import employeeRoutes from "./routes/employees.js";
import attendanceRoutes from "./routes/attendance.js";
import billingRoutes from "./routes/billing.js";
import activitiesRoutes from "./routes/activities.js";
import reportsRoutes from "./routes/reports.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/children", childRoutes);
app.use("/api/parents", parentRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/activities", activitiesRoutes);
app.use("/api/reports", reportsRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Nursery Management System Backend is running!");
});

app.use(notFound);
app.use(errorHandler);

export default app;
