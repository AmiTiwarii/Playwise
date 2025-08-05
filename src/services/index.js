import DoublyLinkedList from "./DoublyLinkedList.js"
import Stack from "./Stack.js"
import BinarySearchTree from "./BinarySearchTree.js"
import HashMap from "./HashMap.js"
import Queue from "./Queue.js"
import { SortingEngine } from "../utils/sortingAlgorithms.js"
import Song from "../models/Song.js"

/**
 * Service Layer - Centralized business logic and data structure management
 * Provides high-level operations that controllers can use
 */

// Initialize core data structures
const playlist = new DoublyLinkedList()
const playbackHistory = new Stack(100)
const songRatings = new BinarySearchTree()
const songLookup = new HashMap(64)
const miniPlayerQueue = new Queue(10)

/**
 * Playlist Service - Manages playlist operations using Doubly Linked List
 */
class PlaylistService {
  addSong(song) {
    const addedSong = playlist.append(song)
    // Sync with lookup system
    songLookup.addSong(addedSong)
    return addedSong
  }

  insertAt(index, song) {
    const insertedSong = playlist.insertAt(index, song)
    songLookup.addSong(insertedSong)
    return insertedSong
  }

  removeSong(index) {
    const removedSong = playlist.removeAt(index)
    songLookup.removeSong(removedSong)
    return removedSong
  }

  moveSong(fromIndex, toIndex) {
    playlist.move(fromIndex, toIndex)
  }

  reversePlaylist() {
    playlist.reverse()
  }

  getPlaylist() {
    return playlist.toArray()
  }

  getSize() {
    return playlist.getSize()
  }

  isEmpty() {
    return playlist.isEmpty()
  }

  clearPlaylist() {
    playlist.clear()
    songLookup.clear()
  }

  getTotalDuration() {
    const songs = playlist.toArray()
    return songs.reduce((total, song) => total + (song.duration || 0), 0)
  }

  mergeAlternate(songs2) {
    // Create temporary linked list for second playlist
    const tempList = new DoublyLinkedList()
    songs2.forEach((song) => tempList.append(song))

    // Merge alternately
    const mergedSongs = []
    let current1 = playlist.head
    let current2 = tempList.head

    while (current1 || current2) {
      if (current1) {
        mergedSongs.push(current1.song)
        current1 = current1.next
      }
      if (current2) {
        mergedSongs.push(current2.song)
        current2 = current2.next
      }
    }

    // Rebuild playlist with merged songs
    playlist.clear()
    songLookup.clear()
    mergedSongs.forEach((song) => {
      playlist.append(song)
      songLookup.addSong(song)
    })

    return mergedSongs.map((song) => song.toJSON())
  }

  getStats() {
    const songs = playlist.toArray()
    const totalDuration = this.getTotalDuration()

    return {
      totalSongs: songs.length,
      totalDuration,
      averageDuration: songs.length > 0 ? (totalDuration / songs.length).toFixed(1) : 0,
      longestSong: songs.reduce((longest, song) => (song.duration > (longest?.duration || 0) ? song : longest), null),
      shortestSong: songs.reduce(
        (shortest, song) => (song.duration < (shortest?.duration || Number.POSITIVE_INFINITY) ? song : shortest),
        null,
      ),
      genres: [...new Set(songs.map((song) => song.genre))],
      artists: [...new Set(songs.map((song) => song.artist))],
    }
  }
}

/**
 * History Service - Manages playback history using Stack
 */
class HistoryService {
  addToHistory(song) {
    return playbackHistory.push(song)
  }

  undoLastPlay() {
    return playbackHistory.pop()
  }

  getAll() {
    return playbackHistory.getAll()
  }

  getRecent(count) {
    return playbackHistory.getRecent(count)
  }

  peekLastPlay() {
    return playbackHistory.peek()
  }

  size() {
    return playbackHistory.size()
  }

  clearHistory() {
    playbackHistory.clear()
  }

  getStats() {
    return playbackHistory.getStats()
  }
}

/**
 * Ratings Service - Manages song ratings using Binary Search Tree
 */
