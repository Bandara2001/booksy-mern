//contains all the CRUd logic
const Book = require("../models/Book");
const mongoose = require("mongoose");

// Create a new Book
exports.addBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Read All
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Read one book by ID
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateBook = async (req, res) => {
  try {
    const id = req.params.id;
    console.log("Update request ID:", id);
    console.log("Update body:", req.body);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid book ID" });
    }

    const updated = await Book.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true, context: "query" } // runValidators helps catch schema problems
    );

    if (!updated) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("Error updating book:", err);
    res.status(500).json({ error: err.message });
  }
};

// Delete
exports.deleteBook = async (req, res) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

  // Add book
const addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all books
const getBooks = async (req, res) => {
  try {
    const books = await Book.find({});
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
};
