import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import childRoutes from "./routes/children.js";
import parentRoutes from "./routes/parents.js";
import employeeRoutes from "./routes/employees.js";


const app = express();

// ✅ These two lines MUST come before routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/children", childRoutes);
app.use("/api/parents", parentRoutes);
app.use("/api/employees", employeeRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Nursery Management System Backend is running!");
});

export default app;
