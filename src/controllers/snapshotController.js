import { snapshotService } from "../services/index.js"

/**
 * Snapshot Controller - Handles system snapshot and analytics
 * Provides real-time dashboard data and system statistics
 */
class SnapshotController {
  /**
   * GET /api/snapshot - Get complete system snapshot
   * Time Complexity: O(n) where n is total number of songs across all systems
   */
  async getSystemSnapshot(req, res) {
    try {
      const snapshot = snapshotService.getCompleteSnapshot()

      res.status(200).json({
        success: true,
        data: snapshot,
        message: "System snapshot retrieved successfully",
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve system snapshot",
      })
    }
  }

  /**
   * GET /api/snapshot/dashboard - Get dashboard-specific data
   * Time Complexity: O(n)
   */
  async getDashboardData(req, res) {
    try {
      const dashboardData = snapshotService.getDashboardData()

      res.status(200).json({
        success: true,
        data: dashboardData,
        message: "Dashboard data retrieved successfully",
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve dashboard data",
      })
    }
  }

  /**
   * GET /api/snapshot/top-songs - Get top longest songs
   * Time Complexity: O(n log n) for sorting
   */
  async getTopLongestSongs(req, res) {
    try {
      const { limit = 5 } = req.query
      const limitNum = Number.parseInt(limit)

      if (isNaN(limitNum) || limitNum < 1 || limitNum > 50) {
        return res.status(400).json({
          success: false,
          error: "Limit must be between 1 and 50",
          message: "Invalid limit parameter",
        })
      }

      const topSongs = snapshotService.getTopLongestSongs(limitNum)

      res.status(200).json({
        success: true,
        data: {
          songs: topSongs,
          count: topSongs.length,
          requestedLimit: limitNum,
        },
        message: "Top longest songs retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve top longest songs",
      })
    }
  }

  /**
   * GET /api/snapshot/recent-plays - Get most recently played songs
   * Time Complexity: O(n)
   */
  async getRecentlyPlayed(req, res) {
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

      const recentPlays = snapshotService.getRecentlyPlayed(limitNum)

      res.status(200).json({
        success: true,
        data: {
          songs: recentPlays,
          count: recentPlays.length,
          requestedLimit: limitNum,
        },
        message: "Recently played songs retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve recently played songs",
      })
    }
  }

  /**
   * GET /api/snapshot/rating-distribution - Get song count per rating
   * Time Complexity: O(n)
   */
  async getRatingDistribution(req, res) {
    try {
      const distribution = snapshotService.getRatingDistribution()

      res.status(200).json({
        success: true,
        data: distribution,
        message: "Rating distribution retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve rating distribution",
      })
    }
  }

  /**
   * GET /api/snapshot/performance - Get system performance metrics
   * Time Complexity: O(n)
   */
  async getPerformanceMetrics(req, res) {
    try {
      const metrics = snapshotService.getPerformanceMetrics()

      res.status(200).json({
        success: true,
        data: metrics,
        message: "Performance metrics retrieved successfully",
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve performance metrics",
      })
    }
  }

  /**
   * GET /api/snapshot/analytics - Get detailed analytics
   * Time Complexity: O(n log n) for complex aggregations
   */
  async getAnalytics(req, res) {
    try {
      const { timeRange = "7d", includeCharts = false } = req.query

      const validTimeRanges = ["1d", "7d", "30d", "90d", "all"]
      if (!validTimeRanges.includes(timeRange)) {
        return res.status(400).json({
          success: false,
          error: `Invalid time range. Valid options: ${validTimeRanges.join(", ")}`,
          message: "Invalid time range parameter",
        })
      }

      const includeChartsFlag = includeCharts === "true" || includeCharts === true
      const analytics = snapshotService.getAnalytics(timeRange, includeChartsFlag)

      res.status(200).json({
        success: true,
        data: analytics,
        message: "Analytics retrieved successfully",
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve analytics",
      })
    }
  }

  /**
   * GET /api/snapshot/health - Get system health status
   * Time Complexity: O(1)
   */
  async getSystemHealth(req, res) {
    try {
      const health = snapshotService.getSystemHealth()

      const statusCode = health.status === "healthy" ? 200 : health.status === "warning" ? 200 : 503

      res.status(statusCode).json({
        success: health.status !== "critical",
        data: health,
        message: `System status: ${health.status}`,
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve system health",
      })
    }
  }

  /**
   * GET /api/snapshot/memory-usage - Get memory usage statistics
   * Time Complexity: O(n)
   */
  async getMemoryUsage(req, res) {
    try {
      const memoryUsage = snapshotService.getMemoryUsage()

      res.status(200).json({
        success: true,
        data: memoryUsage,
        message: "Memory usage statistics retrieved successfully",
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve memory usage statistics",
      })
    }
  }

  /**
   * POST /api/snapshot/refresh - Force refresh all cached data
   * Time Complexity: O(n)
   */
  async refreshSnapshot(req, res) {
    try {
      const refreshResult = snapshotService.refreshSnapshot()

      res.status(200).json({
        success: true,
        data: refreshResult,
        message: "System snapshot refreshed successfully",
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to refresh system snapshot",
      })
    }
  }

  /**
   * GET /api/snapshot/export - Export snapshot data
   * Time Complexity: O(n)
   */
  async exportSnapshot(req, res) {
    try {
      const { format = "json" } = req.query

      const validFormats = ["json", "csv"]
      if (!validFormats.includes(format.toLowerCase())) {
        return res.status(400).json({
          success: false,
          error: `Invalid format. Valid options: ${validFormats.join(", ")}`,
          message: "Invalid export format",
        })
      }

      const exportData = snapshotService.exportSnapshot(format.toLowerCase())

      if (format.toLowerCase() === "csv") {
        res.setHeader("Content-Type", "text/csv")
        res.setHeader("Content-Disposition", 'attachment; filename="playwise-snapshot.csv"')
      } else {
        res.setHeader("Content-Type", "application/json")
        res.setHeader("Content-Disposition", 'attachment; filename="playwise-snapshot.json"')
      }

      res.status(200).send(exportData)
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to export snapshot data",
      })
    }
  }
}

export default new SnapshotController()
