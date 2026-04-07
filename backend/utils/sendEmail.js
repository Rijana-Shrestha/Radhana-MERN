const nodemailer = require("nodemailer");

// Email configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send email function
const sendEmail = async (to, subject, html) => {
  try {
    const mailOptions = {
      from: `"Radhana Art" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    };
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: " + info.response);
    return true;
  } catch (error) {
    console.error("Email error:", error);
    return false;
  }
};

// Send order confirmation
const sendOrderConfirmation = async (order, userEmail) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #145faf;">Thank you for your order! 🎉</h2>
      <p>Your order <strong>${order.orderNumber}</strong> has been received.</p>
      <h3>Order Summary:</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr><th style="text-align: left; border-bottom: 1px solid #ddd;">Product</th>
            <th style="text-align: center; border-bottom: 1px solid #ddd;">Qty</th>
            <th style="text-align: right; border-bottom: 1px solid #ddd;">Price</th>
          </tr>
        </thead>
        <tbody>
          ${order.orderItems
            .map(
              (item) => `
            <tr>
              <td>${item.name}</td>
              <td style="text-align: center;">${item.quantity}</td>
              <td style="text-align: right;">Rs. ${item.price * item.quantity}</td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
        <tfoot>
          <tr><td colspan="2" style="text-align: right;"><strong>Total:</strong></td>
          <td style="text-align: right;"><strong>Rs. ${order.total}</strong></td></tr>
        </tfoot>
      </table>
      <p>We'll contact you on WhatsApp shortly with design preview.</p>
      <p>Thank you for choosing Radhana Art! 🙏</p>
    </div>
  `;
  return await sendEmail(
    userEmail,
    `Order Confirmation - ${order.orderNumber}`,
    html,
  );
};

module.exports = { sendEmail, sendOrderConfirmation };
