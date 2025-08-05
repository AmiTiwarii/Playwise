import { miniPlayerService } from "../services/index.js"
import Song from "../models/Song.js"

/**
 * Mini Player Controller - Handles queue-based mini player functionality
 * Uses Queue data structure for FIFO song management
 */
class MiniPlayerController {
  /**
   * GET /api/mini-player - Get current mini player queue
   * Time Complexity: O(n) where n is queue size
   */
  async getMiniPlayer(req, res) {
    try {
      const { limit = 5 } = req.query
      const limitNum = Number.parseInt(limit)

      if (isNaN(limitNum) || limitNum < 1 || limitNum > 20) {
        return res.status(400).json({
          success: false,
          error: "Limit must be between 1 and 20",
          message: "Invalid limit parameter",
        })
      }

      const queue = miniPlayerService.getQueue(limitNum)
      const stats = miniPlayerService.getStats()

      res.status(200).json({
        success: true,
        data: {
          queue,
          stats,
          queueSize: queue.length,
          requestedLimit: limitNum,
        },
        message: "Mini player queue retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve mini player queue",
      })
    }
  }

  /**
   * POST /api/mini-player/play - Simulate playing next song (dequeue)
   * Time Complexity: O(1)
   */
  async playNext(req, res) {
    try {
      const playedSong = miniPlayerService.playNext()

      if (!playedSong) {
        return res.status(404).json({
          success: false,
          message: "No songs in queue to play",
        })
      }

      const remainingQueue = miniPlayerService.getQueue(5)

      res.status(200).json({
        success: true,
        data: {
          playedSong,
          remainingQueue,
          queueSize: remainingQueue.length,
        },
        message: "Song played successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to play next song",
      })
    }
  }

  /**
   * POST /api/mini-player/add - Add song to mini player queue
   * Time Complexity: O(1)
   */
  async addToQueue(req, res) {
    try {
      const { song } = req.body

      if (!song || !song.title || !song.artist) {
        return res.status(400).json({
          success: false,
          error: "Song with title and artist is required",
          message: "Invalid song data",
        })
      }

      const songObj = Song.fromFrontendData(song)
      const addedSong = miniPlayerService.addToQueue(songObj)
      const currentQueue = miniPlayerService.getQueue(10)

      res.status(201).json({
        success: true,
        data: {
          addedSong: addedSong.toJSON(),
          currentQueue,
          queueSize: currentQueue.length,
        },
        message: "Song added to mini player queue successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to add song to queue",
      })
    }
  }

  /**
   * POST /api/mini-player/add-batch - Add multiple songs to queue
   * Time Complexity: O(n) where n is number of songs
   */
  async addBatchToQueue(req, res) {
    try {
      const { songs } = req.body

      if (!Array.isArray(songs) || songs.length === 0) {
        return res.status(400).json({
          success: false,
          error: "Songs array is required and must not be empty",
          message: "Invalid songs data",
        })
      }

      if (songs.length > 50) {
        return res.status(400).json({
          success: false,
          error: "Cannot add more than 50 songs at once",
          message: "Batch size too large",
        })
      }

      const songObjects = songs.map((songData) => Song.fromFrontendData(songData))
      const addedSongs = miniPlayerService.addBatchToQueue(songObjects)
      const currentQueue = miniPlayerService.getQueue(10)

      res.status(201).json({
        success: true,
        data: {
          addedSongs: addedSongs.map((song) => song.toJSON()),
          addedCount: addedSongs.length,
          currentQueue,
          queueSize: currentQueue.length,
        },
        message: `${addedSongs.length} songs added to mini player queue successfully`,
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to add songs to queue",
      })
    }
  }

  /**
   * DELETE /api/mini-player/:songId - Remove specific song from queue
   * Time Complexity: O(n)
   */
  async removeFromQueue(req, res) {
    try {
      const { songId } = req.params

      if (!songId) {
        return res.status(400).json({
          success: false,
          error: "Song ID is required",
          message: "Invalid song ID parameter",
        })
      }

      const removedSong = miniPlayerService.removeFromQueue(songId)

      if (!removedSong) {
        return res.status(404).json({
          success: false,
          message: "Song not found in queue",
        })
      }

      const currentQueue = miniPlayerService.getQueue(10)

      res.status(200).json({
        success: true,
        data: {
          removedSong,
          currentQueue,
          queueSize: currentQueue.length,
        },
        message: "Song removed from queue successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to remove song from queue",
      })
    }
  }

