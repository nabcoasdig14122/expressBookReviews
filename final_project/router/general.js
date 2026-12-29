const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (username && password) {
        if (users.find(user => user.username === username)) {
            return res.status(409).json({ message: "User already exists" });
        } else {
            users.push({
                username: username,
                password: password
            });

            return res.status(200).json({ message: "User successfully registered" });
        }
    } else {
        return res.status(400).json({ message: "Username and password are required" });
    }
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
    axios.get('http://localhost:5000/')
        .then((response) => {
            return res.status(200).json(response.data);
        })
        .catch((error) => {
            return res.status(500).json({
                message: error.message
            });
        });
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
    try {
        const isbn = req.params.isbn;

        const response = await axios.get(
            `http://localhost:5000/isbn/${isbn}`
        );

        return res.status(200).json(response.data);

    } catch (error) {
        return res.status(500).json({
            message: "Error retrieving book details",
            error: error.message
        });
    }
});
  
// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
    try {
        const author = req.params.author;

        const response = await axios.get('http://localhost:5000/');

        let output = [];

        let keys = Object.keys(response.data);

        for (let i = 0; i < keys.length; i++) {
            if (response.data[keys[i]].author === author) {
                output.push(response.data[keys[i]]);
            }
        }

        return res.status(200).json(output);

    } catch (error) {
        return res.status(500).json({
            message: "Error retrieving books by author",
            error: error.message
        });
    }
});

// Get all books based on title
const axios = require('axios');

public_users.get('/title/:title', async function (req, res) {
    try {
        const title = req.params.title;

        // Retrieve the books using Axios
        const response = await axios.get('http://localhost:5000/');

        let output = [];

        let keys = Object.keys(response.data);

        for (let i = 0; i < keys.length; i++) {
            if (response.data[keys[i]].title === title) {
                output.push(response.data[keys[i]]);
            }
        }

        return res.status(200).json(output);

    } catch (error) {
        return res.status(500).json({
            message: "Error retrieving book details by title",
            error: error.message
        });
    }
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    return res.status(200).json(books[isbn].reviews);
});

module.exports.general = public_users;
