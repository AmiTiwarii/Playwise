/**
 * Sorting Algorithms Implementation for Playlist Management
 * Includes Merge Sort, Quick Sort, and comparison with native sort
 */

/**
 * Merge Sort Implementation
 * Time Complexity: O(n log n) - guaranteed
 * Space Complexity: O(n)
 * Stable: Yes
 */
export class MergeSort {
  static sort(songs, compareFunction) {
    if (songs.length <= 1) return songs

    const startTime = performance.now()
    const result = this._mergeSort([...songs], compareFunction)
    const endTime = performance.now()

    return {
      sortedSongs: result,
      algorithm: "Merge Sort",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      executionTime: `${(endTime - startTime).toFixed(3)}ms`,
      stable: true,
    }
  }

  static _mergeSort(arr, compareFunction) {
    if (arr.length <= 1) return arr

    const mid = Math.floor(arr.length / 2)
    const left = this._mergeSort(arr.slice(0, mid), compareFunction)
    const right = this._mergeSort(arr.slice(mid), compareFunction)

    return this._merge(left, right, compareFunction)
  }

  static _merge(left, right, compareFunction) {
    const result = []
    let leftIndex = 0
    let rightIndex = 0

    while (leftIndex < left.length && rightIndex < right.length) {
      if (compareFunction(left[leftIndex], right[rightIndex]) <= 0) {
        result.push(left[leftIndex])
        leftIndex++
      } else {
        result.push(right[rightIndex])
        rightIndex++
      }
    }

    return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex))
  }
}

/**
 * Quick Sort Implementation
 * Time Complexity: O(n log n) average, O(n²) worst case
 * Space Complexity: O(log n) average
 * Stable: No
 */
export class QuickSort {
  static sort(songs, compareFunction) {
    if (songs.length <= 1) return songs

    const startTime = performance.now()
    const result = [...songs]
    this._quickSort(result, 0, result.length - 1, compareFunction)
    const endTime = performance.now()

    return {
      sortedSongs: result,
      algorithm: "Quick Sort",
      timeComplexity: "O(n log n) avg, O(n²) worst",
      spaceComplexity: "O(log n)",
      executionTime: `${(endTime - startTime).toFixed(3)}ms`,
      stable: false,
    }
  }

  static _quickSort(arr, low, high, compareFunction) {
    if (low < high) {
      const pivotIndex = this._partition(arr, low, high, compareFunction)
      this._quickSort(arr, low, pivotIndex - 1, compareFunction)
      this._quickSort(arr, pivotIndex + 1, high, compareFunction)
    }
  }

  static _partition(arr, low, high, compareFunction) {
    const pivot = arr[high]
    let i = low - 1

    for (let j = low; j < high; j++) {
      if (compareFunction(arr[j], pivot) <= 0) {
        i++
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
      }
    }
    ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
    return i + 1
  }
}

/**
 * Native JavaScript Sort Wrapper
 * Time Complexity: O(n log n) - typically Timsort
 * Space Complexity: O(n)
 * Stable: Yes (in modern browsers)
 */
export class NativeSort {
  static sort(songs, compareFunction) {
    const startTime = performance.now()
    const result = [...songs].sort(compareFunction)
    const endTime = performance.now()

    return {
      sortedSongs: result,
      algorithm: "Native Sort (Timsort)",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      executionTime: `${(endTime - startTime).toFixed(3)}ms`,
      stable: true,
    }
  }
}

/**
 * Comparison Functions for Different Sort Criteria
 */
