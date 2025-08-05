import { v4 as uuidv4 } from "uuid"

/**
 * Song Model - Represents a song entity with all required properties
 * Used across all data structures (LinkedList, BST, HashMap, etc.)
 */
export class Song {
  constructor({
    id = null,
    title,
    artist,
    duration,
    rating = 0,
    albumArt = "/placeholder.svg?height=40&width=40",
    genre = "Unknown",
    album = "Unknown Album",
    year = new Date().getFullYear(),
    playCount = 0,
    addedAt = new Date(),
    lastPlayed = null,
  }) {
    this.id = id || uuidv4()
    this.title = title
    this.artist = artist
    this.duration = duration // in seconds
    this.rating = Math.max(0, Math.min(5, rating)) // 0-5 scale
    this.albumArt = albumArt
    this.genre = genre
    this.album = album
    this.year = year
    this.playCount = playCount
    this.addedAt = addedAt
    this.lastPlayed = lastPlayed
  }

  /**
   * Format duration from seconds to MM:SS
   * Time Complexity: O(1)
   */
  getFormattedDuration() {
    const minutes = Math.floor(this.duration / 60)
    const seconds = this.duration % 60
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  /**
   * Update play statistics
   * Time Complexity: O(1)
   */
  play() {
    this.playCount++
    this.lastPlayed = new Date()
  }

  /**
   * Convert to JSON for API responses
   * Time Complexity: O(1)
   */
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      artist: this.artist,
      duration: this.duration,
      formattedDuration: this.getFormattedDuration(),
      rating: this.rating,
      albumArt: this.albumArt,
      genre: this.genre,
      album: this.album,
      year: this.year,
      playCount: this.playCount,
      addedAt: this.addedAt,
      lastPlayed: this.lastPlayed,
    }
  }

  /**
   * Create song from frontend data
   * Time Complexity: O(1)
   */
  static fromFrontendData(data) {
    return new Song({
      title: data.title,
      artist: data.artist,
      duration: data.duration,
      rating: data.rating || 0,
      albumArt: data.albumArt,
      genre: data.genre,
      album: data.album,
      year: data.year,
    })
  }
}

export default Song
