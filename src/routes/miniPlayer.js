import express from "express"
import miniPlayerController from "../controllers/miniPlayerController.js"

const router = express.Router()

/**
 * Mini Player Routes - Queue based mini player functionality
 */

// GET /api/mini-player - Get current mini player queue
router.get("/", miniPlayerController.getMiniPlayer)

// POST /api/mini-player/play - Simulate playing next song (dequeue)
router.post("/play", miniPlayerController.playNext)

// POST /api/mini-player/add - Add song to mini player queue
router.post("/add", miniPlayerController.addToQueue)

// POST /api/mini-player/add-batch - Add multiple songs to queue
router.post("/add-batch", miniPlayerController.addBatchToQueue)

// DELETE /api/mini-player/:songId - Remove specific song from queue
router.delete("/:songId", miniPlayerController.removeFromQueue)

// POST /api/mini-player/shuffle - Shuffle the queue
router.post("/shuffle", miniPlayerController.shuffleQueue)

// DELETE /api/mini-player/clear - Clear entire queue
router.delete("/clear", miniPlayerController.clearQueue)

// GET /api/mini-player/peek - Peek at next song without playing
router.get("/peek", miniPlayerController.peekNext)

// GET /api/mini-player/stats - Get mini player statistics
router.get("/stats", miniPlayerController.getStats)

// POST /api/mini-player/load-from-playlist - Load songs from main playlist
router.post("/load-from-playlist", miniPlayerController.loadFromPlaylist)

// POST /api/mini-player/preload - Preload next songs based on current playing
router.post("/preload", miniPlayerController.preloadNext)

export default router
