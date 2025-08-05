import { historyService } from "../services/index.js"

/**
 * History Controller - Handles playback history using Stack data structure
 * LIFO operations for managing recently played songs
 */
class HistoryController {
  /**
   * GET /api/history - Get playback history
   * Time Complexity: O(n)
   */
  async getHistory(req, res) {
    try {
      const { limit = 20 } = req.query
      const limitNum = Number.parseInt(limit)

      if (isNaN(limitNum) || limitNum < 1) {
        return res.status(400).json({
          success: false,
          error: "Limit must be a positive number",
          message: "Invalid limit parameter",
        })
      }

      const history = limitNum === 20 ? historyService.getAll() : historyService.getRecent(limitNum)

      res.status(200).json({
        success: true,
        data: {
          history,
          count: history.length,
          totalHistorySize: historyService.size(),
        },
        message: "History retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve history",
      })
    }
  }

  /**
   * POST /api/history/play - Add song to playback history
   * Time Complexity: O(1)
   */
  async playSong(req, res) {
    try {
      const { songId } = req.body
      const result = historyService.addToHistory(songId)

      res.status(200).json({
        success: true,
        data: result,
        message: "Song added to history successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to add song to history",
      })
    }
  }

  /**
   * POST /api/history/undo - Undo last play (pop from history)
   * Time Complexity: O(1)
   */
  async undoLastPlay(req, res) {
    try {
      const lastPlayed = historyService.undoLastPlay()

      res.status(200).json({
        success: true,
        data: {
          undonePlay: lastPlayed,
          historySize: historyService.size(),
        },
        message: "Last play undone successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to undo last play",
      })
    }
  }

  /**
   * GET /api/history/recent - Get recent plays
   * Time Complexity: O(n) where n is limit
   */
  async getRecentPlays(req, res) {
    try {
      const { count = 10 } = req.query
      const countNum = Number.parseInt(count)

      if (isNaN(countNum) || countNum < 1 || countNum > 100) {
        return res.status(400).json({
          success: false,
          error: "Count must be between 1 and 100",
          message: "Invalid count parameter",
        })
      }

      const recentPlays = historyService.getRecent(countNum)

      res.status(200).json({
        success: true,
        data: {
          recentPlays,
          count: recentPlays.length,
          requestedCount: countNum,
        },
        message: "Recent plays retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve recent plays",
      })
    }
  }

  /**
   * GET /api/history/stats - Get history statistics
   * Time Complexity: O(n)
   */
  async getHistoryStats(req, res) {
    try {
      const stats = historyService.getStats()

      res.status(200).json({
        success: true,
        data: stats,
        message: "History statistics retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve history statistics",
      })
    }
  }

  /**
   * DELETE /api/history/clear - Clear all history
   * Time Complexity: O(1)
   */
  async clearHistory(req, res) {
    try {
      historyService.clearHistory()

      res.status(200).json({
        success: true,
        data: {
          historySize: 0,
        },
        message: "History cleared successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to clear history",
      })
    }
  }

  /**
   * GET /api/history/peek - Peek at most recent play without removing
   * Time Complexity: O(1)
   */
  async peekLastPlay(req, res) {
    try {
      const lastPlay = historyService.peekLastPlay()

      if (!lastPlay) {
        return res.status(404).json({
          success: false,
          message: "No songs in history",
        })
      }

      res.status(200).json({
        success: true,
        data: {
          lastPlay,
          historySize: historyService.size(),
        },
        message: "Last play retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to peek at last play",
      })
    }
  }
}

export default new HistoryController()