class RatingsService {
  addSong(song) {
    return songRatings.insert(song)
  }

  getSongsByRating(rating) {
    return songRatings.searchByRating(rating)
  }

  getSongsByRatingRange(minRating, maxRating) {
    return songRatings.searchByRatingRange(minRating, maxRating)
  }

  deleteSong(songId) {
    return songRatings.deleteById(songId)
  }

  findSongById(songId) {
    return songRatings.findById(songId)
  }

  getAllSongs() {
    return songRatings.getAllSorted()
  }

  getTopRated(limit) {
    return songRatings.getTopRated(limit)
  }

  getSize() {
    return songRatings.getSize()
  }

  getStats() {
    return songRatings.getRatingStats()
  }

  updateRating(songId, newRating) {
    // Remove old entry and add with new rating
    const song = this.findSongById(songId)
    if (!song) {
      throw new Error("Song not found")
    }

    this.deleteSong(songId)
    song.rating = newRating
    return this.addSong(song)
  }
}

/**
 * Lookup Service - Manages instant lookup using HashMap
 */
class LookupService {
  lookupSong(query) {
    // Try exact ID lookup first
    let song = songLookup.get(query)
    if (song) return song.toJSON()

    // Try lowercase title lookup
    song = songLookup.get(query.toLowerCase())
    if (song) return song.toJSON()

    // Try artist-title combination
    const allSongs = songLookup.getAllSongs()
    const found = allSongs.find(
      (s) =>
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.artist.toLowerCase().includes(query.toLowerCase()) ||
        `${s.artist} ${s.title}`.toLowerCase().includes(query.toLowerCase()),
    )

    return found || null
  }

  searchByTitle(partialTitle, limit = 20) {
    const results = songLookup.searchByPartialTitle(partialTitle)
    return results.slice(0, limit)
  }

  searchByArtist(artistName, limit = 20) {
    const results = songLookup.searchByArtist(artistName)
    return results.slice(0, limit)
  }

  advancedSearch(criteria, limit = 20) {
    const allSongs = songLookup.getAllSongs()

    const filtered = allSongs.filter((song) => {
      let matches = true

      if (criteria.title) {
        matches = matches && song.title.toLowerCase().includes(criteria.title.toLowerCase())
      }
      if (criteria.artist) {
        matches = matches && song.artist.toLowerCase().includes(criteria.artist.toLowerCase())
      }
      if (criteria.genre) {
        matches = matches && song.genre.toLowerCase().includes(criteria.genre.toLowerCase())
      }
      if (criteria.minRating) {
        matches = matches && song.rating >= criteria.minRating
      }
      if (criteria.maxRating) {
        matches = matches && song.rating <= criteria.maxRating
      }
      if (criteria.minDuration) {
        matches = matches && song.duration >= criteria.minDuration
      }
      if (criteria.maxDuration) {
        matches = matches && song.duration <= criteria.maxDuration
      }

      return matches
    })

    return filtered.slice(0, limit)
  }

  getAllSongs() {
    return songLookup.getAllSongs()
  }

  getStats() {
    return songLookup.getStats()
  }

  syncWithPlaylist() {
    // Clear and rebuild lookup from current playlist
    songLookup.clear()
    const playlistSongs = playlist.toArray()

    playlistSongs.forEach((songData) => {
      const song = Song.fromFrontendData(songData)
      songLookup.addSong(song)
    })

    return {
      syncedSongs: playlistSongs.length,
      lookupSize: songLookup.size,
      timestamp: new Date().toISOString(),
    }
  }

  getSuggestions(query, type = "all", limit = 10) {
    const allSongs = songLookup.getAllSongs()
    const suggestions = []

    if (type === "all" || type === "title") {
      const titleMatches = allSongs
        .filter((song) => song.title.toLowerCase().includes(query.toLowerCase()))
        .map((song) => ({ type: "title", value: song.title, song }))
      suggestions.push(...titleMatches)
    }

    if (type === "all" || type === "artist") {
      const artistMatches = [
        ...new Set(
          allSongs.filter((song) => song.artist.toLowerCase().includes(query.toLowerCase())).map((song) => song.artist),
        ),
      ].map((artist) => ({ type: "artist", value: artist }))
      suggestions.push(...artistMatches)
    }

    return suggestions.slice(0, limit)
  }
}

