const Order = require("../models/Order");
const { sendOrderConfirmationEmail } = require("../services/emailService");
const { sendOrderConfirmationWhatsApp } = require("../services/whatsappService");

/* CREATE NEW ORDER */
const createOrder = async (req, res) => {
  try {
    const { user, items, totalAmount, shippingAddress } = req.body;

    if (!user || !items || items.length === 0 || !totalAmount || !shippingAddress) {
      return res.status(400).json({ message: "Invalid order details" });
    }

    const newOrder = new Order({
      user,
      items,
      totalAmount,
      shippingAddress
    });

    const savedOrder = await newOrder.save();
    
    // Trigger email notification asynchronously
    sendOrderConfirmationEmail(savedOrder);

    // Trigger WhatsApp notification asynchronously
    sendOrderConfirmationWhatsApp(savedOrder);

    res.status(201).json(savedOrder);
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* GET ALL ORDERS */
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* UPDATE ORDER STATUS */
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(updatedOrder);
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* DELETE ORDER */
const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedOrder = await Order.findByIdAndDelete(id);

    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* GET TOTAL REVENUE */
const getRevenue = async (req, res) => {
  try {
    const completedOrders = await Order.find({ status: "Completed" });
    const total = completedOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    res.status(200).json({ total });
  } catch (error) {
    console.error("Error calculating revenue:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus,
  deleteOrder,
  getRevenue
};
