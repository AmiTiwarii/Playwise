import express from "express"
import sortController from "../controllers/sortController.js"

const router = express.Router()

/**
 * Sort Routes - Multiple sorting algorithms for playlist management
 */

// GET /api/sort - Sort playlist by specified criteria and algorithm
router.get("/", sortController.sortPlaylist)

// GET /api/sort/criteria - Get available sort criteria
router.get("/criteria", sortController.getSortCriteria)

// GET /api/sort/algorithms - Get available sorting algorithms
router.get("/algorithms", sortController.getSortAlgorithms)

// POST /api/sort/compare - Compare all sorting algorithms
router.post("/compare", sortController.compareAlgorithms)

// POST /api/sort/custom - Sort with custom songs array
router.post("/custom", sortController.sortCustom)

// GET /api/sort/performance - Get sorting performance metrics
router.get("/performance", sortController.getPerformanceMetrics)

// POST /api/sort/apply - Apply sort result to actual playlist
router.post("/apply", sortController.applySortToPlaylist)

export default router