export const SortCompareFunctions = {
  /**
   * Sort by song title (alphabetical)
   */
  byTitle: (a, b) => {
    return a.title.localeCompare(b.title, undefined, {
      numeric: true,
      sensitivity: "base",
    })
  },

  /**
   * Sort by artist name (alphabetical)
   */
  byArtist: (a, b) => {
    const artistCompare = a.artist.localeCompare(b.artist, undefined, {
      numeric: true,
      sensitivity: "base",
    })

    // If same artist, sort by title
    return artistCompare !== 0
      ? artistCompare
      : a.title.localeCompare(b.title, undefined, {
          numeric: true,
          sensitivity: "base",
        })
  },

  /**
   * Sort by duration (shortest to longest)
   */
  byDuration: (a, b) => {
    const durationCompare = a.duration - b.duration

    // If same duration, sort by title
    return durationCompare !== 0
      ? durationCompare
      : a.title.localeCompare(b.title, undefined, {
          numeric: true,
          sensitivity: "base",
        })
  },

  /**
   * Sort by duration (longest to shortest)
   */
  byDurationDesc: (a, b) => {
    const durationCompare = b.duration - a.duration

    // If same duration, sort by title
    return durationCompare !== 0
      ? durationCompare
      : a.title.localeCompare(b.title, undefined, {
          numeric: true,
          sensitivity: "base",
        })
  },

  /**
   * Sort by rating (highest to lowest)
   */
  byRating: (a, b) => {
    const ratingCompare = b.rating - a.rating

    // If same rating, sort by play count, then by title
    if (ratingCompare !== 0) return ratingCompare

    const playCountCompare = b.playCount - a.playCount
    return playCountCompare !== 0
      ? playCountCompare
      : a.title.localeCompare(b.title, undefined, {
          numeric: true,
          sensitivity: "base",
        })
  },

  /**
   * Sort by recently added (newest first)
   */
  byRecentlyAdded: (a, b) => {
    const dateCompare = new Date(b.addedAt) - new Date(a.addedAt)

    // If added at same time, sort by title
    return dateCompare !== 0
      ? dateCompare
      : a.title.localeCompare(b.title, undefined, {
          numeric: true,
          sensitivity: "base",
        })
  },

  /**
   * Sort by play count (most played first)
   */
  byPlayCount: (a, b) => {
    const playCountCompare = b.playCount - a.playCount

    // If same play count, sort by recently played, then by title
    if (playCountCompare !== 0) return playCountCompare

    const lastPlayedA = a.lastPlayed ? new Date(a.lastPlayed) : new Date(0)
    const lastPlayedB = b.lastPlayed ? new Date(b.lastPlayed) : new Date(0)
    const lastPlayedCompare = lastPlayedB - lastPlayedA

    return lastPlayedCompare !== 0
      ? lastPlayedCompare
      : a.title.localeCompare(b.title, undefined, {
          numeric: true,
          sensitivity: "base",
        })
  },

  /**
   * Sort by recently played (most recent first)
   */
  byRecentlyPlayed: (a, b) => {
    const lastPlayedA = a.lastPlayed ? new Date(a.lastPlayed) : new Date(0)
    const lastPlayedB = b.lastPlayed ? new Date(b.lastPlayed) : new Date(0)
    const lastPlayedCompare = lastPlayedB - lastPlayedA

    // If same last played time, sort by play count, then by title
    if (lastPlayedCompare !== 0) return lastPlayedCompare

    const playCountCompare = b.playCount - a.playCount
    return playCountCompare !== 0
      ? playCountCompare
      : a.title.localeCompare(b.title, undefined, {
          numeric: true,
          sensitivity: "base",
        })
  },
}

/**
 * Sorting Engine - Main class that orchestrates all sorting operations
 */
export class SortingEngine {
  /**
   * Sort songs using specified algorithm and criteria
   * @param {Array} songs - Array of songs to sort
   * @param {string} algorithm - 'merge', 'quick', or 'native'
   * @param {string} criteria - Sort criteria key
   * @param {boolean} reverse - Whether to reverse the result
   */
  static sort(songs, algorithm = "merge", criteria = "title", reverse = false) {
    if (!songs || songs.length === 0) {
      return {
        sortedSongs: [],
        algorithm: "None",
        timeComplexity: "O(1)",
        spaceComplexity: "O(1)",
        executionTime: "0ms",
        stable: true,
        criteria,
        reverse,
      }
    }

    // Get compare function
    const compareFunction = this._getCompareFunction(criteria)
    if (!compareFunction) {
      throw new Error(`Invalid sort criteria: ${criteria}`)
    }

    // Apply sorting algorithm
    let result
    switch (algorithm.toLowerCase()) {
      case "merge":
        result = MergeSort.sort(songs, compareFunction)
        break
      case "quick":
        result = QuickSort.sort(songs, compareFunction)
        break
      case "native":
        result = NativeSort.sort(songs, compareFunction)
        break
      default:
        throw new Error(`Invalid sorting algorithm: ${algorithm}`)
    }

    // Reverse if requested
    if (reverse) {
      result.sortedSongs.reverse()
    }

    return {
      ...result,
      criteria,
      reverse,
      originalCount: songs.length,
      sortedCount: result.sortedSongs.length,
    }
  }

