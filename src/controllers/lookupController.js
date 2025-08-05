import { lookupService } from "../services/index.js"

/**
 * Lookup Controller - Handles instant song lookup using HashMap
 * O(1) average case lookup by song ID, title, or artist
 */
class LookupController {
  /**
   * GET /api/lookup/:query - Lookup song by ID, title, or artist-title
   * Time Complexity: O(1) average case for exact matches
   */
  async lookupSong(req, res) {
    try {
      const { query } = req.params

      if (!query || query.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: "Search query is required",
          message: "Invalid search query",
        })
      }

      const song = lookupService.lookupSong(query.trim())

      if (!song) {
        return res.status(404).json({
          success: false,
          message: "Song not found",
          searchQuery: query,
        })
      }

      res.status(200).json({
        success: true,
        data: {
          song,
          searchQuery: query,
          lookupType: "exact",
        },
        message: "Song found successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to lookup song",
      })
    }
  }

  /**
   * GET /api/lookup/search/title - Search songs by partial title
   * Time Complexity: O(n) - needs to check all songs
   */
  async searchByTitle(req, res) {
    try {
      const { q: query, limit = 20 } = req.query
      const limitNum = Number.parseInt(limit)

      if (!query || query.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: "Search query is required",
          message: "Invalid search query parameter",
        })
      }

      if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
        return res.status(400).json({
          success: false,
          error: "Limit must be between 1 and 100",
          message: "Invalid limit parameter",
        })
      }

      const songs = lookupService.searchByTitle(query.trim(), limitNum)

      res.status(200).json({
        success: true,
        data: {
          songs,
          count: songs.length,
          searchQuery: query,
          limit: limitNum,
          lookupType: "partial_title",
        },
        message: `Found ${songs.length} songs matching title "${query}"`,
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to search songs by title",
      })
    }
  }

  /**
   * GET /api/lookup/search/artist - Search songs by artist
   * Time Complexity: O(n)
   */
  async searchByArtist(req, res) {
    try {
      const { q: query, limit = 20 } = req.query
      const limitNum = Number.parseInt(limit)

      if (!query || query.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: "Artist name is required",
          message: "Invalid artist query parameter",
        })
      }

      if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
        return res.status(400).json({
          success: false,
          error: "Limit must be between 1 and 100",
          message: "Invalid limit parameter",
        })
      }

      const songs = lookupService.searchByArtist(query.trim(), limitNum)

      res.status(200).json({
        success: true,
        data: {
          songs,
          count: songs.length,
          searchQuery: query,
          limit: limitNum,
          lookupType: "artist",
        },
        message: `Found ${songs.length} songs by artist "${query}"`,
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to search songs by artist",
      })
    }
  }

  /**
   * GET /api/lookup/search/advanced - Advanced search with multiple criteria
   * Time Complexity: O(n)
   */
  async advancedSearch(req, res) {
    try {
      const { title, artist, genre, minRating, maxRating, minDuration, maxDuration, limit = 20 } = req.query

      const limitNum = Number.parseInt(limit)

      if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
        return res.status(400).json({
          success: false,
          error: "Limit must be between 1 and 100",
          message: "Invalid limit parameter",
        })
      }

      const searchCriteria = {
        title: title?.trim(),
        artist: artist?.trim(),
        genre: genre?.trim(),
        minRating: minRating ? Number.parseInt(minRating) : undefined,
        maxRating: maxRating ? Number.parseInt(maxRating) : undefined,
        minDuration: minDuration ? Number.parseInt(minDuration) : undefined,
        maxDuration: maxDuration ? Number.parseInt(maxDuration) : undefined,
      }

      // Remove undefined values
      Object.keys(searchCriteria).forEach((key) => {
        if (searchCriteria[key] === undefined || searchCriteria[key] === "") {
          delete searchCriteria[key]
        }
      })

      if (Object.keys(searchCriteria).length === 0) {
        return res.status(400).json({
          success: false,
          error: "At least one search criterion is required",
          message: "No valid search criteria provided",
        })
      }

      const songs = lookupService.advancedSearch(searchCriteria, limitNum)

      res.status(200).json({
        success: true,
        data: {
          songs,
          count: songs.length,
          searchCriteria,
          limit: limitNum,
          lookupType: "advanced",
        },
        message: `Found ${songs.length} songs matching criteria`,
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to perform advanced search",
      })
    }
  }

  /**
   * GET /api/lookup/all - Get all songs in lookup system
   * Time Complexity: O(n)
   */
  async getAllSongs(req, res) {
    try {
      const { limit = 100, offset = 0 } = req.query
      const limitNum = Number.parseInt(limit)
      const offsetNum = Number.parseInt(offset)

      if (isNaN(limitNum) || limitNum < 1 || limitNum > 1000) {
        return res.status(400).json({
          success: false,
          error: "Limit must be between 1 and 1000",
          message: "Invalid limit parameter",
        })
      }

      if (isNaN(offsetNum) || offsetNum < 0) {
        return res.status(400).json({
          success: false,
          error: "Offset must be non-negative",
          message: "Invalid offset parameter",
        })
      }

      const allSongs = lookupService.getAllSongs()
      const paginatedSongs = allSongs.slice(offsetNum, offsetNum + limitNum)

      res.status(200).json({
        success: true,
        data: {
          songs: paginatedSongs,
          count: paginatedSongs.length,
          totalCount: allSongs.length,
          limit: limitNum,
          offset: offsetNum,
          hasMore: offsetNum + limitNum < allSongs.length,
        },
        message: "All songs retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve all songs",
      })
    }
  }

  /**
   * GET /api/lookup/stats - Get lookup system statistics
   * Time Complexity: O(n)
   */
  async getLookupStats(req, res) {
    try {
      const stats = lookupService.getStats()

      res.status(200).json({
        success: true,
        data: stats,
        message: "Lookup statistics retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve lookup statistics",
      })
    }
  }

  /**
   * POST /api/lookup/sync - Sync lookup system with playlist
   * Time Complexity: O(n)
   */
  async syncWithPlaylist(req, res) {
    try {
      const syncResult = lookupService.syncWithPlaylist()

      res.status(200).json({
        success: true,
        data: syncResult,
        message: "Lookup system synced with playlist successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to sync lookup system",
      })
    }
  }

  /**
   * GET /api/lookup/suggestions - Get search suggestions
   * Time Complexity: O(n)
   */
  async getSearchSuggestions(req, res) {
    try {
      const { q: query, type = "all", limit = 10 } = req.query
      const limitNum = Number.parseInt(limit)

      if (!query || query.trim().length < 2) {
        return res.status(400).json({
          success: false,
          error: "Query must be at least 2 characters long",
          message: "Invalid search query",
        })
      }

      if (isNaN(limitNum) || limitNum < 1 || limitNum > 50) {
        return res.status(400).json({
          success: false,
          error: "Limit must be between 1 and 50",
          message: "Invalid limit parameter",
        })
      }

      const suggestions = lookupService.getSuggestions(query.trim(), type, limitNum)

      res.status(200).json({
        success: true,
        data: {
          suggestions,
          count: suggestions.length,
          searchQuery: query,
          type,
          limit: limitNum,
        },
        message: "Search suggestions retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to get search suggestions",
      })
    }
  }
}

export default new LookupController()
