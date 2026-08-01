const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  user: {
    name: String,
    email: String,
    googleId: String
  },
  items: [{
    _id: String,
    title: String,
    price: Number,
    image: String,
    category: String,
    quantity: Number,
    customization: mongoose.Schema.Types.Mixed
  }],
  totalAmount: Number,
  shippingAddress: {
    phone: String,
    street: String,
    city: String,
    pincode: String
  },
  paymentMethod: {
    type: String,
    default: "Cash on Delivery (COD)"
  },
  status: {
    type: String,
    default: "Pending"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", OrderSchema);
