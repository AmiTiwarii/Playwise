import { sortService } from "../services/index.js"

/**
 * Sort Controller - Handles playlist sorting using various algorithms
 * Implements Merge Sort, Quick Sort, and Native Sort with performance comparison
 */
class SortController {
  /**
   * GET /api/sort - Sort playlist by specified criteria and algorithm
   * Time Complexity: Varies by algorithm (O(n log n) for most)
   */
  async sortPlaylist(req, res) {
    try {
      const { by = "title", algorithm = "merge", reverse = false, compare = false } = req.query

      const reverseFlag = reverse === "true" || reverse === true
      const compareFlag = compare === "true" || compare === true

      // Validate sort criteria
      const validCriteria = [
        "title",
        "artist",
        "duration",
        "duration_desc",
        "rating",
        "recent",
        "recently_added",
        "play_count",
        "recently_played",
      ]
      if (!validCriteria.includes(by.toLowerCase())) {
        return res.status(400).json({
          success: false,
          error: `Invalid sort criteria. Valid options: ${validCriteria.join(", ")}`,
          message: "Invalid sort criteria",
        })
      }

      // Validate algorithm
      const validAlgorithms = ["merge", "quick", "native"]
      if (!validAlgorithms.includes(algorithm.toLowerCase())) {
        return res.status(400).json({
          success: false,
          error: `Invalid algorithm. Valid options: ${validAlgorithms.join(", ")}`,
          message: "Invalid sorting algorithm",
        })
      }

      let result

      if (compareFlag) {
        // Compare all algorithms
        result = sortService.compareAlgorithms(by.toLowerCase())
      } else {
        // Use specific algorithm
        result = sortService.sortPlaylist(algorithm.toLowerCase(), by.toLowerCase(), reverseFlag)
      }

      res.status(200).json({
        success: true,
        data: result,
        message: compareFlag ? "Algorithm comparison completed successfully" : "Playlist sorted successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to sort playlist",
      })
    }
  }

  /**
   * GET /api/sort/criteria - Get available sort criteria
   * Time Complexity: O(1)
   */
  async getSortCriteria(req, res) {
    try {
      const criteria = sortService.getAvailableCriteria()

      res.status(200).json({
        success: true,
        data: {
          criteria,
          count: criteria.length,
        },
        message: "Sort criteria retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve sort criteria",
      })
    }
  }

  /**
   * GET /api/sort/algorithms - Get available sorting algorithms
   * Time Complexity: O(1)
   */
  async getSortAlgorithms(req, res) {
    try {
      const algorithms = sortService.getAvailableAlgorithms()

      res.status(200).json({
        success: true,
        data: {
          algorithms,
          count: algorithms.length,
        },
        message: "Sort algorithms retrieved successfully",
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
        message: "Failed to retrieve sort algorithms",
      })
    }
  }

  /**
   * POST /api/sort/compare - Compare all sorting algorithms
   * Time Complexity: O(3 * n log n) - runs all three algorithms
   */
  async compareAlgorithms(req, res) {
    try {
      const { criteria = "title" } = req.body

      // Validate criteria
      const validCriteria = [
        "title",
        "artist",
        "duration",
        "duration_desc",
        "rating",
        "recent",
        "recently_added",
        "play_count",
        "recently_played",
      ]
      if (!validCriteria.includes(criteria.toLowerCase())) {
        return res.status(400).json({
          success: false,
          error: `Invalid sort criteria. Valid options: ${validCriteria.join(", ")}`,
          message: "Invalid sort criteria",
        })
      }

      const comparison = sortService.compareAlgorithms(criteria.toLowerCase())

      res.status(200).json({
        success: true,
        data: comparison,
        message: "Algorithm comparison completed successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to compare algorithms",
      })
    }
  }

  /**
   * POST /api/sort/custom - Sort with custom songs array
   * Time Complexity: Varies by algorithm
   */
  async sortCustom(req, res) {
    try {
      const { songs, criteria = "title", algorithm = "merge", reverse = false } = req.body

      if (!Array.isArray(songs) || songs.length === 0) {
        return res.status(400).json({
          success: false,
          error: "Songs array is required and must not be empty",
          message: "Invalid songs data",
        })
      }

      // Validate criteria
      const validCriteria = [
        "title",
        "artist",
        "duration",
        "duration_desc",
        "rating",
        "recent",
        "recently_added",
        "play_count",
        "recently_played",
      ]
      if (!validCriteria.includes(criteria.toLowerCase())) {
        return res.status(400).json({
          success: false,
          error: `Invalid sort criteria. Valid options: ${validCriteria.join(", ")}`,
          message: "Invalid sort criteria",
        })
      }

      // Validate algorithm
      const validAlgorithms = ["merge", "quick", "native"]
      if (!validAlgorithms.includes(algorithm.toLowerCase())) {
        return res.status(400).json({
          success: false,
          error: `Invalid algorithm. Valid options: ${validAlgorithms.join(", ")}`,
          message: "Invalid sorting algorithm",
        })
      }

      const result = sortService.sortCustomSongs(songs, algorithm.toLowerCase(), criteria.toLowerCase(), reverse)

      res.status(200).json({
        success: true,
        data: result,
        message: "Custom songs sorted successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to sort custom songs",
      })
    }
  }

  /**
   * GET /api/sort/performance - Get sorting performance metrics
   * Time Complexity: O(3 * n log n) - benchmarks all algorithms
   */
  async getPerformanceMetrics(req, res) {
    try {
      const { criteria = "title", sampleSize = 100 } = req.query

      const sampleSizeNum = Number.parseInt(sampleSize)

      if (isNaN(sampleSizeNum) || sampleSizeNum < 10 || sampleSizeNum > 10000) {
        return res.status(400).json({
          success: false,
          error: "Sample size must be between 10 and 10000",
          message: "Invalid sample size parameter",
        })
      }

      // Validate criteria
      const validCriteria = [
        "title",
        "artist",
        "duration",
        "duration_desc",
        "rating",
        "recent",
        "recently_added",
        "play_count",
        "recently_played",
      ]
      if (!validCriteria.includes(criteria.toLowerCase())) {
        return res.status(400).json({
          success: false,
          error: `Invalid sort criteria. Valid options: ${validCriteria.join(", ")}`,
          message: "Invalid sort criteria",
        })
      }

      const metrics = sortService.getPerformanceMetrics(criteria.toLowerCase(), sampleSizeNum)

      res.status(200).json({
        success: true,
        data: metrics,
        message: "Performance metrics retrieved successfully",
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
   * POST /api/sort/apply - Apply sort result to actual playlist
   * Time Complexity: O(n)
   */
  async applySortToPlaylist(req, res) {
    try {
      const { sortedSongs } = req.body

      if (!Array.isArray(sortedSongs)) {
        return res.status(400).json({
          success: false,
          error: "Sorted songs array is required",
          message: "Invalid sorted songs data",
        })
      }

      const result = sortService.applySortToPlaylist(sortedSongs)

      res.status(200).json({
        success: true,
        data: result,
        message: "Sort applied to playlist successfully",
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
        message: "Failed to apply sort to playlist",
      })
    }
  }
}

export default new SortController()
