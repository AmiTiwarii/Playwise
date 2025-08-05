export interface SystemStats {
  totalSongs: number
  totalPlaylists: number
  totalPlaytime: string
  averageRating: number
  totalStorage: string
  lastUpdated: string
}

export interface LongestSong {
  id: string
  title: string
  artist: string
  duration: string
  durationSeconds: number
}

export interface RecentSong {
  id: string
  title: string
  artist: string
  playedAt: string
  duration: string
}

export interface RatingDistribution {
  rating: number
  count: number
  percentage: number
}

export interface GenreDistribution {
  genre: string
  count: number
  percentage: number
  color: string
}

export interface SystemSnapshot {
  stats: SystemStats
  longestSongs: LongestSong[]
  recentSongs: RecentSong[]
  ratingDistribution: RatingDistribution[]
  genreDistribution: GenreDistribution[]
  timestamp: string
}

// Helper function to convert duration to seconds
const durationToSeconds = (duration: string): number => {
  const parts = duration.split(":").map(Number)
  return parts.length === 2 ? parts[0] * 60 + parts[1] : 0
}

// Dummy data
export const dummySystemSnapshot: SystemSnapshot = {
  stats: {
    totalSongs: 247,
    totalPlaylists: 12,
    totalPlaytime: "18h 32m",
    averageRating: 4.2,
    totalStorage: "1.8 GB",
    lastUpdated: new Date().toISOString(),
  },
  longestSongs: [
    {
      id: "long_1",
      title: "Stairway to Heaven",
      artist: "Led Zeppelin",
      duration: "8:02",
      durationSeconds: durationToSeconds("8:02"),
    },
    {
      id: "long_2",
      title: "Hey Jude",
      artist: "The Beatles",
      duration: "7:11",
      durationSeconds: durationToSeconds("7:11"),
    },
    {
      id: "long_3",
      title: "Hotel California",
      artist: "Eagles",
      duration: "6:30",
      durationSeconds: durationToSeconds("6:30"),
    },
    {
      id: "long_4",
      title: "Like a Rolling Stone",
      artist: "Bob Dylan",
      duration: "6:13",
      durationSeconds: durationToSeconds("6:13"),
    },
    {
      id: "long_5",
      title: "Bohemian Rhapsody",
      artist: "Queen",
      duration: "5:55",
      durationSeconds: durationToSeconds("5:55"),
    },
  ],
  recentSongs: [
    {
      id: "recent_1",
      title: "Blinding Lights",
      artist: "The Weeknd",
      playedAt: "2 minutes ago",
      duration: "3:20",
    },
    {
      id: "recent_2",
      title: "Shape of You",
      artist: "Ed Sheeran",
      playedAt: "15 minutes ago",
      duration: "3:53",
    },
    {
      id: "recent_3",
      title: "Bad Guy",
      artist: "Billie Eilish",
      playedAt: "1 hour ago",
      duration: "3:14",
    },
  ],
  ratingDistribution: [
    { rating: 5, count: 89, percentage: 36 },
    { rating: 4, count: 98, percentage: 40 },
    { rating: 3, count: 45, percentage: 18 },
    { rating: 2, count: 12, percentage: 5 },
    { rating: 1, count: 3, percentage: 1 },
  ],
  genreDistribution: [
    { genre: "Rock", count: 78, percentage: 32, color: "from-red-500 to-orange-500" },
    { genre: "Pop", count: 65, percentage: 26, color: "from-blue-500 to-purple-500" },
    { genre: "Hip Hop", count: 34, percentage: 14, color: "from-green-500 to-teal-500" },
    { genre: "Electronic", count: 28, percentage: 11, color: "from-purple-500 to-pink-500" },
    { genre: "Jazz", count: 23, percentage: 9, color: "from-yellow-500 to-orange-500" },
    { genre: "Classical", count: 19, percentage: 8, color: "from-indigo-500 to-blue-500" },
  ],
  timestamp: new Date().toISOString(),
}

// API functions
export const fetchSystemSnapshot = async (): Promise<SystemSnapshot> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/system/snapshot')
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 800))
    return {
      ...dummySystemSnapshot,
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    console.error("Failed to fetch system snapshot:", error)
    return dummySystemSnapshot
  }
}

export const exportSnapshot = async (format: "json" | "csv"): Promise<{ data: string; filename: string }> => {
  try {
    // Replace with actual API call
    // const response = await fetch(`/api/system/snapshot/export?format=${format}`)
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 500))

    const snapshot = await fetchSystemSnapshot()
    const timestamp = new Date().toISOString().split("T")[0]

    if (format === "json") {
      return {
        data: JSON.stringify(snapshot, null, 2),
        filename: `playwise-snapshot-${timestamp}.json`,
      }
    } else {
      // Convert to CSV format
      const csvData = [
        "Category,Item,Value",
        `Total Songs,,${snapshot.stats.totalSongs}`,
        `Total Playlists,,${snapshot.stats.totalPlaylists}`,
        `Total Playtime,,${snapshot.stats.totalPlaytime}`,
        `Average Rating,,${snapshot.stats.averageRating}`,
        `Total Storage,,${snapshot.stats.totalStorage}`,
        "",
        "Longest Songs,Title,Artist,Duration",
        ...snapshot.longestSongs.map((song) => `,"${song.title}","${song.artist}",${song.duration}`),
        "",
        "Rating Distribution,Rating,Count,Percentage",
        ...snapshot.ratingDistribution.map((item) => `,${item.rating},${item.count},${item.percentage}%`),
        "",
        "Genre Distribution,Genre,Count,Percentage",
        ...snapshot.genreDistribution.map((item) => `,"${item.genre}",${item.count},${item.percentage}%`),
      ].join("\n")

      return {
        data: csvData,
        filename: `playwise-snapshot-${timestamp}.csv`,
      }
    }
  } catch (error) {
    console.error("Failed to export snapshot:", error)
    throw error
  }
}

export const generateVisualSnapshot = async (): Promise<string> => {
  try {
    // Replace with actual API call that generates an image
    // const response = await fetch('/api/system/snapshot/visual')
    // const blob = await response.blob()
    // return URL.createObjectURL(blob)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Return a placeholder image URL for demo
    return "/placeholder.svg?height=600&width=800"
  } catch (error) {
    console.error("Failed to generate visual snapshot:", error)
    throw error
  }
}
