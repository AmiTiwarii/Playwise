/**
 * BST Node for song rating system
 */
class BSTNode {
  constructor(song) {
    this.song = song
    this.left = null
    this.right = null
  }
}

/**
 * Binary Search Tree Implementation for Song Rating System
 * Songs are indexed by rating (1-5) for efficient searching
 */
export class BinarySearchTree {
  constructor() {
    this.root = null
    this.size = 0
  }

  /**
   * Insert song into BST based on rating
   * Time Complexity: O(log n) average, O(n) worst case
   * Space Complexity: O(log n) for recursion stack
   */
  insert(song) {
    if (!song.rating || song.rating < 1 || song.rating > 5) {
      throw new Error("Song rating must be between 1 and 5")
    }

    this.root = this._insertRecursive(this.root, song)
    this.size++
    return song
  }

  _insertRecursive(node, song) {
    // Base case: create new node
    if (!node) {
      return new BSTNode(song)
    }

    // Insert based on rating comparison
    if (song.rating < node.song.rating) {
      node.left = this._insertRecursive(node.left, song)
    } else if (song.rating > node.song.rating) {
      node.right = this._insertRecursive(node.right, song)
    } else {
      // Same rating: insert based on title for consistent ordering
      if (song.title < node.song.title) {
        node.left = this._insertRecursive(node.left, song)
      } else {
        node.right = this._insertRecursive(node.right, song)
      }
    }

    return node
  }

  /**
   * Search for songs by exact rating
   * Time Complexity: O(log n + k) where k is number of results
   * Space Complexity: O(k) for results array
   */
  searchByRating(rating) {
    if (rating < 1 || rating > 5) {
      throw new Error("Rating must be between 1 and 5")
    }

    const results = []
    this._searchByRatingRecursive(this.root, rating, results)
    return results.map((song) => song.toJSON())
  }

  _searchByRatingRecursive(node, targetRating, results) {
    if (!node) return

    if (node.song.rating === targetRating) {
      results.push(node.song)
      // Continue searching both sides for more songs with same rating
      this._searchByRatingRecursive(node.left, targetRating, results)
      this._searchByRatingRecursive(node.right, targetRating, results)
    } else if (targetRating < node.song.rating) {
      this._searchByRatingRecursive(node.left, targetRating, results)
    } else {
      this._searchByRatingRecursive(node.right, targetRating, results)
    }
  }

  /**
   * Search for songs within rating range
   * Time Complexity: O(log n + k) where k is number of results
   * Space Complexity: O(k) for results array
   */
  searchByRatingRange(minRating, maxRating) {
    if (minRating < 1 || maxRating > 5 || minRating > maxRating) {
      throw new Error("Invalid rating range")
    }

    const results = []
    this._searchRangeRecursive(this.root, minRating, maxRating, results)
    return results.map((song) => song.toJSON())
  }

  _searchRangeRecursive(node, minRating, maxRating, results) {
    if (!node) return

    if (node.song.rating >= minRating && node.song.rating <= maxRating) {
      results.push(node.song)
    }

    if (minRating < node.song.rating) {
      this._searchRangeRecursive(node.left, minRating, maxRating, results)
    }
    if (maxRating > node.song.rating) {
      this._searchRangeRecursive(node.right, minRating, maxRating, results)
    }
  }

  /**
   * Delete song by ID
   * Time Complexity: O(log n) average, O(n) worst case
   * Space Complexity: O(log n) for recursion stack
   */
  deleteById(songId) {
    const songToDelete = this.findById(songId)
    if (!songToDelete) {
      throw new Error("Song not found")
    }

    this.root = this._deleteRecursive(this.root, songToDelete)
    this.size--
    return songToDelete
  }

  _deleteRecursive(node, songToDelete) {
    if (!node) return null

    // Find the node to delete
    if (
      songToDelete.rating < node.song.rating ||
      (songToDelete.rating === node.song.rating && songToDelete.title < node.song.title)
    ) {
      node.left = this._deleteRecursive(node.left, songToDelete)
    } else if (
      songToDelete.rating > node.song.rating ||
      (songToDelete.rating === node.song.rating && songToDelete.title > node.song.title)
    ) {
      node.right = this._deleteRecursive(node.right, songToDelete)
    } else if (node.song.id === songToDelete.id) {
      // Node to delete found
      if (!node.left) return node.right
      if (!node.right) return node.left

      // Node has two children: find inorder successor
      const successor = this._findMin(node.right)
      node.song = successor.song
      node.right = this._deleteRecursive(node.right, successor.song)
    } else {
      // Same rating and title but different ID, continue searching
      node.left = this._deleteRecursive(node.left, songToDelete)
      node.right = this._deleteRecursive(node.right, songToDelete)
    }

    return node
  }

  /**
   * Find song by ID
   * Time Complexity: O(n) worst case (need to check all nodes)
   * Space Complexity: O(log n) for recursion stack
   */
  findById(songId) {
    return this._findByIdRecursive(this.root, songId)
  }

  _findByIdRecursive(node, songId) {
    if (!node) return null

    if (node.song.id === songId) {
      return node.song
    }

    const leftResult = this._findByIdRecursive(node.left, songId)
    if (leftResult) return leftResult

    return this._findByIdRecursive(node.right, songId)
  }

  /**
   * Get all songs in sorted order (by rating, then by title)
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  getAllSorted() {
    const result = []
    this._inorderTraversal(this.root, result)
    return result.map((song) => song.toJSON())
  }

  _inorderTraversal(node, result) {
    if (!node) return

    this._inorderTraversal(node.left, result)
    result.push(node.song)
    this._inorderTraversal(node.right, result)
  }

  /**
   * Get top rated songs
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  getTopRated(limit = 10) {
    const allSongs = this.getAllSorted()
    return allSongs.sort((a, b) => b.rating - a.rating || b.playCount - a.playCount).slice(0, limit)
  }

  /**
   * Get rating statistics
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  getRatingStats() {
    const stats = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    this._countByRating(this.root, stats)

    return {
      totalSongs: this.size,
      ratingDistribution: stats,
      averageRating: this._calculateAverageRating(stats),
    }
  }

  _countByRating(node, stats) {
    if (!node) return

    stats[node.song.rating]++
    this._countByRating(node.left, stats)
    this._countByRating(node.right, stats)
  }

  _calculateAverageRating(stats) {
    let totalRating = 0
    let totalSongs = 0

    for (let rating = 1; rating <= 5; rating++) {
      totalRating += rating * stats[rating]
      totalSongs += stats[rating]
    }

    return totalSongs > 0 ? (totalRating / totalSongs).toFixed(2) : 0
  }

  /**
   * Find minimum node (leftmost)
   * Time Complexity: O(log n)
   */
  _findMin(node) {
    while (node.left) {
      node = node.left
    }
    return node
  }

  /**
   * Get tree size
   * Time Complexity: O(1)
   */
  getSize() {
    return this.size
  }

  /**
   * Check if tree is empty
   * Time Complexity: O(1)
   */
  isEmpty() {
    return this.size === 0
  }

  /**
   * Clear entire tree
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  clear() {
    this.root = null
    this.size = 0
  }
}

export default BinarySearchTree
