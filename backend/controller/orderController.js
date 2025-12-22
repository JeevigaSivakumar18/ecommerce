const Cart = require("../models/cartModel");
const Order = require("../models/orderModel");

// ================= CHECKOUT =================
const checkout = async (req, res) => {
  try {
    const userId = req.user.userId;

    const cartItems = await Cart.find({ user_id: userId }).populate("prod_id");
    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalAmount = 0;
    const orderItems = cartItems.map(item => {
      totalAmount += item.prod_id.price * item.quantity;
      return {
        productId: item.prod_id._id,
        quantity: item.quantity
      };
    });

    const order = await Order.create({
      userId,
      items: orderItems,
      totalAmount
    });

    await Cart.deleteMany({ user_id: userId });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= USER ORDERS =================
const myOrders = async (req, res) => {
  try {
    const userId = req.user.userId;

    const orders = await Order.find({ userId })
      .populate("items.productId");

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= ADMIN ORDERS =================
const allOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "email name")
      .populate("items.productId", "name price");

    res.status(200).json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


// ================= UPDATE STATUS =================
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ["Pending", "Shipped", "Delivered"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    res.status(200).json({
      message: "Order status updated",
      order
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = {
  checkout,
  myOrders,
  allOrders,
  updateStatus
};