/**
 * Sort Service - Manages playlist sorting using various algorithms
 */
class SortService {
  sortPlaylist(algorithm, criteria, reverse = false) {
    const songs = playlist.toArray().map((songData) => Song.fromFrontendData(songData))
    return SortingEngine.sort(songs, algorithm, criteria, reverse)
  }

  compareAlgorithms(criteria) {
    const songs = playlist.toArray().map((songData) => Song.fromFrontendData(songData))
    return SortingEngine.compareAlgorithms(songs, criteria)
  }

  sortCustomSongs(songs, algorithm, criteria, reverse = false) {
    const songObjects = songs.map((songData) => Song.fromFrontendData(songData))
    return SortingEngine.sort(songObjects, algorithm, criteria, reverse)
  }

  getAvailableCriteria() {
    return SortingEngine.getAvailableCriteria()
  }

  getAvailableAlgorithms() {
    return SortingEngine.getAvailableAlgorithms()
  }

  getPerformanceMetrics(criteria, sampleSize) {
    // Generate sample data for performance testing
    const sampleSongs = []
    for (let i = 0; i < sampleSize; i++) {
      sampleSongs.push(
        new Song({
          title: `Sample Song ${i}`,
          artist: `Artist ${Math.floor(i / 10)}`,
          duration: Math.floor(Math.random() * 300) + 60,
          rating: Math.floor(Math.random() * 5) + 1,
        }),
      )
    }

    return SortingEngine.compareAlgorithms(sampleSongs, criteria)
  }

  applySortToPlaylist(sortedSongs) {
    // Replace current playlist with sorted songs
    playlist.clear()
    songLookup.clear()

    sortedSongs.forEach((songData) => {
      const song = Song.fromFrontendData(songData)
      playlist.append(song)
      songLookup.addSong(song)
    })

    return {
      appliedSongs: sortedSongs.length,
      newPlaylistSize: playlist.getSize(),
      timestamp: new Date().toISOString(),
    }
  }
}

/**
 * Mini Player Service - Manages queue-based mini player
 */
class MiniPlayerService {
  addToQueue(song) {
    return miniPlayerQueue.enqueue(song)
  }

  addBatchToQueue(songs) {
    return miniPlayerQueue.enqueueBatch(songs)
  }

  playNext() {
    return miniPlayerQueue.dequeue()
  }

  peekNext() {
    return miniPlayerQueue.peek()
  }

  getQueue(limit = 5) {
    return miniPlayerQueue.getNext(limit)
  }

  removeFromQueue(songId) {
    return miniPlayerQueue.removeById(songId)
  }

  shuffleQueue() {
    miniPlayerQueue.shuffle()
  }

  clearQueue() {
    miniPlayerQueue.clear()
  }

  getQueueSize() {
    return miniPlayerQueue.getSize()
  }

  getStats() {
    return miniPlayerQueue.getStats()
  }

  loadFromPlaylist(startIndex = 0, count = 5, shuffle = false) {
    const playlistSongs = playlist.toArray()
    const songsToLoad = playlistSongs.slice(startIndex, startIndex + count)

    if (shuffle) {
      // Fisher-Yates shuffle
      for (let i = songsToLoad.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[songsToLoad[i], songsToLoad[j]] = [songsToLoad[j], songsToLoad[i]]
      }
    }

    const loadedSongs = []
    songsToLoad.forEach((songData) => {
      const song = Song.fromFrontendData(songData)
      this.addToQueue(song)
      loadedSongs.push(song)
    })

    return loadedSongs
  }

