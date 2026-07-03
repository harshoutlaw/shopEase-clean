const express = require("express");
const router = express.Router();
const {
  createOrder,
  createCheckoutSession,
  markOrderPaid,
  getMyOrders,
} = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createOrder);
router.get("/myorders", protect, getMyOrders);
router.post("/:id/create-checkout-session", protect, createCheckoutSession);
router.put("/:id/pay", protect, markOrderPaid);

module.exports = router;
