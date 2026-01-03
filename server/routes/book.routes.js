import express from 'express';
import { getAllBooks, searchBooks } from '../controllers/book.controller.js';
//import AddBookPage from '../../client/src/Pages/AddBookPage/AddBookPage.jsx';
import {Book} from '../models/Book.js';

const router = express.Router();

// This matches: GET http://localhost:7000/api/books/
router.get("/", getAllBooks); 

// This matches: GET http://localhost:7000/api/books/search
router.get("/search", searchBooks);

// Route to get all books or add a new one
router.post('/add', async (req, res) => {
    try {
        const { title, author, genre, year, description, coverImage } = req.body;
        
        // Use Sequelize 'create' instead of 'db.query'
        const newBook = await Book.create({
            title,
            author,
            genre,
            year,
            description,
            coverImage
        });

        res.status(201).json({ message: "Book successfully registered!", book: newBook });
    } catch (err) {
        console.error("Route Error:", err);
        res.status(500).json({ message: "Failed to save to database", error: err.message });
    }
});

// Route to get all books from local database
router.get('/', async (req, res) => {
    try {
        const books = await Book.findAll();
        res.json(books);
    } catch (err) {
        res.status(500).json({ message: "Error fetching books" });
    }
});

export default router;