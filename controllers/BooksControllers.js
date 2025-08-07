const data = require("../models/data");

exports.getAllBooks = (req, res) => {
    res.json(data);
};

exports.addBook = (req, res) => {
    const { title, author } = req.body;
    if (!title || !author) {
        return res.status(400).json({ message: "Title and author are required" });
    }
    const newBook = {
        id: data.length + 1,
        title,
        author
    };
    data.push(newBook);
    return res.status(200).json({ message: "Book added", book: newBook })
};
exports.updateBook = (req, res) => {
    const bookId = parseInt(req.params.id);
    const { title, author } = req.body;
    const book = data.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }
    book.title = title || book.title;
    book.author = author || book.author;
    res.json(book);
};
exports.deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(b => b.id === id);
    if (index===-1) {
        return res.status(404).json({ message: "Book not found" });
    }
    data.splice(index, 1);
    return res.json({ message: "Book Deleted" })
};