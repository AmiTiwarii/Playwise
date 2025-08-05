import express from "express"
import snapshotController from "../controllers/snapshotController.js"
import { snapshotService } from '../services/index.js'

const router = express.Router()

/**
 * Snapshot Routes - System analytics and dashboard data
 */

// GET /api/snapshot - Get complete system snapshot
router.get("/", snapshotController.getSystemSnapshot)

// GET /api/snapshot/dashboard - Get dashboard-specific data
router.get("/dashboard", snapshotController.getDashboardData)

// GET /api/snapshot/top-songs - Get top longest songs
router.get("/top-songs", snapshotController.getTopLongestSongs)

// GET /api/snapshot/recent-plays - Get most recently played songs
router.get("/recent-plays", snapshotController.getRecentlyPlayed)

// GET /api/snapshot/rating-distribution - Get song count per rating
router.get("/rating-distribution", snapshotController.getRatingDistribution)

// GET /api/snapshot/performance - Get system performance metrics
router.get("/performance", snapshotController.getPerformanceMetrics)

// GET /api/snapshot/analytics - Get detailed analytics
router.get("/analytics", snapshotController.getAnalytics)

// GET /api/snapshot/health - Get system health status
router.get("/health", snapshotController.getSystemHealth)

// GET /api/snapshot/memory-usage - Get memory usage statistics
router.get("/memory-usage", snapshotController.getMemoryUsage)

// POST /api/snapshot/refresh - Force refresh all cached data
router.post("/refresh", snapshotController.refreshSnapshot)

// GET /api/snapshot/export - Export snapshot data
router.get("/export", snapshotController.exportSnapshot)

router.get('/dashboard/stats', async (req, res) => {
  try {
    const stats = await snapshotService.getDashboardData()
    res.json({
      success: true,
      data: stats
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

export default router
