import express from "express";
import { getFavorites, addToFavorites, removeFavorite } from "../controllers/favorite.controller.js";
// Update this line to match your actual file name exactly
import { protect } from "../middleware/authMiddleware.js"; 

const router = express.Router();

// Use 'protect' here since that is what you imported
router.use(protect);

router.get("/", getFavorites);
router.post("/", addToFavorites);
router.delete("/:id", removeFavorite);

export default router;