import express from "express"
import lookupController from "../controllers/lookupController.js"

const router = express.Router()

/**
 * Lookup Routes - HashMap based instant song lookup
 */

// GET /api/lookup/:query - Lookup song by ID, title, or artist-title
router.get("/:query", lookupController.lookupSong)

// GET /api/lookup/search/title - Search songs by partial title
router.get("/search/title", lookupController.searchByTitle)

// GET /api/lookup/search/artist - Search songs by artist
router.get("/search/artist", lookupController.searchByArtist)

// GET /api/lookup/search/advanced - Advanced search with multiple criteria
router.get("/search/advanced", lookupController.advancedSearch)

// GET /api/lookup/all - Get all songs in lookup system
router.get("/all", lookupController.getAllSongs)

// GET /api/lookup/stats - Get lookup system statistics
router.get("/stats", lookupController.getLookupStats)

// POST /api/lookup/sync - Sync lookup system with playlist
router.post("/sync", lookupController.syncWithPlaylist)

// GET /api/lookup/suggestions - Get search suggestions
router.get("/suggestions", lookupController.getSearchSuggestions)

export default router