  preloadNext(currentSongId, preloadCount = 3) {
    // Find current song in playlist
    const playlistSongs = playlist.toArray()
    const currentIndex = playlistSongs.findIndex((song) => song.id === currentSongId)

    if (currentIndex === -1) {
      throw new Error("Current song not found in playlist")
    }

    // Get next songs from playlist
    const nextSongs = playlistSongs.slice(currentIndex + 1, currentIndex + 1 + preloadCount)

    // Clear current queue and add next songs
    this.clearQueue()
    const preloadedSongs = []

    nextSongs.forEach((songData) => {
      const song = Song.fromFrontendData(songData)
      this.addToQueue(song)
      preloadedSongs.push(song)
    })

    return preloadedSongs
  }
}

/**
 * Snapshot Service - Provides system analytics and dashboard data
 */
class SnapshotService {
  getCompleteSnapshot() {
    return {
      playlist: {
        songs: playlistService.getPlaylist(),
        stats: playlistService.getStats(),
      },
      history: {
        recentPlays: historyService.getRecent(10),
        stats: historyService.getStats(),
      },
      ratings: {
        topRated: ratingsService.getTopRated(5),
        stats: ratingsService.getStats(),
      },
      lookup: {
        stats: lookupService.getStats(),
      },
      miniPlayer: {
        queue: miniPlayerService.getQueue(5),
        stats: miniPlayerService.getStats(),
      },
      system: this.getSystemHealth(),
      timestamp: new Date().toISOString(),
    }
  }

  getDashboardData() {
    return { 
      topLongestSongs: this.getTopLongestSongs(5),
      recentlyPlayed: this.getRecentlyPlayed(5),
      ratingDistribution: this.getRatingDistribution(),
      playlistStats: playlistService.getStats(),
      systemHealth: this.getSystemHealth(),
    }
  }

  getTopLongestSongs(limit = 5) {
    const allSongs = playlistService.getPlaylist()
    return allSongs.sort((a, b) => b.duration - a.duration).slice(0, limit)
  }

  getRecentlyPlayed(limit = 10) {
    return historyService.getRecent(limit)
  }

  getRatingDistribution() {
    return ratingsService.getStats()
  }

  getPerformanceMetrics() {
    const memoryUsage = process.memoryUsage()

    return {
      memory: {
        used: Math.round(memoryUsage.heapUsed / 1024 / 1024),
        total: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        external: Math.round(memoryUsage.external / 1024 / 1024),
      },
      dataStructures: {
        playlist: {
          size: playlistService.getSize(),
          memoryEstimate: playlistService.getSize() * 0.5, // KB per song estimate
        },
        history: {
          size: historyService.size(),
          memoryEstimate: historyService.size() * 0.3,
        },
        ratings: {
          size: ratingsService.getSize(),
          memoryEstimate: ratingsService.getSize() * 0.4,
        },
        lookup: {
          ...lookupService.getStats(),
          memoryEstimate: lookupService.getStats().size * 0.6,
        },
        miniPlayer: {
          size: miniPlayerService.getQueueSize(),
          memoryEstimate: miniPlayerService.getQueueSize() * 0.2,
        },
      },
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    }
  }

  getAnalytics(timeRange = "7d", includeCharts = false) {
    const analytics = {
      timeRange,
      summary: {
        totalSongs: playlistService.getSize(),
        totalPlays: historyService.size(),
        averageRating: ratingsService.getStats().averageRating,
        totalDuration: playlistService.getTotalDuration(),
      },
      trends: {
        mostPlayedSongs: this.getRecentlyPlayed(10),
        topRatedSongs: ratingsService.getTopRated(10),
        longestSongs: this.getTopLongestSongs(10),
      },
    }

    if (includeCharts) {
      analytics.charts = {
        ratingDistribution: this.getRatingDistribution(),
        playbackTrends: historyService.getStats(),
        durationDistribution: this._getDurationDistribution(),
      }
    }

    return analytics
  }

