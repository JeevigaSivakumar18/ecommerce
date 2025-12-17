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
      .populate("userId")
      .populate("items.productId");

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= UPDATE STATUS =================
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.status(200).json(order);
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
