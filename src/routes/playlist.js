import express from "express"
import playlistController from "../controllers/playlistController.js"

const router = express.Router()

/**
 * Playlist Routes - Doubly Linked List based playlist management
 */

// GET /api/playlist - Get entire playlist
router.get("/", playlistController.getPlaylist)

// POST /api/playlist/add - Add song to playlist
router.post("/add", playlistController.addSong)

// DELETE /api/playlist/:index - Remove song at specific index
router.delete("/:index", playlistController.removeSong)

// POST /api/playlist/move - Move song from one position to another
router.post("/move", playlistController.moveSong)

// POST /api/playlist/reverse - Reverse entire playlist
router.post("/reverse", playlistController.reversePlaylist)

// POST /api/playlist/merge-alternate - Merge two playlists alternately
router.post("/merge-alternate", playlistController.mergePlaylistsAlternate)

// DELETE /api/playlist/clear - Clear entire playlist
router.delete("/clear", playlistController.clearPlaylist)

// GET /api/playlist/stats - Get playlist statistics
router.get("/stats", playlistController.getPlaylistStats)

export default router
