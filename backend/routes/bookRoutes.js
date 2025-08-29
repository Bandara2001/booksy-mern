//defines all the REST API endpoints related to books.
const express = require("express");
const router = express.Router();
const Book = require("../models/Book");
const {
  addBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

// POST add a new book
router.post("/books", addBook);

// GET all books
router.get("/books", getBooks);

// SEARCH books by bookName (case-insensitive) — must be before /books/:id
router.get("/books/search", async (req, res) => {
  let query = req.query.q; //stores the value of the q parameter in the variable query.

  console.log("Raw search query received:", query); //Prints the received search query to the server console.

  if (!query) {
    return res.status(400).json({ message: "Query parameter 'q' is required" });
  }

  // Trim whitespace - Removes leading and trailing spaces from the user input.
  query = query.trim();

  // Escape regex special characters in query to avoid errors or misinterpretation
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  console.log("Escaped and trimmed query:", escapedQuery); //Prints the sanitized query to the console for verification.

  try {
    const books = await Book.find({
      bookName: { $regex: escapedQuery, $options: "i" } //case-insensitive search
    });

    console.log("Books found:", books.length);

    res.json(books);
  } catch (err) {
    console.error("Search route error:", err);
    res.status(500).json({ message: err.message });
  }
});

// GET single book by ID
router.get("/books/:id", getBook);

// PUT update book by ID
router.put("/books/:id", updateBook);

// Delete book by id
router.delete("/books/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    console.error("Error deleting book:", err);
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;
