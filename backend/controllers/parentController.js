import User from "../models/User.js";
import Child from "../models/Child.js";

// 🧾 Get all parents (Admin)
export const getAllParents = async (req, res) => {
  try {
    const parents = await User.find({ role: "parent" }).select("-password");
    res.json(parents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 👀 Get single parent + their children (Admin)
export const getParentById = async (req, res) => {
  try {
    const parent = await User.findById(req.params.id).select("-password");
    if (!parent) return res.status(404).json({ message: "Parent not found" });

    const children = await Child.find({ parent: parent._id });
    res.json({ parent, children });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ Update parent info (Admin)
export const updateParent = async (req, res) => {
  try {
    const parent = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-password");
    if (!parent) return res.status(404).json({ message: "Parent not found" });
    res.json({ message: "Parent updated ✅", parent });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ Delete parent (Admin)
export const deleteParent = async (req, res) => {
  try {
    const parent = await User.findByIdAndDelete(req.params.id);
    if (!parent) return res.status(404).json({ message: "Parent not found" });
    res.json({ message: "Parent deleted 🗑️" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
