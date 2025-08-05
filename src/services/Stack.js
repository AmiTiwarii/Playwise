/**
 * Stack Implementation for Playback History
 * LIFO (Last In, First Out) data structure
 * All operations are O(1) time complexity
 */
export class Stack {
  constructor(maxSize = 100) {
    this.items = []
    this.maxSize = maxSize
  }

  /**
   * Add song to top of history stack
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  push(song) {
    // Remove oldest item if at max capacity
    if (this.items.length >= this.maxSize) {
      this.items.shift() // Remove from bottom
    }

    // Avoid duplicates - remove if song already exists
    const existingIndex = this.items.findIndex((item) => item.id === song.id)
    if (existingIndex !== -1) {
      this.items.splice(existingIndex, 1)
    }

    this.items.push({
      ...song.toJSON(),
      playedAt: new Date(),
    })

    return song
  }

  /**
   * Remove and return most recent song
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  pop() {
    if (this.isEmpty()) {
      throw new Error("History stack is empty")
    }
    return this.items.pop()
  }

  /**
   * View most recent song without removing
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  peek() {
    if (this.isEmpty()) {
      return null
    }
    return this.items[this.items.length - 1]
  }

  /**
   * Get all history items (most recent first)
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  getAll() {
    return [...this.items].reverse()
  }

  /**
   * Get recent history (last n items)
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  getRecent(count = 10) {
    const startIndex = Math.max(0, this.items.length - count)
    return this.items.slice(startIndex).reverse()
  }

  /**
   * Check if stack is empty
   * Time Complexity: O(1)
   */
  isEmpty() {
    return this.items.length === 0
  }

  /**
   * Get stack size
   * Time Complexity: O(1)
   */
  size() {
    return this.items.length
  }

  /**
   * Clear all history
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  clear() {
    this.items = []
  }

  /**
   * Get statistics about playback history
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  getStats() {
    if (this.isEmpty()) {
      return {
        totalPlays: 0,
        uniqueSongs: 0,
        mostPlayedSong: null,
        recentActivity: [],
      }
    }

    const songCounts = {}
    let mostPlayedSong = null
    let maxPlays = 0

    // Count plays per song
    this.items.forEach((item) => {
      const key = `${item.title}-${item.artist}`
      songCounts[key] = (songCounts[key] || 0) + 1

      if (songCounts[key] > maxPlays) {
        maxPlays = songCounts[key]
        mostPlayedSong = item
      }
    })

    return {
      totalPlays: this.items.length,
      uniqueSongs: Object.keys(songCounts).length,
      mostPlayedSong,
      recentActivity: this.getRecent(5),
    }
  }
}

export default Stack
