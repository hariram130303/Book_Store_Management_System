// backend/routes/bookRoutes.js
import express from "express";
import Book from "../models/Book.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/books - list all books (public)
router.get("/", async (req, res) => {
  try {
    const { search, genre } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
      ];
    }

    if (genre) {
      query.genre = genre;
    }

    const books = await Book.find(query).sort({ createdAt: -1 });
    return res.json(books);
  } catch (error) {
    console.error("Get books error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// GET /api/books/:id - single book (public)
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.json(book);
  } catch (error) {
    console.error("Get book error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// POST /api/books - create book (admin)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const book = await Book.create(req.body);
    return res.status(201).json(book);
  } catch (error) {
    console.error("Create book error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/books/:id - update book (admin)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.json(book);
  } catch (error) {
    console.error("Update book error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/books/:id - delete book (admin)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.json({ message: "Book deleted" });
  } catch (error) {
    console.error("Delete book error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
