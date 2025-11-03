import Child from "../models/Child.js";

// ➕ Add new child (Admin or Employee)
export const addChild = async (req, res) => {
  try {
    const child = await Child.create(req.body);
    res.status(201).json({ message: "Child added ✅", child });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📄 Get all children (Admin & Employees)
export const getChildren = async (req, res) => {
  try {
    const children = await Child.find()
      .populate("parent", "firstName lastName email role")
      .populate("assignedEmployee", "firstName lastName email role");
    res.json(children);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 👀 Parent: Get my children
export const getMyChildren = async (req, res) => {
  try {
    const children = await Child.find({ parent: req.user._id });
    res.json(children);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ Update child
export const updateChild = async (req, res) => {
  try {
    const child = await Child.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ message: "Child updated ✅", child });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ Delete child
export const deleteChild = async (req, res) => {
  try {
    await Child.findByIdAndDelete(req.params.id);
    res.json({ message: "Child deleted 🗑️" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
