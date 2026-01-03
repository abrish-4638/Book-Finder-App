import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/database.js";
import { Op } from "sequelize"; 
import { Book } from "./models/Book.js"; 
import "./models/index.js"; // This triggers your associations (User/Book/Favorite)

import bookRoutes from "./routes/book.routes.js";
import favoriteRoutes from "./routes/favorite.routes.js";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// --- ROUTES ---

// 1. Auth & Users (Top priority)
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// 2. Favorites (Specific book sub-route)
app.use("/api/books/favorites", favoriteRoutes); 

// 3. Search Route (Must be ABOVE /api/books if /api/books has a /:id route)
app.get('/api/books/search', async (req, res) => {
    const { q, genre } = req.query;
    try {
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
        const results = await Book.findAll({ where: whereClause });
        res.json(results);
    } catch (err) {
        console.error("Search error:", err);
        res.status(500).json({ error: "Database search failed" });
    }
});

// 4. Base Book Routes
app.use("/api/books", bookRoutes); 

// --- FIXED ADD BOOK ROUTE (Uncommented and Aligning coverImage) ---
app.post('/api/books/add', async (req, res) => {
    try {
        const { title, author, genre, year, description, coverImage } = req.body;

        const newBook = await Book.create({
            title,
            author,
            genre,
            year: year || null,
            description,
            coverImage // Aligned with database naming
        });

        res.status(201).json({ message: "Book successfully registered!", book: newBook });
    } catch (err) {
        console.error("DETAILED ERROR:", err); 
        res.status(500).json({ message: "Database error", error: err.message });
    }
});

// Fallback for 404
app.use((req, res) => {
    res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

const PORT = process.env.PORT || 7000;



(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected");
    
    // Set alter: true if you recently added 'coverImage' or 'year' to your Book model
    await sequelize.sync({ alter: false }); 
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`JWT Secret Check: ${process.env.JWT_SECRET ? "OK" : "MISSING"}`);
    });
  } catch (error) {
    console.error("❌ Unable to connect to database:", error);
  }
})();