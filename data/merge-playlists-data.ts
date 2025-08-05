export interface MergeableSong {
  id: string
  title: string
  artist: string
  duration: string
  rating?: number
  genre?: string
  playlistSource?: string
}

export interface MergeablePlaylist {
  id: string
  name: string
  description: string
  songs: MergeableSong[]
  color: string
}

// Merge algorithms
export class PlaylistMerger {
  // Alternate merge - takes one song from each playlist alternately
  static mergeAlternately(playlist1: MergeableSong[], playlist2: MergeableSong[]): MergeableSong[] {
    const result: MergeableSong[] = []
    const maxLength = Math.max(playlist1.length, playlist2.length)

    for (let i = 0; i < maxLength; i++) {
      if (i < playlist1.length) {
        result.push({ ...playlist1[i], playlistSource: "Playlist 1" })
      }
      if (i < playlist2.length) {
        result.push({ ...playlist2[i], playlistSource: "Playlist 2" })
      }
    }

    return result
  }

  // Merge by rating - higher rated songs first
  static mergeByRating(playlist1: MergeableSong[], playlist2: MergeableSong[]): MergeableSong[] {
    const combined = [
      ...playlist1.map((song) => ({ ...song, playlistSource: "Playlist 1" })),
      ...playlist2.map((song) => ({ ...song, playlistSource: "Playlist 2" })),
    ]

    return combined.sort((a, b) => (b.rating || 0) - (a.rating || 0))
  }

  // Merge by duration - create a balanced mix
  static mergeByDuration(playlist1: MergeableSong[], playlist2: MergeableSong[]): MergeableSong[] {
    const combined = [
      ...playlist1.map((song) => ({ ...song, playlistSource: "Playlist 1" })),
      ...playlist2.map((song) => ({ ...song, playlistSource: "Playlist 2" })),
    ]

    return combined.sort((a, b) => {
      const durationA = this.durationToSeconds(a.duration)
      const durationB = this.durationToSeconds(b.duration)
      return durationA - durationB
    })
  }

  // Shuffle merge - randomly interleave songs
  static mergeShuffled(playlist1: MergeableSong[], playlist2: MergeableSong[]): MergeableSong[] {
    const combined = [
      ...playlist1.map((song) => ({ ...song, playlistSource: "Playlist 1" })),
      ...playlist2.map((song) => ({ ...song, playlistSource: "Playlist 2" })),
    ]

    // Fisher-Yates shuffle
    for (let i = combined.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[combined[i], combined[j]] = [combined[j], combined[i]]
    }

    return combined
  }

  private static durationToSeconds(duration: string): number {
    const parts = duration.split(":").map(Number)
    return parts.length === 2 ? parts[0] * 60 + parts[1] : 0
  }
}

// Dummy data
export const dummyMergeablePlaylists: MergeablePlaylist[] = [
  {
    id: "merge_playlist_1",
    name: "Rock Classics",
    description: "Timeless rock anthems",
    color: "from-red-500 to-orange-500",
    songs: [
      {
        id: "rock_1",
        title: "Bohemian Rhapsody",
        artist: "Queen",
        duration: "5:55",
        rating: 5,
        genre: "Rock",
      },
      {
        id: "rock_2",
        title: "Stairway to Heaven",
        artist: "Led Zeppelin",
        duration: "8:02",
        rating: 5,
        genre: "Rock",
      },
      {
        id: "rock_3",
        title: "Hotel California",
        artist: "Eagles",
        duration: "6:30",
        rating: 5,
        genre: "Rock",
      },
      {
        id: "rock_4",
        title: "Sweet Child O' Mine",
        artist: "Guns N' Roses",
        duration: "5:03",
        rating: 5,
        genre: "Rock",
      },
      {
        id: "rock_5",
        title: "Purple Haze",
        artist: "Jimi Hendrix",
        duration: "2:50",
        rating: 4,
        genre: "Rock",
      },
    ],
  },
  {
    id: "merge_playlist_2",
    name: "Pop Hits",
    description: "Chart-topping pop songs",
    color: "from-blue-500 to-purple-500",
    songs: [
      {
        id: "pop_1",
        title: "Blinding Lights",
        artist: "The Weeknd",
        duration: "3:20",
        rating: 4,
        genre: "Pop",
      },
      {
        id: "pop_2",
        title: "Shape of You",
        artist: "Ed Sheeran",
        duration: "3:53",
        rating: 4,
        genre: "Pop",
      },
      {
        id: "pop_3",
        title: "Bad Guy",
        artist: "Billie Eilish",
        duration: "3:14",
        rating: 5,
        genre: "Pop",
      },
      {
        id: "pop_4",
        title: "Watermelon Sugar",
        artist: "Harry Styles",
        duration: "2:54",
        rating: 4,
        genre: "Pop",
      },
      {
        id: "pop_5",
        title: "Levitating",
        artist: "Dua Lipa",
        duration: "3:23",
        rating: 5,
        genre: "Pop",
      },
      {
        id: "pop_6",
        title: "Good 4 U",
        artist: "Olivia Rodrigo",
        duration: "2:58",
        rating: 4,
        genre: "Pop",
      },
    ],
  },
]

// API functions
export const fetchMergeablePlaylists = async (): Promise<MergeablePlaylist[]> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/playlists/mergeable')
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 500))
    return dummyMergeablePlaylists
  } catch (error) {
    console.error("Failed to fetch mergeable playlists:", error)
    return dummyMergeablePlaylists
  }
}

export const mergePlaylists = async (
  playlist1: MergeableSong[],
  playlist2: MergeableSong[],
  mergeType: "alternate" | "rating" | "duration" | "shuffle",
): Promise<{ mergedPlaylist: MergeableSong[]; mergeTime: number }> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/playlists/merge', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ playlist1, playlist2, mergeType })
    // })
    // return await response.json()

    const startTime = performance.now()

    let mergedPlaylist: MergeableSong[]
    switch (mergeType) {
      case "alternate":
        mergedPlaylist = PlaylistMerger.mergeAlternately(playlist1, playlist2)
        break
      case "rating":
        mergedPlaylist = PlaylistMerger.mergeByRating(playlist1, playlist2)
        break
      case "duration":
        mergedPlaylist = PlaylistMerger.mergeByDuration(playlist1, playlist2)
        break
      case "shuffle":
        mergedPlaylist = PlaylistMerger.mergeShuffled(playlist1, playlist2)
        break
      default:
        mergedPlaylist = PlaylistMerger.mergeAlternately(playlist1, playlist2)
    }

    const endTime = performance.now()
    const mergeTime = endTime - startTime

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    return { mergedPlaylist, mergeTime }
  } catch (error) {
    console.error("Failed to merge playlists:", error)
    throw error
  }
}

export const savePlaylist = async (name: string, songs: MergeableSong[]): Promise<MergeablePlaylist> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/playlists', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ name, songs })
    // })
    // return await response.json()

    const newPlaylist: MergeablePlaylist = {
      id: Date.now().toString(),
      name,
      description: `Merged playlist with ${songs.length} songs`,
      songs: songs.map((song) => ({ ...song, playlistSource: undefined })),
      color: "from-green-500 to-teal-500",
    }

    await new Promise((resolve) => setTimeout(resolve, 400))
    return newPlaylist
  } catch (error) {
    console.error("Failed to save playlist:", error)
    throw error
  }
}
