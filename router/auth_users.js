const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username) => {
  // Check if the username is taken already (exists in users array)
  for (let item of users) {
    if (item.username === username) {
      console.log("User is present!");
      return false;
    }
  }
  return true; // Username not taken
};


const authenticatedUser = (username, password) => {
  // Check if username and password match the one we have in records
  for (let item of users) {
    if (item.username === username && item.password === password) {
      return true;
    }
  }
  return false;
}

// Only registered users can login
regd_users.post("/login", (req, res) => {
  // send username and password in request body
  // Check if username and password are present and valid
  // If valid, create a JWT token and return it to the user
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(404).json({ message: "Error logging in" });
  }
  if (authenticatedUser(username, password)) {
    let accessToken = jwt.sign(
      {
        data: password
      },
      'access',
      { expiresIn: 60 * 60 }
    );
    return res.status(200).json({ message: "User successfully logged in", accessToken });
  } else {
    return res.status(401).json({ message: "Invalid credentials" });
  }

});


// Only registered users can add a book review
// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const review = req.body.review;

    if (!review) {
        return res.status(400).json({ message: "Review text is required" });
    }

    // Find the book
    if (books[isbn]) {
        // Save review under the logged-in username
        const username = req.user?.username || "anonymous"; 
        books[isbn].reviews[username] = review;

        return res.status(200).json({ 
            message: `Review for book with ISBN ${isbn} added/updated`,
            book: books[isbn]
        });
    } else {
        return res.status(404).json({ message: "Book not found" });
    }
});


module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;