const twilio = require("twilio");

const sendOrderConfirmationWhatsApp = async (order) => {
  try {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromWhatsApp = process.env.TWILIO_WHATSAPP_FROM;

    if (!accountSid || !authToken || !fromWhatsApp) {
      console.warn("Twilio WhatsApp credentials not configured in environment variables. Automated WhatsApp notification skipped.");
      return;
    }

    const client = twilio(accountSid, authToken);

    let itemsFormatted = "";
    order.items.forEach((item, index) => {
      const customDetails = Object.entries(item.customization || {})
        .map(([k, v]) => `${k}: ${v}`)
        .join(", ");
      itemsFormatted += `${index + 1}. ${item.title} x ${item.quantity} [${customDetails}]\n`;
    });

    const bodyText = `ನಮ್ಮ ಹೊಯ್ಸಳ (Namma Hoysala) - ORDER CONFIRMED!
----------------------------------------
Order ID: #${order._id}
Customer: ${order.user.name}
Total Amount: ₹${order.totalAmount}
Payment Method: Cash on Delivery (COD)

Items Ordered:
${itemsFormatted}
----------------------------------------
Thank you for supporting heritage craftsmanship!`;

    // 1. Send WhatsApp message to the Customer
    const customerPhone = order.shippingAddress.phone;
    let toCustomer = customerPhone;
    if (!toCustomer.startsWith("+")) {
      if (toCustomer.startsWith("91") && toCustomer.length === 12) {
        toCustomer = "+" + toCustomer;
      } else if (toCustomer.length === 10) {
        toCustomer = "+91" + toCustomer;
      }
    }

    const customerMsg = await client.messages.create({
      body: bodyText,
      from: fromWhatsApp,
      to: `whatsapp:${toCustomer}`
    });
    console.log("WhatsApp message sent to customer successfully:", customerMsg.sid);

    // 2. Send WhatsApp message to the Admin
    const adminPhone = process.env.ADMIN_WHATSAPP_TO || "+919353198519";
    let toAdmin = adminPhone;
    if (!toAdmin.startsWith("+")) {
      if (toAdmin.startsWith("91") && toAdmin.length === 12) {
        toAdmin = "+" + toAdmin;
      } else if (toAdmin.length === 10) {
        toAdmin = "+91" + toAdmin;
      }
    }

    const adminMsg = await client.messages.create({
      body: `New Order Received! [ID: #${order._id}]\n\n${bodyText}`,
      from: fromWhatsApp,
      to: `whatsapp:${toAdmin}`
    });
    console.log("WhatsApp message sent to admin successfully:", adminMsg.sid);

  } catch (error) {
    console.error("Error sending Twilio WhatsApp message:", error);
  }
};

module.exports = {
  sendOrderConfirmationWhatsApp
};
