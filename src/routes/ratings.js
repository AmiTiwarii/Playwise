import express from "express"
import ratingsController from "../controllers/ratingsController.js"

const router = express.Router()

/**
 * Ratings Routes - Binary Search Tree based song rating system
 */

// POST /api/ratings/add - Add song with rating to BST
router.post("/add", ratingsController.addSongRating)

// GET /api/ratings/:rating - Get songs by specific rating
router.get("/:rating", ratingsController.getSongsByRating)

// GET /api/ratings/range - Get songs within rating range
router.get("/range", ratingsController.getSongsByRatingRange)

// DELETE /api/ratings/:id - Delete song by ID from rating system
router.delete("/:id", ratingsController.deleteSongRating)

// GET /api/ratings/all - Get all rated songs sorted by rating
router.get("/all", ratingsController.getAllRatedSongs)

// GET /api/ratings/top - Get top rated songs
router.get("/top", ratingsController.getTopRatedSongs)

// GET /api/ratings/stats - Get rating statistics
router.get("/stats", ratingsController.getRatingStats)

// PUT /api/ratings/:id - Update song rating
router.put("/:id", ratingsController.updateSongRating)

// GET /api/ratings/find/:id - Find song by ID in rating system
router.get("/find/:id", ratingsController.findSongById)

export default router