  /**
   * Compare all three sorting algorithms
   * @param {Array} songs - Array of songs to sort
   * @param {string} criteria - Sort criteria
   */
  static compareAlgorithms(songs, criteria = "title") {
    if (!songs || songs.length === 0) {
      return {
        results: [],
        winner: "None",
        criteria,
        songCount: 0,
      }
    }

    const compareFunction = this._getCompareFunction(criteria)
    if (!compareFunction) {
      throw new Error(`Invalid sort criteria: ${criteria}`)
    }

    const results = [
      MergeSort.sort(songs, compareFunction),
      QuickSort.sort(songs, compareFunction),
      NativeSort.sort(songs, compareFunction),
    ]

    // Find fastest algorithm
    const winner = results.reduce((fastest, current) => {
      return Number.parseFloat(current.executionTime) < Number.parseFloat(fastest.executionTime) ? current : fastest
    })

    return {
      results,
      winner: winner.algorithm,
      criteria,
      songCount: songs.length,
      performance: {
        fastest: winner.algorithm,
        fastestTime: winner.executionTime,
        slowest: results.reduce((slowest, current) => {
          return Number.parseFloat(current.executionTime) > Number.parseFloat(slowest.executionTime) ? current : slowest
        }).algorithm,
      },
    }
  }

  /**
   * Get compare function by criteria name
   */
  static _getCompareFunction(criteria) {
    const criteriaMap = {
      title: SortCompareFunctions.byTitle,
      artist: SortCompareFunctions.byArtist,
      duration: SortCompareFunctions.byDuration,
      duration_desc: SortCompareFunctions.byDurationDesc,
      rating: SortCompareFunctions.byRating,
      recent: SortCompareFunctions.byRecentlyAdded,
      recently_added: SortCompareFunctions.byRecentlyAdded,
      play_count: SortCompareFunctions.byPlayCount,
      recently_played: SortCompareFunctions.byRecentlyPlayed,
    }

    return criteriaMap[criteria.toLowerCase()]
  }

  /**
   * Get available sort criteria
   */
  static getAvailableCriteria() {
    return [
      { key: "title", label: "Title (A-Z)", description: "Sort alphabetically by song title" },
      { key: "artist", label: "Artist (A-Z)", description: "Sort alphabetically by artist name" },
      { key: "duration", label: "Duration (Short-Long)", description: "Sort by song duration, shortest first" },
      { key: "duration_desc", label: "Duration (Long-Short)", description: "Sort by song duration, longest first" },
      { key: "rating", label: "Rating (High-Low)", description: "Sort by song rating, highest first" },
      { key: "recent", label: "Recently Added", description: "Sort by date added, newest first" },
      { key: "play_count", label: "Most Played", description: "Sort by play count, most played first" },
      { key: "recently_played", label: "Recently Played", description: "Sort by last played time, most recent first" },
    ]
  }

  /**
   * Get available algorithms
   */
  static getAvailableAlgorithms() {
    return [
      {
        key: "merge",
        label: "Merge Sort",
        description: "Guaranteed O(n log n), stable, good for large datasets",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        stable: true,
      },
      {
        key: "quick",
        label: "Quick Sort",
        description: "Average O(n log n), in-place, good for memory-constrained environments",
        timeComplexity: "O(n log n) avg, O(n²) worst",
        spaceComplexity: "O(log n)",
        stable: false,
      },
      {
        key: "native",
        label: "Native Sort",
        description: "Browser-optimized Timsort, stable, best overall performance",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        stable: true,
      },
    ]
  }
}

export default SortingEngine
