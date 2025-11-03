import User from "../models/User.js";
import Child from "../models/Child.js";

// 👩‍🏫 Get all employees (Admin)
export const getAllEmployees = async (req, res) => {
  try {
    const employees = await User.find({ role: "employee" }).select("-password");
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 👀 Get single employee + their assigned children
export const getEmployeeById = async (req, res) => {
  try {
    const employee = await User.findById(req.params.id).select("-password");
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    const children = await Child.find({ assignedEmployee: employee._id });
    res.json({ employee, children });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ Update employee info (Admin)
export const updateEmployee = async (req, res) => {
  try {
    const employee = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-password");
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee updated ✅", employee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ Delete employee (Admin)
export const deleteEmployee = async (req, res) => {
  try {
    const employee = await User.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee deleted 🗑️" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
