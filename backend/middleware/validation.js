export const validateChild = (req, res, next) => {
  const { firstName, lastName, dateOfBirth, gender, parent } = req.body;
  
  if (!firstName || !lastName) {
    return res.status(400).json({ message: "First name and last name are required" });
  }
  
  if (!dateOfBirth) {
    return res.status(400).json({ message: "Date of birth is required" });
  }
  
  if (!gender || !["male", "female"].includes(gender)) {
    return res.status(400).json({ message: "Valid gender is required" });
  }
  
  if (!parent) {
    return res.status(400).json({ message: "Parent ID is required" });
  }
  
  next();
};

export const validateAttendance = (req, res, next) => {
  const { child, checkInTime } = req.body;
  
  if (!child) {
    return res.status(400).json({ message: "Child ID is required" });
  }
  
  if (!checkInTime) {
    return res.status(400).json({ message: "Check-in time is required" });
  }
  
  next();
};

export const validateActivity = (req, res, next) => {
  const { child, activityType, title } = req.body;
  
  if (!child) {
    return res.status(400).json({ message: "Child ID is required" });
  }
  
  if (!activityType) {
    return res.status(400).json({ message: "Activity type is required" });
  }
  
  if (!title) {
    return res.status(400).json({ message: "Activity title is required" });
  }
  
  const validTypes = [
    "meal", "nap", "diaper-change", "learning", 
    "play", "outdoor", "medication", "incident", "milestone", "other"
  ];
  
  if (!validTypes.includes(activityType)) {
    return res.status(400).json({ message: "Invalid activity type" });
  }
  
  next();
};

export const validateInvoice = (req, res, next) => {
  const { parent, child, items, total, dueDate } = req.body;
  
  if (!parent || !child) {
    return res.status(400).json({ message: "Parent and child IDs are required" });
  }
  
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Invoice must have at least one item" });
  }
  
  if (!total || total <= 0) {
    return res.status(400).json({ message: "Valid total amount is required" });
  }
  
  if (!dueDate) {
    return res.status(400).json({ message: "Due date is required" });
  }
  
  next();
};

export const validatePayment = (req, res, next) => {
  const { invoice, parent, amount, paymentMethod } = req.body;
  
  if (!invoice || !parent) {
    return res.status(400).json({ message: "Invoice and parent IDs are required" });
  }
  
  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Valid payment amount is required" });
  }
  
  if (!paymentMethod) {
    return res.status(400).json({ message: "Payment method is required" });
  }
  
  const validMethods = ["cash", "credit-card", "debit-card", "bank-transfer", "check"];
  if (!validMethods.includes(paymentMethod)) {
    return res.status(400).json({ message: "Invalid payment method" });
  }
  
  next();
};

export const validateEmail = (req, res, next) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }
  
  next();
};

export const validateObjectId = (paramName) => {
  return (req, res, next) => {
    const id = req.params[paramName];
    const objectIdRegex = /^[0-9a-fA-F]{24}$/;
    
    if (!objectIdRegex.test(id)) {
      return res.status(400).json({ message: `Invalid ${paramName} ID format` });
    }
    
    next();
  };
};
