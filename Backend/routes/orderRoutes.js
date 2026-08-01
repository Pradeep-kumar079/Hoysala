const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  updateOrderStatus,
  deleteOrder,
  getRevenue
} = require("../controllers/orderController");

/* CREATE ORDER */
router.post("/orders", createOrder);

/* GET ALL ORDERS */
router.get("/orders", getOrders);

/* UPDATE STATUS */
router.put("/orders/:id", updateOrderStatus);

/* DELETE ORDER */
router.delete("/orders/:id", deleteOrder);

/* GET REVENUE */
router.get("/revenue", getRevenue);

module.exports = router;
