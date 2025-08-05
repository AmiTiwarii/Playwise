import Song from '../models/Song.js'
import { playlistService } from "../services/index.js"

/**
 * Playlist Controller - Handles all playlist-related HTTP requests
 * Uses Doubly Linked List for efficient playlist management
 */
class PlaylistController {
  /**
   * GET /api/playlist - Get entire playlist
   * Time Complexity: O(n)
   */
  async getPlaylist(req, res) {
    try {
      const playlist = playlistService.getPlaylist()

      res.status(200).json({
        success: true,
        data: {
          songs: playlist,
          count: playlistService.getSize(),
          totalDuration: playlistService.getTotalDuration(),
          isEmpty: playlistService.isEmpty(),
        },
        message: "Playlist retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve playlist",
      })
    }
  }

  /**
   * POST /api/playlist/add - Add song to playlist
   * Time Complexity: O(1) for append, O(n) for insert at position
   */
  async addSong(req, res) {
    try {
      const { song, position } = req.body

      if (!song || !song.title || !song.artist) {
        return res.status(400).json({
          success: false,
          error: "Song title and artist are required",
          message: "Invalid song data",
        })
      }

      const newSong = Song.fromFrontendData(song)
      let addedSong

      if (position !== undefined && position >= 0) {
        addedSong = playlistService.insertAt(position, newSong)
      } else {
        addedSong = playlistService.addSong(newSong)
      }

      res.status(201).json({
        success: true,
        data: {
          song: addedSong.toJSON(),
          position: position || playlistService.getSize() - 1,
          playlistSize: playlistService.getSize(),
        },
        message: "Song added to playlist successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to add song to playlist",
      })
    }
  }

  /**
   * DELETE /api/playlist/:index - Remove song at specific index
   * Time Complexity: O(n)
   */
  async removeSong(req, res) {
    try {
      const index = Number.parseInt(req.params.index)

      if (isNaN(index) || index < 0) {
        return res.status(400).json({
          success: false,
          error: "Invalid index provided",
          message: "Index must be a non-negative number",
        })
      }

      const removedSong = playlistService.removeSong(index)

      res.status(200).json({
        success: true,
        data: {
          removedSong: removedSong.toJSON(),
          playlistSize: playlistService.getSize(),
        },
        message: "Song removed from playlist successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to remove song from playlist",
      })
    }
  }

  /**
   * POST /api/playlist/move - Move song from one position to another
   * Time Complexity: O(n)
   */
  async moveSong(req, res) {
    try {
      const { fromIndex, toIndex } = req.body

      if (typeof fromIndex !== "number" || typeof toIndex !== "number" || fromIndex < 0 || toIndex < 0) {
        return res.status(400).json({
          success: false,
          error: "Valid fromIndex and toIndex are required",
          message: "Both indices must be non-negative numbers",
        })
      }

      playlistService.moveSong(fromIndex, toIndex)

      res.status(200).json({
        success: true,
        data: {
          fromIndex,
          toIndex,
          playlistSize: playlistService.getSize(),
        },
        message: "Song moved successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to move song",
      })
    }
  }

  /**
   * POST /api/playlist/reverse - Reverse entire playlist
   * Time Complexity: O(n)
   */
  async reversePlaylist(req, res) {
    try {
      playlistService.reversePlaylist()

      res.status(200).json({
        success: true,
        data: {
          playlistSize: playlistService.getSize(),
        },
        message: "Playlist reversed successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to reverse playlist",
      })
    }
  }

  /**
   * POST /api/playlist/merge-alternate - Merge two playlists alternately
   * Time Complexity: O(n + m) where n, m are playlist sizes
   */
  async mergePlaylistsAlternate(req, res) {
    try {
      const { playlist2 } = req.body

      if (!Array.isArray(playlist2)) {
        return res.status(400).json({
          success: false,
          error: "playlist2 must be an array of songs",
          message: "Invalid playlist data",
        })
      }

      // Convert playlist2 to songs
      const songs2 = playlist2.map((songData) => Song.fromFrontendData(songData))

      const mergedPlaylist = playlistService.mergeAlternate(songs2)

      res.status(200).json({
        success: true,
        data: {
          mergedPlaylist,
          originalSize: playlistService.getSize() - songs2.length,
          mergedSize: songs2.length,
          totalSize: playlistService.getSize(),
        },
        message: "Playlists merged alternately successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to merge playlists",
      })
    }
  }

  /**
   * DELETE /api/playlist/clear - Clear entire playlist
   * Time Complexity: O(1)
   */
  async clearPlaylist(req, res) {
    try {
      playlistService.clearPlaylist()

      res.status(200).json({
        success: true,
        data: {
          playlistSize: 0,
        },
        message: "Playlist cleared successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to clear playlist",
      })
    }
  }

  /**
   * GET /api/playlist/stats - Get playlist statistics
   * Time Complexity: O(n)
   */
  async getPlaylistStats(req, res) {
    try {
      const stats = playlistService.getStats()

      res.status(200).json({
        success: true,
        data: stats,
        message: "Playlist statistics retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve playlist statistics",
      })
    }
  }
}

export default new PlaylistController()
