import { Favorite } from "../models/Favorite.js";
import { Book } from "../models/Book.js";

// GET /api/books/favorites
export const getFavorites = async (req, res) => {
  try {
    const userId = req.user.id;

    const favorites = await Favorite.findAll({
      where: { userId },
      include: [{
        model: Book,
        as: 'book' // This alias must be defined in your models/index.js associations
      }],
    });
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/books/favorites
export const addToFavorites = async (req, res) => {
  // For local databases, we ONLY need the bookId from the frontend
  const { bookId } = req.body; 
  const userId = req.user.id;

  try {
    // 1. Validation: Ensure bookId is a valid number
    const numericBookId = parseInt(bookId);
    if (isNaN(numericBookId)) {
      return res.status(400).json({ message: "Invalid Book ID format" });
    }

    // 2. Verification: Check if the book exists in your local database
    const book = await Book.findByPk(numericBookId);
    if (!book) {
      return res.status(404).json({ message: "This book does not exist in the local library" });
    }

    // 3. Logic: Create the link in the Favorite table
    // Using findOrCreate prevents duplicate favorites for the same user/book
    const [favorite, created] = await Favorite.findOrCreate({
      where: { 
        userId: userId, 
        bookId: numericBookId 
      }
    });

    if (!created) {
      return res.status(400).json({ message: "Book is already in your favorites" });
    }

    // 4. Response: Return the favorite including the book details for the UI
    const result = await Favorite.findByPk(favorite.id, {
      include: [{ model: Book, as: 'book' }]
    });

    res.status(201).json({ message: "Added to favorites", favorite: result });
  } catch (error) {
    console.error("ADD FAVORITE ERROR:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// DELETE /api/books/favorites/:id
export const removeFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params; // This is the Primary Key 'id' of the Favorite record

    const deleted = await Favorite.destroy({
      where: { 
        id: id, 
        userId: userId 
      },
    });

    if (!deleted) {
      return res.status(404).json({ message: "Favorite not found" });
    }

    res.json({ message: "Favorite removed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};