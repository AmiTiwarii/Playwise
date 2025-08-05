import express from "express"
import historyController from "../controllers/historyController.js"

const router = express.Router()

/**
 * History Routes - Stack based playback history management
 */

// GET /api/history - Get playback history
router.get("/", historyController.getHistory)

// POST /api/history/play - Add song to playback history
router.post("/play", historyController.playSong)

// POST /api/history/undo - Undo last play (pop from history)
router.post("/undo", historyController.undoLastPlay)

// GET /api/history/recent - Get recent plays
router.get("/recent", historyController.getRecentPlays)

// GET /api/history/stats - Get history statistics
router.get("/stats", historyController.getHistoryStats)

// DELETE /api/history/clear - Clear all history
router.delete("/clear", historyController.clearHistory)

// GET /api/history/peek - Peek at most recent play without removing
router.get("/peek", historyController.peekLastPlay)

export default router
