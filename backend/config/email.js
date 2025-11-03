import nodemailer from "nodemailer";
import config from "./config.js";

let transporter = null;

if (config.email.user && config.email.password) {
  transporter = nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    secure: config.email.secure,
    auth: {
      user: config.email.user,
      pass: config.email.password,
    },
  });
  
  console.log("✅ Email transporter configured successfully");
} else {
  console.log("⚠️  Email not configured - email features will be disabled");
}

export default transporter;
