// backend/routes/orderRoutes.js
import express from "express";
import Order from "../models/Order.js";
import Book from "../models/Book.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// POST /api/orders - create order (user)
router.post("/", protect, async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    // Calculate total and validate books
    let totalPrice = 0;
    const orderItems = [];

    for (const item of items) {
      const book = await Book.findById(item.bookId);
      if (!book) {
        return res.status(400).json({ message: "Invalid book in order" });
      }

      const quantity = item.quantity || 1;
      const price = book.price;

      orderItems.push({
        book: book._id,
        quantity,
        price,
      });

      totalPrice += price * quantity;
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalPrice,
    });

    return res.status(201).json(order);
  } catch (error) {
    console.error("Create order error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// GET /api/orders/my - get logged-in user's orders
router.get("/my", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate("items.book");
    return res.json(orders);
  } catch (error) {
    console.error("Get my orders error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// GET /api/orders - all orders (admin)
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.book");
    return res.json(orders);
  } catch (error) {
    console.error("Get orders error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/orders/:id/status - update status (admin)
router.put("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();
    return res.json(order);
  } catch (error) {
    console.error("Update order status error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
