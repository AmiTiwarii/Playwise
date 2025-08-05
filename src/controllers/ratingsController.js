import { ratingsService } from "../services/index.js"
import Song from "../models/Song.js"

/**
 * Ratings Controller - Handles song rating system using Binary Search Tree
 * Efficient searching and indexing by rating (1-5 scale)
 */
class RatingsController {
  /**
   * POST /api/ratings/add - Add song with rating to BST
   * Time Complexity: O(log n) average, O(n) worst case
   */
  async addSongRating(req, res) {
    try {
      const { song, rating } = req.body

      if (!song || !song.title || !song.artist) {
        return res.status(400).json({
          success: false,
          error: "Song title and artist are required",
          message: "Invalid song data",
        })
      }

      if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({
          success: false,
          error: "Rating must be between 1 and 5",
          message: "Invalid rating value",
        })
      }

      const songObj = Song.fromFrontendData({ ...song, rating })
      const addedSong = ratingsService.addSong(songObj)

      res.status(201).json({
        success: true,
        data: {
          song: addedSong.toJSON(),
          treeSize: ratingsService.getSize(),
        },
        message: "Song added to rating system successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to add song rating",
      })
    }
  }

  /**
   * GET /api/ratings/:rating - Get songs by specific rating
   * Time Complexity: O(log n + k) where k is number of results
   */
  async getSongsByRating(req, res) {
    try {
      const rating = Number.parseInt(req.params.rating)

      if (isNaN(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({
          success: false,
          error: "Rating must be between 1 and 5",
          message: "Invalid rating parameter",
        })
      }

      const songs = ratingsService.getSongsByRating(rating)

      res.status(200).json({
        success: true,
        data: {
          songs,
          rating,
          count: songs.length,
        },
        message: `Songs with rating ${rating} retrieved successfully`,
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve songs by rating",
      })
    }
  }

  /**
   * GET /api/ratings/range - Get songs within rating range
   * Time Complexity: O(log n + k) where k is number of results
   */
  async getSongsByRatingRange(req, res) {
    try {
      const { min, max } = req.query
      const minRating = Number.parseInt(min)
      const maxRating = Number.parseInt(max)

      if (isNaN(minRating) || isNaN(maxRating) || minRating < 1 || maxRating > 5 || minRating > maxRating) {
        return res.status(400).json({
          success: false,
          error: "Valid min and max ratings (1-5) are required",
          message: "Invalid rating range parameters",
        })
      }

      const songs = ratingsService.getSongsByRatingRange(minRating, maxRating)

      res.status(200).json({
        success: true,
        data: {
          songs,
          minRating,
          maxRating,
          count: songs.length,
        },
        message: `Songs with ratings ${minRating}-${maxRating} retrieved successfully`,
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve songs by rating range",
      })
    }
  }

  /**
   * DELETE /api/ratings/:id - Delete song by ID from rating system
   * Time Complexity: O(log n) average, O(n) worst case
   */
  async deleteSongRating(req, res) {
    try {
      const { id } = req.params

      if (!id) {
        return res.status(400).json({
          success: false,
          error: "Song ID is required",
          message: "Invalid song ID parameter",
        })
      }

      const deletedSong = ratingsService.deleteSong(id)

      res.status(200).json({
        success: true,
        data: {
          deletedSong: deletedSong.toJSON(),
          treeSize: ratingsService.getSize(),
        },
        message: "Song removed from rating system successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to delete song rating",
      })
    }
  }

  /**
   * GET /api/ratings/all - Get all rated songs sorted by rating
   * Time Complexity: O(n)
   */
  async getAllRatedSongs(req, res) {
    try {
      const { sortOrder = "desc" } = req.query
      const songs = ratingsService.getAllSongs()

      // Sort by rating (desc by default)
      const sortedSongs =
        sortOrder === "asc" ? songs.sort((a, b) => a.rating - b.rating) : songs.sort((a, b) => b.rating - a.rating)

      res.status(200).json({
        success: true,
        data: {
          songs: sortedSongs,
          count: songs.length,
          sortOrder,
        },
        message: "All rated songs retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve all rated songs",
      })
    }
  }

  /**
   * GET /api/ratings/top - Get top rated songs
   * Time Complexity: O(n)
   */
  async getTopRatedSongs(req, res) {
    try {
      const { limit = 10 } = req.query
      const limitNum = Number.parseInt(limit)

      if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
        return res.status(400).json({
          success: false,
          error: "Limit must be between 1 and 100",
          message: "Invalid limit parameter",
        })
      }

      const topSongs = ratingsService.getTopRated(limitNum)

      res.status(200).json({
        success: true,
        data: {
          songs: topSongs,
          count: topSongs.length,
          requestedLimit: limitNum,
        },
        message: "Top rated songs retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve top rated songs",
      })
    }
  }

  /**
   * GET /api/ratings/stats - Get rating statistics
   * Time Complexity: O(n)
   */
  async getRatingStats(req, res) {
    try {
      const stats = ratingsService.getStats()

      res.status(200).json({
        success: true,
        data: stats,
        message: "Rating statistics retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve rating statistics",
      })
    }
  }

  /**
   * PUT /api/ratings/:id - Update song rating
   * Time Complexity: O(log n) for delete + O(log n) for insert
   */
  async updateSongRating(req, res) {
    try {
      const { id } = req.params
      const { rating } = req.body

      if (!id) {
        return res.status(400).json({
          success: false,
          error: "Song ID is required",
          message: "Invalid song ID parameter",
        })
      }

      if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({
          success: false,
          error: "Rating must be between 1 and 5",
          message: "Invalid rating value",
        })
      }

      const updatedSong = ratingsService.updateRating(id, rating)

      res.status(200).json({
        success: true,
        data: {
          song: updatedSong.toJSON(),
          treeSize: ratingsService.getSize(),
        },
        message: "Song rating updated successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to update song rating",
      })
    }
  }

  /**
   * GET /api/ratings/find/:id - Find song by ID in rating system
   * Time Complexity: O(n) worst case
   */
  async findSongById(req, res) {
    try {
      const { id } = req.params

      if (!id) {
        return res.status(400).json({
          success: false,
          error: "Song ID is required",
          message: "Invalid song ID parameter",
        })
      }

      const song = ratingsService.findSongById(id)

      if (!song) {
        return res.status(404).json({
          success: false,
          message: "Song not found in rating system",
        })
      }

      res.status(200).json({
        success: true,
        data: {
          song: song.toJSON(),
        },
        message: "Song found successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to find song",
      })
    }
  }
}

export default new RatingsController()
