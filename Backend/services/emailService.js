const nodemailer = require("nodemailer");

const sendOrderConfirmationEmail = async (order) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || "smtp.gmail.com",
      port: parseInt(process.env.EMAIL_PORT || "587"),
      secure: process.env.EMAIL_SECURE === "true", // true for 465, false for 587
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Check if configuration exists
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn("EMAIL_USER and EMAIL_PASS are not configured in environment variables. Email confirmation skipped.");
      return;
    }

    const itemsList = order.items
      .map(
        (it) => `
        <li>
          <strong>${it.title}</strong> x ${it.quantity} - ₹${it.price}
          ${Object.keys(it.customization || {}).length > 0 
            ? `<div style="font-size: 12px; color: #856404;">(${Object.entries(it.customization).map(([k,v]) => `${k}: ${v}`).join(", ")})</div>`
            : ""
          }
        </li>`
      )
      .join("");

    const mailOptions = {
      from: `"Namma Hoysala" <${process.env.EMAIL_USER}>`,
      to: order.user.email,
      subject: `Order Confirmation - Namma Hoysala [ID: #${order._id}]`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #d4af37; border-radius: 8px;">
          <h2 style="color: #d4af37; border-bottom: 2px solid #d4af37; padding-bottom: 10px;">ನಮ್ಮ ಹೊಯ್ಸಳ • Order Placed Successfully!</h2>
          <p>Dear ${order.user.name},</p>
          <p>Thank you for shopping with us! We have received your customized order and it is currently being processed by our artisans.</p>
          
          <h3 style="color: #121214;">Order Summary</h3>
          <p><strong>Order ID:</strong> #${order._id}</p>
          <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
          
          <ul style="padding-left: 20px; line-height: 1.6;">
            ${itemsList}
          </ul>
          
          <p style="font-size: 16px; font-weight: bold;">Grand Total: ₹${order.totalAmount}</p>
          <p><strong>Payment Method:</strong> Cash on Delivery (COD)</p>
          
          <h3 style="color: #121214;">Shipping Address</h3>
          <p>
            📞 Phone: ${order.shippingAddress.phone}<br/>
            📍 Address: ${order.shippingAddress.street}, ${order.shippingAddress.city} - ${order.shippingAddress.pincode}
          </p>
          
          <hr style="border: 0; border-top: 1px solid #d4af37; margin: 20px 0;"/>
          <p style="font-size: 12px; color: #777; text-align: center;">This is an automated order confirmation from Namma Hoysala. We will contact you soon for dispatch confirmation.</p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Order confirmation email sent successfully:", info.messageId);
  } catch (error) {
    console.error("Error sending order confirmation email:", error);
  }
};

module.exports = {
  sendOrderConfirmationEmail
};
