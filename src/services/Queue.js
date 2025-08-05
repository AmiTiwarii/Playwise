/**
 * Queue Implementation for Mini Player
 * FIFO (First In, First Out) data structure with circular buffer capability
 */
export class Queue {
  constructor(maxSize = 10) {
    this.items = []
    this.maxSize = maxSize
    this.front = 0
    this.rear = 0
    this.size = 0
  }

  /**
   * Add song to rear of queue
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  enqueue(song) {
    if (this.size >= this.maxSize) {
      // Remove from front if at capacity
      this.dequeue()
    }

    this.items[this.rear] = {
      ...song.toJSON(),
      queuedAt: new Date(),
      position: this.size + 1,
    }

    this.rear = (this.rear + 1) % this.maxSize
    this.size++

    return song
  }

  /**
   * Remove and return song from front of queue
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  dequeue() {
    if (this.isEmpty()) {
      throw new Error("Queue is empty")
    }

    const song = this.items[this.front]
    this.items[this.front] = null
    this.front = (this.front + 1) % this.maxSize
    this.size--

    // Update positions of remaining songs
    this._updatePositions()

    return song
  }

  /**
   * View front song without removing
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  peek() {
    if (this.isEmpty()) {
      return null
    }
    return this.items[this.front]
  }

  /**
   * Get next N songs in queue
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  getNext(count = 5) {
    if (this.isEmpty()) {
      return []
    }

    const result = []
    let current = this.front
    const limit = Math.min(count, this.size)

    for (let i = 0; i < limit; i++) {
      if (this.items[current]) {
        result.push({
          ...this.items[current],
          position: i + 1,
        })
      }
      current = (current + 1) % this.maxSize
    }

    return result
  }

  /**
   * Get all songs in queue order
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  getAll() {
    if (this.isEmpty()) {
      return []
    }

    const result = []
    let current = this.front

    for (let i = 0; i < this.size; i++) {
      if (this.items[current]) {
        result.push({
          ...this.items[current],
          position: i + 1,
        })
      }
      current = (current + 1) % this.maxSize
    }

    return result
  }

  /**
   * Add multiple songs to queue
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  enqueueBatch(songs) {
    const added = []

    for (const song of songs) {
      try {
        this.enqueue(song)
        added.push(song)
      } catch (error) {
        console.warn(`Failed to enqueue song ${song.title}:`, error.message)
      }
    }

    return added
  }

  /**
   * Remove specific song from queue by ID
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  removeById(songId) {
    if (this.isEmpty()) {
      return null
    }

    let current = this.front
    let found = false
    let removedSong = null

    // Find and remove the song
    for (let i = 0; i < this.size; i++) {
      if (this.items[current] && this.items[current].id === songId) {
        removedSong = this.items[current]

        // Shift all subsequent items forward
        let shiftCurrent = current
        for (let j = i; j < this.size - 1; j++) {
          const nextIndex = (shiftCurrent + 1) % this.maxSize
          this.items[shiftCurrent] = this.items[nextIndex]
          shiftCurrent = nextIndex
        }

        // Clear the last position
        this.items[(this.rear - 1 + this.maxSize) % this.maxSize] = null
        this.rear = (this.rear - 1 + this.maxSize) % this.maxSize
        this.size--
        found = true
        break
      }
      current = (current + 1) % this.maxSize
    }

    if (found) {
      this._updatePositions()
    }

    return removedSong
  }

  /**
   * Shuffle queue contents
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  shuffle() {
    if (this.size <= 1) {
      return
    }

    // Convert to array, shuffle, then rebuild queue
    const allSongs = this.getAll()

    // Fisher-Yates shuffle
    for (let i = allSongs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[allSongs[i], allSongs[j]] = [allSongs[j], allSongs[i]]
    }

    // Rebuild queue
    this.clear()
    allSongs.forEach((songData) => {
      // Convert back to song-like object for enqueue
      this.enqueue({
        toJSON: () => songData,
      })
    })
  }

  /**
   * Update position numbers for all songs in queue
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  _updatePositions() {
    let current = this.front

    for (let i = 0; i < this.size; i++) {
      if (this.items[current]) {
        this.items[current].position = i + 1
      }
      current = (current + 1) % this.maxSize
    }
  }

  /**
   * Check if queue is empty
   * Time Complexity: O(1)
   */
  isEmpty() {
    return this.size === 0
  }

  /**
   * Check if queue is full
   * Time Complexity: O(1)
   */
  isFull() {
    return this.size >= this.maxSize
  }

  /**
   * Get queue size
   * Time Complexity: O(1)
   */
  getSize() {
    return this.size
  }

  /**
   * Get queue capacity
   * Time Complexity: O(1)
   */
  getCapacity() {
    return this.maxSize
  }

  /**
   * Clear entire queue
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  clear() {
    this.items = new Array(this.maxSize)
    this.front = 0
    this.rear = 0
    this.size = 0
  }

  /**
   * Get queue statistics
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  getStats() {
    if (this.isEmpty()) {
      return {
        size: 0,
        capacity: this.maxSize,
        utilizationRate: 0,
        averageDuration: 0,
        totalDuration: 0,
      }
    }

    let totalDuration = 0
    const allSongs = this.getAll()

    allSongs.forEach((song) => {
      totalDuration += song.duration || 0
    })

    return {
      size: this.size,
      capacity: this.maxSize,
      utilizationRate: ((this.size / this.maxSize) * 100).toFixed(1),
      averageDuration: totalDuration > 0 ? (totalDuration / this.size).toFixed(1) : 0,
      totalDuration,
      nextSong: this.peek(),
    }
  }
}

export default Queue
