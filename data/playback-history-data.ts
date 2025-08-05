export interface HistoryEntry {
  id: string
  song: {
    id: string
    title: string
    artist: string
    duration: string
    rating?: number
  }
  playedAt: string
  timestamp: number
}

// Stack implementation for playback history
export class PlaybackHistoryStack {
  private stack: HistoryEntry[] = []
  private maxSize = 100 // Limit history size

  push(entry: HistoryEntry): void {
    this.stack.push(entry)
    if (this.stack.length > this.maxSize) {
      this.stack.shift() // Remove oldest entry
    }
  }

  pop(): HistoryEntry | undefined {
    return this.stack.pop()
  }

  peek(): HistoryEntry | undefined {
    return this.stack[this.stack.length - 1]
  }

  getAll(): HistoryEntry[] {
    return [...this.stack].reverse() // Most recent first
  }

  size(): number {
    return this.stack.length
  }

  clear(): void {
    this.stack = []
  }
}

// Dummy data
export const dummyHistoryEntries: HistoryEntry[] = [
  {
    id: "h1",
    song: { id: "s1", title: "Blinding Lights", artist: "The Weeknd", duration: "3:20", rating: 4 },
    playedAt: "2 minutes ago",
    timestamp: Date.now() - 2 * 60 * 1000,
  },
  {
    id: "h2",
    song: { id: "s2", title: "Shape of You", artist: "Ed Sheeran", duration: "3:53", rating: 4 },
    playedAt: "15 minutes ago",
    timestamp: Date.now() - 15 * 60 * 1000,
  },
  {
    id: "h3",
    song: { id: "s3", title: "Bad Guy", artist: "Billie Eilish", duration: "3:14", rating: 5 },
    playedAt: "1 hour ago",
    timestamp: Date.now() - 60 * 60 * 1000,
  },
  {
    id: "h4",
    song: { id: "s4", title: "Watermelon Sugar", artist: "Harry Styles", duration: "2:54", rating: 4 },
    playedAt: "2 hours ago",
    timestamp: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: "h5",
    song: { id: "s5", title: "Levitating", artist: "Dua Lipa", duration: "3:23", rating: 5 },
    playedAt: "3 hours ago",
    timestamp: Date.now() - 3 * 60 * 60 * 1000,
  },
  {
    id: "h6",
    song: { id: "s6", title: "Good 4 U", artist: "Olivia Rodrigo", duration: "2:58", rating: 4 },
    playedAt: "Yesterday",
    timestamp: Date.now() - 24 * 60 * 60 * 1000,
  },
  {
    id: "h7",
    song: { id: "s7", title: "Stay", artist: "The Kid LAROI & Justin Bieber", duration: "2:21", rating: 4 },
    playedAt: "Yesterday",
    timestamp: Date.now() - 25 * 60 * 60 * 1000,
  },
  {
    id: "h8",
    song: { id: "s8", title: "Industry Baby", artist: "Lil Nas X & Jack Harlow", duration: "3:32", rating: 4 },
    playedAt: "2 days ago",
    timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
]

// API functions
export const fetchPlaybackHistory = async (): Promise<HistoryEntry[]> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/playback/history')
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 500))
    return dummyHistoryEntries
  } catch (error) {
    console.error("Failed to fetch playback history:", error)
    return dummyHistoryEntries
  }
}

export const undoLastPlay = async (): Promise<HistoryEntry | null> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/playback/undo', { method: 'POST' })
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 200))

    // Simulate removing the last played song
    if (dummyHistoryEntries.length > 0) {
      return dummyHistoryEntries.shift() || null
    }
    return null
  } catch (error) {
    console.error("Failed to undo last play:", error)
    return null
  }
}

export const clearHistory = async (): Promise<void> => {
  try {
    // Replace with actual API call
    // await fetch('/api/playback/history', { method: 'DELETE' })

    await new Promise((resolve) => setTimeout(resolve, 300))
    dummyHistoryEntries.length = 0 // Clear the dummy data
  } catch (error) {
    console.error("Failed to clear history:", error)
    throw error
  }
}

export const addToHistory = async (song: HistoryEntry["song"]): Promise<void> => {
  try {
    // Replace with actual API call
    // await fetch('/api/playback/history', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ songId: song.id })
    // })

    const newEntry: HistoryEntry = {
      id: Date.now().toString(),
      song,
      playedAt: "Just now",
      timestamp: Date.now(),
    }

    dummyHistoryEntries.unshift(newEntry)
    await new Promise((resolve) => setTimeout(resolve, 200))
  } catch (error) {
    console.error("Failed to add to history:", error)
    throw error
  }
}
