const express = require("express");
const Book = require("../models/booksModel");
const router = express.Router();
// const mongoose = require("mongoose")

//@Get all Books Data from Database
router.get("/", async (req, res) => {
    const books = await Book.find();
    console.log(books)
    res.json(books);
});

//@Get Book Data by ID
router.get("/get_book/:id", async (req, res) => {
    const id = req.params.id;
    const book = await Book.findById(id);
    res.json({ data: book, status: 200, message: "Successful.." })
})

//@Get Books by Category
router.get("/category/:category", async (req, res) => {
    const category = req.params.category;
    const books = await Book.find({ genre: category });
    console.log(books)
    res.json(books)
})

//@Get Books by Authors
router.get("/authors/:author", async (req, res) => {
    const author = req.params.author;
    const books = await Book.find({ author: author });
    console.log(books)
    res.json(books)
})


//@Get Categories
router.get("/category", async (req, res) => {
    const category = await Book.distinct("genre");
    res.json({ data: category, status: 200, message: "Successful.." });
})

//@Get Authors
router.get("/authors", async (req, res) => {
    const authors = await Book.distinct("author");
    res.json({ data: authors, status: 200, message: "Successful.." })
})

router.post("/", async (req, res) => {
    const book = new Book(req.body);
    console.log(book)
    await book.save();
    res.json({ data: book, status: 201, message: "Book Added Succesfully.." })
})

router.delete("/:id", async (req, res) => {
    const id = req.params.id;
    await Book.findByIdAndDelete(id);
    res.json({ message: "Book deleted" });
})

router.delete("/:id", async (req, res) => {
    const id = req.params.id;
    await Book.findByIdAndDelete(id);
    res.json({ message: "Book deleted" });
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // if (!mongoose.Types.ObjectId.isValid(id)) {
    //   console.log("Invalid ID");
    //   return res.status(400).json({ message: 'Invalid book ID' });
    // }

    const updatedBook = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(200).json(updatedBook);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;