  /**
   * POST /api/mini-player/shuffle - Shuffle the queue
   * Time Complexity: O(n)
   */
  async shuffleQueue(req, res) {
    try {
      miniPlayerService.shuffleQueue()
      const shuffledQueue = miniPlayerService.getQueue(10)

      res.status(200).json({
        success: true,
        data: {
          shuffledQueue,
          queueSize: shuffledQueue.length,
        },
        message: "Queue shuffled successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to shuffle queue",
      })
    }
  }

  /**
   * DELETE /api/mini-player/clear - Clear entire queue
   * Time Complexity: O(1)
   */
  async clearQueue(req, res) {
    try {
      miniPlayerService.clearQueue()

      res.status(200).json({
        success: true,
        data: {
          queueSize: 0,
        },
        message: "Queue cleared successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to clear queue",
      })
    }
  }

  /**
   * GET /api/mini-player/peek - Peek at next song without playing
   * Time Complexity: O(1)
   */
  async peekNext(req, res) {
    try {
      const nextSong = miniPlayerService.peekNext()

      if (!nextSong) {
        return res.status(404).json({
          success: false,
          message: "No songs in queue",
        })
      }

      res.status(200).json({
        success: true,
        data: {
          nextSong,
          queueSize: miniPlayerService.getQueueSize(),
        },
        message: "Next song retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to peek at next song",
      })
    }
  }

  /**
   * GET /api/mini-player/stats - Get mini player statistics
   * Time Complexity: O(n)
   */
  async getStats(req, res) {
    try {
      const stats = miniPlayerService.getStats()

      res.status(200).json({
        success: true,
        data: stats,
        message: "Mini player statistics retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve mini player statistics",
      })
    }
  }

  /**
   * POST /api/mini-player/load-from-playlist - Load songs from main playlist
   * Time Complexity: O(n)
   */
  async loadFromPlaylist(req, res) {
    try {
      const { startIndex = 0, count = 5, shuffle = false } = req.body

      const startIndexNum = Number.parseInt(startIndex)
      const countNum = Number.parseInt(count)
      const shuffleFlag = shuffle === true || shuffle === "true"

      if (isNaN(startIndexNum) || startIndexNum < 0) {
        return res.status(400).json({
          success: false,
          error: "Start index must be non-negative",
          message: "Invalid start index parameter",
        })
      }

      if (isNaN(countNum) || countNum < 1 || countNum > 20) {
        return res.status(400).json({
          success: false,
          error: "Count must be between 1 and 20",
          message: "Invalid count parameter",
        })
      }

      const loadedSongs = miniPlayerService.loadFromPlaylist(startIndexNum, countNum, shuffleFlag)
      const currentQueue = miniPlayerService.getQueue(10)

      res.status(200).json({
        success: true,
        data: {
          loadedSongs: loadedSongs.map((song) => song.toJSON()),
          loadedCount: loadedSongs.length,
          currentQueue,
          queueSize: currentQueue.length,
          shuffled: shuffleFlag,
        },
        message: `${loadedSongs.length} songs loaded from playlist successfully`,
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to load songs from playlist",
      })
    }
  }

  /**
   * POST /api/mini-player/preload - Preload next songs based on current playing
   * Time Complexity: O(n)
   */
  async preloadNext(req, res) {
    try {
      const { currentSongId, preloadCount = 3 } = req.body

      if (!currentSongId) {
        return res.status(400).json({
          success: false,
          error: "Current song ID is required",
          message: "Invalid current song ID",
        })
      }

      const preloadCountNum = Number.parseInt(preloadCount)

      if (isNaN(preloadCountNum) || preloadCountNum < 1 || preloadCountNum > 10) {
        return res.status(400).json({
          success: false,
          error: "Preload count must be between 1 and 10",
          message: "Invalid preload count parameter",
        })
      }

      const preloadedSongs = miniPlayerService.preloadNext(currentSongId, preloadCountNum)
      const currentQueue = miniPlayerService.getQueue(10)

      res.status(200).json({
        success: true,
        data: {
          preloadedSongs: preloadedSongs.map((song) => song.toJSON()),
          preloadedCount: preloadedSongs.length,
          currentQueue,
          queueSize: currentQueue.length,
        },
        message: `${preloadedSongs.length} songs preloaded successfully`,
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to preload songs",
      })
    }
  }
}

export default new MiniPlayerController()
