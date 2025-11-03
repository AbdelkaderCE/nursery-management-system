import dotenv from "dotenv";

dotenv.config();

export default {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpire: process.env.JWT_EXPIRE || "24h",
  
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  
  email: {
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: process.env.EMAIL_PORT || 587,
    secure: process.env.EMAIL_SECURE === "true",
    user: process.env.EMAIL_USER,
    password: process.env.EMAIL_PASSWORD,
    from: process.env.EMAIL_FROM || "noreply@nursery.com",
  },
  
  frontend: {
    url: process.env.FRONTEND_URL || "http://localhost:5000",
  },
  
  uploads: {
    maxSize: parseInt(process.env.MAX_UPLOAD_SIZE) || 5 * 1024 * 1024,
    allowedTypes: ["image/jpeg", "image/png", "image/jpg", "application/pdf"],
  },
};
