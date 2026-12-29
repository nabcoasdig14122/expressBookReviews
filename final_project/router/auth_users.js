const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
}

const authenticatedUser = (username,password)=>{ //returns boolean
//write code to check if username and password match the one we have in records.
}

//only registered users can login
regd_users.post("/login", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    const user = users.find(user => user.username === username);

    if (!user) {
        return res.status(404).json({
            message: "User does not exist"
        });
    }

    if (user.password === password) {
        let accessToken = jwt.sign(
            { username: user.username },
            "access",
            { expiresIn: "1h" }
        );

        req.session.authorization = {
            accessToken: accessToken,
            username: username
        };

        return res.status(200).json({
            message: "User successfully logged in"
        });
    } else {
        return res.status(401).json({
            message: "Invalid password"
        });
    }
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const review = req.query.review;
    const username = req.session.authorization.username;

    if (books[isbn]) {
        books[isbn].reviews[username] = review;

        return res.status(200).json({
            message: "Review successfully added/updated"
        });
    } else {
        return res.status(404).json({
            message: "Book not found"
        });
    }
});

regd_users.delete("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const username = req.session.authorization.username;

    if (books[isbn]) {
        if (books[isbn].reviews[username]) {
            delete books[isbn].reviews[username];

            return res.status(200).json({
                message: "Review successfully deleted"
            });
        } else {
            return res.status(404).json({
                message: "No review found for this user"
            });
        }
    } else {
        return res.status(404).json({
            message: "Book not found"
        });
    }
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
