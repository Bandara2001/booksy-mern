const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  bookName: String,
  author: String,
  description: String,
  genre: String,
  price: Number,
  coverImage: String,
});

module.exports = mongoose.model("Book", bookSchema); //creates a model named Book.
