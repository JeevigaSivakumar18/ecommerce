const express = require("express");
const router = express.Router();

const {
  checkout,
  myOrders,
  allOrders,
  updateStatus
} = require("../controller/orderController");

const {
  verifyToken,
  verifyAdmin,
  verifyUser
} = require("../middleware/authMiddleware");

// USER
router.post("/checkout", verifyToken, verifyUser, checkout);
router.get("/myorders", verifyToken, verifyUser, myOrders);

// ADMIN
router.get("/allorders", verifyToken, verifyAdmin, allOrders);
router.patch("/status/:id", verifyToken, verifyAdmin, updateStatus);

module.exports = router;
