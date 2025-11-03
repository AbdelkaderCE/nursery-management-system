import transporter from "../config/email.js";
import config from "../config/config.js";

export const sendEmail = async ({ to, subject, html, text }) => {
  if (!transporter) {
    console.log("⚠️  Email not configured - skipping email send");
    return { success: false, message: "Email service not configured" };
  }

  try {
    const mailOptions = {
      from: config.email.from,
      to,
      subject,
      html,
      text: text || "",
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to ${to}: ${info.messageId}`);
    
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
    return { success: false, error: error.message };
  }
};

export const sendWelcomeEmail = async (user) => {
  const subject = "Welcome to Nursery Management System";
  const html = `
    <h1>Welcome, ${user.firstName}!</h1>
    <p>Your account has been successfully created.</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Role:</strong> ${user.role}</p>
    <p>Please log in to access your dashboard.</p>
  `;

  return await sendEmail({ to: user.email, subject, html });
};

export const sendInvoiceEmail = async (parent, invoice) => {
  const subject = `Invoice ${invoice.invoiceNumber} - Nursery Management System`;
  const html = `
    <h1>New Invoice</h1>
    <p>Dear ${parent.user.firstName} ${parent.user.lastName},</p>
    <p>A new invoice has been generated for your account.</p>
    <p><strong>Invoice Number:</strong> ${invoice.invoiceNumber}</p>
    <p><strong>Amount:</strong> $${invoice.total.toFixed(2)}</p>
    <p><strong>Due Date:</strong> ${new Date(invoice.dueDate).toLocaleDateString()}</p>
    <p>Please log in to your account to view and pay the invoice.</p>
  `;

  return await sendEmail({ to: parent.user.email, subject, html });
};

export const sendPaymentConfirmationEmail = async (parent, payment) => {
  const subject = "Payment Confirmation - Nursery Management System";
  const html = `
    <h1>Payment Received</h1>
    <p>Dear ${parent.user.firstName} ${parent.user.lastName},</p>
    <p>We have received your payment. Thank you!</p>
    <p><strong>Amount:</strong> $${payment.amount.toFixed(2)}</p>
    <p><strong>Payment Method:</strong> ${payment.paymentMethod}</p>
    <p><strong>Date:</strong> ${new Date(payment.paymentDate).toLocaleDateString()}</p>
    <p>Your receipt is available in your account dashboard.</p>
  `;

  return await sendEmail({ to: parent.user.email, subject, html });
};

export const sendActivityNotification = async (parent, child, activity) => {
  const subject = `New Activity - ${child.firstName}'s Day`;
  const html = `
    <h1>Activity Update for ${child.firstName}</h1>
    <p>Dear ${parent.user.firstName} ${parent.user.lastName},</p>
    <p><strong>Activity:</strong> ${activity.title}</p>
    <p><strong>Type:</strong> ${activity.activityType}</p>
    <p><strong>Time:</strong> ${new Date(activity.time).toLocaleString()}</p>
    <p><strong>Description:</strong> ${activity.description || "N/A"}</p>
    <p>Log in to view more details and photos.</p>
  `;

  return await sendEmail({ to: parent.user.email, subject, html });
};
