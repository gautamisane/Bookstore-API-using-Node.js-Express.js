const express = require('express');
let books = require("./booksdb.js");
const public_users = express.Router();
let users = require("./auth_users.js").users;

// API to register a user
public_users.post("/register", (req, res) => {
    const { username, password } = req.body;
    if (username && password) {
        users.push({ username: username, password: password });
        return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
        return res.status(400).json({ message: "Unable to register user." });
    }
});

// API to get the book list available in the shop
public_users.get('/', (req, res) => {
    return res.status(200).json(books);
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    const filteredBooks = Object.values(books).filter(item => item.title.toLowerCase() === title.toLowerCase());
    if (filteredBooks.length === 0) {
        return res.status(404).json({ message: `No books found with title: ${title}` });
    }
    return res.status(200).json(filteredBooks);
});

module.exports = public_users;