  getSystemHealth() {
    const memoryUsage = process.memoryUsage()
    const memoryUsedMB = memoryUsage.heapUsed / 1024 / 1024
    const memoryTotalMB = memoryUsage.heapTotal / 1024 / 1024
    const memoryUsagePercent = (memoryUsedMB / memoryTotalMB) * 100

    let status = "healthy"
    const issues = []

    if (memoryUsagePercent > 90) {
      status = "critical"
      issues.push("High memory usage")
    } else if (memoryUsagePercent > 75) {
      status = "warning"
      issues.push("Elevated memory usage")
    }

    if (playlistService.getSize() > 10000) {
      status = status === "healthy" ? "warning" : status
      issues.push("Large playlist size may impact performance")
    }

    return {
      status,
      issues,
      metrics: {
        memoryUsage: `${memoryUsedMB.toFixed(1)}MB / ${memoryTotalMB.toFixed(1)}MB`,
        memoryUsagePercent: memoryUsagePercent.toFixed(1),
        uptime: process.uptime(),
        dataStructureSizes: {
          playlist: playlistService.getSize(),
          history: historyService.size(),
          ratings: ratingsService.getSize(),
          lookup: lookupService.getStats().size,
          miniPlayer: miniPlayerService.getQueueSize(),
        },
      },
      timestamp: new Date().toISOString(),
    }
  }

  getMemoryUsage() {
    const memoryUsage = process.memoryUsage()

    return {
      heap: {
        used: Math.round(memoryUsage.heapUsed / 1024 / 1024),
        total: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        usagePercent: ((memoryUsage.heapUsed / memoryUsage.heapTotal) * 100).toFixed(1),
      },
      external: Math.round(memoryUsage.external / 1024 / 1024),
      arrayBuffers: Math.round(memoryUsage.arrayBuffers / 1024 / 1024),
      dataStructureBreakdown: {
        playlist: `${(playlistService.getSize() * 0.5).toFixed(1)}KB`,
        history: `${(historyService.size() * 0.3).toFixed(1)}KB`,
        ratings: `${(ratingsService.getSize() * 0.4).toFixed(1)}KB`,
        lookup: `${(lookupService.getStats().size * 0.6).toFixed(1)}KB`,
        miniPlayer: `${(miniPlayerService.getQueueSize() * 0.2).toFixed(1)}KB`,
      },
    }
  }

  refreshSnapshot() {
    // Sync all systems
    const syncResult = lookupService.syncWithPlaylist()

    return {
      refreshed: true,
      syncResult,
      snapshot: this.getCompleteSnapshot(),
      timestamp: new Date().toISOString(),
    }
  }

  exportSnapshot(format = "json") {
    const snapshot = this.getCompleteSnapshot()

    if (format === "csv") {
      // Convert to CSV format
      const songs = snapshot.playlist.songs
      const csvHeader = "ID,Title,Artist,Duration,Rating,Genre,Album,PlayCount\n"
      const csvRows = songs
        .map(
          (song) =>
            `${song.id},"${song.title}","${song.artist}",${song.duration},${song.rating},"${song.genre}","${song.album}",${song.playCount}`,
        )
        .join("\n")

      return csvHeader + csvRows
    }

    return JSON.stringify(snapshot, null, 2)
  }

  _getDurationDistribution() {
    const songs = playlistService.getPlaylist()
    const distribution = {
      "Under 2 min": 0,
      "2-3 min": 0,
      "3-4 min": 0,
      "4-5 min": 0,
      "Over 5 min": 0,
    }

    songs.forEach((song) => {
      const duration = song.duration
      if (duration < 120) distribution["Under 2 min"]++
      else if (duration < 180) distribution["2-3 min"]++
      else if (duration < 240) distribution["3-4 min"]++
      else if (duration < 300) distribution["4-5 min"]++
      else distribution["Over 5 min"]++
    })

    return distribution
  }
}

// Create service instances
export const playlistService = new PlaylistService()
export const historyService = new HistoryService()
export const ratingsService = new RatingsService()
export const lookupService = new LookupService()
export const sortService = new SortService()
export const miniPlayerService = new MiniPlayerService()
export const snapshotService = new SnapshotService()

// Export individual services for direct import
export {
  PlaylistService,
  HistoryService,
  RatingsService,
  LookupService,
  SortService,
  MiniPlayerService,
  SnapshotService,
}
