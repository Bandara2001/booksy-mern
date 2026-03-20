// routes/bookRoutes.js
const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const auth = require("../middleware/auth");
const Book = require("../models/Book");

// ----------- SECURE ROUTES ---------------

// GET all books (protected)
router.get("/books", auth, async (req, res) => {
  try {
    const books = await Book.find({});
    res.json(books);
  } catch (err) {
    console.error("Get books error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST add a new book (protected, with validation + sanitization)
router.post(
  "/books",
  auth,
  [
    body("bookName").trim().notEmpty().withMessage("bookName is required").escape(),
    body("author").trim().notEmpty().withMessage("author is required").escape(),
    body("price").isFloat({ gt: 0 }).withMessage("price must be a positive number"),
    body("genre").optional().trim().escape(),
    body("description").optional().trim().escape(),
    body("coverImage").optional().isString(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const book = new Book(req.body);
      const saved = await book.save();
      res.status(201).json(saved);
    } catch (err) {
      console.error("Add book error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// SEARCH books by bookName (protected)
router.get("/books/search", auth, async (req, res) => {
  let query = req.query.q;
  if (!query) {
    return res.status(400).json({ message: "Query parameter 'q' is required" });
  }

  query = query.trim();
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  try {
    const books = await Book.find({
      bookName: { $regex: escapedQuery, $options: "i" },
    });
    res.json(books);
  } catch (err) {
    console.error("Search route error:", err);
    res.status(500).json({ message: err.message });
  }
});

// GET single book by ID (protected)
router.get("/books/:id", auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    console.error("Get book error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT update book by ID (protected, with sanitization)
router.put(
  "/books/:id",
  auth,
  [
    body("bookName").optional().trim().escape(),
    body("author").optional().trim().escape(),
    body("price").optional().isFloat({ gt: 0 }).withMessage("price must be positive"),
    body("genre").optional().trim().escape(),
    body("description").optional().trim().escape(),
    body("coverImage").optional().isString(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!updated) return res.status(404).json({ message: "Book not found" });
      res.json(updated);
    } catch (err) {
      console.error("Update book error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// DELETE book by ID (protected)
router.delete("/books/:id", auth, async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    console.error("Error deleting book:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
