import { Op } from "sequelize";
import { Book, Favorite } from "../models/index.js";

export const searchBooks = async (req, res) => {
  try {
    const { q, genre } = req.query;
    let whereClause = {};

    if (q) {
      whereClause[Op.or] = [
        { title: { [Op.like]: `%${q}%` } },
        { author: { [Op.like]: `%${q}%` } }
      ];
    }

    if (genre) {
      whereClause.genre = genre;
    }

    // This is the database access
    const books = await Book.findAll({ where: whereClause });
    
    // Return the data as JSON
    return res.status(200).json(books);
  } catch (error) {
    console.error("Database Query Error:", error);
    return res.status(500).json({ message: "Database access error" });
  }
};

export const getAllBooks = async (req, res) => {
  try {
    // This performs "SELECT * FROM Books" in MySQL
    const books = await Book.findAll();
    res.json(books); 
  } catch (error) {
    res.status(500).json({ error: "Database access failed" });
  }
};

export const addFavorite = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id; // Extracted from 'protect' middleware

    if (!bookId) {
      return res.status(400).json({ message: "Book ID is required" });
    }

    // Prevents duplicate entries for the same user-book pair
    const [favorite, created] = await Favorite.findOrCreate({
      where: { userId, bookId }
    });

    if (!created) {
      return res.status(400).json({ message: "This book is already in your favorites." });
    }

    res.status(201).json({ message: "Added to favorites", favorite });
  } catch (error) {
    console.error("Add Favorite Error:", error);
    res.status(500).json({ error: error.message });
  }
};


export const getFavorites = async (req, res) => {
  try {
    const userId = req.user.id; 
    
    // Requirement: Implement basic CRUD using SQL/Sequelize Joins
    const favorites = await Favorite.findAll({
      where: { userId },
      include: [{
        model: Book,
        // Ensure we pull all necessary fields for the BookCard
        attributes: ['id', 'title', 'author', 'coverImage', 'year', 'description', 'genre']
      }]
    });

    res.json(favorites);
  } catch (error) {
    console.error("Get Favorites Error:", error);
    res.status(500).json({ error: "Could not fetch your favorites list." });
  }
};


export const removeFavorite = async (req, res) => {
  const { id } = req.params; // The ID of the favorite record
  const userId = req.user.id;

  try {
    // Only delete if the favorite belongs to the logged-in user
    const deleted = await Favorite.destroy({ 
      where: { id, userId } 
    });
    
    if (!deleted) {
      return res.status(404).json({ message: "Favorite not found or already removed." });
    }

    res.json({ message: "Successfully removed from favorites." });
  } catch (error) {
    console.error("Delete Favorite Error:", error);
    res.status(500).json({ error: error.message });
  }
};


export const getBookById = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const createBook = async (req, res) => {
  const { title, author, genre, year, description, coverImage } = req.body;
  
  if (!title || !author) {
    return res.status(400).json({ message: "Title and Author are required." });
  }

  try {
    const book = await Book.create({
      title, author, genre, year, description, coverImage,
    });
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};