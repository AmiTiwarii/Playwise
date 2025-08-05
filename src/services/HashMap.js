/**
 * HashMap Implementation for Instant Song Lookup
 * Provides O(1) average case lookup by song ID or title
 */
export class HashMap {
  constructor(initialCapacity = 16) {
    this.capacity = initialCapacity
    this.size = 0
    this.buckets = new Array(this.capacity).fill(null).map(() => [])
    this.loadFactorThreshold = 0.75
  }

  /**
   * Hash function using djb2 algorithm
   * Time Complexity: O(k) where k is key length
   * Space Complexity: O(1)
   */
  _hash(key) {
    let hash = 5381
    for (let i = 0; i < key.length; i++) {
      hash = (hash << 5) + hash + key.charCodeAt(i)
    }
    return Math.abs(hash) % this.capacity
  }

  /**
   * Add or update song in HashMap
   * Time Complexity: O(1) average, O(n) worst case
   * Space Complexity: O(1)
   */
  set(key, song) {
    // Resize if load factor exceeds threshold
    if (this.size >= this.capacity * this.loadFactorThreshold) {
      this._resize()
    }

    const index = this._hash(key)
    const bucket = this.buckets[index]

    // Check if key already exists
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket[i].value = song
        return
      }
    }

    // Add new key-value pair
    bucket.push({ key, value: song })
    this.size++
  }

  /**
   * Get song by key (ID or title)
   * Time Complexity: O(1) average, O(n) worst case
   * Space Complexity: O(1)
   */
  get(key) {
    const index = this._hash(key)
    const bucket = this.buckets[index]

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        return bucket[i].value
      }
    }

    return null
  }

  /**
   * Check if key exists
   * Time Complexity: O(1) average, O(n) worst case
   * Space Complexity: O(1)
   */
  has(key) {
    return this.get(key) !== null
  }

  /**
   * Delete song by key
   * Time Complexity: O(1) average, O(n) worst case
   * Space Complexity: O(1)
   */
  delete(key) {
    const index = this._hash(key)
    const bucket = this.buckets[index]

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        const deletedSong = bucket[i].value
        bucket.splice(i, 1)
        this.size--
        return deletedSong
      }
    }

    return null
  }

  /**
   * Add song with multiple keys (ID and title)
   * Time Complexity: O(1) average
   * Space Complexity: O(1)
   */
  addSong(song) {
    // Index by ID for exact lookups
    this.set(song.id, song)

    // Index by title (lowercase) for title searches
    this.set(song.title.toLowerCase(), song)

    // Index by artist-title combination for more specific searches
    this.set(`${song.artist.toLowerCase()}-${song.title.toLowerCase()}`, song)
  }

  /**
   * Remove song and all its keys
   * Time Complexity: O(1) average
   * Space Complexity: O(1)
   */
  removeSong(song) {
    const results = []

    // Remove by ID
    const byId = this.delete(song.id)
    if (byId) results.push(byId)

    // Remove by title
    const byTitle = this.delete(song.title.toLowerCase())
    if (byTitle) results.push(byTitle)

    // Remove by artist-title
    const byArtistTitle = this.delete(`${song.artist.toLowerCase()}-${song.title.toLowerCase()}`)
    if (byArtistTitle) results.push(byArtistTitle)

    return results.length > 0 ? song : null
  }

  /**
   * Search songs by partial title match
   * Time Complexity: O(n) - needs to check all songs
   * Space Complexity: O(k) where k is number of matches
   */
  searchByPartialTitle(partialTitle) {
    const searchTerm = partialTitle.toLowerCase()
    const results = []
    const seenIds = new Set()

    // Iterate through all buckets
    for (const bucket of this.buckets) {
      for (const item of bucket) {
        const song = item.value

        // Avoid duplicates and check if title contains search term
        if (!seenIds.has(song.id) && song.title.toLowerCase().includes(searchTerm)) {
          results.push(song)
          seenIds.add(song.id)
        }
      }
    }

    return results.map((song) => song.toJSON())
  }

  /**
   * Search songs by artist
   * Time Complexity: O(n)
   * Space Complexity: O(k) where k is number of matches
   */
  searchByArtist(artistName) {
    const searchTerm = artistName.toLowerCase()
    const results = []
    const seenIds = new Set()

    for (const bucket of this.buckets) {
      for (const item of bucket) {
        const song = item.value

        if (!seenIds.has(song.id) && song.artist.toLowerCase().includes(searchTerm)) {
          results.push(song)
          seenIds.add(song.id)
        }
      }
    }

    return results.map((song) => song.toJSON())
  }

  /**
   * Get all unique songs
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  getAllSongs() {
    const results = []
    const seenIds = new Set()

    for (const bucket of this.buckets) {
      for (const item of bucket) {
        const song = item.value

        if (!seenIds.has(song.id)) {
          results.push(song)
          seenIds.add(song.id)
        }
      }
    }

    return results.map((song) => song.toJSON())
  }

  /**
   * Resize HashMap when load factor is too high
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  _resize() {
    const oldBuckets = this.buckets
    this.capacity *= 2
    this.size = 0
    this.buckets = new Array(this.capacity).fill(null).map(() => [])

    // Rehash all existing items
    for (const bucket of oldBuckets) {
      for (const item of bucket) {
        this.set(item.key, item.value)
      }
    }
  }

  /**
   * Get HashMap statistics
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  getStats() {
    let maxBucketSize = 0
    let emptyBuckets = 0
    let totalCollisions = 0

    for (const bucket of this.buckets) {
      if (bucket.length === 0) {
        emptyBuckets++
      } else {
        maxBucketSize = Math.max(maxBucketSize, bucket.length)
        if (bucket.length > 1) {
          totalCollisions += bucket.length - 1
        }
      }
    }

    return {
      size: this.size,
      capacity: this.capacity,
      loadFactor: (this.size / this.capacity).toFixed(3),
      maxBucketSize,
      emptyBuckets,
      totalCollisions,
      averageBucketSize: (this.size / (this.capacity - emptyBuckets)).toFixed(2),
    }
  }

  /**
   * Clear all data
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  clear() {
    this.buckets = new Array(this.capacity).fill(null).map(() => [])
    this.size = 0
  }
}

export default HashMap
